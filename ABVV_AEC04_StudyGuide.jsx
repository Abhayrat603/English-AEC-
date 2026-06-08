import { useState } from "react";

const data = {
  syllabus: {
    university: "Atal Bihari Vajpayee Vishwavidyalaya (ABVV), Bilaspur, Chhattisgarh",
    course: "Bachelor of Science (B.Sc.)",
    semester: "IV (Fourth Semester)",
    session: "2024–2025",
    subjectName: "Communicative English and Soft Skills",
    subjectCode: "AEC-04",
    totalMarks: 50,
    eseMarks: 35,
    internalMarks: 15,
  },
  examPattern: [
    { q: "Q1", desc: "Objective / MCQ Questions (Unit-1 only)", marks: "5 × 1 = 5 Marks", color: "#f59e0b" },
    { q: "Q2", desc: "Vocabulary (5 Marks) + Unseen Passage (5 Marks)", marks: "10 Marks", color: "#10b981" },
    { q: "Q3", desc: "Long Answer Questions from Unit-3 & Unit-4", marks: "20 Marks", color: "#6366f1" },
  ],
  units: [
    {
      id: 1,
      title: "What is Communication?",
      hindi: "संचार क्या है?",
      periods: 8,
      marks: "5 Marks (MCQ)",
      color: "#f59e0b",
      bg: "#fef3c7",
      chapters: ["Purpose of Communication", "Types of Communication", "Motivating Factors", "Barriers of Communication"],
      topics: ["Purpose of Communication (संचार का उद्देश्य)", "Verbal & Non-Verbal Communication (मौखिक और अमौखिक)", "Intrinsic & Extrinsic Motivation (आंतरिक और बाह्य प्रेरणा)", "Internal & External Barriers (आंतरिक और बाह्य बाधाएं)"],
      importance: "⭐⭐⭐ Very High – MCQ का पूरा 5 नंबर यहीं से आता है",
      mcqs: [
        { q: "The word 'Communication' is derived from the Latin word:", opts: ["A) Communicare", "B) Communis", "C) Communico", "D) Communitas"], ans: "B) Communis", hindi: "शब्द 'Communication' किस Latin शब्द से आया है?", prob: "Very High" },
        { q: "Which of the following is NOT a type of verbal communication?", opts: ["A) Speaking", "B) Writing", "C) Gesture", "D) Reading"], ans: "C) Gesture", hindi: "निम्नलिखित में से कौन सा मौखिक संचार नहीं है?", prob: "Very High" },
        { q: "Body language is an example of:", opts: ["A) Verbal Communication", "B) Non-Verbal Communication", "C) Written Communication", "D) Formal Communication"], ans: "B) Non-Verbal Communication", hindi: "Body language किसका उदाहरण है?", prob: "Very High" },
        { q: "Which barrier arises due to lack of common language?", opts: ["A) Physical barrier", "B) Psychological barrier", "C) Linguistic barrier", "D) Organizational barrier"], ans: "C) Linguistic barrier", hindi: "सामान्य भाषा की कमी से कौन सी बाधा उत्पन्न होती है?", prob: "High" },
        { q: "Intrinsic motivation comes from:", opts: ["A) External rewards", "B) Internal desire", "C) Punishment", "D) Social pressure"], ans: "B) Internal desire", hindi: "Intrinsic motivation कहाँ से आती है?", prob: "High" },
        { q: "The primary purpose of communication is to:", opts: ["A) Entertain", "B) Transfer information", "C) Confuse", "D) Dominate"], ans: "B) Transfer information", hindi: "संचार का प्राथमिक उद्देश्य क्या है?", prob: "Very High" },
        { q: "Noise in communication refers to:", opts: ["A) Loud sound only", "B) Any barrier to message", "C) Musical sound", "D) Speaker's voice"], ans: "B) Any barrier to message", hindi: "संचार में Noise का अर्थ है?", prob: "High" },
        { q: "Which of the following is an external barrier to communication?", opts: ["A) Prejudice", "B) Emotions", "C) Noise", "D) Attitude"], ans: "C) Noise", hindi: "संचार में बाह्य बाधा कौन सी है?", prob: "Very High" },
        { q: "Feedback in communication means:", opts: ["A) Sender's message", "B) Receiver's response", "C) Channel used", "D) Encoding process"], ans: "B) Receiver's response", hindi: "संचार में Feedback का अर्थ है?", prob: "High" },
        { q: "Formal communication follows:", opts: ["A) Grapevine", "B) Prescribed channels", "C) Gossip", "D) Random paths"], ans: "B) Prescribed channels", hindi: "औपचारिक संचार किसका पालन करता है?", prob: "High" },
        { q: "Which is an example of non-verbal communication?", opts: ["A) Letter", "B) Email", "C) Eye contact", "D) Speech"], ans: "C) Eye contact", hindi: "अमौखिक संचार का उदाहरण कौन सा है?", prob: "Very High" },
        { q: "The sender in communication is also called:", opts: ["A) Receiver", "B) Encoder", "C) Decoder", "D) Channel"], ans: "B) Encoder", hindi: "संचार में sender को क्या कहते हैं?", prob: "Medium" },
        { q: "Extrinsic motivation is driven by:", opts: ["A) Inner passion", "B) External rewards like money", "C) Personal satisfaction", "D) Creativity"], ans: "B) External rewards like money", hindi: "Extrinsic motivation किससे प्रेरित होती है?", prob: "High" },
        { q: "Communication is a:", opts: ["A) One-way process", "B) Two-way process", "C) Three-way process", "D) None of these"], ans: "B) Two-way process", hindi: "संचार एक कैसी प्रक्रिया है?", prob: "Very High" },
        { q: "Which of the following is a psychological barrier?", opts: ["A) Noise", "B) Distance", "C) Prejudice", "D) Poor lighting"], ans: "C) Prejudice", hindi: "मनोवैज्ञानिक बाधा कौन सी है?", prob: "Very High" },
      ],
      twoMark: [
        { q: "What is communication? Define it briefly.", hindi: "संचार क्या है? संक्षेप में परिभाषित करें।", prob: "Very High" },
        { q: "Differentiate between verbal and non-verbal communication.", hindi: "मौखिक और अमौखिक संचार में अंतर स्पष्ट करें।", prob: "Very High" },
        { q: "What are the barriers of communication?", hindi: "संचार की बाधाएं क्या हैं?", prob: "High" },
        { q: "What is intrinsic motivation?", hindi: "आंतरिक प्रेरणा क्या होती है?", prob: "High" },
        { q: "Define extrinsic motivation with example.", hindi: "बाह्य प्रेरणा को उदाहरण सहित परिभाषित करें।", prob: "High" },
        { q: "What are internal barriers of communication?", hindi: "आंतरिक संचार बाधाएं क्या हैं?", prob: "High" },
        { q: "Give two examples of non-verbal communication.", hindi: "अमौखिक संचार के दो उदाहरण दीजिए।", prob: "Medium" },
        { q: "What is the purpose of communication in daily life?", hindi: "दैनिक जीवन में संचार का उद्देश्य क्या है?", prob: "High" },
        { q: "What is feedback in communication?", hindi: "संचार में feedback क्या होता है?", prob: "High" },
        { q: "Define the term 'noise' in communication.", hindi: "संचार में 'noise' शब्द को परिभाषित करें।", prob: "Medium" },
      ],
      fiveMark: [
        { q: "Explain the purpose and importance of communication in detail.", hindi: "संचार के उद्देश्य और महत्व को विस्तार से समझाइए।", marks: 5, prob: "Very High" },
        { q: "What are the types of communication? Explain verbal and non-verbal communication with examples.", hindi: "संचार के प्रकार क्या हैं? उदाहरण सहित समझाइए।", marks: 5, prob: "Very High" },
        { q: "Discuss the barriers of communication (internal and external) in detail.", hindi: "संचार की बाधाओं (आंतरिक और बाह्य) को विस्तार से समझाइए।", marks: 5, prob: "Very High" },
        { q: "Explain intrinsic and extrinsic motivating factors in communication.", hindi: "संचार में आंतरिक और बाह्य प्रेरक कारकों को समझाइए।", marks: 5, prob: "High" },
        { q: "What is the process of communication? Explain with a diagram.", hindi: "संचार की प्रक्रिया क्या है? चित्र सहित समझाइए।", marks: 5, prob: "High" },
        { q: "How can we overcome barriers to effective communication?", hindi: "प्रभावी संचार की बाधाओं को कैसे दूर किया जा सकता है?", marks: 5, prob: "High" },
        { q: "Distinguish between formal and informal communication.", hindi: "औपचारिक और अनौपचारिक संचार में अंतर स्पष्ट करें।", marks: 5, prob: "Medium" },
        { q: "Explain the role of body language in non-verbal communication.", hindi: "अमौखिक संचार में body language की भूमिका समझाइए।", marks: 5, prob: "High" },
        { q: "What are the elements of the communication process?", hindi: "संचार प्रक्रिया के तत्व कौन से हैं?", marks: 5, prob: "Medium" },
        { q: "Discuss the importance of effective communication in professional life.", hindi: "व्यावसायिक जीवन में प्रभावी संचार का महत्व समझाइए।", marks: 5, prob: "High" },
      ],
    },
    {
      id: 2,
      title: "Building Vocabulary",
      hindi: "शब्द भंडार निर्माण",
      periods: 7,
      marks: "10 Marks (Vocab 5 + Passage 5)",
      color: "#10b981",
      bg: "#d1fae5",
      chapters: ["Use of Dictionary", "Synonyms & Antonyms", "Phrasal Verbs, Idioms & Phrases", "Unseen Passage"],
      topics: ["Dictionary Usage (शब्दकोश का उपयोग)", "Synonyms (पर्यायवाची)", "Antonyms (विलोम)", "Phrasal Verbs (क्रिया-वाक्यांश)", "Idioms & Phrases (मुहावरे)", "Unseen Passage (अपठित गद्यांश)"],
      importance: "⭐⭐⭐ Very High – 10 अंक निश्चित रूप से यहाँ से",
      synonyms: [
        { word: "Abundant", syn: "Plentiful", hindi: "प्रचुर" }, { word: "Brave", syn: "Courageous", hindi: "साहसी" },
        { word: "Calm", syn: "Peaceful", hindi: "शांत" }, { word: "Diligent", syn: "Hardworking", hindi: "परिश्रमी" },
        { word: "Eager", syn: "Enthusiastic", hindi: "उत्सुक" }, { word: "Feeble", syn: "Weak", hindi: "कमजोर" },
        { word: "Gracious", syn: "Polite", hindi: "विनम्र" }, { word: "Hostile", syn: "Unfriendly", hindi: "शत्रुतापूर्ण" },
        { word: "Intelligent", syn: "Clever", hindi: "बुद्धिमान" }, { word: "Jovial", syn: "Cheerful", hindi: "प्रसन्न" },
        { word: "Knowledge", syn: "Wisdom", hindi: "ज्ञान" }, { word: "Luminous", syn: "Bright", hindi: "चमकीला" },
        { word: "Magnificent", syn: "Splendid", hindi: "शानदार" }, { word: "Narrate", syn: "Describe", hindi: "वर्णन करना" },
        { word: "Obscure", syn: "Unclear", hindi: "अस्पष्ट" }, { word: "Profound", syn: "Deep", hindi: "गहरा" },
        { word: "Rapid", syn: "Swift", hindi: "तेज" }, { word: "Sincere", syn: "Genuine", hindi: "ईमानदार" },
        { word: "Triumph", syn: "Victory", hindi: "जीत" }, { word: "Unique", syn: "Rare", hindi: "अनोखा" },
        { word: "Vivid", syn: "Clear", hindi: "स्पष्ट" }, { word: "Wise", syn: "Prudent", hindi: "विवेकी" },
        { word: "Yield", syn: "Produce", hindi: "उत्पन्न करना" }, { word: "Zeal", syn: "Passion", hindi: "जोश" },
        { word: "Assist", syn: "Help", hindi: "सहायता करना" },
      ],
      antonyms: [
        { word: "Absent", ant: "Present", hindi: "अनुपस्थित / उपस्थित" }, { word: "Ancient", ant: "Modern", hindi: "प्राचीन / आधुनिक" },
        { word: "Bold", ant: "Timid", hindi: "साहसी / कायर" }, { word: "Cruel", ant: "Kind", hindi: "क्रूर / दयालु" },
        { word: "Dark", ant: "Light", hindi: "अंधेरा / प्रकाश" }, { word: "Enemy", ant: "Friend", hindi: "शत्रु / मित्र" },
        { word: "False", ant: "True", hindi: "झूठ / सच" }, { word: "Giant", ant: "Tiny", hindi: "विशाल / छोटा" },
        { word: "Hate", ant: "Love", hindi: "घृणा / प्रेम" }, { word: "Ignorant", ant: "Knowledgeable", hindi: "अज्ञानी / ज्ञानी" },
        { word: "Joy", ant: "Sorrow", hindi: "खुशी / दुख" }, { word: "Kind", ant: "Cruel", hindi: "दयालु / क्रूर" },
        { word: "Lazy", ant: "Diligent", hindi: "आलसी / परिश्रमी" }, { word: "Miser", ant: "Generous", hindi: "कंजूस / उदार" },
        { word: "Noisy", ant: "Silent", hindi: "शोरगुल / शांत" }, { word: "Optimist", ant: "Pessimist", hindi: "आशावादी / निराशावादी" },
        { word: "Praise", ant: "Criticize", hindi: "प्रशंसा / आलोचना" }, { word: "Quick", ant: "Slow", hindi: "तेज / धीमा" },
        { word: "Rich", ant: "Poor", hindi: "अमीर / गरीब" }, { word: "Strong", ant: "Weak", hindi: "मजबूत / कमजोर" },
        { word: "Truth", ant: "Lie", hindi: "सत्य / असत्य" }, { word: "Unity", ant: "Division", hindi: "एकता / विभाजन" },
        { word: "Victory", ant: "Defeat", hindi: "जीत / हार" }, { word: "Wise", ant: "Foolish", hindi: "बुद्धिमान / मूर्ख" },
        { word: "Youth", ant: "Old age", hindi: "युवावस्था / वृद्धावस्था" },
      ],
      idioms: [
        { idiom: "Break the ice", meaning: "बातचीत शुरू करना" },
        { idiom: "Bite the bullet", meaning: "कठिन परिस्थिति सहना" },
        { idiom: "Hit the nail on the head", meaning: "बिल्कुल सही कहना" },
        { idiom: "Once in a blue moon", meaning: "बहुत कम बार" },
        { idiom: "Spill the beans", meaning: "राज उगल देना" },
        { idiom: "Cost an arm and a leg", meaning: "बहुत महंगा होना" },
        { idiom: "Under the weather", meaning: "बीमार महसूस करना" },
        { idiom: "Beat around the bush", meaning: "बात घुमाकर कहना" },
        { idiom: "Burn the midnight oil", meaning: "देर रात तक काम करना" },
        { idiom: "A blessing in disguise", meaning: "छुपा हुआ वरदान" },
      ],
      phrasalVerbs: [
        { pv: "Give up", meaning: "हार मान लेना / छोड़ देना" },
        { pv: "Look up", meaning: "शब्दकोश में देखना / खोजना" },
        { pv: "Call off", meaning: "रद्द करना" },
        { pv: "Put off", meaning: "स्थगित करना" },
        { pv: "Take off", meaning: "उड़ान भरना / उतारना" },
        { pv: "Break down", meaning: "टूट जाना / रो पड़ना" },
        { pv: "Carry on", meaning: "जारी रखना" },
        { pv: "Come across", meaning: "अचानक मिलना" },
        { pv: "Turn up", meaning: "प्रकट होना / उपस्थित होना" },
        { pv: "Set up", meaning: "स्थापित करना" },
      ],
      mcqs: [
        { q: "A 'Dictionary' is used to find:", opts: ["A) Grammar rules only", "B) Meaning, pronunciation, spelling", "C) Story plots", "D) Mathematical formulas"], ans: "B) Meaning, pronunciation, spelling", hindi: "शब्दकोश का उपयोग किसके लिए किया जाता है?", prob: "Very High" },
        { q: "The synonym of 'Happy' is:", opts: ["A) Sad", "B) Angry", "C) Joyful", "D) Tired"], ans: "C) Joyful", hindi: "'Happy' का पर्यायवाची क्या है?", prob: "Very High" },
        { q: "The antonym of 'Brave' is:", opts: ["A) Bold", "B) Coward", "C) Strong", "D) Active"], ans: "B) Coward", hindi: "'Brave' का विलोम क्या है?", prob: "Very High" },
        { q: "'Break the ice' means:", opts: ["A) Break something", "B) Start a conversation", "C) Freeze water", "D) End a fight"], ans: "B) Start a conversation", hindi: "'Break the ice' का अर्थ है?", prob: "High" },
        { q: "The phrasal verb 'Give up' means:", opts: ["A) To start", "B) To surrender/quit", "C) To give a gift", "D) To rise up"], ans: "B) To surrender/quit", hindi: "'Give up' का अर्थ है?", prob: "Very High" },
        { q: "Which of the following is a phrasal verb?", opts: ["A) Run", "B) Look up", "C) Happy", "D) Quickly"], ans: "B) Look up", hindi: "निम्न में से कौन सा phrasal verb है?", prob: "High" },
        { q: "Synonym of 'Brave' is:", opts: ["A) Coward", "B) Timid", "C) Courageous", "D) Weak"], ans: "C) Courageous", hindi: "'Brave' का पर्यायवाची क्या है?", prob: "Very High" },
        { q: "Antonym of 'Ancient' is:", opts: ["A) Old", "B) Modern", "C) Classic", "D) Vintage"], ans: "B) Modern", hindi: "'Ancient' का विलोम क्या है?", prob: "High" },
        { q: "'Burn the midnight oil' means:", opts: ["A) Burn candles", "B) Work late at night", "C) Waste oil", "D) Light a fire"], ans: "B) Work late at night", hindi: "'Burn the midnight oil' का अर्थ?", prob: "High" },
        { q: "An 'Idiom' is:", opts: ["A) A single word", "B) A phrase with figurative meaning", "C) A grammar rule", "D) A type of sentence"], ans: "B) A phrase with figurative meaning", hindi: "Idiom क्या होता है?", prob: "High" },
        { q: "Synonym of 'Rapid' is:", opts: ["A) Slow", "B) Fast/Swift", "C) Lazy", "D) Calm"], ans: "B) Fast/Swift", hindi: "'Rapid' का पर्यायवाची?", prob: "High" },
        { q: "'Put off' means:", opts: ["A) To start", "B) To postpone", "C) To cancel permanently", "D) To wear"], ans: "B) To postpone", hindi: "'Put off' का अर्थ?", prob: "High" },
        { q: "Which is an antonym pair?", opts: ["A) Happy-Joyful", "B) Rich-Wealthy", "C) Strong-Weak", "D) Fast-Swift"], ans: "C) Strong-Weak", hindi: "कौन सा विलोम जोड़ा है?", prob: "High" },
        { q: "The unseen passage tests the skill of:", opts: ["A) Grammar", "B) Comprehension", "C) Translation", "D) Memorization"], ans: "B) Comprehension", hindi: "Unseen passage किस कौशल को परखता है?", prob: "Very High" },
        { q: "How are words arranged in a dictionary?", opts: ["A) By length", "B) Alphabetically", "C) By frequency", "D) By meaning"], ans: "B) Alphabetically", hindi: "शब्दकोश में शब्द कैसे व्यवस्थित होते हैं?", prob: "Very High" },
      ],
      twoMark: [
        { q: "What is a synonym? Give two examples.", hindi: "पर्यायवाची क्या होता है? दो उदाहरण दीजिए।", prob: "Very High" },
        { q: "What is an antonym? Give two examples.", hindi: "विलोम क्या होता है? दो उदाहरण दीजिए।", prob: "Very High" },
        { q: "What is a phrasal verb? Give two examples.", hindi: "Phrasal verb क्या है? दो उदाहरण दीजिए।", prob: "High" },
        { q: "What is an idiom? Give one example with meaning.", hindi: "मुहावरा क्या है? एक उदाहरण सहित बताइए।", prob: "High" },
        { q: "How do we use a dictionary effectively?", hindi: "हम शब्दकोश का प्रभावी उपयोग कैसे करते हैं?", prob: "High" },
        { q: "Give the synonyms of: Happy, Brave, Calm.", hindi: "Happy, Brave, Calm के पर्यायवाची बताइए।", prob: "High" },
        { q: "Give the antonyms of: Rich, Strong, Truth.", hindi: "Rich, Strong, Truth के विलोम बताइए।", prob: "High" },
        { q: "Explain the idiom 'Break the ice'.", hindi: "'Break the ice' मुहावरे को समझाइए।", prob: "Medium" },
        { q: "What is the meaning of phrasal verb 'Give up' and 'Put off'?", hindi: "'Give up' और 'Put off' के अर्थ बताइए।", prob: "High" },
        { q: "What is an unseen passage and how to solve it?", hindi: "Unseen passage क्या है और इसे कैसे हल करें?", prob: "Very High" },
      ],
      fiveMark: [
        { q: "Write a note on the use of dictionary for building vocabulary.", hindi: "शब्द भंडार निर्माण के लिए शब्दकोश के उपयोग पर टिप्पणी लिखें।", marks: 5, prob: "Very High" },
        { q: "Give 10 important synonyms and antonyms with meanings.", hindi: "10 महत्वपूर्ण पर्यायवाची और विलोम अर्थ सहित बताइए।", marks: 5, prob: "Very High" },
        { q: "Explain 5 important idioms with their meanings and use in sentences.", hindi: "5 महत्वपूर्ण मुहावरों के अर्थ और वाक्य प्रयोग समझाइए।", marks: 5, prob: "High" },
        { q: "Explain 5 important phrasal verbs with examples.", hindi: "5 महत्वपूर्ण phrasal verbs उदाहरण सहित समझाइए।", marks: 5, prob: "High" },
        { q: "Read the following passage and answer the questions. (Unseen Passage)", hindi: "निम्नलिखित गद्यांश पढ़कर प्रश्नों के उत्तर दीजिए।", marks: 5, prob: "Very High" },
        { q: "What strategies should be used to solve an unseen passage effectively?", hindi: "Unseen passage को प्रभावी ढंग से हल करने की रणनीतियाँ क्या हैं?", marks: 5, prob: "High" },
        { q: "Write 5 phrases and explain their uses in English communication.", hindi: "5 phrases लिखें और English communication में उनके उपयोग समझाइए।", marks: 5, prob: "Medium" },
        { q: "How does building vocabulary help in effective communication?", hindi: "शब्द भंडार निर्माण प्रभावी संचार में कैसे मदद करता है?", marks: 5, prob: "High" },
        { q: "Explain the importance of synonyms and antonyms in English language.", hindi: "English भाषा में पर्यायवाची और विलोम के महत्व को समझाइए।", marks: 5, prob: "High" },
        { q: "Give 5 examples each of idioms and phrasal verbs with sentences.", hindi: "मुहावरों और phrasal verbs के 5-5 उदाहरण वाक्यों सहित दीजिए।", marks: 5, prob: "High" },
      ],
    },
    {
      id: 3,
      title: "Conversation in English",
      hindi: "अंग्रेजी में वार्तालाप",
      periods: 8,
      marks: "20 Marks (Q3 – Unit 3 & 4 combined)",
      color: "#6366f1",
      bg: "#ede9fe",
      chapters: ["Reading Short Stories", "Spoken English & Situational Dialogues", "Greetings & Common Etiquettes"],
      topics: ["Gift of Magi, Cinderella, Selfish Giant, Panchatantra Stories", "Call Center, Bank, Office, Market, Restaurant Dialogues", "Railway/Bus Station, Hotel, Travel Agency Conversations", "Greetings, Invitation, Gratitude, Apology, Sympathy"],
      importance: "⭐⭐⭐ Very High – Q3 में 20 अंक Unit-3 और Unit-4 से मिलकर आते हैं",
      mcqs: [
        { q: "The story 'Gift of Magi' is written by:", opts: ["A) O. Henry", "B) Oscar Wilde", "C) Charles Dickens", "D) R. Kipling"], ans: "A) O. Henry", hindi: "'Gift of Magi' किसने लिखी?", prob: "Very High" },
        { q: "Which is the correct way to greet someone in a formal setting?", opts: ["A) Hey dude!", "B) Good morning, Sir.", "C) What's up?", "D) Yo!"], ans: "B) Good morning, Sir.", hindi: "औपचारिक अवसर पर अभिवादन का सही तरीका?", prob: "Very High" },
        { q: "'The Selfish Giant' was written by:", opts: ["A) O. Henry", "B) Oscar Wilde", "C) Premchand", "D) Leo Tolstoy"], ans: "B) Oscar Wilde", hindi: "'The Selfish Giant' किसने लिखी?", prob: "High" },
        { q: "Which phrase is used to express gratitude?", opts: ["A) I'm sorry", "B) Thank you very much", "C) Excuse me", "D) Good night"], ans: "B) Thank you very much", hindi: "कृतज्ञता व्यक्त करने के लिए कौन सा वाक्यांश उपयोग होता है?", prob: "Very High" },
        { q: "When you want to apologize, you say:", opts: ["A) Thank you", "B) Good morning", "C) I'm sorry", "D) Congratulations"], ans: "C) I'm sorry", hindi: "माफी माँगते समय क्या कहते हैं?", prob: "Very High" },
        { q: "Panchatantra stories originally belong to which language?", opts: ["A) Hindi", "B) Sanskrit", "C) Tamil", "D) English"], ans: "B) Sanskrit", hindi: "पंचतंत्र की कहानियाँ मूलतः किस भाषा में हैं?", prob: "High" },
        { q: "At a Call Centre, the first thing you say is:", opts: ["A) Hello, who are you?", "B) Good morning, how may I help you?", "C) What do you want?", "D) I don't know"], ans: "B) Good morning, how may I help you?", hindi: "Call Centre में पहले क्या कहते हैं?", prob: "Very High" },
        { q: "Which of the following expresses sympathy?", opts: ["A) Well done!", "B) I am so sorry to hear that.", "C) Happy birthday!", "D) Congratulations!"], ans: "B) I am so sorry to hear that.", hindi: "सहानुभूति व्यक्त करने वाला वाक्य कौन सा है?", prob: "High" },
        { q: "Diction means:", opts: ["A) Writing style", "B) Choice and use of words", "C) Grammar", "D) Pronunciation of alphabets"], ans: "B) Choice and use of words", hindi: "Diction का अर्थ है?", prob: "High" },
        { q: "A 'topic sentence' in a paragraph:", opts: ["A) Ends the paragraph", "B) Introduces the main idea", "C) Gives examples", "D) Adds details"], ans: "B) Introduces the main idea", hindi: "Paragraph में topic sentence क्या करता है?", prob: "Medium" },
        { q: "When booking a hotel room, which phrase is most appropriate?", opts: ["A) Give me a room!", "B) I would like to book a room, please.", "C) Where's my room?", "D) I need a bed!"], ans: "B) I would like to book a room, please.", hindi: "Hotel में room book करते समय सही वाक्य?", prob: "High" },
        { q: "Cinderella is a:", opts: ["A) Novel", "B) Fairy tale", "C) Poem", "D) Drama"], ans: "B) Fairy tale", hindi: "Cinderella क्या है?", prob: "Medium" },
        { q: "What should you say when you want to make a request?", opts: ["A) Do this now!", "B) Could you please help me?", "C) I demand this.", "D) This is urgent!"], ans: "B) Could you please help me?", hindi: "Request करते समय क्या कहें?", prob: "Very High" },
        { q: "Which is a formal way to express regret?", opts: ["A) Too bad!", "B) I sincerely regret the inconvenience.", "C) Whatever!", "D) Not my problem."], ans: "B) I sincerely regret the inconvenience.", hindi: "खेद व्यक्त करने का औपचारिक तरीका?", prob: "High" },
        { q: "At the railway station, which inquiry is most common?", opts: ["A) Where is the cinema?", "B) What time does the train to Delhi depart?", "C) What's for dinner?", "D) Is the bus free?"], ans: "B) What time does the train to Delhi depart?", hindi: "रेलवे स्टेशन पर सबसे सामान्य जानकारी?", prob: "High" },
      ],
      twoMark: [
        { q: "Write a short dialogue for greeting someone at an office.", hindi: "Office में किसी का अभिवादन करने के लिए संक्षिप्त संवाद लिखें।", prob: "Very High" },
        { q: "How do you express gratitude in English? Give examples.", hindi: "English में कृतज्ञता कैसे व्यक्त करें? उदाहरण दीजिए।", prob: "Very High" },
        { q: "Write a dialogue for apologizing in a formal situation.", hindi: "औपचारिक स्थिति में माफी माँगने का संवाद लिखें।", prob: "High" },
        { q: "What is diction? Why is it important in reading?", hindi: "Diction क्या है? पढ़ने में यह क्यों महत्वपूर्ण है?", prob: "High" },
        { q: "What is a topic sentence? Give one example.", hindi: "Topic sentence क्या है? एक उदाहरण दीजिए।", prob: "High" },
        { q: "How do you make a polite request in English?", hindi: "English में विनम्र अनुरोध कैसे करते हैं?", prob: "High" },
        { q: "Write two sentences expressing sympathy.", hindi: "सहानुभूति व्यक्त करने वाले दो वाक्य लिखें।", prob: "Medium" },
        { q: "What is the correct way to introduce yourself formally?", hindi: "औपचारिक रूप से स्वयं का परिचय कैसे दें?", prob: "High" },
        { q: "Write the moral of 'The Gift of the Magi' in two lines.", hindi: "'Gift of the Magi' की नैतिक शिक्षा दो पंक्तियों में लिखें।", prob: "High" },
        { q: "What etiquettes should be followed in professional conversations?", hindi: "व्यावसायिक वार्तालाप में किन शिष्टाचारों का पालन करना चाहिए?", prob: "High" },
      ],
      fiveMark: [
        { q: "Write a detailed dialogue at a Bank (seeking information about FD/loan).", hindi: "Bank में FD/loan की जानकारी लेने का विस्तृत संवाद लिखें।", marks: 5, prob: "Very High" },
        { q: "Write a dialogue at a Railway Station (enquiry about train timing and booking).", hindi: "Railway Station पर ट्रेन समय और booking के बारे में संवाद लिखें।", marks: 5, prob: "Very High" },
        { q: "Write a conversation at a Hotel (booking a room and asking about tariff).", hindi: "Hotel में room booking और tariff के बारे में संवाद लिखें।", marks: 5, prob: "Very High" },
        { q: "Write a dialogue at a Call Centre (handling a customer complaint professionally).", hindi: "Call Centre में customer complaint को professionally handle करने का संवाद।", marks: 5, prob: "High" },
        { q: "Write a conversation at a Restaurant (ordering food and asking about the menu).", hindi: "Restaurant में खाना order करने और menu पूछने का संवाद लिखें।", marks: 5, prob: "High" },
        { q: "Write a dialogue at a Travel Agency (booking tickets and asking about hotel).", hindi: "Travel Agency में ticket booking और hotel के बारे में संवाद लिखें।", marks: 5, prob: "High" },
        { q: "Write a formal letter of invitation to a friend for your birthday party.", hindi: "जन्मदिन पार्टी के लिए मित्र को औपचारिक आमंत्रण पत्र लिखें।", marks: 5, prob: "High" },
        { q: "Explain the etiquettes of greeting, expressing gratitude and apologizing with examples.", hindi: "अभिवादन, कृतज्ञता और माफी के शिष्टाचार उदाहरण सहित समझाइए।", marks: 5, prob: "High" },
        { q: "Write a short story summary of 'The Selfish Giant' with its moral.", hindi: "'The Selfish Giant' का सारांश और नैतिक शिक्षा लिखें।", marks: 5, prob: "Very High" },
        { q: "Write a dialogue at an Office (seeking information about a job vacancy).", hindi: "Office में job vacancy की जानकारी लेने का संवाद लिखें।", marks: 5, prob: "High" },
      ],
    },
    {
      id: 4,
      title: "Presentation Skills",
      hindi: "प्रस्तुतिकरण कौशल",
      periods: 8,
      marks: "20 Marks (Q3 – Unit 3 & 4 combined)",
      color: "#ec4899",
      bg: "#fce7f3",
      chapters: ["Effective Oral Presentation", "Ways of Oral Presentation", "Gestures & Mannerism", "Media Methods", "Body Language & Attire"],
      topics: ["Effective Oral Presentation (प्रभावी मौखिक प्रस्तुति)", "Characteristics of Good Presentation", "Seminar, Viva-voce, Interview, PowerPoint", "Gestures & Mannerism (हाव-भाव)", "Body Language (शारीरिक भाषा)", "Attire (वेशभूषा)", "Quotations & Anecdotes"],
      importance: "⭐⭐⭐ Very High – Q3 का हिस्सा, 20 अंकों में Unit-3 के साथ",
      mcqs: [
        { q: "The most important element of an effective presentation is:", opts: ["A) Decorative slides", "B) Clear and organized content", "C) Long duration", "D) Complex vocabulary"], ans: "B) Clear and organized content", hindi: "प्रभावी presentation का सबसे महत्वपूर्ण तत्व?", prob: "Very High" },
        { q: "Which of the following is NOT a way of oral presentation?", opts: ["A) Seminar", "B) Viva-voce", "C) Written exam", "D) Interview"], ans: "C) Written exam", hindi: "निम्न में से कौन oral presentation नहीं है?", prob: "Very High" },
        { q: "Good body language during presentation includes:", opts: ["A) Crossing arms", "B) Looking at floor", "C) Eye contact with audience", "D) Checking phone"], ans: "C) Eye contact with audience", hindi: "Presentation में अच्छी body language में क्या शामिल है?", prob: "Very High" },
        { q: "Appropriate attire for a formal presentation should be:", opts: ["A) Casual/jeans", "B) Formal/professional", "C) Beach wear", "D) Sports wear"], ans: "B) Formal/professional", hindi: "औपचारिक presentation के लिए उचित वेशभूषा?", prob: "High" },
        { q: "A 'Viva-voce' is:", opts: ["A) A written test", "B) An oral examination", "C) A group discussion", "D) A written report"], ans: "B) An oral examination", hindi: "Viva-voce क्या है?", prob: "Very High" },
        { q: "PowerPoint is used in presentation for:", opts: ["A) Making tea", "B) Visual support and clarity", "C) Playing games", "D) Sending emails"], ans: "B) Visual support and clarity", hindi: "Presentation में PowerPoint का उपयोग किसलिए होता है?", prob: "High" },
        { q: "Which of the following enhances a presentation?", opts: ["A) Speaking too fast", "B) Using relevant quotations", "C) Reading from paper only", "D) Avoiding eye contact"], ans: "B) Using relevant quotations", hindi: "Presentation को कौन सी चीज बेहतर बनाती है?", prob: "High" },
        { q: "Mannerism in presentation refers to:", opts: ["A) Food habits", "B) Habitual gestures and movements", "C) Dress code", "D) Slide design"], ans: "B) Habitual gestures and movements", hindi: "Presentation में mannerism का अर्थ?", prob: "High" },
        { q: "During an interview, you should:", opts: ["A) Argue with interviewer", "B) Be confident and polite", "C) Use informal language", "D) Look away"], ans: "B) Be confident and polite", hindi: "Interview के दौरान आपको क्या करना चाहिए?", prob: "Very High" },
        { q: "An 'anecdote' in a presentation is:", opts: ["A) A statistical data", "B) A short personal story to illustrate a point", "C) A mathematical formula", "D) A diagram"], ans: "B) A short personal story to illustrate a point", hindi: "Presentation में anecdote क्या है?", prob: "High" },
        { q: "The purpose of gestures in oral presentation is:", opts: ["A) To distract audience", "B) To emphasize and support speech", "C) To show nervousness", "D) To fill time"], ans: "B) To emphasize and support speech", hindi: "Oral presentation में gestures का उद्देश्य?", prob: "High" },
        { q: "Which media method is most commonly used in modern presentations?", opts: ["A) Blackboard only", "B) PowerPoint/Digital slides", "C) Handwritten charts", "D) Morse code"], ans: "B) PowerPoint/Digital slides", hindi: "आधुनिक presentations में सबसे अधिक उपयोग किया जाने वाला media method?", prob: "High" },
        { q: "What should be the speaking pace during a presentation?", opts: ["A) Very fast", "B) Moderate and clear", "C) Very slow", "D) Whispering"], ans: "B) Moderate and clear", hindi: "Presentation के दौरान बोलने की गति कैसी होनी चाहिए?", prob: "High" },
        { q: "A good presenter should always:", opts: ["A) Memorize word by word", "B) Understand and explain in own words", "C) Read from paper without looking up", "D) Speak in monotone"], ans: "B) Understand and explain in own words", hindi: "एक अच्छा presenter हमेशा क्या करता है?", prob: "Very High" },
        { q: "Body language accounts for approximately what percentage of communication?", opts: ["A) 10%", "B) 30%", "C) 55%", "D) 80%"], ans: "C) 55%", hindi: "Body language संचार का लगभग कितना प्रतिशत है?", prob: "Medium" },
      ],
      twoMark: [
        { q: "What are the characteristics of a good oral presentation?", hindi: "एक अच्छी oral presentation की विशेषताएं क्या हैं?", prob: "Very High" },
        { q: "What is body language? Why is it important in presentations?", hindi: "Body language क्या है? Presentation में यह क्यों महत्वपूर्ण है?", prob: "Very High" },
        { q: "What is a Viva-voce examination?", hindi: "Viva-voce परीक्षा क्या होती है?", prob: "High" },
        { q: "Explain the importance of attire in a presentation.", hindi: "Presentation में वेशभूषा के महत्व को समझाइए।", prob: "High" },
        { q: "What are the different ways of oral presentation?", hindi: "Oral presentation के विभिन्न तरीके कौन से हैं?", prob: "High" },
        { q: "What role do gestures play in effective presentation?", hindi: "प्रभावी presentation में gestures की क्या भूमिका है?", prob: "High" },
        { q: "What is a seminar? How is it different from a lecture?", hindi: "Seminar क्या है? यह lecture से कैसे अलग है?", prob: "High" },
        { q: "Why are quotations and anecdotes used in presentations?", hindi: "Presentations में quotations और anecdotes क्यों उपयोग किए जाते हैं?", prob: "Medium" },
        { q: "What media methods are used in effective presentations?", hindi: "प्रभावी presentations में किन media methods का उपयोग होता है?", prob: "High" },
        { q: "Define mannerism and its impact on presentation skills.", hindi: "Mannerism को परिभाषित करें और presentation skills पर इसके प्रभाव बताइए।", prob: "Medium" },
      ],
      fiveMark: [
        { q: "Explain the characteristics of an effective oral presentation in detail.", hindi: "एक प्रभावी oral presentation की विशेषताओं को विस्तार से समझाइए।", marks: 5, prob: "Very High" },
        { q: "Discuss the role of body language, gestures and mannerism in oral presentation.", hindi: "Oral presentation में body language, gestures और mannerism की भूमिका समझाइए।", marks: 5, prob: "Very High" },
        { q: "What are the different ways of oral presentation? Explain Seminar, Viva-voce and Interview.", hindi: "Oral presentation के तरीकों को समझाइए – Seminar, Viva-voce और Interview.", marks: 5, prob: "Very High" },
        { q: "Explain the importance of attire and appearance in formal presentations.", hindi: "औपचारिक presentations में वेशभूषा और रूप-रंग का महत्व समझाइए।", marks: 5, prob: "High" },
        { q: "How do media methods (PowerPoint, charts) enhance oral presentations?", hindi: "Media methods (PowerPoint, charts) oral presentations को कैसे बेहतर बनाते हैं?", marks: 5, prob: "High" },
        { q: "Write tips for giving an effective PowerPoint presentation.", hindi: "प्रभावी PowerPoint presentation देने के tips लिखें।", marks: 5, prob: "High" },
        { q: "What is the difference between a seminar and a viva-voce? Explain with examples.", hindi: "Seminar और viva-voce में क्या अंतर है? उदाहरण सहित समझाइए।", marks: 5, prob: "High" },
        { q: "How can you overcome nervousness and stage fear during a presentation?", hindi: "Presentation के दौरान घबराहट और मंच भय को कैसे दूर करें?", marks: 5, prob: "High" },
        { q: "Explain the use of quotations and anecdotes in making a presentation interesting.", hindi: "Presentation को रोचक बनाने में quotations और anecdotes के उपयोग को समझाइए।", marks: 5, prob: "Medium" },
        { q: "What are the do's and don'ts during an interview presentation?", hindi: "Interview presentation के दौरान क्या करें और क्या न करें?", marks: 5, prob: "High" },
      ],
    },
  ],
  topQuestions: [
    "Types of Communication (Verbal & Non-Verbal) – विस्तार से",
    "Barriers of Communication (Internal & External)",
    "Bank Dialogue – FD/Loan enquiry",
    "Railway Station Dialogue",
    "Effective Oral Presentation – Characteristics",
    "Body Language in Presentation",
    "Synonyms & Antonyms (25 each)",
    "Unseen Passage solving",
    "Seminar, Viva-voce, Interview explanation",
    "Phrasal Verbs & Idioms with examples",
  ],
  lastMinute: [
    "Purpose of Communication", "2 types of Communication", "3 Barriers of Communication",
    "5 Synonyms", "5 Antonyms", "3 Phrasal Verbs", "3 Idioms",
    "Bank conversation (2-3 lines)", "Railway conversation (2-3 lines)", "Hotel conversation",
    "Characteristics of good presentation (3 points)", "Body language importance",
    "What is Viva-voce?", "What is Seminar?", "PowerPoint use in presentation",
    "How to greet formally", "How to apologize", "How to express gratitude",
    "What is feedback?", "What is intrinsic motivation?",
  ],
  strategy: [
    { priority: 1, topic: "Unit-2: Vocabulary + Passage", marks: "10", time: "2 hrs", tip: "Synonyms/Antonyms रटें, idioms याद करें, passage strategy सीखें" },
    { priority: 2, topic: "Unit-3: Conversations (Bank, Railway, Hotel)", marks: "10", time: "2 hrs", tip: "3-4 situational dialogues लिखना सीखें" },
    { priority: 3, topic: "Unit-4: Presentation Skills", marks: "10", time: "1.5 hrs", tip: "Body language, Viva, Seminar, PowerPoint points याद करें" },
    { priority: 4, topic: "Unit-1: MCQs", marks: "5", time: "1 hr", tip: "15 MCQs अच्छे से रटें – सभी concepts की definitions" },
  ],
};

