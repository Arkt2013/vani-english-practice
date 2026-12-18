// Chapter 5: Workplace & Interviews — 15 lessons
export const CHAPTER_5 = {
  id: 'ch5',
  number: 5,
  title: 'Workplace & Interviews',
  te: 'ఉద్యోగం & ఇంటర్వ్యూ',
  icon: 'Briefcase',
  description: 'Professional communication and interview skills.',
  lessons: [
    {
      id: 'ch5-l1', n: 1, title: 'Job Interview Questions', te: 'ఉద్యోగ ఇంటర్వ్యూ ప్రశ్నలు',
      goal: 'Answer common interview questions.',
      phrases: [
        { en: 'Tell me about yourself.', te: 'మీ గురించి రాయండి.', pron: 'TEL me abaut yorself' },
        { en: 'Why do you want this job?', te: 'నీకు ఈ ఉద్యోగం కావాలని ఎందుకు ఆవశ్యకం?', pron: 'why do yoo want this JO-B' },
        { en: 'What are your strengths?', te: 'మీ బలాలు ఏమిటి?', pron: 'wot ar yor STRENGTHs' },
      ],
      practice: [
        { type: 'blank', before: 'Tell me about', after: 'yourself.', options: ['myself', 'you', 'we'], answer: 0, te: '"about myself" సవాళ్లకు సరైన జవాబు.' },
        { type: 'mc', q: 'Best introduction in interview:', options: ['Tell me about yourself.', 'I am busy.', 'Good morning.'], answer: 0, te: '"Tell me about yourself" సాధారణ ప్రశ్న.' },
        { type: 'speak', prompt: 'Say: Tell me about yourself.', accept: ['tell me about yourself', 'tell me about you'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l2', n: 2, title: 'Answering About Experience', te: 'అనుభవం గురించి సమాధానం ఇవ్వడం',
      goal: 'Talk about your work history.',
      phrases: [
        { en: 'I have two years of experience.', te: 'నాకు రెండు సంవత్సరాల అనుభవం ఉంది.', pron: 'ai hav TOO YEARS er-PEER-ens' },
        { en: 'Previously, I worked at ABC Corp.', te: 'మర్చిలో నేను ABC కార్పరేషన్ లో పని చేస్తున్నాను.', pron: 'PREV-ously, ai wurk at A-B-C CORP' },
        { en: 'I am good at problem solving.', te: 'నేను సమస్యలను పరిష్కరించడంలో బాగున్నాను.', pron: 'ai am gUD at PROB-lem SOL-ving' },
      ],
      practice: [
        { type: 'blank', before: 'I have', after: 'experience.', options: ['two years of', 'many experienc', 'no experienc'], answer: 0, te: '"two years of experience" అంటారు.' },
        { type: 'mc', q: 'To show skills, you say:', options: ['I am good at problem solving.', 'I am lazy.', 'I don\'t work.'], answer: 0, te: 'సమస్యలను పరిష్కరించడం గురించి చెప్పాలి.' },
        { type: 'speak', prompt: 'Say: I have two years of experience.', accept: ['i have two years of experience', 'i have 2 years of experience'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l3', n: 3, title: 'Talking About Availability', te: 'లభ్యత గురించి మాట్లాడటం',
      goal: 'State your work schedule.',
      phrases: [
        { en: 'I am available weekdays.', te: 'నేను వారంది రొజులలో లభ్యం.', pron: 'ai am uh-VAY-luh-bul WEEKS-dys' },
        { en: 'I can work from 9 to 5.', te: 'నేను 9 రోజు వరకు పని చేయగలుతాను.', pron: 'ai kan work from NINE to FIVE' },
        { en: 'I am willing to travel occasionally.', te: 'కొంచెం వచ్చటి యాత్రలో సిద్ధం.', pron: 'ai am WILL-ing to TRAV-el OK-shull-lee' },
      ],
      practice: [
        { type: 'blank', before: 'I', after: '9 to 5.', options: ['can work from', 'will work on', 'should work the'], answer: 0, te: '9 రోజుకు పని చేయడం.' },
        { type: 'mc', q: 'If asked about travel, you say:', options: ['I am willing to travel occasionally.', 'I never travel.', 'I am not available.'], answer: 0, te: 'యాత్రలో సిద్ధంగా ఉండటం.' },
        { type: 'speak', prompt: 'Say: I can work from 9 to 5.', accept: ['i can work from 9 to 5', 'i am available 9 to 5'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l4', n: 4, title: 'Skills and Strengths', te: 'కైమార్యాలు & బలాలు',
      goal: 'State your skills clearly.',
      phrases: [
        { en: 'I am fluent in English.', te: 'నేను ఇంగ్లీష్ తర్వాతి పెట్టుకుంటున్నాను.', pron: 'ai am FLU-ent in IN-glish' },
        { en: 'I am good with computers.', te: 'నేను కంప్యూటర్లతో బాగా ఉన్నాను.', pron: 'ai am gUD with kuh-MPYOO-ters' },
        { en: 'I am a team player.', te: 'నేను ఒక టీమ్ ప్లేయర్.', pron: 'ai am a TEEM ply-er' },
      ],
      practice: [
        { type: 'blank', before: 'I am', after: 'computers.', options: ['good with', 'good at', 'glad on'], answer: 0, te: '"good with computers" బాగా ఉంటుంది.' },
        { type: 'mc', q: 'Which shows teamwork skill?', options: ['I am a team player.', 'I work alone.', 'I prefer no contact.'], answer: 0, te: '"team player" టీమ్‌కి సంబంధం.' },
        { type: 'speak', prompt: 'Say: I am fluent in English.', accept: ['i am fluent in english', 'i speak fluent english'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l5', n: 5, title: 'Asking About Salary', te: 'వేతనం గురించి అడగడం',
      goal: 'Discuss compensation professionally.',
      phrases: [
        { en: 'What is the salary range?', te: 'వేతన పరిధి ఏమిటి?', pron: 'wot iz thuh SAL-ree RANJ' },
        { en: 'Can you offer benefits?', te: 'మీరు ప్రయాణ వేతనాలు ఇవ్వగలరా?', pron: 'can yoo OF-er BEN-efits' },
        { en: 'I am open to negotiate.', te: 'నేను చర్యలలో ఒప్పందం చేయగలుతాను.', pron: 'ai am OPN to NE-go-see-ate' },
      ],
      practice: [
        { type: 'blank', before: 'What is the', after: 'range?', options: ['salary', 'salary range', 'pay range'], answer: 1, te: '"salary range" ధర పరిధి.' },
        { type: 'mc', q: 'Best way to discuss salary:', options: ['Ask what the range is.', 'Demand high pay.', 'Ignore it.'], answer: 0, te: 'ధర గురించి శాాంతమైన విధానం.' },
        { type: 'speak', prompt: 'Say: What is the salary range?', accept: ['what is the salary range', 'what is the pay range'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l6', n: 6, title: 'Asking about Benefits', te: 'వేతన ప్రయాణాలు అడగడం',
      goal: 'Learn about work benefits.',
      phrases: [
        { en: 'Does the position include health insurance?', te: 'ఈ ఉద్యోగం ఆరోగ్య నికంత్రణను కలిగించుతుందా?', pron: 'deez-thuh PO-zishun in-KLOOD HEELth INS-ur-ens' },
        { en: 'Is there paid leave?', te: 'భత్తి వేతనం ఉందా?', pron: 'iz ther PAID leave' },
        { en: 'What perks are included?', te: 'మరింత ఎలా సంపద లభిస్తుంది?', pron: 'wot perks ar in-KLOOD' },
      ],
      practice: [
        { type: 'blank', before: 'What', after: 'included?', options: ['perks are', 'perk is', 'perk was'], answer: 0, te: '"perks are included" సంపద లభిస్తుంది.' },
        { type: 'mc', q: 'Paid leave means:', options: ['Vacation with pay', 'No work days off', 'Working from home'], answer: 0, te: 'వ్యక్తపు రోజులకి వేతనం.' },
        { type: 'speak', prompt: 'Say: Does the position include health insurance?', accept: ['does the position include health insurance', 'does it include health insurance'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l7', n: 7, title: 'Talking About Work Culture', te: 'ఉద్యోగ సంస్కృతి గురించి',
      goal: 'Understand company values.',
      phrases: [
        { en: 'Your company is known for innovation.', te: 'మీ కంపెనీ సమాచారంగా సంస్కృతి గురించి తెలుసుకుంది.', pron: 'yor KOM-pee-nee iz NOHN fah IN-no-vay-shun' },
        { en: 'I am looking for a friendly workplace.', te: 'నేను స్నేహపూర్వక ఉద్యోగ స్థలాన్ని కౌరుస్తున్నాను.', pron: 'ai am LOOK-ing for a FREEN-dee WERK-plais' },
        { en: 'Work-life balance is important.', te: 'వర్క్-లైఫ్ బ్యాలెన్స్ ముఖ్యం.', pron: 'WOR-k LIFE BAL-ens iz IM-POR-tant' },
      ],
      practice: [
        { type: 'blank', before: 'Work-life', after: 'balance', options: ['is important', 'is not needed', 'is fun'], answer: 0, te: 'సమయం నిర్వహణ ముఖ్యం.' },
        { type: 'mc', q: 'A friendly workplace has:', options: ['Good relations with colleagues', 'Strict rules only', 'Silence everywhere'], answer: 0, te: 'స్నేహపూర్వక స్థలం స్నేహపూర్వకం.' },
        { type: 'speak', prompt: 'Say: Work-life balance is important.', accept: ['work life balance is important', 'work life balance'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l8', n: 8, title: 'Asking About Growth', te: 'వృద్ధి గురించి అడగడం',
      goal: 'Learn about career development.',
      phrases: [
        { en: 'Are there opportunities for growth?', te: 'పెట్టుబడి పొందడానికి అవకాశాలు ఉన్నాయా?', pron: 'ar thair op-POR-tun-ities for GROH-th' },
        { en: 'What is the promotion policy?', te: 'ప్రమోషన్ విధానం ఏమిటి?', pron: 'wot iz thuh pro-MO-shun POL-ih-see' },
        { en: 'I want to learn new skills.', te: 'నేను కొత్త కైమార్యాలను నేర్చుకోవాలనుకుంటున్నాను.', pron: 'ai wont too LEARN nyoo SKILLZ' },
      ],
      practice: [
        { type: 'blank', before: 'Are there', after: 'growth?', options: ['opportunities for', 'reasons for', 'problems for'], answer: 0, te: '"opportunities for growth" పెట్టుబడి పొందడానికి.' },
        { type: 'mc', q: 'To learn career growth, you ask:', options: ['Are there opportunities for growth?', 'Is the office clean?', 'Do I get lunch?'], answer: 0, te: 'వృద్ధి ఉన్నారా అడగాలి.' },
        { type: 'speak', prompt: 'Say: What is the promotion policy?', accept: ['what is the promotion policy', 'what is promo policy'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l9', n: 9, title: 'Problem Solving', te: 'సమస్యలను పరిష్కరించడం',
      goal: 'Describe how you solve problems.',
      phrases: [
        { en: 'I always approach problems calmly.', te: 'నేను సమస్యలను శాంతంగా పరిష్కరిస్తాను.', pron: 'ai AL-ways uh-PROACH PROB-lems KAL-mee' },
        { en: 'I break big problems into small ones.', te: 'పెద్ద సమస్యలను చిన్న పరస్యలుగా పెంచుకుంటాను.', pron: 'ai BREAK big PROB-lems in-to small ON-es' },
        { en: 'I seek advice when needed.', te: 'అవసరమైతే సలహా వినుతాను.', pron: 'ai seek a-DVUHS whən NEEDED' },
      ],
      practice: [
        { type: 'blank', before: 'I', after: 'problems calmly.', options: ['always approach', 'always avoid', 'never solve'], answer: 0, te: '"always approach" సరైన మార్గం.' },
        { type: 'mc', q: 'Good problem solving includes:', options: ['Breaking problems into smaller ones.', 'Ignoring problems.', 'Blaming others.'], answer: 0, te: 'సమస్యలను చిన్నగా పంచుకోవడం.' },
        { type: 'speak', prompt: 'Say: I always approach problems calmly.', accept: ['i always approach problems calmly', 'i solve problems calmly'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l10', n: 10, title: 'Describing Your Role', te: 'మీ పాత్ర గురించి వివరించడం',
      goal: 'Describe your job responsibilities.',
      phrases: [
        { en: 'I am responsible for managing a team.', te: 'నాకు ఒక బృంగాన్ని నిర్వహించడం వేదికగా ఉంది.', pron: 'ai am ruh-SPON-sibl for MAN-aging a TEEM' },
        { en: 'My main duty is customer support.', te: 'నా ముఖ్యమైన ఉద్యోగం కస్టమర్ సపోర్ట్.', pron: 'mai MEST Doo-te iz KUS-tuh-mer SUP-ort' },
        { en: 'I handle all client communications.', te: 'నేను అన్ని క్లయింట్ సంభాషణాలను నిర్వహిస్తాను.', pron: 'ai HAND-le all KLEY-int KOM-MOO-ni-KAY-shuns' },
      ],
      practice: [
        { type: 'blank', before: 'My main duty', after: 'customer support.', options: ['is', 'are', 'am'], answer: 0, te: 'ధర ఒకటే కాబట్టి "is".' },
        { type: 'mc', q: 'To handle client work, you say:', options: ['I handle all client communications.', 'I avoid clients.', 'Clients are annoying.'], answer: 0, te: 'క్లయింట్ వర్క్ నిర్వహణ.' },
        { type: 'speak', prompt: 'Say: I handle all client communications.', accept: ['i handle all client communications', 'i manage client communications'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l11', n: 11, title: 'Future Goals', te: 'భవిష్య లక్ష్యాలు',
      goal: 'Talk about your career aspirations.',
      phrases: [
        { en: 'I see myself leading a department.', te: 'నేను ఒక ఉపరిభాగాన్ని నడిపించుకునేనని దృష్టి విషయం.', pron: 'ai see myself LED-ing a de-PART-ment' },
        { en: 'I want to become a project manager.', te: 'నేను ప్రాజెక్ట్ మ్యానేజర్‌గా మారాలనుకుంటున్నాను.', pron: 'ai wont too BEE-in a PROJekt MAN-uh-jer' },
        { en: 'My goal is to contribute to company success.', te: 'నా లక్ష్యం కంపెనీకి విజయం ఇవ్వడం.', pron: 'mai GOL is to kuh-NUB-tute to KOM-pee-ney suk-SES' },
      ],
      practice: [
        { type: 'blank', before: 'I', after: 'project manager.', options: ['want to become', 'will be', 'should be'], answer: 0, te: '"want to become" కనస్తు.' },
        { type: 'mc', q: 'To show ambition, you say:', options: ['I want to become a project manager.', 'I am lazy.', 'I don\'t care.'], answer: 0, te: 'భవిష్య లక్ష్యం చెప్పడం.' },
        { type: 'speak', prompt: 'Say: I see myself leading a department.', accept: ['i see myself leading a department', 'i want to lead a department'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l12', n: 12, title: 'Handling Difficult Questions', te: 'కఠిన ప్రశ్నలను ఎదుర్కోవడం',
      goal: 'Stay calm under pressure.',
      phrases: [
        { en: 'That is a good question.', te: 'అది మంచి ప్రశ్న.', pron: 'that iz a GUD KWESH-un' },
        { en: 'Let me think about that for a moment.', te: 'దయచేసి ఆ గురించి కొంచెం ఆలోచించండి.', pron: 'let me THINK about that for a MOW-munt' },
        { en: 'I don\'t have that information.', te: 'నాకు ఆ సమాచారం ఉంది లేదు.', pron: 'ai dont have that in-FO-RMA-tion' },
      ],
      practice: [
        { type: 'blank', before: 'I', after: 'information.', options: ['don\'t have that', 'dont have this', 'have that'], answer: 0, te: 'సమాచారం లేకపోతే "don\'t have".' },
        { type: 'mc', q: 'If asked about unknown info:', options: ['I don\'t have that information.', 'I make it up.', 'I say I know everything.'], answer: 0, te: 'నహి తెలుస్తే "don\'t have" చెప్పండి.' },
        { type: 'speak', prompt: 'Say: That is a good question.', accept: ['that is a good question', 'that a good question'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l13', n: 13, title: 'Closing the Interview', te: 'ఇంటర్వ్యూ ముగింపు',
      goal: 'End the conversation professionally.',
      phrases: [
        { en: 'Thank you for your time.', te: 'మీ సమయాన్ని కోసం ధన్యవాదాలు.', pron: 'thank yoo for yor TAIM' },
        { en: 'I look forward to hearing from you.', te: 'మీరు రావడం గురించి ఆలోచిస్తాను.', pron: 'ai LURK FOR-ward to HERD-ing from yoo' },
        { en: 'Can I have your contact information?', te: 'మీ సంపర్క సమాచారాన్ని పొందగలరా?', pron: 'kan ai hav yor KON-takt in-FOR-ma-shun' },
      ],
      practice: [
        { type: 'blank', before: 'I', after: 'contact information.', options: ['can i have your', 'will get your', 'should ask your'], answer: 0, te: '"can I have your contact" సరైన విధానం.' },
        { type: 'mc', q: 'Best way to end interview:', options: ['Thank you for your time.', 'See you next week.', 'Goodbye.'], answer: 0, te: 'ముగింపు సరైనంగా ఉండాలి.' },
        { type: 'speak', prompt: 'Say: Thank you for your time.', accept: ['thank you for your time', 'thanks for your time'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l14', n: 14, title: 'Professional Email Language', te: 'పెర్సనల్ ఇమెయిల్ భాష',
      goal: 'Write formal work emails.',
      phrases: [
        { en: 'Dear Mr. Kumar,', te: 'శ్రీ కుమార్ జీ,', pron: 'DEER MISTER KOO-mar' },
        { en: 'I am writing to follow up on my application.', te: 'నా అప్ప్లికేషన్ గురించి ఫొలో అప్ చేయడానికి రాస్తున్నాను.', pron: 'ai am RYE-tin too FOHL-oh uhn my ap-pli-KAY-shun' },
        { en: 'I look forward to hearing from you soon.', te: 'వెలుతురుగా మీరు రావడం గురించి నేను ఆలోచిస్తాను.', pron: 'ai LURK FOR-ward to HERD-ing from yoo SOON' },
      ],
      practice: [
        { type: 'blank', before: 'Dear', after: 'Kumar,', options: ['Mr.', 'Ms.', 'Mrs.'], answer: 0, te: 'పురుషుడికి "Mr.".' },
        { type: 'mc', q: 'Professional email starts with:', options: ['Dear Mr. Kumar,', 'Hey guy!', 'Hi there!'], answer: 0, te: 'ఔపచారిక ఇమెయిల్ "Dear" తో ప్రారంభమవుతుంది.' },
        { type: 'speak', prompt: 'Say: Dear Mr. Kumar,', accept: ['dear mr kumar', 'hello mr kumar'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch5-l15', n: 15, title: 'Chapter 5 Review', te: 'అధ్యాయం 5 పునశ్చరణ',
      goal: 'Practice professional scenarios.',
      phrases: [
        { en: 'Tell me about yourself. I have two years of experience.', te: 'మీ గురించి రాయండి. నాకు రెండు సంవత్సరాల అనుభవం ఉంది.', pron: 'TEL me abaut yorself · ai hav TOO YEARS er-PEER-ens' },
        { en: 'I am fluent in English. My goal is to contribute to company success.', te: 'నేను ఇంగ్లీష్ తర్వాతి పెట్టుకుంటున్నాను. నా లక్ష్యం కంపెనీకి విజయం ఇవ్వడం.', pron: 'ai am FLU-ent in IN-glish · mai GOL is to kuh-NUB-tute' },
        { en: 'Thank you for your time. I look forward to hearing from you.', te: 'మీ సమయాన్ని కోసం ధన్యవాదాలు. మీరు రావడం గురించి నేను ఆలోచిస్తాను.', pron: 'thank yoo for yor TAIM · ai LURK FOR-ward to HERD-ing' },
      ],
      practice: [
        { type: 'blank', before: 'My goal is to', after: 'company success.', options: ['contribute to', 'ignore', 'waste'], answer: 0, te: '"contribute to" ప్రకృతిగా చేయడం.' },
        { type: 'mc', q: 'Professional closing phrase:', options: ['Thank you for your time.', 'See ya!', 'Bye bye!'], answer: 0, te: 'ఔపచారిక ముగింపు.' },
        { type: 'speak', prompt: 'Say: I am fluent in English.', accept: ['i am fluent in english', 'i speak fluent english'], te: 'చెప్పండి.' },
      ],
    },
  ],
};