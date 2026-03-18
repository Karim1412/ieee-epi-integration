export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What does IEEE stand for?",
    options: [
      "Institute of Electrical and Electronics Engineers",
      "International Engineering and Electronics Enterprise",
      "Institute of Electronic and Electrical Equipment",
      "International Electrical Engineering Excellence"
    ],
    correct: 0,
    category: "IEEE",
    points: 10
  },
  {
    id: 2,
    question: "In which year was IEEE founded?",
    options: ["1884", "1963", "1947", "1920"],
    correct: 1,
    category: "IEEE",
    points: 10
  },
  {
    id: 3,
    question: "What does CPU stand for?",
    options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Unit"],
    correct: 0,
    category: "Tech",
    points: 10
  },
  {
    id: 4,
    question: "Which programming language was created by Guido van Rossum?",
    options: ["Java", "Ruby", "Python", "C++"],
    correct: 2,
    category: "Tech",
    points: 10
  },
  {
    id: 5,
    question: "What does HTTP stand for?",
    options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transport Program", "Hosted Text Transfer Protocol"],
    correct: 0,
    category: "Tech",
    points: 10
  },
  {
    id: 6,
    question: "What is the speed of light approximately?",
    options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "1,000,000 km/s"],
    correct: 0,
    category: "Science",
    points: 10
  },
  {
    id: 7,
    question: "Who invented the World Wide Web?",
    options: ["Bill Gates", "Steve Jobs", "Tim Berners-Lee", "Linus Torvalds"],
    correct: 2,
    category: "Tech",
    points: 10
  },
  {
    id: 8,
    question: "What does AI stand for?",
    options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Integration", "Analytical Interface"],
    correct: 1,
    category: "Tech",
    points: 10
  },
  {
    id: 9,
    question: "How many members does IEEE have globally?",
    options: ["Over 400,000", "Over 100,000", "Over 50,000", "Over 1,000,000"],
    correct: 0,
    category: "IEEE",
    points: 10
  },
  {
    id: 10,
    question: "What does IoT stand for?",
    options: ["Internet of Things", "Interface of Technology", "Integration of Tools", "Internet of Transfer"],
    correct: 0,
    category: "Tech",
    points: 10
  },
  {
    id: 11,
    question: "Which company created the first commercial microprocessor?",
    options: ["IBM", "Intel", "AMD", "Motorola"],
    correct: 1,
    category: "Tech",
    points: 10
  },
  {
    id: 12,
    question: "What does RAM stand for?",
    options: ["Random Access Memory", "Read Access Mode", "Rapid Array Module", "Random Array Memory"],
    correct: 0,
    category: "Tech",
    points: 10
  }
];

export const CHALLENGES = [
  {
    id: 1,
    day: 1,
    title: "Snake Showdown",
    description: "Navigate the circuit — grow your signal, avoid the noise!",
    game: "snake",
    icon: "🐍",
    color: "#00ff88",
    colorDark: "#00ff8840",
    unlockMessage: "Challenge 1 is LIVE! Snake Showdown begins NOW.",
    ieeeMessage: "Did you know? IEEE members get access to exclusive hackathons and coding competitions worldwide. Your skills could take you global! 🌍",
    badge: { name: "Serpentine Coder", icon: "🐍", color: "#00ff88" }
  },
  {
    id: 2,
    day: 2,
    title: "Quiz Circuit",
    description: "Test your IEEE & tech knowledge — 10 questions, 60 seconds!",
    game: "quiz",
    icon: "⚡",
    color: "#00d4ff",
    colorDark: "#00d4ff40",
    unlockMessage: "Challenge 2 UNLOCKED! Quiz Circuit is waiting.",
    ieeeMessage: "IEEE provides access to the world's largest technical library — IEEE Xplore — with over 5 million documents. Knowledge is power! 📚",
    badge: { name: "Circuit Sage", icon: "⚡", color: "#00d4ff" }
  },
  {
    id: 3,
    day: 3,
    title: "Reflex Protocol",
    description: "React faster than light — your reflexes define your rank!",
    game: "reaction",
    icon: "⚡",
    color: "#b14eff",
    colorDark: "#b14eff40",
    unlockMessage: "Day 3! Reflex Protocol is ONLINE. Are you fast enough?",
    ieeeMessage: "IEEE sponsors over 1,800 conferences yearly. These are where careers are made and breakthroughs announced. Be part of it! 🎤",
    badge: { name: "Lightning Reflex", icon: "⚡", color: "#b14eff" }
  },
  {
    id: 4,
    day: 4,
    title: "Memory Matrix",
    description: "Find the pairs — your memory is your superpower!",
    game: "memory",
    icon: "🧠",
    color: "#ff6b00",
    colorDark: "#ff6b0040",
    unlockMessage: "FINAL CHALLENGE! Memory Matrix — the ultimate test!",
    ieeeMessage: "Active IEEE members gain leadership skills, global certifications, and connections with 400,000+ engineers. This is your network! 🤝",
    badge: { name: "Matrix Master", icon: "🧠", color: "#ff6b00" }
  }
];

export const POINTS = {
  FIRST: 100,
  SECOND: 80,
  THIRD: 60,
  PARTICIPATION: 20
};

export const DEMO_PLAYERS = [
  { id: 'demo1', name: 'Amine Trabelsi', scores: [100, 80, 100, 80], badges: ['🐍','⚡','⚡','🧠'] },
  { id: 'demo2', name: 'Sarra Mansouri', scores: [80, 100, 80, 100], badges: ['🐍','⚡','⚡','🧠'] },
  { id: 'demo3', name: 'Yassine Dridi', scores: [60, 80, 100, 60], badges: ['🐍','⚡','⚡','🧠'] },
  { id: 'demo4', name: 'Nour Ben Ali', scores: [100, 60, 80, 60], badges: ['🐍','⚡','⚡'] },
  { id: 'demo5', name: 'Karim Hamdi', scores: [80, 100, 60, 80], badges: ['🐍','⚡','⚡','🧠'] },
  { id: 'demo6', name: 'Rania Slimani', scores: [20, 60, 80, 100], badges: ['🐍','⚡','⚡','🧠'] },
  { id: 'demo7', name: 'Omar Khedher', scores: [60, 20, 60, 80], badges: ['🐍','⚡','⚡','🧠'] },
  { id: 'demo8', name: 'Fatma Gaied', scores: [100, 80, 20, 60], badges: ['🐍','⚡','⚡','🧠'] },
];
