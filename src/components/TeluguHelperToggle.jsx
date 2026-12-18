import { useState, useEffect } from 'react';
import { Sun } from 'lucide-react';

export default function TeluguHelperToggle({ enabled, onChange }) {
  const [checked, setChecked] = useState(enabled);

  useEffect(() => {
    setChecked(enabled);
  }, [enabled]);

  const handleChange = () => {
    const newValue = !checked;
    localStorage.setItem('vani.telugu-helper', newValue.toString());
    setChecked(newValue);
    onChange(newValue);
  };

  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <span className="text-slate-600 text-sm">తెలుగు</span>
      <div className="relative inline-block w-10 h-5">
        <input
          type="checkbox"
          checked={checked}
          onChange={handleChange}
          className="sr-only"
        />
        <div 
          className={`w-10 h-5 rounded-full transition-colors ${
            checked ? 'bg-amber-500' : 'bg-slate-300'
          }`}
        >
          <div 
            className={`bg-white w-4 h-4 rounded-full transition-transform duration-300 ${
              checked ? 'translate-x-5' : 'translate-x-1'
            }`}
          />
        </div>
      </div>
      <Sun size={16} className={`${checked ? 'text-amber-500' : 'text-slate-400'}`} />
    </label>
  );
}