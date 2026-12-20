import { useState, useEffect } from 'react';
import { Settings } from 'lucide-react';
import SpeakTab from './components/SpeakTab.jsx';
import LessonsTab from './components/LessonsTab.jsx';
import AISettingsModal from './components/AISettingsModal.jsx';
import Avatar from './components/Avatar.jsx';
import TeluguHelperToggle from './components/TeluguHelperToggle.jsx';
import ApiKeyPrompt from './components/ApiKeyPrompt.jsx';

function App() {
  const [activeTab, setActiveTab] = useState('speak');
  const [showSettings, setShowSettings] = useState(false);
  const [teluguHelper, setTeluguHelper] = useState(true);
  const [placed, setPlaced] = useState(false);
  const [showApiKeyPrompt, setShowApiKeyPrompt] = useState(false);

  // Show placement test for lessons tab initially
  const [showPlacementTest, setShowPlacementTest] = useState(false);
  const [completedLessons, setCompletedLessons] = useState([]);

  // Load settings from localStorage
  useEffect(() => {
    const savedHelper = localStorage.getItem('vani.telugu-helper');
    if (savedHelper !== null) {
      setTeluguHelper(savedHelper === 'true');
    }
    const savedCompleted = localStorage.getItem('vani.completed-lessons');
    if (savedCompleted) {
      setCompletedLessons(JSON.parse(savedCompleted));
    }
    // Check if API key prompt has been shown
    const apiKeyPromptSeen = localStorage.getItem('vani.api-prompt-seen');
    if (!apiKeyPromptSeen) {
      setShowApiKeyPrompt(true);
    }
  }, []);

  const handlePlacementComplete = (result) => {
    setPlaced(true);
    setShowPlacementTest(false);
  };

  const handleLessonComplete = () => {
    const newCompleted = [...completedLessons];
    // Mark completed in localStorage
    localStorage.setItem('vani.completed-lessons', JSON.stringify(newCompleted));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header with Telugu Helper toggle and Settings */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar size="sm" state="idle" />
            <h1 className="text-xl font-bold text-indigo-600">Vāṇī</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <TeluguHelperToggle 
              enabled={teluguHelper} 
              onChange={setTeluguHelper} 
            />
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 rounded-lg hover:bg-slate-200 transition-colors"
              aria-label="AI Settings"
            >
              <Settings size={20} className="text-slate-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 pb-24">
        {activeTab === 'speak' && (
          <SpeakTab 
            teluguHelper={teluguHelper}
          />
        )}
        
        {activeTab === 'lessons' && (
          <LessonsTab 
            showPlacementTest={showPlacementTest || !placed}
            onPlacementComplete={handlePlacementComplete}
            completedLessons={completedLessons}
            onLessonComplete={handleLessonComplete}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-2">
          <div className="flex items-center justify-around">
            <button
              onClick={() => setActiveTab('speak')}
              className={`flex-1 py-2 px-3 rounded-lg transition-colors font-medium ${
                activeTab === 'speak'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Speak
            </button>
            <button
              onClick={() => {
                setActiveTab('lessons');
                if (!placed) setShowPlacementTest(true);
              }}
              className={`flex-1 py-2 px-3 rounded-lg transition-colors font-medium ${
                activeTab === 'lessons'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Lessons
            </button>
          </div>
        </div>
      </nav>

      {/* AI Settings Modal */}
      {showSettings && (
        <AISettingsModal onClose={() => setShowSettings(false)} />
      )}
      
      {/* API Key Prompt (shown on first visit) */}
      {showApiKeyPrompt && (
        <ApiKeyPrompt onClose={() => setShowApiKeyPrompt(false)} />
      )}
    </div>
  );
}

export default App;