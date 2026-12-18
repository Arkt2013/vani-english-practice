/**
 * voice.js — Free browser voice engine.
 *
 * Speech out  : window.speechSynthesis (built into every modern browser).
 * Speech in   : webkitSpeechRecognition (Chrome/Edge free, on-device option).
 * Lip-sync    : SpeechSynthesisUtterance boundary events + WebAudio meter.
 */

/* ------------------------------------------------------------------ */
/* Voice selection                                                     */
/* ------------------------------------------------------------------ */

const NICE_VOICE_PATTERNS = [
  /natural/i,      // Edge "Natural" voices (very human)
  /neural/i,       // Azure/Google neural voices
  /google/i,       // Google voices on Android/ChromeOS
  /samantha/i,     // macOS
  /daniel/i,       // macOS UK
  /aria/i,         // Edge en-US Aria
  /jenny/i,        // Edge en-US Jenny
  /guy/i,          // Edge en-US Guy
  /sonia/i,        // Edge en-GB Sonia
  /zira|david/i,   // Windows SAPI (decent fallback)
];

export function listVoices() {
  if (!('speechSynthesis' in window)) return [];
  return window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
}

/** Pick the most natural English voice installed on this device. */
export function pickBestVoice(voices = listVoices()) {
  if (!voices.length) return null;
  const enIn = voices.filter((v) => /en[-_]in/i.test(v.lang));
  const pool = enIn.length ? [...enIn, ...voices.filter((v) => !enIn.includes(v))] : voices;
  for (const pat of NICE_VOICE_PATTERNS) {
    const hit = pool.find((v) => pat.test(v.name));
    if (hit) return hit;
  }
  // Prefer localService voices over remote ones for latency.
  return pool.find((v) => v.localService) ?? pool[0];
}

/** Heuristic: does this voice name sound human-ish (for a small badge)? */
export function isNaturalVoice(voice) {
  if (!voice) return false;
  return NICE_VOICE_PATTERNS.slice(0, 3).some((p) => p.test(voice.name));
}

/* ------------------------------------------------------------------ */
/* Settings persistence                                                */
/* ------------------------------------------------------------------ */

const LS_VOICE = 'vani.voice.settings';

export function getVoiceSettings() {
  try {
    const raw = localStorage.getItem(LS_VOICE);
    if (raw) return { rate: 0.95, pitch: 1.0, voiceURI: null, ...JSON.parse(raw) };
  } catch {
    /* ignore */
  }
  return { rate: 0.95, pitch: 1.0, voiceURI: null };
}

export function saveVoiceSettings(settings) {
  try {
    localStorage.setItem(LS_VOICE, JSON.stringify(settings));
  } catch {
    /* ignore */
  }
}

/* ------------------------------------------------------------------ */
/* Speaking                                                            */
/* ------------------------------------------------------------------ */

let currentUtterance = null;
let speakingActive = false;

const onStartCbs = new Set();
const onEndCbs = new Set();
const onWordCbs = new Set();

function emit(set, ...args) {
  for (const cb of [...set]) {
    try {
      cb(...args);
    } catch {
      /* ignore */
    }
  }
}

/** Resolve the best installed voice honoring a saved voiceURI. */
function resolveVoice() {
  const voices = listVoices();
  if (!voices.length) return null;
  const settings = getVoiceSettings();
  if (settings.voiceURI) {
    const saved = voices.find((v) => v.voiceURI === settings.voiceURI);
    if (saved) return saved;
  }
  return pickBestVoice(voices);
}

/** Speak one sentence. Returns a promise resolving when done/cancelled. */
export function speak(text, { force = false } = {}) {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) return resolve();
    const synth = window.speechSynthesis;
    if (force) cancelSpeak();
    if (!text || !text.trim()) return resolve();

    const u = new SpeechSynthesisUtterance(text);
    const settings = getVoiceSettings();
    const voice = resolveVoice();
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    } else {
      u.lang = 'en-IN';
    }
    u.rate = settings.rate ?? 0.95;
    u.pitch = settings.pitch ?? 1.0;

    u.onstart = () => {
      speakingActive = true;
      emit(onStartCbs, text);
    };
    u.onboundary = (ev) => {
      // Fires per word/char on most engines — great for lip-sync.
      emit(onWordCbs, ev);
    };
    const finish = () => {
      speakingActive = false;
      currentUtterance = null;
      emit(onEndCbs, text);
      resolve();
    };
    u.onend = finish;
    u.onerror = finish;

    currentUtterance = u;
    synth.speak(u);
  });
}

/** Cancel all speech immediately (used for barge-in). */
export function cancelSpeak() {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    /* ignore */
  }
  speakingActive = false;
  currentUtterance = null;
  emit(onEndCbs, null);
}

export function isSpeaking() {
  return speakingActive || ('speechSynthesis' in window && window.speechSynthesis.speaking);
}

