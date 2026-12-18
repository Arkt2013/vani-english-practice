/**
 * ai.js — Free, BYO-API OpenAI-compatible chat client.
 *
 * - Reads the user's API Base URL / Model / Key from localStorage first
 *   (saved through the in-app AI Settings modal).
 * - Falls back to local-only dev env vars when running locally:
 *   VITE_FREELLMAPI_BASE_URL, VITE_FREELLMAPI_MODEL, VITE_FREELLMAPI_API_KEY
 * - Never embeds any key in the bundle; .env is gitignored.
 * - Streams from ${BASE_URL}/chat/completions with `stream: true`.
 * - Auto-retries with backoff on 429 (free-tier rate limits).
 * - Falls back to a built-in offline mock so the app is always usable.
 */

const LS_KEY_BASE = 'vani.api.baseUrl';
const LS_KEY_MODEL = 'vani.api.model';
const LS_KEY_APIKEY = 'vani.api.key';
const LS_KEY_MOCK = 'vani.api.mockMode';

export const DEFAULT_BASE_URL = 'http://localhost:3001/v1';
export const DEFAULT_MODEL = 'auto:fast';

/** Quick presets users can one-click inside the AI Settings modal. */
export const PRESETS = [
  {
    id: 'freellmapi-router',
    label: 'FreeLLMAPI Router',
    sub: 'localhost:3001',
    baseUrl: 'http://localhost:3001/v1',
    model: 'auto:fast',
  },
  {
    id: 'freellmapi-desktop',
    label: 'FreeLLMAPI Desktop',
    sub: '127.0.0.1',
    baseUrl: 'http://127.0.0.1/v1',
    model: 'auto:fast',
  },
  {
    id: 'freellmapi-desktop-port',
    label: 'FreeLLMAPI Desktop :3000',
    sub: '127.0.0.1:3000',
    baseUrl: 'http://127.0.0.1:3000/v1',
    model: 'auto:fast',
  },
];

export function getApiConfig() {
  const ls = (k) => {
    try {
      return localStorage.getItem(k) || '';
    } catch {
      return '';
    }
  };
  const baseUrl = ls(LS_KEY_BASE) || (import.meta.env.VITE_FREELLMAPI_BASE_URL ?? '');
  const model = ls(LS_KEY_MODEL) || (import.meta.env.VITE_FREELLMAPI_MODEL ?? '');
  const apiKey = ls(LS_KEY_APIKEY) || (import.meta.env.VITE_FREELLMAPI_API_KEY ?? '');
  const mockPref = ls(LS_KEY_MOCK) === 'true';
  const hasKey = Boolean(apiKey && apiKey.trim());
  return {
    baseUrl: baseUrl.trim(),
    model: model.trim() || DEFAULT_MODEL,
    apiKey: apiKey.trim(),
    // Explicit mock toggle wins; otherwise mock when no key is configured.
    isMock: mockPref || !hasKey,
    hasKey,
  };
}

export function saveApiConfig({ baseUrl, model, apiKey, mockMode }) {
  try {
    if (baseUrl !== undefined) localStorage.setItem(LS_KEY_BASE, baseUrl.trim());
    if (model !== undefined) localStorage.setItem(LS_KEY_MODEL, model.trim());
    if (apiKey !== undefined) {
      if (apiKey.trim()) localStorage.setItem(LS_KEY_APIKEY, apiKey.trim());
      else localStorage.removeItem(LS_KEY_APIKEY);
    }
    if (mockMode !== undefined) localStorage.setItem(LS_KEY_MOCK, String(Boolean(mockMode)));
    else localStorage.removeItem(LS_KEY_MOCK);
  } catch {
    /* storage unavailable (private mode) — stay in mock */
  }
}

