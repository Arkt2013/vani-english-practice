// Chapter 1: Greetings & Introductions — 15 lessons
export const CHAPTER_1 = {
  id: 'ch1',
  number: 1,
  title: 'Greetings & Introductions',
  te: 'శుభాకాంక్షలు & పరిచయాలు',
  icon: 'Hand',
  description: 'Start every conversation with confidence.',
  lessons: [
    {
      id: 'ch1-l1', n: 1, title: 'Saying Hello', te: 'హలో చెప్పడం',
      goal: 'Greet anyone warmly at any time of day.',
      phrases: [
        { en: 'Hello! How are you?', te: 'హలో! మీరు ఎలా ఉన్నారు?', pron: 'heh-LOH · how ar YOO' },
        { en: 'Good morning!', te: 'శుభోదయం!', pron: 'gud MOR-ning' },
        { en: 'Hi, nice to see you!', te: 'హాయ్, మిమ్మల్ని చూసి సంతోషం!', pron: 'hai · nais too SEE yoo' },
      ],
      practice: [
        { type: 'mc', q: 'Which greeting fits 9 in the morning?', options: ['Good night', 'Good morning', 'Goodbye'], answer: 1, te: 'ఉదయం "Good morning" అంటారు.' },
        { type: 'blank', before: 'Hello! How', after: 'you?', options: ['is', 'are', 'am'], answer: 1, te: '"How are you?" — are వాడతారు.' },
        { type: 'speak', prompt: 'Say: Hello! How are you?', accept: ['hello how are you', 'hello how r you', 'hi how are you'], te: 'స్పష్టంగా చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l2', n: 2, title: 'Answering "How Are You?"', te: '"మీరు ఎలా ఉన్నారు?" కి సమాధానం',
      goal: 'Answer naturally and return the question.',
      phrases: [
        { en: "I'm fine, thank you. And you?", te: 'నేను బాగున్నాను, ధన్యవాదాలు. మీరు?', pron: "aim FAIN · thank yoo · and YOO" },
        { en: "I'm doing well, thanks!", te: 'నేను బాగా ఉన్నాను, థ్యాంక్స్!', pron: "aim DOO-ing well thanks" },
        { en: "Not bad! A little busy today.", te: 'చాలా బాగులేదు! ఈరోజు కొంచెం బిజీ.', pron: 'not BAD · a li-tol BIZ-ee' },
      ],
      practice: [
        { type: 'mc', q: 'Someone asks "How are you?" What is the best reply?', options: ['I am Ravi', "I'm fine, thank you", 'It is Tuesday'], answer: 1, te: '"How are you" అడిగితే "I am fine" అని చెప్పాలి.' },
        { type: 'blank', before: "I'm fine, thank you.", after: 'you?', options: ['And', 'But', 'Or'], answer: 0, te: 'తిరిగి అడగడానికి "And you?"' },
        { type: 'speak', prompt: "Say: I'm doing well, thanks!", accept: ['i am doing well thanks', "i'm doing well thanks", 'i am doing good thanks'], te: 'ధైర్యంగా చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l3', n: 3, title: 'Introducing Yourself', te: 'మీను పరిచయం చేసుకోవడం',
      goal: 'Tell someone who you are.',
      phrases: [
        { en: 'My name is Anil.', te: 'నా పేరు అనిల్.', pron: 'mai NAYM iz A-nil' },
        { en: "I'm from Vijayawada.", te: 'నేను విజయవాడ నుండి.', pron: 'aim from vi-JAI-ya-va-da' },
        { en: 'I work as a teacher.', te: 'నేను ఉపాధ్యాయుడిగా పని చేస్తాను.', pron: 'ai work az a TEE-cher' },
      ],
      practice: [
        { type: 'blank', before: 'My name', after: 'Sunita.', options: ['are', 'is', 'am'], answer: 1, te: '"My name IS" — is వాడతారు.' },
        { type: 'mc', q: 'Which sentence introduces where you are from?', options: ["I'm from Guntur.", 'I like coffee.', 'My name is Rao.'], answer: 0, te: '"I am from..." అంటే నేను అక్కడి వాడిని.' },
        { type: 'speak', prompt: 'Say: My name is ___. (your name)', accept: ['my name is'], te: 'మీ పేరు చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l4', n: 4, title: 'Where Are You From?', te: 'మీరు ఎక్కడి వారు?',
      goal: 'Ask and answer about hometowns.',
      phrases: [
        { en: 'Where are you from?', te: 'మీరు ఎక్కడి వారు?', pron: 'wair ar yoo FROM' },
        { en: "I'm from Hyderabad.", te: 'నేను హైదరాబాద్ నుండి.', pron: 'aim from HY-der-a-baad' },
        { en: 'Which place are you from?', te: 'మీరు ఏ ఊరి వారు?', pron: 'which PLAYSS ar yoo from' },
      ],
      practice: [
        { type: 'mc', q: 'Which question asks about someone\'s hometown?', options: ['What time is it?', 'Where are you from?', 'How much is it?'], answer: 1, te: '"Where are you from?" అడుగుతారు.' },
        { type: 'blank', before: 'I am', after: 'Kakinada.', options: ['from', 'at', 'to'], answer: 0, te: '"from" అంటే నుండి.' },
        { type: 'speak', prompt: "Say: I'm from Telangana.", accept: ['i am from telangana', "i'm from telangana", 'i am from telangana state'], te: 'మీ ఊరు చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l5', n: 5, title: 'Nice to Meet You', te: 'మిమ్మల్ని కలవడం సంతోషంగా ఉంది',
      goal: 'The magic phrase for first meetings.',
      phrases: [
        { en: 'Nice to meet you!', te: 'మిమ్మల్ని కలవడం చాలా సంతోషంగా ఉంది!', pron: 'nais too MEET yoo' },
        { en: 'Nice to meet you too.', te: 'నాకూ మిమ్మల్ని కలవడం సంతోషం.', pron: 'nais too meet yoo TOO' },
        { en: "It's a pleasure to meet you.", te: 'మిమ్మల్ని కలవడం ఆనందంగా ఉంది.', pron: 'its a PLE-zher too meet yoo' },
      ],
      practice: [
        { type: 'blank', before: 'Nice to', after: 'you!', options: ['meet', 'meat', 'eat'], answer: 0, te: '"meet" — కలవడం.' },
        { type: 'mc', q: 'Someone says "Nice to meet you." You say:', options: ['Nice to meet you too', 'I am 25', 'The bus is late'], answer: 0, te: 'అదే మాట తిరిగి చెప్పాలి + "too".' },
        { type: 'speak', prompt: 'Say: Nice to meet you too!', accept: ['nice to meet you too', 'nice to meet u too'], te: 'చెప్పండి!' },
      ],
    },
    {
      id: 'ch1-l6', n: 6, title: 'Introducing a Friend', te: 'స్నేహితుడిని పరిచయం చేయడం',
      goal: 'Bring two people together politely.',
      phrases: [
        { en: 'This is my friend Ravi.', te: 'ఇతను నా స్నేహితుడు రవి.', pron: 'this iz mai frend RA-vi' },
        { en: 'Ravi, meet Priya.', te: 'రవి, ఇదిగో ప్రియ.', pron: 'RA-vi meet PREE-ya' },
        { en: 'We work together.', te: 'మేము కలిసి పని చేస్తాము.', pron: 'wee work tuh-GE-ther' },
      ],
      practice: [
        { type: 'blank', before: 'This', after: 'my friend Latha.', options: ['is', 'are', 'be'], answer: 0, te: '"This IS my friend".' },
        { type: 'mc', q: 'How do you introduce someone?', options: ['This is my friend', 'He go school', 'Me is here'], answer: 0, te: '"This is..." తో పరిచయం చేస్తారు.' },
        { type: 'speak', prompt: 'Say: This is my friend Ravi.', accept: ['this is my friend ravi', 'this is my frend ravi'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l7', n: 7, title: 'Saying Goodbye', te: 'వీడ్కోలు చెప్పడం',
      goal: 'Leave a conversation warmly.',
      phrases: [
        { en: 'See you later!', te: 'తర్వాత కలుద్దాం!', pron: 'see yoo LAY-ter' },
        { en: 'Have a nice day!', te: 'మీ రోజు మంచిగా గడవాలి!', pron: 'hav a nais DAY' },
        { en: 'Good night, sleep well.', te: 'శుభ రాత్రి, బాగా నిద్రపోండి.', pron: 'gud NAIT · sleep well' },
      ],
      practice: [
        { type: 'mc', q: 'It is 10 pm and you are leaving. You say:', options: ['Good morning', 'Good night', 'Good afternoon'], answer: 1, te: 'రాత్రికి "Good night".' },
        { type: 'blank', before: 'See you', after: '!', options: ['later', 'late', 'letter'], answer: 0, te: '"See you LATER".' },
        { type: 'speak', prompt: 'Say: See you later, have a nice day!', accept: ['see you later have a nice day', 'see you later have a good day'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l8', n: 8, title: 'Thank You & Please', te: 'ధన్యవాదాలు & దయచేసి',
      goal: 'The two most powerful polite words.',
      phrases: [
        { en: 'Thank you so much!', te: 'చాలా ధన్యవాదాలు!', pron: 'thank yoo soh MUCH' },
        { en: 'Please help me.', te: 'దయచేసి నాకు సాయం చేయండి.', pron: 'pleez help MEE' },
        { en: 'You\'re welcome.', te: 'పర్వాలేదు / స్వాగతం.', pron: 'yor WEL-kum' },
      ],
      practice: [
        { type: 'blank', before: 'Please', after: 'me.', options: ['help', 'helps', 'helping'], answer: 0, te: '"Please help me".' },
        { type: 'mc', q: 'Someone says "Thank you." You reply:', options: ["You're welcome", 'I am fine', 'Hello'], answer: 0, te: '"You are welcome" అంటారు.' },
        { type: 'speak', prompt: 'Say: Thank you so much!', accept: ['thank you so much', 'thanks you so much', 'thank u so much'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l9', n: 9, title: 'Sorry & Excuse Me', te: 'క్షమించండి',
      goal: 'Apologize and interrupt politely.',
      phrases: [
        { en: 'Excuse me, can I ask something?', te: 'క్షమించండి, ఒకటి అడగవచ్చా?', pron: 'ik-SKYOOZ mee · kan ai ask SUM-thing' },
        { en: "I'm sorry, my mistake.", te: 'క్షమించండి, నా తప్పు.', pron: "aim SO-ree · mai mis-TAYK" },
        { en: 'Sorry to disturb you.', te: 'మీకు అంతరాయం కలిగించినందుకు క్షమించండి.', pron: 'SO-ree too dis-TURB yoo' },
      ],
      practice: [
        { type: 'blank', before: 'Excuse me,', after: 'I ask something?', options: ['can', 'am', 'does'], answer: 0, te: '"Can I..." — అడగడానికి.' },
        { type: 'mc', q: 'You bump into someone. You say:', options: ["I'm sorry!", 'You are welcome!', 'See you!'], answer: 0, te: 'తప్పు జరిగితే "Sorry".' },
        { type: 'speak', prompt: "Say: Excuse me, I'm sorry.", accept: ['excuse me i am sorry', 'excuse me i am so sorry', "excuse me i'm sorry"], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l10', n: 10, title: 'Asking Someone\'s Name', te: 'పేరు అడగడం',
      goal: 'Ask names politely in any situation.',
      phrases: [
        { en: "What's your name?", te: 'మీ పేరు ఏమిటి?', pron: 'wots yor NAYM' },
        { en: 'May I know your name, please?', te: 'దయచేసి మీ పేరు చెప్పగలరా?', pron: 'mai ai know yor NAYM pleez' },
        { en: 'Sorry, I did not catch your name.', te: 'క్షమించండి, మీ పేరు వినిపించలేదు.', pron: 'SO-ree · ai did not KATCH yor name' },
      ],
      practice: [
        { type: 'blank', before: "What's", after: 'name?', options: ['your', 'you', 'yours'], answer: 0, te: '"your name" — మీ పేరు.' },
        { type: 'mc', q: 'Which is the most polite way to ask a name?', options: ['Name now!', 'May I know your name, please?', 'You who?'], answer: 1, te: '"May I know..." మరింత మర్యాదైనది.' },
        { type: 'speak', prompt: "Say: What's your name?", accept: ['what is your name', "what's your name", 'what your name'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l11', n: 11, title: 'Talking About Family', te: 'కుటుంబం గురించి మాట్లాడటం',
      goal: 'Share a little about your family.',
      phrases: [
        { en: 'There are four people in my family.', te: 'మా కుటుంబంలో నలుగురు ఉన్నారు.', pron: 'thair ar FOR PEE-pul in mai FA-mi-lee' },
        { en: 'I have one sister and one brother.', te: 'నాకు ఒక అక్క/చెల్లి, ఒక అన్నయ్య/తమ్ముడు ఉన్నారు.', pron: 'ai hav wun SIS-ter and wun BRU-ther' },
        { en: 'My father is a farmer.', te: 'నా నాన్న రైతు.', pron: 'mai FA-ther iz a FAR-mer' },
      ],
      practice: [
        { type: 'blank', before: 'There are four people', after: 'my family.', options: ['in', 'on', 'at'], answer: 0, te: '"in my family".' },
        { type: 'mc', q: 'Which word means your mother\'s or father\'s daughter?', options: ['Brother', 'Sister', 'Uncle'], answer: 1, te: 'Sister — సోదరి/అక్క/చెల్లి.' },
        { type: 'speak', prompt: 'Say: There are five people in my family.', accept: ['there are five people in my family', 'there is five people in my family', 'there are 5 people in my family'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l12', n: 12, title: 'Where Do You Live?', te: 'మీరు ఎక్కడ ఉంటున్నారు?',
      goal: 'Talk about where you stay.',
      phrases: [
        { en: 'Where do you live?', te: 'మీరు ఎక్కడ ఉంటున్నారు?', pron: 'wair doo yoo LIV' },
        { en: 'I live in Kukatpally, Hyderabad.', te: 'నేను హైదరాబాద్ కుకట్‌పల్లిలో ఉంటాను.', pron: 'ai liv in koo-kut-PAL-lee' },
        { en: 'I stay with my parents.', te: 'నేను నా తల్లిదండ్రులతో ఉంటాను.', pron: 'ai stay with mai PA-rents' },
      ],
      practice: [
        { type: 'blank', before: 'I live', after: 'Warangal.', options: ['in', 'to', 'of'], answer: 0, te: '"live IN + place".' },
        { type: 'mc', q: 'Which question asks where someone stays?', options: ['Where do you live?', 'What do you do?', 'When do you sleep?'], answer: 0, te: '"Where do you live?"' },
        { type: 'speak', prompt: 'Say: I live in Andhra Pradesh.', accept: ['i live in andhra pradesh', 'i am living in andhra pradesh'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l13', n: 13, title: 'What Do You Do?', te: 'మీ పని ఏమిటి?',
      goal: 'Ask about jobs and studies politely.',
      phrases: [
        { en: 'What do you do?', te: 'మీరు ఏం చేస్తారు? (ఉద్యోగం)', pron: 'wot doo yoo DOO' },
        { en: "I'm a student.", te: 'నేను విద్యార్థిని.', pron: 'aim a STOO-dent' },
        { en: 'I work in a bank.', te: 'నేను బ్యాంకులో పని చేస్తాను.', pron: 'ai work in a BANK' },
      ],
      practice: [
        { type: 'blank', before: 'I work', after: 'a hospital.', options: ['in', 'of', 'up'], answer: 0, te: '"work IN a place".' },
        { type: 'mc', q: '"What do you do?" asks about your:', options: ['name', 'job or studies', 'lunch'], answer: 1, te: 'ఇది ఉద్యోగం గురించి అడుగుతుంది.' },
        { type: 'speak', prompt: "Say: I'm a student. I study engineering.", accept: ['i am a student i study engineering', "i'm a student i study engineering", 'i am a student and i study engineering'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l14', n: 14, title: 'Small Talk: Weather & Day', te: 'చిన్న సంభాషణ: వాతావరణం',
      goal: 'Comfortable filler conversation anyone can do.',
      phrases: [
        { en: "It's very hot today!", te: 'ఈరోజు చాలా వేడిగా ఉంది!', pron: 'its VE-ree HOT too-DAY' },
        { en: 'How is your day going?', te: 'మీ రోజు ఎలా గడుస్తోంది?', pron: 'how iz yor DAY GO-ing' },
        { en: 'Looks like rain, right?', te: 'వాన పడుతుందనిపిస్తోంది, కదా?', pron: 'looks likc RAIN rait' },
      ],
      practice: [
        { type: 'blank', before: "It's very", after: 'today!', options: ['hot', 'hat', 'hit'], answer: 0, te: '"hot" — వేడి.' },
        { type: 'mc', q: 'Which is classic small talk?', options: ['The weather is nice today.', 'Give me your phone.', 'My OTP is 4482.'], answer: 0, te: 'వాతావరణం గురించి చెప్పడం సరైన small talk.' },
        { type: 'speak', prompt: "Say: It's very hot today!", accept: ['it is very hot today', "it's very hot today", 'its very hot today'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch1-l15', n: 15, title: 'Chapter 1 Review', te: 'అధ్యాయం 1 పునశ్చరణ',
      goal: 'Mix everything into one mini-conversation.',
      phrases: [
        { en: 'Hello! My name is Sridevi. Nice to meet you.', te: 'హలో! నా పేరు శ్రీదేవి. మిమ్మల్ని కలవడం సంతోషం.', pron: 'hello · mai name iz sri-DE-vi' },
        { en: "I'm from Nellore, and I'm a teacher.", te: 'నేను నెల్లూరు వాణ్ణి, ఉపాధ్యాయిని.', pron: 'aim from nel-LOO-ree' },
        { en: 'Thank you! See you later!', te: 'ధన్యవాదాలు! తర్వాత కలుద్దాం!', pron: 'thank yoo · see yoo LAY-ter' },
      ],
      practice: [
        { type: 'blank', before: 'Hello! My name', after: 'Sridevi.', options: ['is', 'am', 'are'], answer: 0, te: '"name IS".' },
        { type: 'mc', q: 'Put it together: "Nice to ___ you."', options: ['meet', 'mail', 'make'], answer: 0, te: '"Nice to meet you".' },
        { type: 'speak', prompt: 'Say: Hello! My name is Sridevi. Nice to meet you.', accept: ['hello my name is sridevi nice to meet you', 'hello my name is sridevi', 'hello my name sridevi nice to meet you'], te: 'పూర్తి వాక్యం చెప్పండి.' },
      ],
    },
  ],
};