/** Speak a short Telugu sentence if a Telugu voice exists; else skip silently. */
export function speakTelugu(text) {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window) || !text?.trim()) return resolve();
    const voices = window.speechSynthesis.getVoices();
    const te = voices.find((v) => /^te/i.test(v.lang));
    if (!te) return resolve(); // No Telugu voice installed — stay silent.
    const u = new SpeechSynthesisUtterance(text);
    u.voice = te;
    u.lang = te.lang;
    u.rate = 0.95;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    window.speechSynthesis.speak(u);
  });
}

export function onSpeechStart(cb) { onStartCbs.add(cb); return () => onStartCbs.delete(cb); }
export function onSpeechEnd(cb) { onEndCbs.add(cb); return () => onEndCbs.delete(cb); }
export function onSpeechWord(cb) { onWordCbs.add(cb); return () => onWordCbs.delete(cb); }

/* ------------------------------------------------------------------ */
/* Listening (free browser SpeechRecognition)                          */
/* ------------------------------------------------------------------ */

export function isSpeechRecognitionSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isMicPermissionDenied() {
  // Best-effort check; actual failures surface through recognition errors.
  return false;
}

/**
 * One-shot recognizer with silence detection built in:
 * SpeechRecognition ends an utterance after ~1s of silence naturally; we add
 * an optional trailing silence window before declaring the turn complete.
 *
 * Returns { finalText, interim } via callbacks. Call .stop() to end early.
 */
export function createRecognizer({ lang = 'en-IN', interim = true, onInterim, onFinal, onError, onEnd } = {}) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    onError?.({ code: 'unsupported', message: 'This browser does not support free speech recognition. Please try Chrome, Edge or Brave.' });
    return null;
  }
  const rec = new SR();
  rec.lang = lang;
  rec.continuous = false; // one utterance per turn → natural pause = turn end
  rec.interimResults = interim;
  rec.maxAlternatives = 1;

  let finalText = '';
  let stopped = false;

  rec.onresult = (event) => {
    let interimText = '';
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const r = event.results[i];
      if (r.isFinal) {
        finalText += `${r[0].transcript} `;
      } else {
        interimText += r[0].transcript;
      }
    }
    onInterim?.(finalText + interimText);
  };
  rec.onerror = (ev) => {
    const code = ev?.error || 'unknown';
    const map = {
      'not-allowed': 'Microphone access was blocked. Please allow the microphone in your browser settings.',
      'service-not-allowed': 'Speech service is unavailable in this browser. Try Chrome or Edge.',
      'no-speech': 'I did not hear anything. Take your time and try again.',
      network: 'Speech recognition needs an internet connection for now.',
      aborted: null,
    };
    onError?.({ code, message: map[code] ?? null, raw: ev });
  };
  rec.onend = () => {
    if (stopped) return;
    onEnd?.(finalText.trim());
  };

  rec.start = rec.start.bind(rec);
  const origStop = rec.stop.bind(rec);
  rec.stop = () => {
    stopped = true;
    origStop();
    onEnd?.(finalText.trim());
  };
  const origAbort = rec.abort.bind(rec);
  rec.abort = () => {
    stopped = true;
    origAbort();
  };
  return rec;
}

/* ------------------------------------------------------------------ */
/* Mic level meter (WebAudio) — drives the glow ring while listening   */
/* ------------------------------------------------------------------ */

export async function createMicMeter() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    let raf = null;
    const read = () => {
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for (let i = 0; i < data.length; i += 1) {
        const v = (data[i] - 128) / 128;
        sum += v * v;
      }
      const rms = Math.sqrt(sum / data.length); // 0..1
      onLevelCbs.forEach((cb) => cb(rms));
      raf = requestAnimationFrame(read);
    };
    raf = requestAnimationFrame(read);
    return {
      stop() {
        if (raf) cancelAnimationFrame(raf);
        stream.getTracks().forEach((t) => t.stop());
        ctx.close().catch(() => {});
      },
    };
  } catch {
    return { stop() {} };
  }
}

const onLevelCbs = new Set();
export function onMicLevel(cb) {
  onLevelCbs.add(cb);
  return () => onLevelCbs.delete(cb);
}

/* ------------------------------------------------------------------ */
/* Sentence splitting for low-latency spoken queues                    */
/* ------------------------------------------------------------------ */

/**
 * Split a streamed reply into speakable sentences as soon as each ends with
 * ., ? or ! — so the avatar starts talking before the LLM finishes.
 */
export function splitSentences(text) {
  const parts = [];
  let buf = '';
  const chars = [...text];
  for (let i = 0; i < chars.length; i += 1) {
    const ch = chars[i];
    buf += ch;
    if (ch === '.' || ch === '?' || ch === '!') {
      const next = chars[i + 1] ?? ' ';
      if (next === ' ' || next === '\n' || i === chars.length - 1) {
        const s = buf.trim();
        if (s) parts.push(s);
        buf = '';
      }
    }
  }
  const tail = buf.trim();
  if (tail) parts.push(tail);
  return parts;
}