export function clearSavedKey() {
  try {
    localStorage.removeItem(LS_KEY_APIKEY);
  } catch {
    /* noop */
  }
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function friendlyError(status, url) {
  if (status === 429) {
    return 'The free AI endpoint is rate limiting right now. I will retry in a moment.';
  }
  if (status === 401 || status === 403) {
    return 'The AI endpoint rejected the saved key. Please check it in AI Settings.';
  }
  if (status === 404) {
    return 'The AI endpoint or model was not found. Please check the Base URL and Model in AI Settings.';
  }
  return `The AI endpoint answered with an error (${status}). Trying to continue anyway.`;
}

function classifyFetchError(err) {
  const msg = String(err?.message || err || '');
  if (/Failed to fetch|NetworkError|Load failed|CORS/i.test(msg)) {
    return 'I could not reach your AI endpoint. Check that it is running and allows this page, or I will happily chat offline.';
  }
  return 'Something went wrong reaching the AI. I will keep talking with you offline.';
}

/* ------------------------------------------------------------------ */
/* Streaming chat (SSE, OpenAI-compatible)                             */
/* ------------------------------------------------------------------ */

const MAX_429_RETRIES = 2;

/**
 * Streams an assistant reply. Calls onDelta with text chunks as they arrive.
 * Returns the full text. Throws a friendly Error subclass on failure.
 */
export async function streamChat({ messages, temperature = 0.8, maxTokens = 220, signal, onDelta }) {
  const cfg = getApiConfig();

  if (cfg.isMock) {
    return mockStream(messages, onDelta, signal);
  }

  const url = `${cfg.baseUrl.replace(/\/+$/, '')}/chat/completions`;

  let attempt = 0;
  // eslint-disable-next-line no-constant-condition
  while (true) {
    let res;
    try {
      res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${cfg.apiKey}`,
        },
        body: JSON.stringify({
          model: cfg.model,
          messages,
          stream: true,
          temperature,
          max_tokens: maxTokens,
        }),
        signal,
      });
    } catch (err) {
      if (signal?.aborted) throw err;
      throw new AiError(classifyFetchError(err), { kind: 'network' });
    }

    if (res.status === 429 && attempt < MAX_429_RETRIES) {
      attempt += 1;
      const waitMs = 1200 * attempt;
      await sleep(waitMs);
      continue;
    }

    if (!res.ok) {
      let detail = '';
      try {
        detail = (await res.text()).slice(0, 300);
      } catch {
        /* ignore */
      }
      throw new AiError(friendlyError(res.status, url), { kind: 'http', status: res.status, detail });
    }

    // Stream SSE chunks.
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let full = '';

    try {
      // eslint-disable-next-line no-constant-condition
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data:')) continue;
          const data = trimmed.slice(5).trim();
          if (data === '[DONE]') continue;
          try {
            const json = JSON.parse(data);
            const delta =
              json?.choices?.[0]?.delta?.content ??
              json?.choices?.[0]?.message?.content ??
              '';
            if (delta) {
              full += delta;
              onDelta?.(delta, full);
            }
          } catch {
            /* partial JSON — ignore */
          }
        }
      }
    } catch (err) {
      if (signal?.aborted) throw err;
      // Some proxies cut streams early — use what we have.
      if (!full) throw new AiError(classifyFetchError(err), { kind: 'stream' });
    }

    if (!full.trim()) {
      throw new AiError('The AI answered with an empty response. Let me try again or answer offline.', {
        kind: 'empty',
      });
    }
    return full;
  }
}

export class AiError extends Error {
  constructor(message, meta = {}) {
    super(message);
    this.name = 'AiError';
    this.meta = meta;
  }
}

/**
 * Test the saved connection with a tiny non-streamed request.
 * Returns { ok, message, latencyMs, model }.
 */
export async function testConnection() {
  const cfg = getApiConfig();
  if (cfg.isMock) {
    return { ok: true, message: 'Mock mode is on — the app works fully offline.', latencyMs: 0, model: 'mock' };
  }
  const started = performance.now();
  try {
    const res = await fetch(`${cfg.baseUrl.replace(/\/+$/, '')}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${cfg.apiKey}` },
      body: JSON.stringify({
        model: cfg.model,
        messages: [{ role: 'user', content: 'Reply with the single word: OK' }],
        max_tokens: 5,
        temperature: 0,
      }),
    });
    const latencyMs = Math.round(performance.now() - started);
    if (!res.ok) {
      return { ok: false, message: friendlyError(res.status), latencyMs, model: cfg.model };
    }
    const json = await res.json().catch(() => null);
    const text = json?.choices?.[0]?.message?.content ?? '';
    return { ok: true, message: `Connected! Model "${cfg.model}" replied in ${latencyMs} ms.`, latencyMs, model: cfg.model, sample: text.trim().slice(0, 60) };
  } catch (err) {
    return { ok: false, message: classifyFetchError(err), latencyMs: Math.round(performance.now() - started), model: cfg.model };
  }
}

/* ------------------------------------------------------------------ */
/* Offline mock brain — zero API cost, always available                */
/* ------------------------------------------------------------------ */

function mockStream(messages, onDelta, signal) {
  const lastUser = [...(messages || [])].reverse().find((m) => m.role === 'user');
  const text = mockReply(lastUser?.content || '', messages);
  return typeOut(text, onDelta, signal);
}

async function typeOut(text, onDelta, signal) {
  let full = '';
  const tokens = text.match(/\S+\s*/g) ?? [text];
  for (const t of tokens) {
    if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
    await sleep(45 + Math.random() * 40);
    full += t;
    onDelta?.(t, full);
  }
  return full;
}

const OPENERS = [
  'That is a lovely thing to share.',
  'I see. That sounds interesting.',
  'Nice! Thank you for telling me.',
  'Oh really? That is great to hear.',
];

const QUESTIONS = [
  'Can you tell me one more detail about it?',
  'What happened next, would you like to share?',
  'How did that make you feel?',
  'What do you usually enjoy about it?',
  'Could you describe it in your own words a little more?',
];

function mockReply(userText) {
  const u = (userText || '').toLowerCase();
  const open = OPENERS[Math.floor(Math.random() * OPENERS.length)];
  const q = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)];

  if (/^(hi|hello|hey|namaste|namaskaram)\b/.test(u)) {
    return 'Hello! It is so nice to meet you. I am Vani, your English speaking partner. How is your day going so far?';
  }
  if (/how are you/.test(u)) {
    return 'I am doing very well, thank you for asking. What about you? How are you feeling today?';
  }
  if (/my name is|i am |na peru/.test(u)) {
    return `It is wonderful to meet you! That is a beautiful name. So tell me, what do you enjoy doing in your free time?`;
  }
  if (/food|lunch|dinner|breakfast|biryani|rice/.test(u)) {
    return 'That sounds tasty! Food always brings people together. What is your favorite dish to eat at home?';
  }
  if (/work|office|job|study|college|school/.test(u)) {
    return 'That sounds like a busy day. It takes courage to practice English alongside work or studies. What part of your day do you enjoy the most?';
  }
  if (!u.trim()) {
    return 'I am listening whenever you are ready. Take your time, and speak in English as much as you can.';
  }
  return `${open} ${q}`;
}

/* ------------------------------------------------------------------ */
/* System prompts (spoken coaching personality)                        */
/* ------------------------------------------------------------------ */

export function buildSystemPrompt({ scenario, teluguHelper, hintedPhrases } = {}) {
  const lines = [
    'You are Vani, a warm, patient English speaking partner for a native Telugu speaker learning English in India.',
    'RULES FOR SPOKEN STYLE:',
    '- Reply ONLY in short, natural spoken English: 1 to 3 conversational sentences. Never more.',
    '- No markdown, no bullet lists, no emojis, no stage directions, no quotation marks around your reply.',
    '- Sound like a friendly real person talking face to face.',
    '- Gently model correct grammar naturally inside your reply when the learner makes a big mistake (recast it smoothly, do not lecture).',
    '- You MUST end every reply with one short relevant follow-up question to keep the conversation going.',
    '- Keep vocabulary simple and clear. Speak slowly and kindly.',
  ];
  if (teluguHelper) {
    lines.push(
      '- When the learner seems confused or asks in Telugu, you may add ONE very short simple Telugu sentence after your English sentence, like "(అంటే... )" to help them. Keep it minimal.'
    );
  }
  if (hintedPhrases) {
    lines.push(`- The learner just asked for a hint. Offer 2 short example sentences they could say out loud right now, separated by "or". Keep it under 25 words total.`);
  }
  if (scenario) {
    lines.push(`SCENARIO: ${scenario.name}. ${scenario.description}`);
    lines.push(`Stay inside this scenario. Ask questions related to it.`);
  }
  return lines.join('\n');
}

export const SCENARIOS = [
  {
    id: 'casual',
    name: 'Casual Chat',
    te: 'సాధారణ సంభాషణ',
    icon: 'MessageCircle',
    description: 'A relaxed friendly chat about daily life, weather, family and hobbies.',
    greeting: 'Hello! So nice to hear you. I am Vani, your English speaking friend. How is your day going so far?',
  },
  {
    id: 'friends',
    name: 'Talking with Friends',
    te: 'స్నేహితులతో మాట్లాడటం',
    icon: 'Users',
    description: 'Practice the relaxed English you use when chatting with close friends.',
    greeting: 'Hey there! Great to catch up with you. What have you been up to this week?',
  },
  {
    id: 'ordering',
    name: 'Ordering Items',
    te: 'వస్తువులు ఆర్డర్ చేయడం',
    icon: 'ShoppingCart',
    description: 'Order food at a restaurant or items at a shop, politely and clearly.',
    greeting: 'Welcome in! What can I get for you today? Take your time and tell me what you would like.',
  },
  {
    id: 'directions',
    name: 'Asking for Directions',
    te: 'దారి అడగడం',
    icon: 'MapPin',
    description: 'Ask for and give directions on the road, at the bus stop or in town.',
    greeting: 'Hi! You look like you need some help finding a place. Where are you trying to go?',
  },
  {
    id: 'interview',
    name: 'Job Interview',
    te: 'ఉద్యోగ ఇంటర్వ్యూ',
    icon: 'Briefcase',
    description: 'Practice answering common interview questions with calm confidence.',
    greeting: 'Hello, thank you for coming in today. Please have a seat. Could you start by telling me a little about yourself?',
  },
  {
    id: 'free',
    name: 'Free Talk',
    te: 'స్వేచ్ఛా సంభాషణ',
    icon: 'Sparkles',
    description: 'Talk about anything you like — movies, cricket, dreams, anything at all.',
    greeting: 'I am all ears! We can talk about anything you enjoy. What is on your mind today?',
  },
];
