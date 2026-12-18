import { useState, useEffect } from 'react';
import { ChevronLeft, Check, Award, HelpCircle, User, Send, Volume2, Play } from 'lucide-react';
import { CHAPTERS, getAllLessons, getLesson, getChapterProgress } from '../data/lessons.js';
import { PLACEMENT_QUESTIONS, getLessonFromScore, generateAdaptiveTest } from '../data/placement.js';
import { speak } from '../services/voice.js';
import { cn } from '../utils/cn.js';

export default function LessonsTab({ 
  showPlacementTest, 
  onPlacementComplete,
  completedLessons,
  onLessonComplete 
}) {
  const [placementAnswers, setPlacementAnswers] = useState([]);
  const [placementIndex, setPlacementIndex] = useState(0);
  const [placementScore, setPlacementScore] = useState(0);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [showLesson, setShowLesson] = useState(false);
  const [practiceAnswer, setPracticeAnswer] = useState('');
  const [practiceSelected, setPracticeSelected] = useState(null);

  // Generate placement test on mount
  useEffect(() => {
    if (showPlacementTest && placementAnswers.length === 0) {
      setPlacementAnswers([]);
      setPlacementIndex(0);
    }
  }, [showPlacementTest]);

  const handlePlacementAnswer = (answer) => {
    const question = PLACEMENT_QUESTIONS[placementIndex];
    const isCorrect = answer === question.answer;
    const newScore = placementScore + (isCorrect ? 1 : 0);
    const newAnswers = [...placementAnswers, { questionId: question.id, correct: isCorrect }];
    
    setPlacementAnswers(newAnswers);
    setPlacementScore(newScore);

    if (placementIndex < PLACEMENT_QUESTIONS.length - 1) {
      setPlacementIndex(placementIndex + 1);
    } else {
      const result = getLessonFromScore(newScore);
      onPlacementComplete(result);
    }
  };

  const handleSkipTest = (chapterId) => {
    onPlacementComplete({ chapterId, lessonId: `${chapterId}-l1`, level: 'beginner' });
  };

  const handleLessonSelect = (lesson) => {
    setSelectedLesson(lesson);
    setShowLesson(true);
  };

  const handlePracticeAnswer = (lesson, answer) => {
    const currentPractice = lesson.practice[lesson.practiceIndex || 0];
    setPracticeAnswer(answer);
    setPracticeSelected(true);
  };

  const renderLessonContent = (lesson) => {
    if (!lesson) return null;

    const currentPractice = lesson.practice[lesson.practiceIndex || 0];
    
    return (
      <div className="space-y-6">
        {/* Lesson Header */}
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => setShowLesson(false)}
            className="p-2 rounded-lg hover:bg-slate-100"
          >
            <ChevronLeft size={20} />
          </button>
          <h3 className="text-xl font-semibold text-slate-800">{lesson.title}</h3>
          <span className="text-xs text-slate-500">{lesson.te}</span>
        </div>

        {/* Goal */}
        <p className="text-slate-600 text-sm mb-4">{lesson.goal}</p>

        {/* Phrases */}
        <div>
          <h4 className="text-sm font-medium text-slate-700 mb-2">Key Phrases</h4>
          <div className="space-y-2">
            {lesson.phrases.map((phrase, i) => (
              <div key={i} className="bg-white rounded-lg p-3">
                <div className="flex items-start gap-3">
                  <Play 
                    size={16} 
                    className="text-indigo-500 cursor-pointer mt-0.5"
                    onClick={() => speak(phrase.en)}
                  />
                  <div>
                    <p className="font-medium text-slate-800">{phrase.en}</p>
                    <p className="text-sm text-slate-500">{phrase.te}</p>
                    <p className="text-xs text-indigo-600">{phrase.pron}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Practice */}
        <div>
          <h4 className="text-sm font-medium text-slate-700 mb-3">Practice</h4>
          
          {currentPractice && currentPractice.type === 'mc' && (
            <div className="bg-white rounded-lg p-4">
              <p className="mb-3">{currentPractice.q}</p>
              <div className="grid gap-2">
                {currentPractice.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handlePracticeAnswer(lesson, opt)}
                    className={cn(
                      "text-left p-2 rounded-lg border transition-all",
                      practiceSelected 
                        ? opt === currentPractice.answer
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                          : 'bg-slate-100 border-slate-300 opacity-50'
                        : 'border-slate-300 hover:bg-slate-50'
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {practiceSelected && (
                <p className="mt-2 text-sm text-slate-600">
                  Telugu: {currentPractice.te}
                </p>
              )}
            </div>
          )}

          {currentPractice && currentPractice.type === 'blank' && (
            <div className="bg-white rounded-lg p-4">
              <p className="mb-3">
                {currentPractice.before} <span className="font-medium">_____</span> {currentPractice.after}
              </p>
              <div className="grid gap-2">
                {currentPractice.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handlePracticeAnswer(lesson, opt)}
                    className={cn(
                      "text-left p-2 rounded-lg border transition-all",
                      practiceSelected
                        ? opt === currentPractice.answer
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                          : 'bg-slate-100 border-slate-300 opacity-50'
                        : 'border-slate-300 hover:bg-slate-50'
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {practiceSelected && (
                <p className="mt-2 text-sm text-slate-600">
                  Telugu: {currentPractice.te}
                </p>
              )}
            </div>
          )}

          {currentPractice && currentPractice.type === 'speak' && (
            <div className="bg-white rounded-lg p-4">
              <p className="mb-3">{currentPractice.prompt}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => speak(currentPractice.prompt)}
                  className="flex items-center gap-1 px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg"
                >
                  <Play size={16} />
                  <span>Listen</span>
                </button>
                <button
                  onClick={() => {
                    // Trigger speech recognition for speaking practice
                    alert('Speaking practice: Try saying the phrase aloud!');
                  }}
                  className="flex items-center gap-1 px-3 py-2 border border-slate-300 rounded-lg"
                >
                  <Send size={16} />
                  <span>Speak</span>
                </button>
              </div>
              <p className="mt-2 text-sm text-slate-500">Acceptable: {currentPractice.accept?.join(', ')}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render placement test
  if (showPlacementTest && !selectedLesson && !showLesson) {
    if (placementIndex >= PLACEMENT_QUESTIONS.length) {
      // Test complete - show results
      return (
        <div className="px-4 pb-24">
          <div className="text-center py-8">
            <Award size={48} className="mx-auto text-amber-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Placement Test Complete!</h3>
            <p className="text-slate-600 mb-4">
              Your score: <strong>{placementScore}/{PLACEMENT_QUESTIONS.length}</strong>
            </p>
            <p className="text-slate-500 mb-6">
              Based on your score, you're ready for: <strong>{getLessonFromScore(placementScore).chapterId}</strong>
            </p>
            <button
              onClick={() => {
                const result = getLessonFromScore(placementScore);
                onPlacementComplete(result);
              }}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Continue Studying
            </button>
          </div>
        </div>
      );
    }

    const question = PLACEMENT_QUESTIONS[placementIndex];
    return (
      <div className="px-4 pb-24">
        <div className="sticky top-16 bg-white/80 backdrop-blur-sm z-40 mb-4">
          <h3 className="text-lg font-semibold">Placement Test</h3>
          <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
            <div 
              className="bg-indigo-600 h-2 rounded-full" 
              style={{ width: `${(placementIndex / PLACEMENT_QUESTIONS.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 mb-6">
          <p className="text-slate-800 mb-4">{question.question}</p>
          
          {question.type === 'mc' && (
            <div className="grid gap-2">
              {question.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handlePlacementAnswer(opt)}
                  className="text-left p-3 rounded-lg border border-slate-300 hover:bg-slate-50"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {question.type === 'blank' && (
            <div className="grid gap-2">
              {question.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handlePlacementAnswer(opt)}
                  className="text-left p-3 rounded-lg border border-slate-300 hover:bg-slate-50"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}

          {question.type === 'speak' && (
            <div className="space-y-3">
              <button
                onClick={() => speak(question.prompt)}
                className="flex items-center gap-2 px-3 py-2 bg-indigo-100 text-indigo-700 rounded-lg"
              >
                <Play size={16} />
                <span>Listen: {question.prompt}</span>
              </button>
              <button
                onClick={() => handlePlacementAnswer('spoken')}
                className="w-full p-3 border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                I said it!
              </button>
            </div>
          )}
        </div>
        
        <div className="text-center">
          <button
            onClick={() => {
              const result = getLessonFromScore(placementScore);
              onPlacementComplete(result);
            }}
            className="text-sm text-slate-600"
          >
            Skip test - Start from Chapter 1
          </button>
        </div>
      </div>
    );
  }

  // Show lessons list
  if (!showLesson && selectedLesson) {
    return (
      <div className="px-4 pb-24">
        <div className="sticky top-16 bg-white/80 backdrop-blur-sm z-40 mb-4">
          <h3 className="text-lg font-semibold">Continue Learning</h3>
          <p className="text-sm text-slate-500">Your placement: Chapter {selectedLesson.chapterId.replace('ch', '')}</p>
        </div>

        <button
          onClick={() => setSelectedLesson(null)}
          className="text-sm text-slate-600 mb-4"
        >
          ← Back to chapters
        </button>

        <div className="grid gap-3">
          {CHAPTERS.map(ch => {
            const progress = getChapterProgress(ch.id, completedLessons);
            return (
              <div key={ch.id} className="bg-white rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-slate-800">Chapter {ch.number}: {ch.title}</h4>
                  <span className="text-xs text-slate-500">{progress.completed}/{progress.total}</span>
                </div>
                <p className="text-sm text-slate-600 mb-3">{ch.te}</p>
                
                {progress.percentage > 0 && (
                  <div className="w-full bg-slate-200 rounded-full h-2 mb-3">
                    <div 
                      className="bg-emerald-500 h-2 rounded-full" 
                      style={{ width: progress.percentage + '%' }}
                    />
                  </div>
                )}
                
                <div className="flex gap-2">
                  {ch.lessons.slice(0, 3).map(l => (
                    <button
                      key={l.id}
                      onClick={() => handleLessonSelect(l)}
                      className={cn(
                        "flex-1 text-xs p-2 rounded border",
                        completedLessons.includes(l.id)
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                          : 'border-slate-300 hover:bg-slate-50'
                      )}
                    >
                      {completedLessons.includes(l.id) ? '✓' : l.title}
                    </button>
                  ))}
                </div>
                
                {!progress.allCompleted && (
                  <button
                    onClick={() => handleSkipTest(ch.id)}
                    className="mt-3 text-xs text-amber-600"
                  >
                    Skip/Test Out
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Show lesson content
  if (showLesson && selectedLesson) {
    return (
      <div className="px-4 pb-24">
        {renderLessonContent(selectedLesson)}
      </div>
    );
  }

  // Default: Show placement test or chapter list
  if (!placed || showPlacementTest) {
    return (
      <div className="px-4 pb-24">
        {/* Placed users see chapters, others see placement test */}
        {!placed && (
          <div className="text-center py-8 mb-6">
            <h3 className="text-xl font-semibold mb-2">Take a Quick Placement Test</h3>
            <p className="text-slate-600 mb-4">Find your starting point</p>
            <button
              onClick={() => setShowLesson(false)}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Start Placement Test
            </button>
          </div>
        )}
      </div>
    );
  }

  // Show first lessons
  return (
    <div className="px-4 pb-24">
      <h3 className="text-xl font-semibold mb-4">Your Lessons</h3>
      
      <div className="grid gap-3">
        {CHAPTERS.map(ch => {
          const progress = getChapterProgress(ch.id, completedLessons);
          return (
            <div key={ch.id} className="bg-white rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-slate-800">Chapter {ch.number}: {ch.title}</h4>
                <span className="text-xs text-slate-500">{progress.completed}/{progress.total}</span>
              </div>
              <p className="text-sm text-slate-600 mb-3">{ch.te}</p>
              
              {progress.percentage > 0 && (
                <div className="w-full bg-slate-200 rounded-full h-2 mb-3">
                  <div 
                    className="bg-emerald-500 h-2 rounded-full" 
                    style={{ width: progress.percentage + '%' }}
                  />
                </div>
              )}
              
              <div className="flex gap-2">
                {ch.lessons.slice(0, 3).map(l => (
                  <button
                    key={l.id}
                    onClick={() => handleLessonSelect(l)}
                    className={cn(
                      "flex-1 text-xs p-2 rounded border",
                      completedLessons.includes(l.id)
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                        : 'border-slate-300 hover:bg-slate-50'
                    )}
                  >
                    {completedLessons.includes(l.id) ? '✓' : l.title}
                  </button>
                ))}
              </div>
              
              {!progress.allCompleted && (
                <button
                  onClick={() => handleSkipTest(ch.id)}
                  className="mt-3 text-xs text-amber-600"
                >
                  Skip/Test Out
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}