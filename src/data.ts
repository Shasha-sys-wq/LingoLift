import { LearningData } from "./types";

export const initialData: LearningData[] = [
  {
    topic: "Food",
    level: "A2",
    vocabulary: [
      {"word":"breakfast","ipa":"/ˈbrek.fəst/","meaning":"morning meal","example":"I eat breakfast at 7 a.m.","audioUrl":"https://api.example.com/tts?text=breakfast"},
      {"word":"lunch","ipa":"/lʌntʃ/","meaning":"midday meal","example":"We have lunch at school.","audioUrl":"https://api.example.com/tts?text=lunch"},
      {"word":"dinner","ipa":"/ˈdɪn.ər/","meaning":"evening meal","example":"Dinner is ready.","audioUrl":"https://api.example.com/tts?text=dinner"},
      {"word":"rice","ipa":"/raɪs/","meaning":"a kind of food","example":"I eat rice every day.","audioUrl":"https://api.example.com/tts?text=rice"},
      {"word":"noodles","ipa":"/ˈnuː.dəlz/","meaning":"long thin food","example":"I like noodles.","audioUrl":"https://api.example.com/tts?text=noodles"},
      {"word":"chicken","ipa":"/ˈtʃɪk.ɪn/","meaning":"meat","example":"Chicken is my favourite.","audioUrl":"https://api.example.com/tts?text=chicken"},
      {"word":"beef","ipa":"/biːf/","meaning":"meat from a cow","example":"I don’t eat beef.","audioUrl":"https://api.example.com/tts?text=beef"},
      {"word":"vegetables","ipa":"/ˈvedʒ.tə.bəlz/","meaning":"healthy food","example":"Vegetables are good for you.","audioUrl":"https://api.example.com/tts?text=vegetables"},
      {"word":"fruit","ipa":"/fruːt/","meaning":"sweet food","example":"I eat fruit every day.","audioUrl":"https://api.example.com/tts?text=fruit"},
      {"word":"drink","ipa":"/drɪŋk/","meaning":"liquid","example":"I drink water.","audioUrl":"https://api.example.com/tts?text=drink"},
      {"word":"water","ipa":"/ˈwɔː.tər/","meaning":"liquid","example":"Water is important.","audioUrl":"https://api.example.com/tts?text=water"},
      {"word":"juice","ipa":"/dʒuːs/","meaning":"fruit drink","example":"I like orange juice.","audioUrl":"https://api.example.com/tts?text=juice"},
      {"word":"hungry","ipa":"/ˈhʌŋ.ɡri/","meaning":"needing food","example":"I am hungry now.","audioUrl":"https://api.example.com/tts?text=hungry"},
      {"word":"full","ipa":"/fʊl/","meaning":"not hungry","example":"I am full.","audioUrl":"https://api.example.com/tts?text=full"},
      {"word":"delicious","ipa":"/dɪˈlɪʃ.əs/","meaning":"very tasty","example":"The food is delicious.","audioUrl":"https://api.example.com/tts?text=delicious"},
      {"word":"cook","ipa":"/kʊk/","meaning":"to make food","example":"My mother cooks dinner.","audioUrl":"https://api.example.com/tts?text=cook"},
      {"word":"restaurant","ipa":"/ˈres.tər.ɒnt/","meaning":"a place to eat","example":"We go to a restaurant.","audioUrl":"https://api.example.com/tts?text=restaurant"},
      {"word":"menu","ipa":"/ˈmen.juː/","meaning":"food list","example":"I read the menu.","audioUrl":"https://api.example.com/tts?text=menu"},
      {"word":"order","ipa":"/ˈɔː.dər/","meaning":"to ask for food","example":"I order chicken.","audioUrl":"https://api.example.com/tts?text=order"},
      {"word":"favourite","ipa":"/ˈfeɪ.vər.ɪt/","meaning":"best liked","example":"Pizza is my favourite.","audioUrl":"https://api.example.com/tts?text=favourite"}
    ],
    ideas: [
      "I usually eat...",
      "My favourite food is...",
      "I like it because...",
      "I often eat... with...",
      "I don’t like... because..."
    ],
    questions: [
      "What do you usually eat for lunch?",
      "What is your favourite food?",
      "Do you like eating at restaurants?",
      "Can you cook?",
      "What did you eat for dinner yesterday?"
    ],
    speakingTask: {
      "question": "What do you usually eat for lunch?",
      "sampleAnswer": "I usually eat rice and chicken for lunch. I also drink water."
    },
    writingTask: {
      "instruction": "Write 2–3 sentences about what you eat for lunch.",
      "sampleAnswer": "I usually eat rice and chicken for lunch, and I drink water every day."
    },
    "quiz": [
      {
        "question": "What is the morning meal called?",
        "options": ["Lunch", "Dinner", "Breakfast", "Snack"],
        "correctAnswer": "Breakfast",
        "explanation": "Breakfast là bữa ăn sáng, bữa ăn đầu tiên trong ngày."
      },
      {
        "question": "Which of these is a healthy food?",
        "options": ["Candy", "Vegetables", "Soda", "Pizza"],
        "correctAnswer": "Vegetables",
        "explanation": "Vegetables (rau củ) là thực phẩm lành mạnh và tốt cho sức khỏe."
      },
      {
        "question": "If you need food, you are...",
        "options": ["Full", "Thirsty", "Hungry", "Happy"],
        "correctAnswer": "Hungry",
        "explanation": "Hungry nghĩa là đói, khi cơ thể cần nạp năng lượng từ thức ăn."
      }
    ]
  },
  {
    topic: "Daily Routine",
    level: "A1",
    vocabulary: [
      {"word":"wake up","ipa":"/weɪk ʌp/","meaning":"stop sleeping","example":"I wake up at 6.","audioUrl":"https://api.example.com/tts?text=wake up"},
      {"word":"brush teeth","ipa":"/brʌʃ tiːθ/","meaning":"clean teeth","example":"I brush my teeth.","audioUrl":"https://api.example.com/tts?text=brush teeth"},
      {"word":"go to school","ipa":"/ɡəʊ tuː skuːl/","meaning":"attend school","example":"I go to school at 7.","audioUrl":"https://api.example.com/tts?text=go to school"},
      {"word":"have breakfast","ipa":"/hæv ˈbrek.fəst/","meaning":"eat morning meal","example":"I have breakfast.","audioUrl":"https://api.example.com/tts?text=have breakfast"},
      {"word":"do homework","ipa":"/duː ˈhəʊm.wɜːk/","meaning":"study at home","example":"I do homework.","audioUrl":"https://api.example.com/tts?text=do homework"},
      {"word":"watch TV","ipa":"/wɒtʃ tiː.viː/","meaning":"see television","example":"I watch TV.","audioUrl":"https://api.example.com/tts?text=watch TV"},
      {"word":"go to bed","ipa":"/ɡəʊ tuː bed/","meaning":"sleep","example":"I go to bed at 10.","audioUrl":"https://api.example.com/tts?text=go to bed"},
      {"word":"eat","ipa":"/iːt/","meaning":"have food","example":"I eat lunch.","audioUrl":"https://api.example.com/tts?text=eat"},
      {"word":"drink","ipa":"/drɪŋk/","meaning":"have liquid","example":"I drink water.","audioUrl":"https://api.example.com/tts?text=drink"},
      {"word":"play","ipa":"/pleɪ/","meaning":"have fun","example":"I play games.","audioUrl":"https://api.example.com/tts?text=play"},
      {"word":"study","ipa":"/ˈstʌd.i/","meaning":"learn","example":"I study English.","audioUrl":"https://api.example.com/tts?text=study"},
      {"word":"read","ipa":"/riːd/","meaning":"look at words","example":"I read books.","audioUrl":"https://api.example.com/tts?text=read"},
      {"word":"write","ipa":"/raɪt/","meaning":"make words","example":"I write sentences.","audioUrl":"https://api.example.com/tts?text=write"},
      {"word":"listen","ipa":"/ˈlɪs.ən/","meaning":"hear","example":"I listen to music.","audioUrl":"https://api.example.com/tts?text=listen"},
      {"word":"speak","ipa":"/spiːk/","meaning":"talk","example":"I speak English.","audioUrl":"https://api.example.com/tts?text=speak"},
      {"word":"morning","ipa":"/ˈmɔː.nɪŋ/","meaning":"early day","example":"In the morning, I study.","audioUrl":"https://api.example.com/tts?text=morning"},
      {"word":"afternoon","ipa":"/ˌɑːf.təˈnuːn/","meaning":"middle day","example":"In the afternoon, I play.","audioUrl":"https://api.example.com/tts?text=afternoon"},
      {"word":"evening","ipa":"/ˈiːv.nɪŋ/","meaning":"late day","example":"In the evening, I relax.","audioUrl":"https://api.example.com/tts?text=evening"},
      {"word":"always","ipa":"/ˈɔːl.weɪz/","meaning":"every time","example":"I always study.","audioUrl":"https://api.example.com/tts?text=always"},
      {"word":"usually","ipa":"/ˈjuː.ʒu.ə.li/","meaning":"most of the time","example":"I usually wake up early.","audioUrl":"https://api.example.com/tts?text=usually"}
    ],
    ideas: [
      "I wake up at...",
      "I usually...",
      "In the morning, I...",
      "After school, I...",
      "I always..."
    ],
    questions: [
      "What do you do after school?",
      "What time do you wake up?",
      "What do you do in the evening?",
      "Do you like doing homework?",
      "When do you go to bed?"
    ],
    speakingTask: {
      "question": "What do you do after school?",
      "sampleAnswer": "I go home, do my homework, and watch TV."
    },
    writingTask: {
      "instruction": "Write 2–3 sentences about your daily routine.",
      "sampleAnswer": "I wake up at 6 and go to school. After school, I do my homework."
    },
    "quiz": [
      {
        "question": "I ____ up at 6 every day.",
        "options": ["wake", "wakes", "waking", "woke"],
        "correctAnswer": "wake",
        "explanation": "Sử dụng động từ nguyên mẫu với chủ ngữ 'I'."
      },
      {
        "question": "She ____ to school at 7.",
        "options": ["go", "goes", "going", "went"],
        "correctAnswer": "goes",
        "explanation": "Chủ ngữ số ít He/She/It đi với động từ thêm -s/-es."
      },
      {
        "question": "I ____ breakfast in the morning.",
        "options": ["have", "has", "having", "had"],
        "correctAnswer": "have",
        "explanation": "Sử dụng 'have' với chủ ngữ 'I'."
      },
      {
        "question": "They ____ TV in the evening.",
        "options": ["watch", "watches", "watching", "watched"],
        "correctAnswer": "watch",
        "explanation": "Chủ ngữ số nhiều đi với động từ nguyên mẫu."
      },
      {
        "question": "He ____ his homework after school.",
        "options": ["do", "does", "doing", "did"],
        "correctAnswer": "does",
        "explanation": "Chủ ngữ 'He' đi với 'does'."
      },
      {
        "question": "I go to bed ____ night.",
        "options": ["in", "on", "at", "to"],
        "correctAnswer": "at",
        "explanation": "Cụm từ cố định là 'at night'."
      },
      {
        "question": "We ____ lunch at school.",
        "options": ["have", "has", "having", "had"],
        "correctAnswer": "have",
        "explanation": "Chủ ngữ 'We' đi với 'have'."
      },
      {
        "question": "She ____ English every day.",
        "options": ["study", "studies", "studying", "studied"],
        "correctAnswer": "studies",
        "explanation": "Chủ ngữ số ít He/She đi với động từ thêm -s/-es."
      },
      {
        "question": "I ____ my teeth in the morning.",
        "options": ["brush", "brushes", "brushing", "brushed"],
        "correctAnswer": "brush",
        "explanation": "Chủ ngữ 'I' đi với động từ nguyên mẫu."
      },
      {
        "question": "They ____ games after school.",
        "options": ["play", "plays", "playing", "played"],
        "correctAnswer": "play",
        "explanation": "Chủ ngữ 'They' đi với động từ nguyên mẫu."
      },
      {
        "question": "He ____ up early.",
        "options": ["wake", "wakes", "waking", "woke"],
        "correctAnswer": "wakes",
        "explanation": "Chủ ngữ 'He' đi với 'wakes'."
      },
      {
        "question": "I ____ to music.",
        "options": ["listen", "listens", "listening", "listened"],
        "correctAnswer": "listen",
        "explanation": "Chủ ngữ 'I' đi với động từ nguyên mẫu."
      },
      {
        "question": "We ____ books in class.",
        "options": ["read", "reads", "reading", "readed"],
        "correctAnswer": "read",
        "explanation": "Dạng đúng của động từ là 'read'."
      },
      {
        "question": "She ____ TV at night.",
        "options": ["watch", "watches", "watching", "watched"],
        "correctAnswer": "watches",
        "explanation": "Chủ ngữ 'She' đi với động từ thêm -s/-es."
      },
      {
        "question": "I ____ homework after school.",
        "options": ["do", "does", "doing", "did"],
        "correctAnswer": "do",
        "explanation": "Chủ ngữ 'I' đi với 'do'."
      },
      {
        "question": "They ____ to bed at 10.",
        "options": ["go", "goes", "going", "went"],
        "correctAnswer": "go",
        "explanation": "Chủ ngữ 'They' đi với động từ nguyên mẫu."
      },
      {
        "question": "He ____ lunch at home.",
        "options": ["have", "has", "having", "had"],
        "correctAnswer": "has",
        "explanation": "Chủ ngữ 'He' đi với 'has'."
      },
      {
        "question": "I ____ in the morning.",
        "options": ["study", "studies", "studying", "studied"],
        "correctAnswer": "study",
        "explanation": "Chủ ngữ 'I' đi với động từ nguyên mẫu."
      },
      {
        "question": "We ____ TV together.",
        "options": ["watch", "watches", "watching", "watched"],
        "correctAnswer": "watch",
        "explanation": "Chủ ngữ 'We' đi với động từ nguyên mẫu."
      },
      {
        "question": "She ____ dinner at 6.",
        "options": ["have", "has", "having", "had"],
        "correctAnswer": "has",
        "explanation": "Chủ ngữ 'She' đi với 'has'."
      }
    ]
  },
  {
    topic: "Food",
    level: "A1",
    vocabulary: [
      {"word":"apple","ipa":"/ˈæp.əl/","meaning":"a round fruit","example":"I eat an apple.","audioUrl":"https://translate.google.com/translate_tts?ie=UTF-8&q=apple&tl=en&client=tw-ob"},
      {"word":"banana","ipa":"/bəˈnɑː.nə/","meaning":"a long yellow fruit","example":"I like bananas.","audioUrl":"https://translate.google.com/translate_tts?ie=UTF-8&q=banana&tl=en&client=tw-ob"},
      {"word":"bread","ipa":"/bred/","meaning":"food made from flour","example":"I eat bread.","audioUrl":"https://translate.google.com/translate_tts?ie=UTF-8&q=bread&tl=en&client=tw-ob"},
      {"word":"milk","ipa":"/mɪlk/","meaning":"white liquid","example":"I drink milk.","audioUrl":"https://translate.google.com/translate_tts?ie=UTF-8&q=milk&tl=en&client=tw-ob"},
      {"word":"egg","ipa":"/eɡ/","meaning":"oval food from birds","example":"I eat an egg.","audioUrl":"https://translate.google.com/translate_tts?ie=UTF-8&q=egg&tl=en&client=tw-ob"}
    ],
    ideas: [
      "I like...",
      "I don't like...",
      "My favourite fruit is...",
      "I drink... every day.",
      "For breakfast, I have..."
    ],
    questions: [
      "What is your favourite fruit?",
      "Do you like milk?",
      "What do you eat for breakfast?",
      "Do you like apples?",
      "What do you drink every day?"
    ],
    speakingTask: {
      "question": "What is your favourite food?",
      "sampleAnswer": "My favourite food is chicken. I like it very much."
    },
    writingTask: {
      "instruction": "Write 2 sentences about your favourite food.",
      "sampleAnswer": "I like pizza. It is very delicious."
    },
    "quiz": [
      {
        "question": "I ____ rice every day.",
        "options": ["eat", "eats", "eating", "ate"],
        "correctAnswer": "eat",
        "explanation": "Chủ ngữ 'I' đi với động từ nguyên mẫu."
      },
      {
        "question": "She ____ chicken.",
        "options": ["like", "likes", "liking", "liked"],
        "correctAnswer": "likes",
        "explanation": "Chủ ngữ số ít She đi với động từ thêm -s/-es."
      },
      {
        "question": "I ____ water.",
        "options": ["drink", "drinks", "drinking", "drank"],
        "correctAnswer": "drink",
        "explanation": "Chủ ngữ 'I' đi với động từ nguyên mẫu."
      },
      {
        "question": "They ____ noodles.",
        "options": ["eat", "eats", "eating", "ate"],
        "correctAnswer": "eat",
        "explanation": "Chủ ngữ 'They' đi với động từ nguyên mẫu."
      },
      {
        "question": "He ____ juice.",
        "options": ["drink", "drinks", "drinking", "drank"],
        "correctAnswer": "drinks",
        "explanation": "Chủ ngữ số ít He đi với động từ thêm -s/-es."
      },
      {
        "question": "I am ____.",
        "options": ["hungry", "eat", "drink", "food"],
        "correctAnswer": "hungry",
        "explanation": "Hungry nghĩa là đói, cần thức ăn."
      },
      {
        "question": "The food is ____.",
        "options": ["delicious", "eat", "drink", "hungry"],
        "correctAnswer": "delicious",
        "explanation": "Delicious nghĩa là ngon miệng."
      },
      {
        "question": "I ____ breakfast at 7.",
        "options": ["have", "has", "having", "had"],
        "correctAnswer": "have",
        "explanation": "Chủ ngữ 'I' đi với 'have'."
      },
      {
        "question": "She ____ lunch.",
        "options": ["have", "has", "having", "had"],
        "correctAnswer": "has",
        "explanation": "Chủ ngữ 'She' đi với 'has'."
      },
      {
        "question": "We ____ dinner together.",
        "options": ["have", "has", "having", "had"],
        "correctAnswer": "have",
        "explanation": "Chủ ngữ 'We' đi với 'have'."
      },
      {
        "question": "I like ____.",
        "options": ["apple", "apples", "eat", "drink"],
        "correctAnswer": "apples",
        "explanation": "Sử dụng danh từ số nhiều khi nói về sở thích chung."
      },
      {
        "question": "She eats ____.",
        "options": ["rice", "rices", "eat", "drink"],
        "correctAnswer": "rice",
        "explanation": "Rice là danh từ không đếm được."
      },
      {
        "question": "I drink ____.",
        "options": ["water", "waters", "eat", "food"],
        "correctAnswer": "water",
        "explanation": "Water là danh từ không đếm được."
      },
      {
        "question": "They like ____.",
        "options": ["fruit", "fruits", "drink", "eat"],
        "correctAnswer": "fruit",
        "explanation": "Danh từ chỉ thực phẩm nói chung."
      },
      {
        "question": "He eats ____.",
        "options": ["chicken", "chickens", "drink", "eat"],
        "correctAnswer": "chicken",
        "explanation": "Danh từ chỉ thực phẩm."
      },
      {
        "question": "I ____ food.",
        "options": ["like", "likes", "liking", "liked"],
        "correctAnswer": "like",
        "explanation": "Chủ ngữ 'I' đi với 'like'."
      },
      {
        "question": "She ____ food.",
        "options": ["like", "likes", "liking", "liked"],
        "correctAnswer": "likes",
        "explanation": "Chủ ngữ 'She' đi với 'likes'."
      },
      {
        "question": "We ____ juice.",
        "options": ["drink", "drinks", "drinking", "drank"],
        "correctAnswer": "drink",
        "explanation": "Chủ ngữ 'We' đi với 'drink'."
      },
      {
        "question": "He ____ rice.",
        "options": ["eat", "eats", "eating", "ate"],
        "correctAnswer": "eats",
        "explanation": "Chủ ngữ 'He' đi với 'eats'."
      },
      {
        "question": "They ____ water.",
        "options": ["drink", "drinks", "drinking", "drank"],
        "correctAnswer": "drink",
        "explanation": "Chủ ngữ 'They' đi với 'drink'."
      }
    ]
  }
];
