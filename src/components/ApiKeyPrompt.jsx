import { useState, useEffect } from 'react';
import { X, AlertCircle, Check, Settings } from 'lucide-react';
import { getApiConfig, PRESETS } from '../services/ai.js';

export default function ApiKeyPrompt({ onClose }) {
  const [baseUrl, setBaseUrl] = useState('');
  const [model, setModel] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [showPresetMenu, setShowPresetMenu] = useState(false);

  useEffect(() => {
    const config = getApiConfig();
    // Only prefill if there's no API key saved
    if (!config.apiKey) {
      // Default to first preset
      if (PRESETS.length > 0) {
        const defaultPreset = PRESETS[0];
        setSelectedPreset(defaultPreset);
        setBaseUrl(defaultPreset.baseUrl);
        setModel(defaultPreset.model);
      }
    }
  }, []);

  const handlePresetSelect = (preset) => {
    setSelectedPreset(preset);
    setBaseUrl(preset.baseUrl);
    setModel(preset.model);
  };

  const handleSave = () => {
    const { saveApiConfig } = require('../services/ai.js');
    saveApiConfig({ baseUrl, model, apiKey });
    localStorage.setItem('vani.api-prompt-seen', 'true');
    onClose();
  };

  const handleSkip = () => {
    localStorage.setItem('vani.api-prompt-seen', 'true');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold text-slate-800">Welcome to Vāṇī!</h3>
          <button 
            onClick={handleSkip}
            className="p-1 rounded-full hover:bg-slate-100"
            aria-label="Skip setup"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-4 space-y-4">
          <p className="text-slate-600 text-sm">
            To enable AI-powered English practice with voice interaction, please configure your API.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-700">
              <strong>Privacy:</strong> Your API key is stored locally in your browser only.
              It is never sent to any server or shared with third parties.
            </p>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700 mb-2">Quick Presets</label>
            <button
              onClick={() => setShowPresetMenu(!showPresetMenu)}
              className="w-full text-left px-3 py-2 bg-slate-50 rounded-lg border border-slate-300 hover:bg-slate-100 text-sm"
            >
              {selectedPreset ? selectedPreset.label : 'Select a preset...'}
            </button>
            
            {showPresetMenu && (
              <div className="mt-2 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => handlePresetSelect(preset)}
                    className={`w-full text-left px-3 py-2 text-sm border-b last:border-b-0 hover:bg-slate-50 ${
                      selectedPreset?.id === preset.id ? 'bg-indigo-50' : ''
                    }`}
                  >
                    <div className="font-medium">{preset.label}</div>
                    <div className="text-xs text-slate-500">{preset.sub}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Base URL</label>
            <input
              type="url"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://api.example.com/v1"
              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Model</label>
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="e.g., gpt-4o-mini, auto, llama-3.1"
              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">API Key (optional)</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your API key (optional for some providers)"
              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="text-xs text-slate-500">
            You can also access AI Settings via the gear icon in the header anytime.
          </div>
        </div>

        <div className="flex gap-2 p-4 border-t">
          <button
            onClick={handleSkip}
            className="flex-1 px-3 py-2 text-sm text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-100"
          >
            Skip for now (use offline mode)
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-3 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-1"
          >
            <Settings size={16} />
            Configure API
          </button>
        </div>
      </div>
    </div>
  );
}