import { useState, useEffect, useRef } from 'react';
import { Mic, Brain, Volume2, HelpCircle, User, Send, ChevronDown } from 'lucide-react';
import { SCENARIOS, streamChat, buildSystemPrompt } from '../services/ai.js';
import { speak, cancelSpeak, createRecognizer, createMicMeter, getVoiceSettings } from '../services/voice.js';
import { cn } from '../utils/cn.js';
import Avatar from './Avatar.jsx';

export default function SpeakTab({ teluguHelper }) {
  const [state, setState] = useState('idle'); // idle, listening, thinking, speaking
  const [scenario, setScenario] = useState('casual');
  const [currentText, setCurrentText] = useState('');
  const [captions, setCaptions] = useState([]);
  const [voiceSettings, setVoiceSettings] = useState(null);
  const [showVoiceMenu, setShowVoiceMenu] = useState(false);
  
  const recognizerRef = useRef(null);
  const micMeterRef = useRef(null);
  const micLevelRef = useRef(0);
  const lastUtteranceTimeRef = useRef(0);
  const conversationRef = useRef([]);
  const silenceTimerRef = useRef(null);

  // Load voice settings
  useEffect(() => {
    const settings = getVoiceSettings();
    setVoiceSettings(settings);
  }, []);

  // Initialize speech recognition
  useEffect(() => {
    if (!window.SpeechRecognition && !window.webkitSpeechRecognition) {
      console.warn('SpeechRecognition not supported in this browser');
      return;
    }

    try {
      recognizerRef.current = createRecognizer({
        onResult: (transcript) => {
          setCurrentText(transcript);
          lastUtteranceTimeRef.current = Date.now();
          
          // Auto-listen after ~1.5s of silence (turn end)
          if (silenceTimerRef.current) {
            clearTimeout(silenceTimerRef.current);
          }
          silenceTimerRef.current = setTimeout(() => {
            handleTurnEnd(transcript);
          }, 1500);
        },
        onError: (err) => {
          console.error('Speech recognition error:', err);
          setState('idle');
        }
      });

      micMeterRef.current = createMicMeter({
        onLevel: (level) => {
          micLevelRef.current = level;
        }
      });
    } catch (e) {
      console.error('Failed to initialize speech:', e);
    }

    return () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      cancelSpeak();
    };
  }, []);

  const handleTurnEnd = async (transcript) => {
    if (!transcript.trim()) return;
    
    setState('thinking');
    conversationRef.current.push({ role: 'user', content: transcript });

    const scenarioData = SCENARIOS.find(s => s.id === scenario);
    const systemPrompt = buildSystemPrompt({
      scenario,
      teluguHelper,
      hintedPhrases: scenarioData?.hintedPhrases
    });

    try {
      const response = await streamChat({
        messages: [{ role: 'system', content: systemPrompt }, ...conversationRef.current],
        temperature: 0.7,
        maxTokens: 200,
        onDelta: (delta) => {
          setCurrentText(prev => prev + delta);
        },
        onDone: (fullResponse) => {
          conversationRef.current.push({ role: 'assistant', content: fullResponse });
          setCurrentText('');
          setCaptions(prev => [...prev.slice(-9), fullResponse]);
          setState('idle');
          speak(fullResponse, voiceSettings);
        }
      });
    } catch (e) {
      console.error('AI error:', e);
      setState('idle');
    }
  };

  const handleStartListening = () => {
    if (state !== 'idle') {
      cancelSpeak();
    }
    setState('listening');
    setCurrentText('');
    recognizerRef.current?.start();
    micMeterRef.current?.start();
  };

  const handleStopListening = () => {
    recognizerRef.current?.stop();
    micMeterRef.current?.stop();
  };

  const handleExplainInTelugu = () => {
    // Add a request for Telugu explanation
    const scenarioData = SCENARIOS.find(s => s.id === scenario);
    if (scenarioData) {
      alert(`In Telugu: ${scenarioData.te || 'తెలుగులో వివరణ'}`);
    }
  };

  const handleGiveHint = () => {
    const scenarioData = SCENARIOS.find(s => s.id === scenario);
    if (scenarioData?.hint) {
      alert(`Hint: ${scenarioData.hint}`);
    }
  };

  const toggleVoices = () => {
    setShowVoiceMenu(!showVoiceMenu);
  };

  return (
    <div className="px-4 pb-24">
      {/* Scenario Selector */}
      <div className="mb-6">
        <label className="text-sm font-medium text-slate-700 mb-2 block">Scenario</label>
        <div className="relative">
          <select
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 appearance-none"
          >
            {SCENARIOS.map(s => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* Avatar Display */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          <Avatar state={state} micLevel={micLevelRef.current} />
          
          {/* State Indicator */}
          {state === 'listening' && (
            <div className="absolute -top-2 -right-2 w-3 h-3 bg-green-500 rounded-full animate-pulse" />
          )}
          {state === 'thinking' && (
            <div className="absolute -top-2 -right-2 w-3 h-3 bg-amber-500 rounded-full animate-pulse" />
          )}
          {state === 'speaking' && (
            <div className="absolute -top-2 -right-2 w-3 h-3 bg-indigo-500 rounded-full animate-pulse" />
          )}
        </div>
      </div>

      {/* Voice Controls */}
      <div className="flex gap-2 mb-6">
        {!showVoiceMenu ? (
          <button
            onClick={toggleVoices}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50"
          >
            <Volume2 size={18} />
            <span>Voice Settings</span>
          </button>
        ) : (
          <div className="flex-1 space-y-2">
            {voiceSettings && (
              <div className="text-xs text-slate-500">
                Rate: {voiceSettings.rate} | Pitch: {voiceSettings.pitch}
              </div>
            )}
            <button
              onClick={toggleVoices}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 text-sm"
            >
              Close
            </button>
          </div>
        )}
        
        {teluguHelper && (
          <button
            onClick={handleExplainInTelugu}
            className="px-3 py-2 border border-emerald-300 rounded-lg hover:bg-emerald-50 flex items-center gap-1 text-emerald-700"
          >
            <User size={16} />
            <span className="text-xs">Telugu</span>
          </button>
        )}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        <button
          onClick={state === 'listening' ? handleStopListening : handleStartListening}
          className={cn(
            "flex items-center justify-center gap-2 px-4 py-3 border border-slate-300 rounded-lg transition-all",
            state === 'listening' 
              ? 'bg-green-50 border-green-500 text-green-700' 
              : 'bg-white hover:bg-slate-50'
          )}
        >
          <Mic size={18} />
          <span className="text-sm">{state === 'listening' ? 'Stop' : 'Listen'}</span>
        </button>
        
        <button
          onClick={handleGiveHint}
          className="flex items-center justify-center gap-2 px-4 py-3 border border-amber-300 rounded-lg hover:bg-amber-50"
        >
          <HelpCircle size={18} className="text-amber-600" />
          <span className="text-sm text-amber-700">Hint</span>
        </button>
        
        <button
          onClick={() => {
            // Reset conversation for new turn
            conversationRef.current = [];
            setCurrentText('');
            setCaptions([]);
          }}
          className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-300 rounded-lg hover:bg-slate-50"
        >
          <Send size={18} />
          <span className="text-sm">New</span>
        </button>
      </div>

      {/* Current Transcript / Response */}
      {currentText && (
        <div className="mb-4">
          <div className="bg-white border border-slate-200 rounded-lg p-3">
            <p className="text-slate-800">{currentText}</p>
          </div>
        </div>
      )}

      {/* Captions */}
      {captions.length > 0 && (
        <div className="space-y-2">
          {captions.map((cap, i) => (
            <div 
              key={i} 
              className="bg-emerald-50 border border-emerald-100 rounded-lg p-2 text-sm"
            >
              <p className="text-emerald-800">{cap}</p>
            </div>
          ))}
        </div>
      )}

      {/* Instructions */}
      {!currentText && captions.length === 0 && (
        <div className="text-center py-8 text-slate-500">
          <Brain size={32} className="mx-auto mb-2" />
          <p className="text-sm">Tap Listen and speak naturally</p>
          <p className="text-xs mt-1">The avatar will respond after you finish speaking</p>
        </div>
      )}
    </div>
  );
}