const tabs = ["📊 Syllabus", "📋 Exam Pattern", "📚 Unit-1", "📖 Unit-2", "💬 Unit-3", "🎤 Unit-4", "⭐ Top Questions", "🎯 Strategy"];

export default function StudyGuide() {
  const [activeTab, setActiveTab] = useState(0);
  const [expandedQ, setExpandedQ] = useState({});
  const [vocabTab, setVocabTab] = useState("synonyms");

  const toggle = (key) => setExpandedQ(p => ({ ...p, [key]: !p[key] }));

  const probColor = (p) => p === "Very High" ? "#dc2626" : p === "High" ? "#d97706" : "#2563eb";
  const probBg = (p) => p === "Very High" ? "#fee2e2" : p === "High" ? "#fef3c7" : "#dbeafe";

  const UnitQuestions = ({ unit }) => {
    const [qTab, setQTab] = useState("mcq");
    return (
      <div>
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          {["mcq", "2mark", "5mark"].map(t => (
            <button key={t} onClick={() => setQTab(t)} style={{
              padding: "8px 18px", borderRadius: 20, border: "none", cursor: "pointer", fontWeight: 700, fontSize: 13,
              background: qTab === t ? unit.color : "#f1f5f9", color: qTab === t ? "#fff" : "#475569", transition: "all 0.2s"
            }}>
              {t === "mcq" ? "1-Mark MCQs (15)" : t === "2mark" ? "2-Mark Questions (10)" : "5-Mark Questions (10)"}
            </button>
          ))}
        </div>

        {qTab === "mcq" && (
          <div>
            <div style={{ background: "#f8fafc", borderRadius: 12, padding: "12px 16px", marginBottom: 16, fontSize: 13, color: "#64748b" }}>
              💡 ये 15 MCQs Unit-{unit.id} से परीक्षा में आने की सर्वाधिक संभावना है। ध्यान से याद करें।
            </div>
            {unit.mcqs.map((q, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, marginBottom: 12, border: "1px solid #e2e8f0", overflow: "hidden" }}>
                <div onClick={() => toggle(`mcq-${unit.id}-${i}`)} style={{ padding: "14px 16px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontWeight: 700, color: "#1e293b", fontSize: 13 }}>Q{i + 1}. {q.q}</span>
                    <span style={{ marginLeft: 8, background: probBg(q.prob), color: probColor(q.prob), padding: "2px 8px", borderRadius: 10, fontSize: 11, fontWeight: 700 }}>{q.prob}</span>
                  </div>
                  <span style={{ color: "#94a3b8", fontSize: 18 }}>{expandedQ[`mcq-${unit.id}-${i}`] ? "▲" : "▼"}</span>
                </div>
                {expandedQ[`mcq-${unit.id}-${i}`] && (
                  <div style={{ padding: "0 16px 14px", borderTop: "1px solid #f1f5f9" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, margin: "10px 0" }}>
                      {q.opts.map((o, j) => (
                        <div key={j} style={{ padding: "6px 10px", borderRadius: 8, background: o === q.ans ? "#dcfce7" : "#f8fafc", border: `1px solid ${o === q.ans ? "#16a34a" : "#e2e8f0"}`, fontSize: 12, fontWeight: o === q.ans ? 700 : 400, color: o === q.ans ? "#15803d" : "#475569" }}>
                          {o === q.ans ? "✓ " : ""}{o}
                        </div>
                      ))}
                    </div>
                    <div style={{ background: "#f0fdf4", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#166534" }}>
                      <strong>Correct Answer:</strong> {q.ans}
                    </div>
                    <div style={{ background: "#fef9ee", borderRadius: 8, padding: "8px 12px", fontSize: 12, color: "#92400e", marginTop: 6 }}>
                      <strong>हिंदी:</strong> {q.hindi}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {qTab === "2mark" && (
          <div>
            <div style={{ background: "#f8fafc", borderRadius: 12, padding: "12px 16px", marginBottom: 16, fontSize: 13, color: "#64748b" }}>
              💡 ये 2-Mark प्रश्न परीक्षा में अक्सर आते हैं। 4-5 lines में उत्तर दें।
            </div>
            {unit.twoMark.map((q, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, marginBottom: 10, border: "1px solid #e2e8f0", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, color: "#1e293b", fontSize: 13, marginBottom: 4 }}>Q{i + 1}. {q.q}</div>
                  <div style={{ color: "#92400e", fontSize: 12, background: "#fef9ee", padding: "4px 8px", borderRadius: 6, display: "inline-block" }}>हिंदी: {q.hindi}</div>
                </div>
                <span style={{ background: probBg(q.prob), color: probColor(q.prob), padding: "3px 10px", borderRadius: 10, fontSize: 11, fontWeight: 700, whiteSpace: "nowrap", marginLeft: 10 }}>{q.prob}</span>
              </div>
            ))}
          </div>
        )}

        {qTab === "5mark" && (
          <div>
            <div style={{ background: "#f8fafc", borderRadius: 12, padding: "12px 16px", marginBottom: 16, fontSize: 13, color: "#64748b" }}>
              💡 ये 5-Mark प्रश्न परीक्षा के लिए सबसे महत्वपूर्ण हैं। 15-20 lines में विस्तृत उत्तर दें।
            </div>
            {unit.fiveMark.map((q, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 12, marginBottom: 10, border: "1px solid #e2e8f0", padding: "14px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                  <div style={{ fontWeight: 700, color: "#1e293b", fontSize: 13, flex: 1 }}>Q{i + 1}. {q.q}</div>
                  <div style={{ display: "flex", gap: 6, marginLeft: 10 }}>
                    <span style={{ background: "#ede9fe", color: "#7c3aed", padding: "3px 8px", borderRadius: 8, fontSize: 11, fontWeight: 700 }}>{q.marks} Marks</span>
                    <span style={{ background: probBg(q.prob), color: probColor(q.prob), padding: "3px 10px", borderRadius: 10, fontSize: 11, fontWeight: 700 }}>{q.prob}</span>
                  </div>
                </div>
                <div style={{ color: "#92400e", fontSize: 12, background: "#fef9ee", padding: "4px 8px", borderRadius: 6, display: "inline-block" }}>हिंदी: {q.hindi}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#f1f5f9", minHeight: "100vh", padding: "0 0 40px" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #1e40af 0%, #7c3aed 100%)", color: "#fff", padding: "24px 20px", textAlign: "center" }}>
        <div style={{ fontSize: 13, opacity: 0.8, marginBottom: 4 }}>ABVV Bilaspur | B.Sc. Semester IV | 2024-25</div>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, lineHeight: 1.3 }}>AEC-04: Communicative English<br />& Soft Skills</h1>
        <div style={{ marginTop: 10, display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          <span style={{ background: "rgba(255,255,255,0.2)", padding: "4px 12px", borderRadius: 20, fontSize: 12 }}>📊 Total: 50 Marks</span>
          <span style={{ background: "rgba(255,255,255,0.2)", padding: "4px 12px", borderRadius: 20, fontSize: 12 }}>📝 ESE: 35 Marks</span>
          <span style={{ background: "rgba(255,255,255,0.2)", padding: "4px 12px", borderRadius: 20, fontSize: 12 }}>✅ CIA: 15 Marks</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ overflowX: "auto", background: "#fff", borderBottom: "2px solid #e2e8f0" }}>
        <div style={{ display: "flex", minWidth: "max-content" }}>
          {tabs.map((t, i) => (
            <button key={i} onClick={() => setActiveTab(i)} style={{
              padding: "12px 16px", border: "none", background: "none", cursor: "pointer", fontSize: 12, fontWeight: 700,
              color: activeTab === i ? "#1e40af" : "#64748b", borderBottom: activeTab === i ? "3px solid #1e40af" : "3px solid transparent",
              whiteSpace: "nowrap", transition: "all 0.2s"
            }}>{t}</button>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 16px" }}>

        {/* SYLLABUS TAB */}
        {activeTab === 0 && (
          <div>
            <h2 style={{ color: "#1e293b", fontSize: 18, marginBottom: 16 }}>📊 Syllabus Overview</h2>
            {Object.entries({ "University": data.syllabus.university, "Course": data.syllabus.course, "Semester": data.syllabus.semester, "Session": data.syllabus.session, "Subject Name": data.syllabus.subjectName, "Subject Code": data.syllabus.subjectCode, "Total Marks": data.syllabus.totalMarks + " Marks", "ESE Marks": data.syllabus.eseMarks + " Marks", "Internal (CIA) Marks": data.syllabus.internalMarks + " Marks" }).map(([k, v]) => (
              <div key={k} style={{ display: "flex", background: "#fff", borderRadius: 10, marginBottom: 8, overflow: "hidden", border: "1px solid #e2e8f0" }}>
                <div style={{ background: "#1e40af", color: "#fff", padding: "12px 16px", fontSize: 12, fontWeight: 700, minWidth: 160 }}>{k}</div>
                <div style={{ padding: "12px 16px", fontSize: 13, color: "#1e293b", fontWeight: 500 }}>{v}</div>
              </div>
            ))}

            <h3 style={{ marginTop: 24, color: "#1e293b" }}>📚 Unit Overview</h3>
            {data.units.map(u => (
              <div key={u.id} style={{ background: "#fff", borderRadius: 14, marginBottom: 14, border: "1px solid #e2e8f0", overflow: "hidden" }}>
                <div style={{ background: u.color, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ color: "#fff", fontWeight: 800, fontSize: 15 }}>Unit {u.id}: {u.title}</div>
                    <div style={{ color: "rgba(255,255,255,0.85)", fontSize: 12, marginTop: 2 }}>{u.hindi}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>{u.marks}</div>
                    <div style={{ color: "rgba(255,255,255,0.8)", fontSize: 11 }}>{u.periods} Periods</div>
                  </div>
                </div>
                <div style={{ padding: "12px 16px" }}>
                  <div style={{ fontSize: 12, color: "#dc2626", fontWeight: 700, marginBottom: 8 }}>{u.importance}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {u.topics.map((t, i) => <span key={i} style={{ background: u.bg, color: "#374151", padding: "4px 10px", borderRadius: 8, fontSize: 11 }}>{t}</span>)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* EXAM PATTERN TAB */}
        {activeTab === 1 && (
          <div>
            <h2 style={{ color: "#1e293b", fontSize: 18, marginBottom: 16 }}>📋 Exam Pattern Analysis</h2>
            {data.examPattern.map((ep, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 14, marginBottom: 14, border: `2px solid ${ep.color}`, overflow: "hidden" }}>
                <div style={{ background: ep.color, padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "#fff", fontWeight: 800, fontSize: 16 }}>{ep.q}</span>
                  <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>{ep.marks}</span>
                </div>
                <div style={{ padding: "14px 16px", fontSize: 13, color: "#374151" }}>{ep.desc}</div>
              </div>
            ))}

            <div style={{ background: "#fff", borderRadius: 14, padding: 20, border: "1px solid #e2e8f0" }}>
              <h3 style={{ margin: "0 0 14px", color: "#1e293b", fontSize: 15 }}>🎯 Quick Reference Guide</h3>
              {[
                ["MCQ Questions आते हैं:", "Unit-1 (What is Communication?) से", "#f59e0b"],
                ["Vocabulary Questions:", "Unit-2 (Building Vocabulary) से", "#10b981"],
                ["Unseen Passage:", "Unit-2 (Building Vocabulary) से", "#10b981"],
                ["Long Answer Questions:", "Unit-3 & Unit-4 से", "#6366f1"],
                ["सबसे महत्वपूर्ण Unit:", "Unit-3 & Unit-4 (20 Marks)", "#ec4899"],
                ["पहले पढ़ें:", "Unit-2 (10 Marks guaranteed) → Unit-3 → Unit-4 → Unit-1", "#1e40af"],
              ].map(([k, v, c], i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", marginBottom: 10, gap: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: c, marginTop: 5, flexShrink: 0 }}></div>
                  <div><strong style={{ color: "#1e293b", fontSize: 13 }}>{k}</strong> <span style={{ color: "#475569", fontSize: 13 }}>{v}</span></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* UNIT TABS */}
        {activeTab >= 2 && activeTab <= 5 && (() => {
          const unit = data.units[activeTab - 2];
          return (
            <div>
              <div style={{ background: unit.color, borderRadius: 14, padding: "16px 20px", marginBottom: 20, color: "#fff" }}>
                <div style={{ fontSize: 11, opacity: 0.85 }}>UNIT {unit.id}</div>
                <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 2 }}>{unit.title}</div>
                <div style={{ opacity: 0.85, fontSize: 13 }}>{unit.hindi}</div>
                <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ background: "rgba(255,255,255,0.25)", padding: "4px 10px", borderRadius: 10, fontSize: 12, fontWeight: 700 }}>{unit.marks}</span>
                  <span style={{ background: "rgba(255,255,255,0.25)", padding: "4px 10px", borderRadius: 10, fontSize: 12 }}>{unit.periods} Periods</span>
                </div>
                <div style={{ marginTop: 10, fontSize: 12, background: "rgba(255,255,255,0.2)", borderRadius: 8, padding: "6px 10px" }}>{unit.importance}</div>
              </div>

              {/* Unit 2 Special: Vocabulary */}
              {unit.id === 2 && (
                <div style={{ marginBottom: 20 }}>
                  <div style={{ background: "#fff", borderRadius: 14, padding: 16, border: "1px solid #e2e8f0", marginBottom: 16 }}>
                    <h3 style={{ margin: "0 0 8px", color: "#1e293b", fontSize: 14 }}>📖 Unseen Passage Analysis</h3>
                    <div style={{ fontSize: 13, color: "#374151", lineHeight: 1.7 }}>
                      <p>✅ <strong>Unseen Passage आएगा:</strong> YES – 5 Marks</p>
                      <p>📝 <strong>Passage Type:</strong> General/Social topic (Education, Environment, Health, Technology)</p>
                      <p>🎯 <strong>Strategy:</strong></p>
                      <ol style={{ paddingLeft: 18, margin: 0 }}>
                        <li>पहले पूरा passage पढ़ें</li>
                        <li>Questions ध्यान से पढ़ें</li>
                        <li>Passage में से उत्तर ढूंढें</li>
                        <li>अपने शब्दों में लिखें</li>
                        <li>Main idea/topic sentence खोजें</li>
                      </ol>
                    </div>
                  </div>

                  <div style={{ background: "#fff", borderRadius: 14, border: "1px solid #e2e8f0", overflow: "hidden", marginBottom: 16 }}>
                    <div style={{ display: "flex", borderBottom: "1px solid #e2e8f0" }}>
                      {["synonyms", "antonyms", "idioms", "phrasal"].map(t => (
                        <button key={t} onClick={() => setVocabTab(t)} style={{
                          flex: 1, padding: "10px 4px", border: "none", background: vocabTab === t ? "#10b981" : "#fff",
                          color: vocabTab === t ? "#fff" : "#64748b", fontWeight: 700, cursor: "pointer", fontSize: 11
                        }}>
                          {t === "synonyms" ? "Synonyms" : t === "antonyms" ? "Antonyms" : t === "idioms" ? "Idioms" : "Phrasal Verbs"}
                        </button>
                      ))}
                    </div>
                    <div style={{ padding: 16 }}>
                      {vocabTab === "synonyms" && (
                        <div>
                          <div style={{ fontWeight: 700, color: "#064e3b", marginBottom: 10, fontSize: 13 }}>25 Important Synonyms (पर्यायवाची)</div>
                          <div style={{ display: "grid", gap: 6 }}>
                            {unit.synonyms.map((s, i) => (
                              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, background: "#f0fdf4", borderRadius: 8, padding: "6px 10px", fontSize: 12 }}>
                                <span style={{ fontWeight: 700, color: "#065f46", minWidth: 80 }}>{s.word}</span>
                                <span style={{ color: "#6b7280" }}>→</span>
                                <span style={{ fontWeight: 600, color: "#047857" }}>{s.syn}</span>
                                <span style={{ color: "#78350f", marginLeft: "auto" }}>({s.hindi})</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {vocabTab === "antonyms" && (
                        <div>
                          <div style={{ fontWeight: 700, color: "#7c2d12", marginBottom: 10, fontSize: 13 }}>25 Important Antonyms (विलोम)</div>
                          <div style={{ display: "grid", gap: 6 }}>
                            {unit.antonyms.map((s, i) => (
                              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, background: "#fff7ed", borderRadius: 8, padding: "6px 10px", fontSize: 12 }}>
                                <span style={{ fontWeight: 700, color: "#9a3412", minWidth: 80 }}>{s.word}</span>
                                <span style={{ color: "#6b7280" }}>↔</span>
                                <span style={{ fontWeight: 600, color: "#c2410c" }}>{s.ant}</span>
                                <span style={{ color: "#78350f", marginLeft: "auto" }}>({s.hindi})</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {vocabTab === "idioms" && (
                        <div>
                          <div style={{ fontWeight: 700, color: "#1e3a5f", marginBottom: 10, fontSize: 13 }}>Important Idioms (मुहावरे)</div>
                          <div style={{ display: "grid", gap: 8 }}>
                            {unit.idioms.map((s, i) => (
                              <div key={i} style={{ background: "#eff6ff", borderRadius: 10, padding: "10px 12px" }}>
                                <div style={{ fontWeight: 700, color: "#1d4ed8", fontSize: 13 }}>"{s.idiom}"</div>
                                <div style={{ color: "#374151", fontSize: 12, marginTop: 4 }}>अर्थ: {s.meaning}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      {vocabTab === "phrasal" && (
                        <div>
                          <div style={{ fontWeight: 700, color: "#4c1d95", marginBottom: 10, fontSize: 13 }}>Important Phrasal Verbs</div>
                          <div style={{ display: "grid", gap: 8 }}>
                            {unit.phrasalVerbs.map((s, i) => (
                              <div key={i} style={{ background: "#f5f3ff", borderRadius: 10, padding: "10px 12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <span style={{ fontWeight: 700, color: "#6d28d9", fontSize: 13 }}>{s.pv}</span>
                                <span style={{ color: "#374151", fontSize: 12 }}>= {s.meaning}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <UnitQuestions unit={unit} />
            </div>
          );
        })()}

        {/* TOP QUESTIONS TAB */}
        {activeTab === 6 && (
          <div>
            <h2 style={{ color: "#1e293b", fontSize: 18, marginBottom: 16 }}>⭐ Most Important Questions</h2>

            <div style={{ background: "#fff", borderRadius: 14, padding: 20, border: "2px solid #dc2626", marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <span style={{ fontSize: 20 }}>🔥</span>
                <h3 style={{ margin: 0, color: "#dc2626", fontSize: 15 }}>Top 10 Sure-Shot Questions</h3>
              </div>
              {data.topQuestions.map((q, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 10, background: "#fee2e2", borderRadius: 10, padding: "10px 12px" }}>
                  <span style={{ background: "#dc2626", color: "#fff", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                  <span style={{ fontSize: 13, color: "#1e293b", fontWeight: 500 }}>{q}</span>
                </div>
              ))}
            </div>

            <div style={{ background: "#fff", borderRadius: 14, padding: 20, border: "2px solid #f59e0b" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                <span style={{ fontSize: 20 }}>⚡</span>
                <h3 style={{ margin: 0, color: "#d97706", fontSize: 15 }}>Top 20 Last-Minute Revision Points</h3>
              </div>
              <div style={{ display: "grid", gap: 8 }}>
                {data.lastMinute.map((q, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: "#fef3c7", borderRadius: 8, padding: "8px 12px" }}>
                    <span style={{ background: "#d97706", color: "#fff", borderRadius: "50%", width: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                    <span style={{ fontSize: 12, color: "#1e293b" }}>{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STRATEGY TAB */}
        {activeTab === 7 && (
          <div>
            <h2 style={{ color: "#1e293b", fontSize: 18, marginBottom: 4 }}>🎯 35/35 Strategy</h2>
            <p style={{ color: "#64748b", fontSize: 13, marginBottom: 20 }}>परीक्षा में पूरे 35/35 अंक कैसे लाएं – Step-by-Step Plan</p>

            {data.strategy.map((s, i) => (
              <div key={i} style={{ background: "#fff", borderRadius: 14, marginBottom: 14, border: "1px solid #e2e8f0", overflow: "hidden" }}>
                <div style={{ background: ["#1e40af", "#10b981", "#6366f1", "#f59e0b"][i], padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>Step {s.priority}: {s.topic}</div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>{s.marks} Marks</div>
                </div>
                <div style={{ padding: "12px 16px" }}>
                  <div style={{ display: "flex", gap: 12, marginBottom: 8 }}>
                    <span style={{ background: "#f1f5f9", padding: "4px 10px", borderRadius: 8, fontSize: 12, color: "#374151" }}>⏱ Study Time: {s.time}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "#374151" }}>💡 {s.tip}</div>
                </div>
              </div>
            ))}

            <div style={{ background: "linear-gradient(135deg, #1e40af, #7c3aed)", borderRadius: 14, padding: 20, color: "#fff" }}>
              <h3 style={{ margin: "0 0 14px", fontSize: 16 }}>📌 Final Tips for 35/35</h3>
              {[
                "Unit-2 पर सबसे ज्यादा focus करें – 10 marks guaranteed",
                "Unit-3 के 4-5 dialogues तैयार करें (Bank, Railway, Hotel जरूर)",
                "Unit-4 की 3 key topics: Body Language, Seminar, Interview",
                "Unit-1 के 15 MCQs को रट लें – 5 marks free",
                "Presentation में लिखाई साफ और structured रखें",
                "हर answer में headings/points का उपयोग करें",
                "Vocabulary के Synonyms-Antonyms dictionary से practice करें",
              ].map((tip, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                  <span style={{ background: "rgba(255,255,255,0.25)", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                  <span style={{ fontSize: 13, lineHeight: 1.5 }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
