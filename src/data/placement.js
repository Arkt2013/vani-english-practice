// Adaptive Placement Test - 12 questions spanning beginner to advanced
// Each question has a difficulty level (1-5) and maps to specific skills

export const PLACEMENT_QUESTIONS = [
  // Beginner - Level 1
  {
    id: 'placement-1',
    type: 'mc',
    difficulty: 1,
    category: 'vocab',
    question: 'Select the correct greeting for morning:',
    options: ['Good night', 'Good morning', 'Good afternoon'],
    answer: 1,
    te: 'ఉదయం "Good morning" అంటారు.',
    skill: 'basic_greetings',
  },
  {
    id: 'placement-2',
    type: 'blank',
    difficulty: 1,
    category: 'grammar',
    question: '____ you like coffee?',
    options: ['Do', 'Does', 'Did'],
    answer: 0,
    te: '"Do you like" అంటే ఇష్టం ఉందా?',
    skill: 'present_simple',
  },
  // Beginner - Level 2
  {
    id: 'placement-3',
    type: 'mc',
    difficulty: 2,
    category: 'vocab',
    question: 'What do you say when meeting someone?',
    options: ['Good night', 'Nice to meet you', 'Goodbye'],
    answer: 1,
    te: 'మీరు మిమ్మల్ని కలిసి ఉండేలా సంతోషంగా ఉండేయడానికి "Nice to meet you".',
    skill: 'introductions',
  },
  {
    id: 'placement-4',
    type: 'speak',
    difficulty: 2,
    category: 'pronunciation',
    question: 'Say: Hello, my name is ___.',
    accept: ['hello my name is', "hello, my name's", 'hi my name is'],
    te: 'నా పేరు చెప్పండి.',
    skill: 'self_introduction',
  },
  // Intermediate - Level 3
  {
    id: 'placement-5',
    type: 'blank',
    difficulty: 3,
    category: 'grammar',
    question: 'I ___ a student at the university.',
    options: ['am', 'is', 'are'],
    answer: 0,
    te: '"I am a student" — ఈ వాక్యం స్వతంత్ర రూపం.',
    skill: 'be_verbs',
  },
  {
    id: 'placement-6',
    type: 'mc',
    difficulty: 3,
    category: 'conversation',
    question: "'I'm fine, thank you. And you?' means what?",
    options: ['Asking about their day', 'Answering how you are', 'Saying goodbye'],
    answer: 1,
    te: '"I am fine" అంటే నా స్థితి బాగున్నాదని తెలుపాడు.',
    skill: 'response_patterns',
  },
  // Intermediate - Level 4
  {
    id: 'placement-7',
    type: 'mc',
    difficulty: 4,
    category: 'pronunciation',
    question: 'Which is the correct pronunciation of "restaurant"?',
    options: ['res-tuh-raunt', 're-stur-ant', 'res-tur-rant'],
    answer: 0,
    te: 'రెస్టారాంట్ పదం సరైన వినికందనం.',
    skill: 'pronunciation',
  },
  {
    id: 'placement-8',
    type: 'speak',
    difficulty: 4,
    category: 'conversation',
    question: 'Say: Where are you from?',
    accept: ['where are you from', 'where you from', 'where about you from'],
    te: 'మీరు ఏ ఊరి వారు? అని అడగండి.',
    skill: 'asking_about_origin',
  },
  // Advanced - Level 5
  {
    id: 'placement-9',
    type: 'blank',
    difficulty: 5,
    category: 'grammar',
    question: 'She ___ a doctor by profession.',
    options: ['is', 'are', 'was'],
    answer: 0,
    te: '"She is a doctor" — ఉపరితల పేరు + ప్రఫెషన్.',
    skill: 'profession_describe',
  },
  {
    id: 'placement-10',
    type: 'mc',
    difficulty: 5,
    category: 'business',
    question: 'How would you politely ask about work experience?',
    options: ['How old are you?', "How long have you worked?", 'What do you like?'],
    answer: 1,
    te: '"How long have you worked" ఉద్యోగ అనుభవం గురించి అడగడం.',
    skill: 'work_experience_question',
  },
  // Mixed review
  {
    id: 'placement-11',
    type: 'speak',
    difficulty: 4,
    category: 'restaurant',
    question: 'Say: Could I see the menu, please?',
    accept: ['could i see the menu please', 'can i see the menu', 'can i get the menu'],
    te: 'రెస్టారాంట్‌లో మెనూ అడగడం.',
    skill: 'menu_request',
  },
  {
    id: 'placement-12',
    type: 'mc',
    difficulty: 5,
    category: 'directions',
    question: 'You want to go to the bank but are at the park. What do you say?',
    options: ['I am at the bank', 'I need directions to the bank', 'The bank is nice'],
    answer: 1,
    te: 'బ్యాంక్ కోసం దిశలు అడగాలి.',
    skill: 'directional_clueing',
  },
];

// Adaptive scoring: correct answer advances difficulty, wrong answer may reduce it
export const DIFFICULTY_WEIGHTS = {
  1: 1, // beginner
  2: 2,
  3: 3, // intermediate
  4: 4,
  5: 5, // advanced
};

// Score to chapter/lesson mapping
export function getLessonFromScore(score) {
  // Score ranges from 0-12 (each question worth 1 point)
  if (score <= 3) {
    return { chapterId: 'ch1', lessonId: 'ch1-l1', level: 'beginner' };
  } else if (score <= 6) {
    return { chapterId: 'ch1', lessonId: 'ch1-l6', level: 'beginner' };
  } else if (score <= 9) {
    return { chapterId: 'ch2', lessonId: 'ch2-l1', level: 'beginner-intermediate' };
  } else if (score <= 11) {
    return { chapterId: 'ch3', lessonId: 'ch3-l1', level: 'intermediate' };
  } else {
    return { chapterId: 'ch4', lessonId: 'ch4-l1', level: 'advanced' };
  }
}

// Minimum questions needed for adaptive placement
export const MIN_PLACEMENT_QUESTIONS = 10;
export const MAX_PLACEMENT_QUESTIONS = 12;

// Get questions filtered by difficulty
export function getQuestionsByDifficulty(minDifficulty = 1, maxDifficulty = 5) {
  return PLACEMENT_QUESTIONS.filter(q => q.difficulty >= minDifficulty && q.difficulty <= maxDifficulty);
}

// Shuffle array helper
export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Generate adaptive test sequence
export function generateAdaptiveTest(_userHistory = []) {
  const questions = shuffleArray([...PLACEMENT_QUESTIONS]);
  const selected = [];
  let currentDifficulty = 3; // Start middle
  
  for (const q of questions) {
    if (selected.length >= MAX_PLACEMENT_QUESTIONS) break;
    
    if (q.difficulty === currentDifficulty || selected.length < MIN_PLACEMENT_QUESTIONS - 2) {
      selected.push(q);
    }
  }
  
  return selected.slice(0, MAX_PLACEMENT_QUESTIONS);
}