// Chapter 2: Talking with Friends — 15 lessons
export const CHAPTER_2 = {
  id: 'ch2',
  number: 2,
  title: 'Talking with Friends',
  te: 'స్నేహితులతో మాట్లాడటం',
  icon: 'Users',
  description: 'Casual and friendly conversations.',
  lessons: [
    {
      id: 'ch2-l1', n: 1, title: 'Greeting a Friend', te: 'స్నేహితుడిని పలకరించడం',
      goal: 'Use informal greetings for people you know.',
      phrases: [
        { en: 'Hey! How is it going?', te: 'హే! ఎలా సాగుతోంది?', pron: 'hay · how iz it GO-ing' },
        { en: "What's up, man?", te: 'ఏంటి విశేషాలు?', pron: 'wots UP man' },
        { en: 'Long time no see!', te: 'చాలా రోజులైంది నిన్ను చూసి!', pron: 'long TAIM noh SEE' },
      ],
      practice: [
        { type: 'mc', q: 'Which is an informal way to say "How are you?"', options: ['How is it going?', 'Good morning sir', 'How do you do?'], answer: 0, te: '"How is it going?" స్నేహితులతో వాడతారు.' },
        { type: 'blank', before: 'Long time', after: 'see!', options: ['no', 'not', 'never'], answer: 0, te: '"Long time no see".' },
        { type: 'speak', prompt: "Say: Hey! What's up?", accept: ['hey what is up', "hey what's up", 'hey whats up'], te: 'సరదాగా చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l2', n: 2, title: "Asking What's New", te: 'కొత్త విశేషాలు అడగడం',
      goal: 'Find out what happened recently.',
      phrases: [
        { en: "What's new with you?", te: 'నీ దగ్గర కొత్త విశేషాలు ఏంటి?', pron: 'wots NYOO with yoo' },
        { en: 'Anything exciting happening?', te: 'ఏమైనా ఆసక్తికరంగా జరుగుతుందా?', pron: 'E-nee-thing ik-SAI-ting' },
        { en: 'Nothing much, just the usual.', te: 'ఏమీ లేదు, ఎప్పటిలాగే.', pron: 'NU-thing MUCH · just thuh YOO-zhoo-al' },
      ],
      practice: [
        { type: 'blank', before: "What's", after: 'with you?', options: ['new', 'now', 'know'], answer: 0, te: '"What is new".' },
        { type: 'mc', q: 'If life is normal, you say:', options: ['I am a doctor', 'Nothing much, just the usual', 'I am lost'], answer: 1, te: '"Nothing much" అంటే విశేషాలు ఏమీ లేవు.' },
        { type: 'speak', prompt: "Say: Nothing much, just the usual.", accept: ['nothing much just the usual', 'nothing much just usual'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l3', n: 3, title: 'Making Plans', te: 'ప్లాన్స్ వేయడం',
      goal: 'Suggest meeting up or doing something.',
      phrases: [
        { en: 'Are you free this evening?', te: 'ఈ సాయంత్రం నీకు ఖాళీ ఉందా?', pron: 'ar yoo FREE this EEV-ning' },
        { en: 'Do you want to hang out?', te: 'బయటకి వెళ్దామా?', pron: 'doo yoo wont too HANG out' },
        { en: "Let's grab a coffee.", te: 'కాఫీ తాగుదాం పద.', pron: 'lets GRAB a KOF-fee' },
      ],
      practice: [
        { type: 'blank', before: 'Are you', after: 'this evening?', options: ['free', 'tree', 'three'], answer: 0, te: '"free" అంటే ఖాళీ.' },
        { type: 'mc', q: '"Hang out" means:', options: ['Work hard', 'Spend time together', 'Sleep'], answer: 1, te: '"Hang out" అంటే కలిసి సమయం గడపడం.' },
        { type: 'speak', prompt: "Say: Let's grab a coffee.", accept: ['let us grab a coffee', "let's grab a coffee", 'lets grab a coffee'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l4', n: 4, title: 'Talking About Hobbies', te: 'హాబీల గురించి మాట్లాడటం',
      goal: 'Share what you like to do for fun.',
      phrases: [
        { en: 'What do you do in your free time?', te: 'ఖాళీ సమయంలో నువ్వు ఏం చేస్తావు?', pron: 'wot doo yoo doo in yor FREE taim' },
        { en: 'I like playing cricket.', te: 'నాకు క్రికెట్ ఆడటం ఇష్టం.', pron: 'ai laik PLAY-ing KRI-ket' },
        { en: 'I love reading books.', te: 'నాకు పుస్తకాలు చదవడం ఇష్టం.', pron: 'ai luv REE-ding BUUKS' },
      ],
      practice: [
        { type: 'blank', before: 'I like', after: 'cricket.', options: ['play', 'playing', 'played'], answer: 1, te: '"like + -ing" వాడాలి.' },
        { type: 'mc', q: 'Which is a hobby?', options: ['Brushing teeth', 'Reading books', 'Going to bank'], answer: 1, te: 'పుస్తకాలు చదవడం ఒక హాబీ.' },
        { type: 'speak', prompt: 'Say: I like watching movies.', accept: ['i like watching movies', 'i love watching movies'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l5', n: 5, title: 'Favorite Movies', te: 'ఇష్టమైన సినిమాలు',
      goal: 'Discuss cinema and actors.',
      phrases: [
        { en: 'Which is your favorite movie?', te: 'నీకు ఇష్టమైన సినిమా ఏది?', pron: 'which iz yor FAY-vrit MOO-vee' },
        { en: 'I love action films.', te: 'నాకు యాక్షన్ సినిమాలు ఇష్టం.', pron: 'ai luv AK-shun films' },
        { en: 'Who is your favorite hero?', te: 'నీకు ఇష్టమైన హీరో ఎవరు?', pron: 'hoo iz yor FAY-vrit HEE-roh' },
      ],
      practice: [
        { type: 'blank', before: 'Which', after: 'your favorite movie?', options: ['is', 'are', 'am'], answer: 0, te: 'సినిమా ఒకటే కాబట్టి "is".' },
        { type: 'mc', q: 'The person who acts in a movie is a:', options: ['Driver', 'Actor', 'Cook'], answer: 1, te: 'నటించేవారిని Actor అంటారు.' },
        { type: 'speak', prompt: 'Say: My favorite hero is NTR.', accept: ['my favorite hero is ntr', 'my favorite hero is n t r'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l6', n: 6, title: 'Music & Songs', te: 'సంగీతం & పాటలు',
      goal: 'Talk about your musical tastes.',
      phrases: [
        { en: 'Do you like listening to music?', te: 'నీకు పాటలు వినడం ఇష్టమా?', pron: 'doo yoo laik LIS-ning too MYOO-zik' },
        { en: 'My favorite singer is Sid Sriram.', te: 'నాకు ఇష్టమైన గాయకుడు సిద్ శ్రీరామ్.', pron: 'mai FAY-vrit SING-er iz...' },
        { en: 'This song is very catchy.', te: 'ఈ పాట చాలా బాగుంది (నోటి మీద తిరుగుతోంది).', pron: 'this SONG iz ve-ree KAT-chee' },
      ],
      practice: [
        { type: 'blank', before: 'I like listening', after: 'music.', options: ['to', 'at', 'on'], answer: 0, te: '"listening TO" అని వాడాలి.' },
        { type: 'mc', q: 'A "catchy" song is:', options: ['Boring', 'Easy to remember and sing', 'Very long'], answer: 1, te: 'వెంటనే గుర్తిండిపోయే పాటని "catchy" అంటారు.' },
        { type: 'speak', prompt: 'Say: I like listening to music.', accept: ['i like listening to music', 'i love listening to music'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l7', n: 7, title: 'Weekend Plans', te: 'వీకెండ్ ప్లాన్స్',
      goal: 'Talk about what you will do on Saturday/Sunday.',
      phrases: [
        { en: 'What are you doing this weekend?', te: 'ఈ వీకెండ్ నువ్వు ఏం చేస్తున్నావు?', pron: 'wot ar yoo DOO-ing this WEEK-end' },
        { en: "I'm going to a movie.", te: 'నేను సినిమాకి వెళ్తున్నాను.', pron: 'aim GO-ing too a MOO-vee' },
        { en: 'I will just stay at home.', te: 'నేను ఇంట్లోనే ఉంటాను.', pron: 'ai wil JUST stay at HOHM' },
      ],
      practice: [
        { type: 'blank', before: 'What are you', after: 'this weekend?', options: ['doing', 'done', 'did'], answer: 0, te: '"doing" — చేస్తున్నావు.' },
        { type: 'mc', q: 'When is the "weekend"?', options: ['Monday and Tuesday', 'Saturday and Sunday', 'Wednesday'], answer: 1, te: 'శని, ఆదివారాలను వీకెండ్ అంటారు.' },
        { type: 'speak', prompt: "Say: I'm going to my village.", accept: ['i am going to my village', "i'm going to my village", 'i am going to village'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l8', n: 8, title: 'Complimenting a Friend', te: 'స్నేహితుడిని మెచ్చుకోవడం',
      goal: 'Say something nice to your friend.',
      phrases: [
        { en: 'You look great today!', te: 'నువ్వు ఈరోజు చాలా బాగున్నావు!', pron: 'yoo luuk GRAYT too-DAY' },
        { en: 'I love your dress.', te: 'నీ డ్రెస్ చాలా బాగుంది.', pron: 'ai luv yor DRESS' },
        { en: 'You did a good job!', te: 'నువ్వు చాలా మంచి పని చేసావు!', pron: 'yoo did a GUD job' },
      ],
      practice: [
        { type: 'blank', before: 'You', after: 'great today!', options: ['look', 'looks', 'looking'], answer: 0, te: '"You look".' },
        { type: 'mc', q: 'Which is a compliment?', options: ['You are late', 'You look beautiful', 'It is raining'], answer: 1, te: 'అందంగా ఉన్నావని చెప్పడం ఒక మెచ్చుకోలు.' },
        { type: 'speak', prompt: 'Say: You did a good job!', accept: ['you did a good job', 'u did a good job'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l9', n: 9, title: 'Asking for a Favor', te: 'సాయం అడగడం',
      goal: 'Ask a friend to help you with something.',
      phrases: [
        { en: 'Can you do me a favor?', te: 'నాకు ఒక చిన్న సాయం చేస్తావా?', pron: 'kan yoo doo mee a FAY-vur' },
        { en: 'Could you lend me your bike?', te: 'నీ బైక్ ఒకసారి ఇస్తావా?', pron: 'kud yoo LEND mee yor BAIK' },
        { en: 'Sure, no problem!', te: 'తప్పకుండా, ఏమీ ఇబ్బంది లేదు!', pron: 'shur noh PROB-lum' },
      ],
      practice: [
        { type: 'blank', before: 'Can you do me a', after: '?', options: ['favor', 'flavor', 'fever'], answer: 0, te: '"favor" అంటే సాయం.' },
        { type: 'mc', q: 'To "lend" means:', options: ['To give for some time', 'To sell', 'To break'], answer: 0, te: '"Lend" అంటే కొంతకాలం ఇవ్వడం.' },
        { type: 'speak', prompt: 'Say: Can you do me a favor?', accept: ['can you do me a favor', 'can u do me a favor'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l10', n: 10, title: 'Expressing Happiness', te: 'సంతోషాన్ని వ్యక్తం చేయడం',
      goal: 'Share good news and feelings.',
      phrases: [
        { en: "I'm so happy today!", te: 'నేను ఈరోజు చాలా సంతోషంగా ఉన్నాను!', pron: 'aim soh HAP-ee too-DAY' },
        { en: 'I have some great news.', te: 'నా దగ్గర ఒక మంచి వార్త ఉంది.', pron: 'ai hav sum GRAYT nyooz' },
        { en: "That's wonderful!", te: 'అది చాలా అద్భుతం!', pron: 'thats WUN-der-ful' },
      ],
      practice: [
        { type: 'blank', before: "I'm so", after: 'today!', options: ['happy', 'sad', 'angry'], answer: 0, te: '"happy" — సంతోషం.' },
        { type: 'mc', q: 'How do you react to good news?', options: ['That is terrible', 'That is wonderful!', 'I am bored'], answer: 1, te: 'మంచి వార్తకి "wonderful" అనాలి.' },
        { type: 'speak', prompt: "Say: I'm so happy for you!", accept: ['i am so happy for you', "i'm so happy for you", 'i am so happy 4 u'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l11', n: 11, title: 'Sharing Bad News/Support', te: 'బాధను పంచుకోవడం/ఓదార్పు',
      goal: 'Talk about problems and comfort others.',
      phrases: [
        { en: "I'm feeling a bit sad.", te: 'నేను కొంచెం బాధగా ఉన్నాను.', pron: 'aim FEEL-ing a bit SAD' },
        { en: "Don't worry, everything will be fine.", te: 'చింతించకు, అంతా సవ్యంగా జరుగుతుంది.', pron: 'dohnt WUR-ee · ev-ree-thing wil bee FAIN' },
        { en: "I'm here for you.", te: 'నేను నీకు తోడుగా ఉన్నాను.', pron: 'aim HEER for yoo' },
      ],
      practice: [
        { type: 'blank', before: "Don't", after: ', everything will be fine.', options: ['worry', 'hurry', 'sorry'], answer: 0, te: '"Don\'t worry" — భయపడకు.' },
        { type: 'mc', q: 'If a friend is sad, you say:', options: ['Go away', 'I am here for you', 'Buy me coffee'], answer: 1, te: 'తోడుగా ఉంటానని చెప్పడం ధైర్యాన్ని ఇస్తుంది.' },
        { type: 'speak', prompt: "Say: Don't worry, stay strong.", accept: ['dont worry stay strong', "don't worry stay strong", 'dont worry stay strong'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l12', n: 12, title: 'Birthday Wishes', te: 'పుట్టినరోజు శుభాకాంక్షలు',
      goal: 'Wish a friend on their special day.',
      phrases: [
        { en: 'Happy Birthday! Have a blast!', te: 'పుట్టినరోజు శుభాకాంక్షలు! బాగా ఎంజాయ్ చేయి!', pron: 'HAP-ee BURTH-day · hav a BLAST' },
        { en: 'Many more happy returns of the day!', te: 'మరెన్నో ఇలాంటి పుట్టినరోజులు జరుపుకోవాలి!', pron: 'ME-nee mor HAP-ee ree-TURNS' },
        { en: 'Where is the party?', te: 'పార్టీ ఎక్కడ?', pron: 'wair iz thuh PAR-tee' },
      ],
      practice: [
        { type: 'blank', before: 'Happy', after: '!', options: ['Birthday', 'Monday', 'Holiday'], answer: 0, te: 'పుట్టినరోజుకి Birthday.' },
        { type: 'mc', q: '"Have a blast" means:', options: ['Explode something', 'Have a lot of fun', 'Go to sleep'], answer: 1, te: '"Have a blast" అంటే బాగా ఎంజాయ్ చేయడం.' },
        { type: 'speak', prompt: 'Say: Happy Birthday, Ravi!', accept: ['happy birthday ravi', 'happy bday ravi'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l13', n: 13, title: 'Inviting Someone', te: 'ఆహ్వానించడం',
      goal: 'Invite a friend to your home or an event.',
      phrases: [
        { en: 'Please come to my house.', te: 'మా ఇంటికి రా.', pron: 'pleez KUM too mai HOWSS' },
        { en: 'We are having a small party.', te: 'మేము ఒక చిన్న పార్టీ చేసుకుంటున్నాము.', pron: 'wee ar HAV-ing a smol PAR-tee' },
        { en: 'Will you come?', te: 'నువ్వు వస్తావా?', pron: 'wil yoo KUM' },
      ],
      practice: [
        { type: 'blank', before: 'Please', after: 'to my house.', options: ['come', 'go', 'eat'], answer: 0, te: 'రమ్మనడానికి "come".' },
        { type: 'mc', q: 'How do you invite someone?', options: ['Go home', 'Please come to my house', 'Where is my bag?'], answer: 1, te: '"Please come..." అని ఆహ్వానిస్తారు.' },
        { type: 'speak', prompt: 'Say: Please come to my house for dinner.', accept: ['please come to my house for dinner', 'plz come to my house for dinner'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l14', n: 14, title: 'Phone Conversation Basics', te: 'ఫోన్ లో మాట్లాడటం',
      goal: 'Start and end a phone call with a friend.',
      phrases: [
        { en: 'Hello, this is Anil speaking.', te: 'హలో, నేను అనిల్ మాట్లాడుతున్నాను.', pron: 'heh-LOH · this iz A-nil SPEE-king' },
        { en: 'Is Ravi there?', te: 'రవి అక్కడ ఉన్నాడా?', pron: 'iz RA-vi THAIR' },
        { en: 'I will call you back later.', te: 'నేను నీకు తర్వాత కాల్ చేస్తాను.', pron: 'ai wil KOL yoo bak LAY-ter' },
      ],
      practice: [
        { type: 'blank', before: 'Hello, this is Anil', after: '.', options: ['speaking', 'talking', 'saying'], answer: 0, te: 'ఫోన్ లో "speaking" వాడతారు.' },
        { type: 'mc', q: 'When you are busy, you say:', options: ['I will call you back later', 'Talk to me now', 'Who are you?'], answer: 0, te: 'తర్వాత కాల్ చేస్తానని చెప్పడం పద్ధతి.' },
        { type: 'speak', prompt: 'Say: Hello, is Ravi there?', accept: ['hello is ravi there', 'hi is ravi there'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch2-l15', n: 15, title: 'Chapter 2 Review', te: 'అధ్యాయం 2 పునశ్చరణ',
      goal: 'Review casual conversation skills.',
      phrases: [
        { en: "Hey! What's up? Long time no see.", te: 'హే! ఏంటి విశేషాలు? చాలా రోజులైంది చూసి.', pron: 'hay · wots UP · long taim noh SEE' },
        { en: 'Are you free this weekend? Let’s hang out.', te: 'ఈ వీకెండ్ ఖాళీగా ఉన్నావా? బయటకి వెళ్దాం.', pron: 'ar yoo FREE this week-end' },
        { en: 'That sounds great! See you then.', te: 'చాలా బాగుంది! అప్పుడు కలుద్దాం.', pron: 'that SOWNDS grayt · see yoo THEN' },
      ],
      practice: [
        { type: 'blank', before: 'Long time no', after: '.', options: ['see', 'sea', 'she'], answer: 0, te: '"no see".' },
        { type: 'mc', q: 'Select the casual phrase:', options: ['What is up?', 'Good morning sir', 'How do you do?'], answer: 0, te: '"What is up?" సరదాగా వాడేది.' },
        { type: 'speak', prompt: "Say: Hey! What's up? Are you free?", accept: ['hey what is up are you free', "hey what's up are u free"], te: 'చెప్పండి.' },
      ],
    },
  ],
};
