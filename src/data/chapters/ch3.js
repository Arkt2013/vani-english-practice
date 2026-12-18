// Chapter 3: Ordering Items & Food — 15 lessons
export const CHAPTER_3 = {
  id: 'ch3',
  number: 3,
  title: 'Ordering Items & Food',
  te: 'ఆహారం & వస్తువులు ఆర్డర్ చేయడం',
  icon: 'Utensils',
  description: 'Ordering food, shopping, and handling money.',
  lessons: [
    {
      id: 'ch3-l1', n: 1, title: 'At the Restaurant', te: 'రెస్టారెంట్‌లో',
      goal: 'Order food politely.',
      phrases: [
        { en: 'Could I see the menu, please?', te: 'దయచేసి నాకు మెనూ చూపించగలరా?', pron: 'kud ai see thuh ME-noo' },
        { en: 'I would like a coffee.', te: 'నాకు ఒక కాఫీ కావాలి.', pron: 'ai wud laik a KOF-fee' },
        { en: 'Is this dish spicy?', te: 'ఈ వంటకం కారంగా ఉంటుందా?', pron: 'iz this dish SPAI-see' },
      ],
      practice: [
        { type: 'blank', before: 'Could I see the', after: ', please?', options: ['menu', 'money', 'man'], answer: 0, te: 'మెనూ అడగడానికి "menu".' },
        { type: 'mc', q: 'How do you politely order?', options: ['Give me coffee!', 'I would like a coffee.', 'I want coffee now.'], answer: 1, te: '"I would like" మర్యాదగా ఉంటుంది.' },
        { type: 'speak', prompt: 'Say: Could I see the menu, please?', accept: ['could i see the menu please', 'can i see the menu please'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l2', n: 2, title: 'Asking for the Bill', te: 'బిల్ అడగడం',
      goal: 'Finish your meal and pay.',
      phrases: [
        { en: 'Check, please.', te: 'బిల్ తీసుకురండి.', pron: 'CHEK pleez' },
        { en: 'How much is it?', te: 'ఎంతయ్యింది?', pron: 'how MUNCH iz it' },
        { en: 'Do you accept cards?', te: 'కార్డ్స్ తీసుకుంటారా?', pron: 'doo yoo ak-SEPT cards' },
      ],
      practice: [
        { type: 'blank', before: 'How', after: 'is it?', options: ['much', 'many', 'more'], answer: 0, te: 'ధర అడగడానికి "How much".' },
        { type: 'mc', q: 'When leaving, you ask for:', options: ['The menu', 'The check/bill', 'A friend'], answer: 1, te: 'బిల్ ని "check" అని కూడా అంటారు.' },
        { type: 'speak', prompt: 'Say: Check, please.', accept: ['check please', 'the check please'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l3', n: 3, title: 'Ordering Takeout', te: 'టేకవుట్ ఆర్డర్ చేయడం',
      goal: 'Get food packed to go.',
      phrases: [
        { en: 'I would like to order some food.', te: 'నేను కొంచెం ఆహారం ఆర్డర్ చేయాలనుకుంటున్నాను.', pron: 'ai wud laik too OR-der sum food' },
        { en: 'Is it for here or to go?', te: 'ఇక్కడే తింటారా లేదా తీసుకెళ్తారా?', pron: 'iz it for HEER or too GOH' },
        { en: 'To go, please.', te: 'తీసుకెళ్తాను.', pron: 'too GOH pleez' },
      ],
      practice: [
        { type: 'blank', before: 'Is it for here or', after: '?', options: ['to go', 'take it', 'eat'], answer: 0, te: 'తీసుకెళ్లడానికి "to go".' },
        { type: 'mc', q: 'You want to take food home. You say:', options: ['To go, please.', 'For here.', 'I am hungry.'], answer: 0, te: 'తీసుకెళ్లడానికి "to go" అనాలి.' },
        { type: 'speak', prompt: 'Say: To go, please.', accept: ['to go please', 'take out please'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l4', n: 4, title: 'Coffee Shop Order', te: 'కాఫీ షాపులో',
      goal: 'Customize your drink.',
      phrases: [
        { en: 'Can I get a large coffee?', te: 'నాకు పెద్ద కాఫీ ఇస్తారా?', pron: 'kan ai get a LARJ KOF-fee' },
        { en: 'With extra sugar, please.', te: 'కొంచెం ఎక్కువ చక్కెరతో.', pron: 'with EKS-tra SHOO-gar' },
        { en: 'No milk, please.', te: 'పాలు వద్దు.', pron: 'noh MILK pleez' },
      ],
      practice: [
        { type: 'blank', before: 'Can I get a', after: 'coffee?', options: ['large', 'big', 'long'], answer: 0, te: 'పెద్ద కప్పుకి "large".' },
        { type: 'mc', q: 'How do you ask for more sugar?', options: ['More sugar, please.', 'Less sugar.', 'Sugar no.'], answer: 0, te: 'ఎక్కువ కావాలంటే "More... please".' },
        { type: 'speak', prompt: 'Say: With extra sugar, please.', accept: ['with extra sugar please', 'with extra sugar'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l5', n: 5, title: 'Shopping: Asking Price', te: 'షాపింగ్: ధర అడగడం',
      goal: 'Find out how much an item costs.',
      phrases: [
        { en: 'How much does this cost?', te: 'దీని ధర ఎంత?', pron: 'how MUNCH duz this kost' },
        { en: 'Is it on sale?', te: 'దీని మీద ఏమైనా ఆఫర్ ఉందా?', pron: 'iz it on SAYL' },
        { en: 'That is too expensive!', te: 'అది చాలా ఖరీదు!', pron: 'that iz too ik-SPEN-siv' },
      ],
      practice: [
        { type: 'blank', before: 'How much', after: 'this cost?', options: ['does', 'do', 'did'], answer: 0, te: 'ధర అడగడానికి "does".' },
        { type: 'mc', q: '"Expensive" means:', options: ['Very cheap', 'Costs a lot of money', 'Free'], answer: 1, te: 'ఎక్కువ ధర ఉంటే "expensive" అంటారు.' },
        { type: 'speak', prompt: 'Say: How much does this cost?', accept: ['how much does this cost', 'how much does this cost?'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l6', n: 6, title: 'Shopping: Colors & Sizes', te: 'రంగులు & సైజులు',
      goal: 'Find what fits you.',
      phrases: [
        { en: 'Do you have this in blue?', te: 'ఇది బ్లూ కలర్‌లో ఉందా?', pron: 'doo yoo hav this in BLOO' },
        { en: 'Do you have a smaller size?', te: 'దీని కంటే చిన్న సైజు ఉందా?', pron: 'doo yoo hav a SMAL-ler saiz' },
        { en: 'Can I try this on?', te: 'నేను ఇది వేసుకుని చూడవచ్చా?', pron: 'kan ai TRAI this on' },
      ],
      practice: [
        { type: 'blank', before: 'Can I', after: 'this on?', options: ['try', 'take', 'put'], answer: 0, te: 'వేసుకుని చూడటానికి "try".' },
        { type: 'mc', q: 'What do you ask to check fitting?', options: ['Can I try this on?', 'Can I buy this?', 'Is it blue?'], answer: 0, te: 'fitting చూడడానికి "try on" అంటారు.' },
        { type: 'speak', prompt: 'Say: Can I try this on?', accept: ['can i try this on', 'can i try it on'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l7', n: 7, title: 'Making Payment', te: 'పేమెంట్ చేయడం',
      goal: 'Pay for your items.',
      phrases: [
        { en: 'I will pay by cash.', te: 'నేను నగదు ఇస్తాను.', pron: 'ai wil PAY bai KASH' },
        { en: 'Do you take UPI?', te: 'యూపీఐ తీసుకుంటారా?', pron: 'doo yoo TAYK yoo-pee-ai' },
        { en: 'Here is the money.', te: 'ఇదిగోండి డబ్బులు.', pron: 'HEER iz thuh MUN-ee' },
      ],
      practice: [
        { type: 'blank', before: 'I will pay', after: 'cash.', options: ['by', 'in', 'at'], answer: 0, te: 'నగదుతో చెల్లించడానికి "by cash".' },
        { type: 'mc', q: 'Which is a way to pay?', options: ['Cash', 'By friend', 'Walking'], answer: 0, te: 'Cash అనేది డబ్బు చెల్లించే పద్ధతి.' },
        { type: 'speak', prompt: 'Say: I will pay by cash.', accept: ['i will pay by cash', 'i will pay in cash'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l8', n: 8, title: 'Asking for Help in a Store', te: 'స్టోర్‌లో సాయం అడగడం',
      goal: 'Find products in a store.',
      phrases: [
        { en: 'Excuse me, where can I find soap?', te: 'క్షమించండి, సోప్ ఎక్కడ ఉంటుంది?', pron: 'ik-SKYOOZ mee · wair kan ai FAIND sohp' },
        { en: 'Do you have milk?', te: 'మీ దగ్గర పాలు ఉన్నాయా?', pron: 'doo yoo hav MILK' },
        { en: 'Thank you for your help.', te: 'మీ సాయానికి ధన్యవాదాలు.', pron: 'thank yoo for yor HELP' },
      ],
      practice: [
        { type: 'blank', before: 'Where can I', after: 'soap?', options: ['find', 'buy', 'take'], answer: 0, te: 'వస్తువు కోసం "find".' },
        { type: 'mc', q: 'If you can\'t find something, you say:', options: ['Where can I find...?', 'Give me...', 'I am leaving.'], answer: 0, te: 'వెతకడానికి "Where can I find".' },
        { type: 'speak', prompt: 'Say: Where can I find soap?', accept: ['where can i find soap', 'where can i find the soap'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l9', n: 9, title: 'Returning an Item', te: 'వస్తువుని తిరిగి ఇవ్వడం',
      goal: 'Handle broken or unwanted items.',
      phrases: [
        { en: 'I want to return this.', te: 'నేను ఇది తిరిగి ఇవ్వాలనుకుంటున్నాను.', pron: 'ai wont too ree-TURN this' },
        { en: 'It is broken.', te: 'ఇది పగిలిపోయింది.', pron: 'it iz BRO-kun' },
        { en: 'Can I get a refund?', te: 'నా డబ్బులు నాకు ఇస్తారా?', pron: 'kan ai get a REE-fund' },
      ],
      practice: [
        { type: 'blank', before: 'I want to', after: 'this.', options: ['return', 'take', 'keep'], answer: 0, te: 'తిరిగి ఇవ్వడానికి "return".' },
        { type: 'mc', q: '"Refund" means:', options: ['Getting money back', 'Paying more', 'Getting new item'], answer: 0, te: 'డబ్బులు తిరిగి రావడాన్ని refund అంటారు.' },
        { type: 'speak', prompt: 'Say: I want to return this.', accept: ['i want to return this', 'i want to return it'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l10', n: 10, title: 'Ordering Pizza', te: 'పిజ్జా ఆర్డర్ చేయడం',
      goal: 'Classic food ordering.',
      phrases: [
        { en: 'I would like a large pizza.', te: 'నాకు పెద్ద పిజ్జా కావాలి.', pron: 'ai wud laik a LARJ PIT-za' },
        { en: 'Add extra cheese, please.', te: 'ఎక్కువ చీజ్ వేయండి.', pron: 'ad EKS-tra CHEEZ pleez' },
        { en: 'How long will it take?', te: 'ఎంత సమయం పడుతుంది?', pron: 'how LONG wil it TAYK' },
      ],
      practice: [
        { type: 'blank', before: 'Add', after: 'cheese, please.', options: ['extra', 'less', 'more'], answer: 0, te: '"extra cheese" అంటారు.' },
        { type: 'mc', q: 'What is a pizza topping?', options: ['Cheese', 'Soap', 'Cash'], answer: 0, te: 'చీజ్ పిజ్జా మీద వేస్తారు.' },
        { type: 'speak', prompt: 'Say: Add extra cheese, please.', accept: ['add extra cheese please', 'add extra cheese'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l11', n: 11, title: 'At the Grocery Store', te: 'కిరాణా కొట్టులో',
      goal: 'Buy everyday necessities.',
      phrases: [
        { en: 'I need a bag of rice.', te: 'నాకు ఒక బస్తా బియ్యం కావాలి.', pron: 'ai need a BAG of RAIS' },
        { en: 'Do you have fresh vegetables?', te: 'మీ దగ్గర తాజా కూరగాయలు ఉన్నాయా?', pron: 'doo yoo hav fresh VEJ-tuh-bulz' },
        { en: 'Where is the fruit section?', te: 'పండ్ల విభాగం ఎక్కడ ఉంది?', pron: 'wair iz thuh FROOT SEK-shun' },
      ],
      practice: [
        { type: 'blank', before: 'Do you have', after: 'vegetables?', options: ['fresh', 'new', 'good'], answer: 0, te: '"fresh vegetables".' },
        { type: 'mc', q: 'What do you buy at a grocery store?', options: ['Vegetables', 'Car', 'Clothes'], answer: 0, te: 'కిరాణా కొట్టులో కూరగాయలు కొంటారు.' },
        { type: 'speak', prompt: 'Say: Do you have fresh vegetables?', accept: ['do you have fresh vegetables', 'do u have fresh vegetables'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l12', n: 12, title: 'Ordering Water', te: 'నీళ్లు అడగడం',
      goal: 'Ask for drinks in restaurants.',
      phrases: [
        { en: 'Can I have some water?', te: 'నాకు కొంచెం నీళ్లు ఇస్తారా?', pron: 'kan ai hav sum WA-ter' },
        { en: 'Is this bottled water?', te: 'ఇది బాటిల్ వాటరా?', pron: 'iz this BOT-uld WA-ter' },
        { en: 'No ice, please.', te: 'ఐస్ వద్దు.', pron: 'noh AYS pleez' },
      ],
      practice: [
        { type: 'blank', before: 'Can I have some', after: '?', options: ['water', 'weather', 'what'], answer: 0, te: 'నీళ్లు — "water".' },
        { type: 'mc', q: 'How do you ask for no ice?', options: ['No ice, please.', 'Ice is bad.', 'I want ice.'], answer: 0, te: '"No ice, please" అని అడుగుతారు.' },
        { type: 'speak', prompt: 'Say: Can I have some water?', accept: ['can i have some water', 'can i get some water'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l13', n: 13, title: 'At the Bakery', te: 'బేకరీలో',
      goal: 'Buy bread and sweets.',
      phrases: [
        { en: 'I would like a loaf of bread.', te: 'నాకు ఒక బ్రెడ్ ప్యాకెట్ కావాలి.', pron: 'ai wud laik a LOHF of BRED' },
        { en: 'Is this cake fresh?', te: 'ఈ కేక్ ఫ్రెష్‌గా ఉందా?', pron: 'iz this KAYK fresh' },
        { en: 'I will take two cookies.', te: 'నేను రెండు కుకీలు తీసుకుంటాను.', pron: 'ai wil TAYK too KOO-keez' },
      ],
      practice: [
        { type: 'blank', before: 'I will', after: 'two cookies.', options: ['take', 'give', 'make'], answer: 0, te: 'కొనడానికి "take".' },
        { type: 'mc', q: 'Bread is bought at a:', options: ['Bakery', 'Hospital', 'Bank'], answer: 0, te: 'బ్రెడ్ బేకరీలో కొంటారు.' },
        { type: 'speak', prompt: 'Say: I will take two cookies.', accept: ['i will take two cookies', 'i will take 2 cookies'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l14', n: 14, title: 'Shopping: Asking for a Discount', te: 'డిస్కౌంట్ అడగడం',
      goal: 'Try to get a better price.',
      phrases: [
        { en: 'Can you give me a discount?', te: 'నాకు ఏమైనా డిస్కౌంట్ ఇస్తారా?', pron: 'kan yoo giv mee a DIS-kownt' },
        { en: 'That is the best price.', te: 'అదే చివరి ధర.', pron: 'that iz thuh best PRAIS' },
        { en: 'I will buy it if it is cheaper.', te: 'తక్కువ ధర అయితే కొంటాను.', pron: 'ai wil bai it if it iz CHEE-per' },
      ],
      practice: [
        { type: 'blank', before: 'Can you give me a', after: '?', options: ['discount', 'discourse', 'distance'], answer: 0, te: 'ధర తగ్గించడానికి "discount".' },
        { type: 'mc', q: 'How to ask for a better price?', options: ['Can you give me a discount?', 'Give me this.', 'I like this.'], answer: 0, te: '"discount" — ధర తగ్గింపు.' },
        { type: 'speak', prompt: 'Say: Can you give me a discount?', accept: ['can you give me a discount', 'can u give me a discount'], te: 'చెప్పండి.' },
      ],
    },
    {
      id: 'ch3-l15', n: 15, title: 'Chapter 3 Review', te: 'అధ్యాయం 3 పునశ్చరణ',
      goal: 'Practice shopping and ordering.',
      phrases: [
        { en: 'I would like a coffee and a pizza.', te: 'నాకు ఒక కాఫీ, ఒక పిజ్జా కావాలి.', pron: 'ai wud laik a KOF-fee and a PIT-za' },
        { en: 'How much does it cost? Can I get a discount?', te: 'ధర ఎంత? కొంచెం డిస్కౌంట్ ఇస్తారా?', pron: 'how MUNCH duz it kost' },
        { en: 'I will pay by cash. Thank you!', te: 'నేను నగదు ఇస్తాను. ధన్యవాదాలు!', pron: 'ai wil PAY bai KASH' },
      ],
      practice: [
        { type: 'blank', before: 'I', after: 'like a coffee.', options: ['would', 'will', 'want'], answer: 0, te: '"would like" మర్యాదగా అడగడం.' },
        { type: 'mc', q: 'Select the correct phrase:', options: ['Check, please.', 'Check, good.', 'Check, I want.'], answer: 0, te: '"Check, please" అని అడగాలి.' },
        { type: 'speak', prompt: 'Say: I would like a coffee.', accept: ['i would like a coffee', 'i would like a coffee.'], te: 'చెప్పండి.' },
      ],
    },
  ],
};
