// Chapter 4: Asking for Directions & Travel — 15 lessons
export const CHAPTER_4 = {
  id: 'ch4',
  number: 4,
  title: 'Asking for Directions & Travel',
  te: 'దిశలు & యాత్ర గురించి అడగడం',
  icon: 'Map',
  description: 'Getting around the city and asking for help.',
  lessons: [
    {
      id: 'ch4-l1', n: 1, title: 'Asking Where to Go', te: 'ఎక్కడు వెళ్లడం గురించి అడగడం',
      goal: 'Ask about locations and directions.',
      phrases: [
        { en: 'Where is the bus stand?', te: 'బస్ స్టైండు ఎక్కడ ఉంది?', pron: 'wair iz thuh BUS STAND' },
        { en: 'How do I get to the airport?', te: 'అర్బాః ను ఎలా చేరుకోవాలి?', pron: 'how do ai get to thuh AIR-port' },
        { en: 'Is it far from here?', te: 'ఇక్కడ నుండి ఎంత దూరంగా ఉంది?', pron: 'iz it ferm from HEER' },
      ],
      practice: [
        { type: 'blank', before: 'Where is the', after: 'airport?', options: ['bus stand', 'school', 'hotel'], answer: 0, te: 'బస్ స్టైండ్ లేదా అర్బాః కోసం ఏమీ ఇవ్వడం.' },
        { type: 'mc', q: 'Which question asks about distance?', options: ['Where is the bus stand?', 'Is it far from here?', 'How do I get there?'], answer: 1, te: '"Is it far..." అంటే దూరం గురించి.' },
        { type: 'speak', prompt: 'Say: How do I get to the hospital?', accept: ['how do i get to the hospital', 'how to get to hospital'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l2', n: 2, title: 'Right and Left', te: 'డుందు & ఎడంపు',
      goal: 'Give directions using right and left.',
      phrases: [
        { en: 'Turn right at the traffic light.', te: 'ట్రాఫిక్ లైట్ వద్దు డుందుకు మారి.', pron: 'turn RYT at thuh TRAFF-ik LYT' },
        { en: 'Take the first left after the police station.', te: 'పాలీస్ స్టేషన్ తర్వాతి మొదటి ఎడంపులో.', pron: 'take thuh FIRST left after thuh PO-lee-s STAY-shun' },
        { en: 'Go straight for two kilometers.', te: 'రెండు కిలోమీటర్ల వైపు సాధిస్తారు.', pron: 'go STRAYT for TOO KIL-oh-meterz' },
      ],
      practice: [
        { type: 'blank', before: 'Turn', after: 'at the traffic light.', options: ['right', 'write', 'bright'], answer: 0, te: '"turn right" డుందుకు మారడం.' },
        { type: 'mc', q: 'After traffic light, you need directions. You say:', options: ['Turn right.', 'Go home.', 'Stop here.'], answer: 0, te: 'డుందుకు లేదా ఎడంపుకు మారి.' },
        { type: 'speak', prompt: 'Say: Take the first left.', accept: ['take the first left', 'take first left'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l3', n: 3, title: 'Asking About Time', te: 'సమయం గురించి అడగడం',
      goal: 'Find out when things happen.',
      phrases: [
        { en: 'What time is it?', te: 'ఇప్పుడు ఎంత సమయం?', pron: 'wot TAIM iz it' },
        { en: 'The bus comes at 7:30.', te: 'బస్ 7:30 కాలంలో వస్తుంది.', pron: 'thuh BUS kumz at SEV THIR-ty' },
        { en: 'I need to be there at 9 a.m.', te: 'నేను 9 గంటలో ఇక్కడికి వెళ్లాలి.', pron: 'ai need to bee THAIR at NINE A-M' },
      ],
      practice: [
        { type: 'blank', before: 'The bus comes at', after: '.', options: ['7:30', '7:00', '8:30'], answer: 0, te: '7 పవనం 30 నిమిషాలు.' },
        { type: 'mc', q: '9 a.m. means:', options: ['9 in the morning', '9 at night', '9 minutes'], answer: 0, te: '9 A.M. అంటే ముగ్గురు వరకు.' },
        { type: 'speak', prompt: 'Say: What time is it?', accept: ['what time is it', 'what time are you'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l4', n: 4, title: 'At the Bus Stand', te: 'బస్ స్టేండులో',
      goal: 'Buy tickets and ask about buses.',
      phrases: [
        { en: 'Which bus goes to Guntur?', te: 'గుంటూరుకి వెళ్లే బస్ ఏది?', pron: 'which BUS goes to GUN-tur' },
        { en: 'I need a ticket to Hyderabad.', te: 'హైదరాబాద్ కోసం రిక్షె కావాలి.', pron: 'ai need a TICK-et too HY-der-a-baad' },
        { en: 'Do you have a return ticket?', te: 'రిటర్న్ టికెట్ ఉందా?', pron: 'doo yoo hav a REE-turn TICK-et' },
      ],
      practice: [
        { type: 'blank', before: 'Which bus', after: 'Guntur?', options: ['goes to', 'go too', 'go for'], answer: 0, te: 'గుంటూరు వెళ్లడానికి "goes to".' },
        { type: 'mc', q: 'To go to another city, you need:', options: ['Ticket', 'Phone', 'Key'], answer: 0, te: 'రిక్షె కావాలి.' },
        { type: 'speak', prompt: 'Say: I need a ticket to Chennai.', accept: ['i need a ticket to chennai', 'i need ticket to chennai'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l5', n: 5, title: 'Asking for a Taxi', te: 'ట్యాక్సీ అడగడం',
      goal: 'Hail a taxi or call one.',
      phrases: [
        { en: 'Can I take a taxi?', te: 'నేను ట్యాక్సీ తీసుకోవాలు?', pron: 'kan ai TAYK a TAK-see' },
        { en: 'How much for 10 kilometers?', te: '10 కిలోమీటర్ల కోసం ఎంత?', pron: 'how MUNCH for TEN KIL-oh-meterz' },
        { en: 'Please take me to the railway station.', te: 'రైల్వే స్టేషన్ వరకు తీసుకురండి.', pron: 'please TAYK mee to thuh RAY-lay STAY-shun' },
      ],
      practice: [
        { type: 'blank', before: 'Please take me to', after: 'railway station.', options: ['the', 'a', 'an'], answer: 0, te: '"the railway station".' },
        { type: 'mc', q: 'Which is the correct way to ask for a ride?', options: ['Can I take a taxi?', 'Can I buy a taxi?', 'Can I drive a taxi?'], answer: 0, te: 'ట్యాక్సీ తీసుకోవడానికి "can I take".' },
        { type: 'speak', prompt: 'Say: How much for 10 kilometers?', accept: ['how much for 10 kilometers', 'how much for 10 km'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l6', n: 6, title: 'Hotel Check-in', te: 'హోటల్ చేక్-ఇన్',
      goal: 'Check into a hotel.',
      phrases: [
        { en: 'I have a reservation.', te: 'నేను బుకింగ్ చేసి ఉన్నాను.', pron: 'ai hav a rez-er-VAY-shun' },
        { en: 'Can I see the room?', te: 'నేను రూం చూచగలరా?', pron: 'kan ai see thuh ROOM' },
        { en: 'I need an extra towel.', te: 'ఎక్కువ టౌల్ కావాలి.', pron: 'ai need an EK-stra TOL' },
      ],
      practice: [
        { type: 'blank', before: 'I', after: 'reservation.', options: ['have', 'have a', 'am having'], answer: 1, te: '"I have a reservation" అంటారు.' },
        { type: 'mc', q: 'After checking in, you ask for:', options: ['The room', 'The key', 'All of the above'], answer: 2, te: 'రూం, కీ ఇవ్వడం.' },
        { type: 'speak', prompt: 'Say: Can I see the room?', accept: ['can i see the room', 'can i visit the room'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l7', n: 7, title: 'In Your Luggage', te: 'మీ బ్యాగ్ లో',
      goal: 'Talk about travel items you brought.',
      phrases: [
        { en: 'I have brought my passport.', te: 'నేను పాస్‌పోర్ట్ తీసుకుచేరాను.', pron: 'ai hav brought my PASS-port' },
        { en: 'Do you have a visa?', te: 'మీ విసా ఉందా?', pron: 'doo yoo hav a VEE-za' },
        { en: 'My luggage is very heavy.', te: 'నా బ్యాగ్ చాలా భారీ.', pron: 'mai LUG-gij iz ve-ree HEEVY' },
      ],
      practice: [
        { type: 'blank', before: 'My luggage is', after: 'heavy.', options: ['very', 'not', 'too'], answer: 0, te: 'భారీగా ఉందని చెప్పడం.' },
        { type: 'mc', q: 'What do you need to travel abroad?', options: ['Passport', 'Wallet', 'All of the above'], answer: 2, te: 'అంతరా యాత్రకు అవసరాలు ఎలా ఒకటి.' },
        { type: 'speak', prompt: 'Say: I have brought my passport.', accept: ['i have brought my passport', 'i brought my passport'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l8', n: 8, title: 'At the Train Station', te: 'రైల్ స్టేషన్‌లో',
      goal: 'Navigate train travel.',
      phrases: [
        { en: 'Which platform is for Bangalore?', te: 'బంగాళాకి ఏ ప్లాట్‌ఫారం?', pron: 'which PLAT-form iz for BANG-lah-lah' },
        { en: 'The train arrives at 6:45.', te: 'ట్రెయిన్ 6:45 కాలంలో వస్తుంది.', pron: 'thuh TRAIN ar-RAYVZ at SIX FORTY-FIVE' },
        { en: 'Where is the waiting area?', te: 'వైటింగ్ ఏరియా ఎక్కడ?', pron: 'wair iz thuh WAY-ting AR-ee-uh' },
      ],
      practice: [
        { type: 'blank', before: 'The train arrives at', after: '6:45.', options: ['at', 'in', 'on'], answer: 0, te: '"arrives at" సమయం చెప్పడం.' },
        { type: 'mc', q: 'To find your train, you look for:', options: ['Platform number', 'Hotel name', 'Bus ticket'], answer: 0, te: 'ట్రెయిన్ కోసం ప్లాట్‌ఫారం.' },
        { type: 'speak', prompt: 'Say: Which platform is for Bangalore?', accept: ['which platform is for bangalore', 'which platform bangalore'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l9', n: 9, title: 'Asking for Restaurants', te: 'రెస్టారాంట్లు కనుగొనడం',
      goal: 'Find food places nearby.',
      phrases: [
        { en: 'Where can I find a good restaurant?', te: 'నేను మంచి రెస్టారాంట్ కనుగొనవచ్చా?', pron: 'wair kan ai FAIND a gud RES-tuh-raunt' },
        { en: 'Do you serve vegetarian food?', te: 'మీ వెజటరియన్ ఆచారము ఇస్తారా?', pron: 'doo yoo SERVE veg-uhn-TAIR-ree-uhn FOOD' },
        { en: 'I am a non-smoker.', te: 'నేను నాన్-స్మొకర్.', pron: 'ai am a NON-smoker' },
      ],
      practice: [
        { type: 'blank', before: 'I am a', after: '.', options: ['non-smoker', 'smoker', 'speaker'], answer: 0, te: '"non-smoker" వాడడం విధినిర్దేశం.' },
        { type: 'mc', q: 'To ask about vegetarian options:', options: ['Do you serve vegetarian food?', 'Do you have meat?', 'Do you have alcohol?'], answer: 0, te: 'వెజటరియన్ ఆచారం గురించి అడగడం.' },
        { type: 'speak', prompt: 'Say: Do you serve vegetarian food?', accept: ['do you serve vegetarian food', 'do u serve veg food'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l10', n: 10, title: 'Emergency: Police Station', te: 'అత్యుక్త సందర్భాల్లో',
      goal: 'Ask for help in emergencies.',
      phrases: [
        { en: 'I need to report a crime.', te: 'నేను అసల్లి రిపోర్ట్ చేయాలనుకుంటున్నాను.', pron: 'ai need to ri-PORT a CRIME' },
        { en: 'Where is the nearest police station?', te: 'అత్యక్ష పాలీస్ స్టేషన్ ఎక్కడ?', pron: 'wair iz thuh NEER-est PO-lee-s STAY-shun' },
        { en: 'Help! I have lost my passport.', te: 'సహాయం! నా పాస్‌పోర్ట్ కోల పోయింది.', pron: 'HELP · ai hav lost my PASS-port' },
      ],
      practice: [
        { type: 'blank', before: 'I', after: 'lost my passport.', options: ['have', 'am', 'are'], answer: 0, te: 'పాస్‌పోర్ట్ కోల పడడానికి "have lost".' },
        { type: 'mc', q: 'In an emergency, you should:', options: ['Call police', 'Wait at home', 'Go shopping'], answer: 0, te: 'అత్యుక్త సమయంలో పాలీస్ ఫోన్ చేయాలి.' },
        { type: 'speak', prompt: 'Say: Where is the nearest police station?', accept: ['where is the nearest police station', 'where is nearest police station'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l11', n: 11, title: 'Tourist Attractions', te: 'ప్రయాణ స్థలాలు',
      goal: 'Ask about famous places.',
      phrases: [
        { en: 'What are the main attractions here?', te: 'ఇక్కడి ముఖ్యమైన ఆకర్షణలు ఏమిటి?', pron: 'wut ar thuh MAIN at-RAK-shuns here' },
        { en: 'The monastery is very beautiful.', te: 'దెవరాలు చాలా అందమైనది.', pron: 'thuh MON-es-tery iz ve-ree BYOO-ti-ful' },
        { en: 'There is an entrance fee.', te: 'దర్జా ఫీ ఉంది.', pron: 'thair iz an en-TRANSE fee' },
      ],
      practice: [
        { type: 'blank', before: 'There is an', after: 'fee.', options: ['entrance', 'exit', 'address'], answer: 0, te: 'దర్జా ఫీ "entrance fee".' },
        { type: 'mc', q: 'An attraction is:', options: ['A tourist spot', 'A restaurant', 'A hotel'], answer: 0, te: 'ప్రయాణ స్థలం అనేది attraction.' },
        { type: 'speak', prompt: 'Say: The temple is very beautiful.', accept: ['the temple is very beautiful', 'temple is very beautiful'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l12', n: 12, title: 'Asking for Phone Numbers', te: 'ఫోన్ నంబర్ అడగడం',
      goal: 'Get contact information.',
      phrases: [
        { en: 'Could I have your phone number?', te: 'మీ ఫోన్ నంబర్ ఇవ్వగలరా?', pron: 'kud ai hav yor FONE-num-ber' },
        { en: 'Is this your office?', te: 'ఇది మీ కార్యాలయం?', pron: 'iz this yor OF-ees' },
        { en: 'Please write it down.', te: 'దయచేసి బయట రాయండి.', pron: 'please RYTE it down' },
      ],
      practice: [
        { type: 'blank', before: 'Could I have your', after: '?', options: ['phone number', 'name', 'email'], answer: 0, te: 'ఫోన్ నంబర్ పొందడానికి.' },
        { type: 'mc', q: 'To get someone\'s contact, you ask:', options: ['Could I have your phone number?', 'Where is your house?', 'What is your name?'], answer: 0, te: '"phone number" అడగడం.' },
        { type: 'speak', prompt: 'Say: Could I have your phone number?', accept: ['can i have your phone number', 'could i get your phone number'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l13', n: 13, title: 'Asking About Prices', te: 'ధరలు గురించి అడగడం',
      goal: 'Compare costs while traveling.',
      phrases: [
        { en: 'Is this the right price?', te: 'ఇది సరైన ధర?', pron: 'iz this thuh RYFT PRAIS' },
        { en: 'Can you show me another option?', te: 'మీకు మరో ఎంపికని చూపించగలరా?', pron: 'kan yoo SHOW me aOTH-er OP-shun' },
        { en: 'It is cheaper than that one.', te: 'అది ఆ పైన తక్కువ.', pron: 'it iz CHEER-er than that WUN' },
      ],
      practice: [
        { type: 'blank', before: 'It is', after: 'than that one.', options: ['cheaper', 'more', 'less'], answer: 0, te: '"cheaper than" అంటే తక్కువ ధర.' },
        { type: 'mc', q: 'To compare prices, you might say:', options: ['Is this the right price?', 'Give me money', 'Take the bus'], answer: 0, te: 'ధర "right price" అని అడగాలి.' },
        { type: 'speak', prompt: 'Say: Is this the right price?', accept: ['is this the right price', 'is this a right price'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l14', n: 14, title: 'Lost Items', te: 'కొలాపు వస్తువులు',
      goal: 'Report lost belongings.',
      phrases: [
        { en: 'I have lost my wallet.', te: 'నేను నా బాయ్‌లెట్ కోల పోయింది.', pron: 'ai hav lost my WOL-let' },
        { en: 'Have you seen my phone?', te: 'మీ ఫోన్ మీరు చూసుకున్నారా?', pron: 'haf yoo seen my FONE' },
        { en: 'Please call the hotel reception.', te: 'దయచేసి హోటల్ రిసెప్షన్ ఫోన్ చేయండి.', pron: 'please KOL the HOH-tal re-sep-shun' },
      ],
      practice: [
        { type: 'blank', before: 'Please call the', after: 'reception.', options: ['hotel', 'police', 'store'], answer: 0, te: 'హోటల్‌లో నిలిపి ఉండే స్థలం.' },
        { type: 'mc', q: 'If you lose something valuable, you:', options: ['Report to hotel/reception', 'Keep walking', 'Ignore it'], answer: 0, te: 'కొలాపు వస్తువు తెలిపాలి.' },
        { type: 'speak', prompt: 'Say: I have lost my passport.', accept: ['i have lost my passport', 'i lost my passport'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch4-l15', n: 15, title: 'Chapter 4 Review', te: 'అధ్యాయం 4 పునశ్చరణ',
      goal: 'Practice directions and travel.',
      phrases: [
        { en: 'Where is the nearest bus stand? How do I get there?', te: 'అత్యక్ష బస్ స్టైండు ఎక్కడ? అక్కడ ఎలా చేరుకోవాలి?', pron: 'wair iz thuh NEER-est BUS STAND' },
        { en: 'Turn left after the police station. Is it far?', te: 'పాలీస్ స్టేషన్ తర్వాతి ఎడంపులో. దూరంగా ఉందా?', pron: 'turn LEFT after thuh PO-lee-s STAY-shun' },
        { en: 'I need a taxi. Please take me to my hotel.', te: 'నాకు ట్యాక్సీ కావాలి. దయచేసి నా హోటల్ వరకు తీసుకురండి.', pron: 'ai need a TAK-see' },
      ],
      practice: [
        { type: 'blank', before: 'Turn left', after: 'police station.', options: ['after', 'before', 'near'], answer: 0, te: '"turn left after" డుందు తర్వాత.' },
        { type: 'mc', q: 'Correct travel phrase:', options: ['I need a taxi. Please take me to my hotel.', 'I want to go home.', 'The bus is late.'], answer: 0, te: 'ట్యాక్సీ వినియోగం.' },
        { type: 'speak', prompt: 'Say: Is it far?', accept: ['is it far', 'is far'], te: 'చెప్పండి.' },
      ],
    },
  ],
};
