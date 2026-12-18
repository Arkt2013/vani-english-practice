import { useState, useEffect } from 'react';
import { X, AlertCircle, Check } from 'lucide-react';
import { testConnection, getApiConfig, saveApiConfig, clearSavedKey, PRESETS } from '../services/ai.js';

export default function AISettingsModal({ onClose }) {
  const [baseUrl, setBaseUrl] = useState('');
  const [model, setModel] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const config = getApiConfig();
    setBaseUrl(config.baseUrl || '');
    setModel(config.model || 'gpt-4o-mini');
    const savedKey = localStorage.getItem('vani.api.key');
    setApiKey(savedKey || '');
  }, []);

  const handlePreset = (preset) => {
    setBaseUrl(preset.baseUrl);
    setModel(preset.model);
  };

  const handleSave = () => {
    saveApiConfig({ baseUrl, model, apiKey });
    setMessage({ type: 'success', text: 'Settings saved successfully!' });
    setTimeout(() => setMessage(null), 2000);
  };

  const handleClear = () => {
    clearSavedKey();
    setBaseUrl('');
    setModel('');
    setApiKey('');
    setMessage({ type: 'info', text: 'Settings cleared. Using offline mock mode.' });
  };

  const handleTest = async () => {
    setIsLoading(true);
    setMessage(null);
    try {
      await testConnection();
      setMessage({ type: 'success', text: 'Connection successful!' });
    } catch (e) {
      setMessage({ type: 'error', text: e.message || 'Connection failed' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">AI Settings</h3>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-4 space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2">Quick Presets</label>
            <div className="space-y-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handlePreset(preset)}
                  className="w-full text-left px-3 py-2 bg-slate-50 rounded-lg hover:bg-slate-100 text-sm"
                >
                  <div className="font-medium">{preset.label}</div>
                  <div className="text-xs text-slate-500">{preset.sub}</div>
                </button>
              ))}
            </div>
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
            <label className="text-sm font-medium text-slate-700">API Key</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your API key"
              className="mt-1 w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <p className="text-xs text-slate-500 mt-1">Stored in localStorage only</p>
          </div>

          {message && (
            <div className={`p-3 rounded-lg flex items-center gap-2 ${
              message.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 
              message.type === 'error' ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-700'
            }`}>
              {message.type === 'success' ? <Check size={16} /> : <AlertCircle size={16} />}
              <span className="text-sm">{message.text}</span>
            </div>
          )}

          <div className="text-xs text-slate-500 bg-slate-50 p-3 rounded-lg">
            <strong>Privacy:</strong> Your API key is stored locally in your browser only.
            It is never sent to any server or shared with third parties.
          </div>
        </div>

        <div className="flex gap-2 p-4 border-t">
          <button
            onClick={handleClear}
            className="flex-1 px-3 py-2 text-sm text-slate-600 border border-slate-300 rounded-lg hover:bg-slate-100"
            disabled={isLoading}
          >
            Clear Saved Key
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-3 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            disabled={isLoading}
          >
            Save
          </button>
        </div>
        
        <div className="p-4 border-t">
          <button
            onClick={handleTest}
            disabled={isLoading || !baseUrl}
            className="w-full px-3 py-2 text-sm bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50"
          >
            {isLoading ? 'Testing...' : 'Test Connection'}
          </button>
        </div>
      </div>
    </div>
  );
}
