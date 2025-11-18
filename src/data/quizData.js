export const categories = [
  { id: 'science', name: 'Science', icon: '🔬' },
  { id: 'history', name: 'History', icon: '📜' },
  { id: 'geography', name: 'Geography', icon: '🌍' },
  { id: 'technology', name: 'Technology', icon: '💻' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬' }
];

export const difficulties = [
  { id: 'easy', name: 'Easy', color: 'success', time: 30 },
  { id: 'medium', name: 'Medium', color: 'warning', time: 20 },
  { id: 'hard', name: 'Hard', color: 'destructive', time: 15 }
];

export const quizQuestions = {
  science: {
    easy: [
      {
        id: 1,
        question: "What is the chemical symbol for water?",
        options: ["H2O", "CO2", "O2", "NaCl"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "What planet is known as the Red Planet?",
        options: ["Venus", "Jupiter", "Mars", "Saturn"],
        correctAnswer: 2
      },
      {
        id: 3,
        question: "How many bones are in the human body?",
        options: ["186", "206", "226", "246"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "What gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "What is the center of an atom called?",
        options: ["Electron", "Proton", "Neutron", "Nucleus"],
        correctAnswer: 3
      }
    ],
    medium: [
      {
        id: 1,
        question: "What is the speed of light in vacuum?",
        options: ["299,792 km/s", "199,792 km/s", "399,792 km/s", "499,792 km/s"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "What is the largest organ in the human body?",
        options: ["Heart", "Liver", "Skin", "Brain"],
        correctAnswer: 2
      },
      {
        id: 3,
        question: "What is the pH of pure water?",
        options: ["5", "7", "9", "11"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "Which element has the atomic number 1?",
        options: ["Helium", "Hydrogen", "Lithium", "Carbon"],
        correctAnswer: 1
      },
      {
        id: 5,
        question: "What type of bond involves the sharing of electrons?",
        options: ["Ionic", "Metallic", "Covalent", "Hydrogen"],
        correctAnswer: 2
      }
    ],
    hard: [
      {
        id: 1,
        question: "What is the Heisenberg Uncertainty Principle related to?",
        options: ["Quantum Mechanics", "Relativity", "Thermodynamics", "Electromagnetism"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "What is the half-life of Carbon-14?",
        options: ["5,730 years", "3,730 years", "7,730 years", "9,730 years"],
        correctAnswer: 0
      },
      {
        id: 3,
        question: "What phenomenon explains the bending of light around massive objects?",
        options: ["Refraction", "Diffraction", "Gravitational Lensing", "Reflection"],
        correctAnswer: 2
      },
      {
        id: 4,
        question: "What is the powerhouse of the cell?",
        options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "What is the most abundant element in the universe?",
        options: ["Oxygen", "Carbon", "Hydrogen", "Helium"],
        correctAnswer: 2
      }
    ]
  },
  history: {
    easy: [
      {
        id: 1,
        question: "In which year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correctAnswer: 2
      },
      {
        id: 2,
        question: "Who was the first President of the United States?",
        options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "What ancient wonder was located in Alexandria?",
        options: ["Colossus", "Lighthouse", "Statue of Zeus", "Hanging Gardens"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "Which empire built the Colosseum?",
        options: ["Greek", "Roman", "Egyptian", "Persian"],
        correctAnswer: 1
      },
      {
        id: 5,
        question: "In which year did the Titanic sink?",
        options: ["1910", "1911", "1912", "1913"],
        correctAnswer: 2
      }
    ],
    medium: [
      {
        id: 1,
        question: "Who wrote the '95 Theses'?",
        options: ["John Calvin", "Martin Luther", "Henry VIII", "John Knox"],
        correctAnswer: 1
      },
      {
        id: 2,
        question: "What year did the Berlin Wall fall?",
        options: ["1987", "1988", "1989", "1990"],
        correctAnswer: 2
      },
      {
        id: 3,
        question: "Which civilization built Machu Picchu?",
        options: ["Aztec", "Maya", "Inca", "Olmec"],
        correctAnswer: 2
      },
      {
        id: 4,
        question: "Who was the first woman to win a Nobel Prize?",
        options: ["Marie Curie", "Mother Teresa", "Jane Addams", "Rosalind Franklin"],
        correctAnswer: 0
      },
      {
        id: 5,
        question: "What was the main cause of the French Revolution?",
        options: ["Religious conflict", "Economic crisis", "Foreign invasion", "Plague"],
        correctAnswer: 1
      }
    ],
    hard: [
      {
        id: 1,
        question: "What treaty ended the Thirty Years' War?",
        options: ["Treaty of Versailles", "Treaty of Westphalia", "Treaty of Utrecht", "Treaty of Paris"],
        correctAnswer: 1
      },
      {
        id: 2,
        question: "Who was the last Byzantine Emperor?",
        options: ["Constantine XI", "Justinian I", "Basil II", "Michael VIII"],
        correctAnswer: 0
      },
      {
        id: 3,
        question: "What year did the Battle of Hastings take place?",
        options: ["1066", "1166", "966", "1266"],
        correctAnswer: 0
      },
      {
        id: 4,
        question: "Which Mongol leader established the Yuan Dynasty in China?",
        options: ["Genghis Khan", "Kublai Khan", "Ögedei Khan", "Möngke Khan"],
        correctAnswer: 1
      },
      {
        id: 5,
        question: "What was the name of the ship that brought the Pilgrims to America?",
        options: ["Santa Maria", "Mayflower", "Victoria", "Endeavour"],
        correctAnswer: 1
      }
    ]
  },
  geography: {
    easy: [
      {
        id: 1,
        question: "What is the capital of France?",
        options: ["London", "Berlin", "Paris", "Madrid"],
        correctAnswer: 2
      },
      {
        id: 2,
        question: "Which continent is the largest?",
        options: ["Africa", "Asia", "Europe", "North America"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "What is the longest river in the world?",
        options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "How many countries are in Africa?",
        options: ["44", "54", "64", "74"],
        correctAnswer: 1
      },
      {
        id: 5,
        question: "What ocean is on the West Coast of the United States?",
        options: ["Atlantic", "Indian", "Pacific", "Arctic"],
        correctAnswer: 2
      }
    ],
    medium: [
      {
        id: 1,
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correctAnswer: 2
      },
      {
        id: 2,
        question: "Which country has the most natural lakes?",
        options: ["USA", "Russia", "Canada", "Brazil"],
        correctAnswer: 2
      },
      {
        id: 3,
        question: "What is the smallest country in the world?",
        options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "Which desert is the largest hot desert in the world?",
        options: ["Gobi", "Sahara", "Arabian", "Kalahari"],
        correctAnswer: 1
      },
      {
        id: 5,
        question: "What mountain range separates Europe from Asia?",
        options: ["Alps", "Himalayas", "Ural", "Caucasus"],
        correctAnswer: 2
      }
    ],
    hard: [
      {
        id: 1,
        question: "What is the deepest point in the world's oceans?",
        options: ["Puerto Rico Trench", "Java Trench", "Mariana Trench", "Tonga Trench"],
        correctAnswer: 2
      },
      {
        id: 2,
        question: "Which African country was formerly known as Abyssinia?",
        options: ["Ethiopia", "Eritrea", "Somalia", "Sudan"],
        correctAnswer: 0
      },
      {
        id: 3,
        question: "What is the only sea without any coasts?",
        options: ["Dead Sea", "Caspian Sea", "Aral Sea", "Sargasso Sea"],
        correctAnswer: 3
      },
      {
        id: 4,
        question: "Which country has the most time zones?",
        options: ["Russia", "USA", "France", "China"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "What is the world's highest uninterrupted waterfall?",
        options: ["Niagara Falls", "Victoria Falls", "Angel Falls", "Iguazu Falls"],
        correctAnswer: 2
      }
    ]
  },
  technology: {
    easy: [
      {
        id: 1,
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "Who is known as the father of computers?",
        options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "What does CPU stand for?",
        options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Computer Processing Utility"],
        correctAnswer: 0
      },
      {
        id: 4,
        question: "What year was the first iPhone released?",
        options: ["2005", "2006", "2007", "2008"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "What does WWW stand for?",
        options: ["World Wide Web", "World Wide Watch", "World Web Wide", "Wide World Web"],
        correctAnswer: 0
      }
    ],
    medium: [
      {
        id: 1,
        question: "Which programming language is known as the 'language of the web'?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correctAnswer: 2
      },
      {
        id: 2,
        question: "What does SQL stand for?",
        options: ["Structured Query Language", "Simple Question Language", "Structured Question Language", "Simple Query Language"],
        correctAnswer: 0
      },
      {
        id: 3,
        question: "Who founded Microsoft?",
        options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Larry Page"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "What is the main component of a computer that performs calculations?",
        options: ["RAM", "Hard Drive", "CPU", "Motherboard"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "What does API stand for?",
        options: ["Application Programming Interface", "Advanced Programming Interface", "Application Program Integration", "Advanced Program Integration"],
        correctAnswer: 0
      }
    ],
    hard: [
      {
        id: 1,
        question: "What is the time complexity of Quick Sort in the average case?",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
        correctAnswer: 1
      },
      {
        id: 2,
        question: "What is a blockchain?",
        options: ["A type of malware", "A distributed ledger technology", "A programming language", "A type of database"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "What does REST stand for in web services?",
        options: ["Representational State Transfer", "Remote State Transfer", "Representational System Transfer", "Remote System Transfer"],
        correctAnswer: 0
      },
      {
        id: 4,
        question: "Which data structure uses LIFO (Last In First Out)?",
        options: ["Queue", "Stack", "Tree", "Graph"],
        correctAnswer: 1
      },
      {
        id: 5,
        question: "What is the primary purpose of Docker?",
        options: ["Version control", "Containerization", "Database management", "Web hosting"],
        correctAnswer: 1
      }
    ]
  },
  sports: {
    easy: [
      {
        id: 1,
        question: "How many players are on a soccer team?",
        options: ["9", "10", "11", "12"],
        correctAnswer: 2
      },
      {
        id: 2,
        question: "What sport is known as 'the beautiful game'?",
        options: ["Basketball", "Soccer", "Tennis", "Cricket"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "How many rings are on the Olympic flag?",
        options: ["4", "5", "6", "7"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "In which sport would you perform a slam dunk?",
        options: ["Volleyball", "Tennis", "Basketball", "Baseball"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "What color card does a referee show for a serious foul in soccer?",
        options: ["Yellow", "Red", "Green", "Blue"],
        correctAnswer: 1
      }
    ],
    medium: [
      {
        id: 1,
        question: "How many Grand Slam tournaments are there in tennis?",
        options: ["2", "3", "4", "5"],
        correctAnswer: 2
      },
      {
        id: 2,
        question: "What is the maximum score in a single frame of bowling?",
        options: ["200", "250", "300", "350"],
        correctAnswer: 2
      },
      {
        id: 3,
        question: "Which country won the first FIFA World Cup?",
        options: ["Brazil", "Argentina", "Uruguay", "Italy"],
        correctAnswer: 2
      },
      {
        id: 4,
        question: "How long is a marathon race?",
        options: ["26.2 miles", "24.2 miles", "28.2 miles", "30.2 miles"],
        correctAnswer: 0
      },
      {
        id: 5,
        question: "In which sport is the term 'love' used?",
        options: ["Cricket", "Golf", "Tennis", "Rugby"],
        correctAnswer: 2
      }
    ],
    hard: [
      {
        id: 1,
        question: "Who has won the most Olympic gold medals in history?",
        options: ["Usain Bolt", "Michael Phelps", "Simone Biles", "Carl Lewis"],
        correctAnswer: 1
      },
      {
        id: 2,
        question: "What is the diameter of a basketball hoop in inches?",
        options: ["16", "18", "20", "22"],
        correctAnswer: 1
      },
      {
        id: 3,
        question: "Which Formula 1 driver has won the most World Championships?",
        options: ["Ayrton Senna", "Lewis Hamilton", "Michael Schumacher", "Sebastian Vettel"],
        correctAnswer: 2
      },
      {
        id: 4,
        question: "What is the oldest tennis tournament in the world?",
        options: ["US Open", "French Open", "Wimbledon", "Australian Open"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "How many holes are played in a standard round of golf?",
        options: ["9", "12", "18", "24"],
        correctAnswer: 2
      }
    ]
  },
  entertainment: {
    easy: [
      {
        id: 1,
        question: "Who played Iron Man in the Marvel Cinematic Universe?",
        options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"],
        correctAnswer: 1
      },
      {
        id: 2,
        question: "What is the name of Harry Potter's owl?",
        options: ["Hedwig", "Crookshanks", "Scabbers", "Fawkes"],
        correctAnswer: 0
      },
      {
        id: 3,
        question: "Which Disney movie features the song 'Let It Go'?",
        options: ["Moana", "Frozen", "Tangled", "Brave"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "Who is known as the 'King of Pop'?",
        options: ["Elvis Presley", "Prince", "Michael Jackson", "Freddie Mercury"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "What is the highest-grossing film of all time?",
        options: ["Titanic", "Avatar", "Avengers: Endgame", "Star Wars"],
        correctAnswer: 1
      }
    ],
    medium: [
      {
        id: 1,
        question: "Which TV series features the characters Ross, Rachel, and Monica?",
        options: ["How I Met Your Mother", "Friends", "Seinfeld", "The Big Bang Theory"],
        correctAnswer: 1
      },
      {
        id: 2,
        question: "Who directed the movie 'Inception'?",
        options: ["Steven Spielberg", "Quentin Tarantino", "Christopher Nolan", "Martin Scorsese"],
        correctAnswer: 2
      },
      {
        id: 3,
        question: "What year was the first Star Wars movie released?",
        options: ["1975", "1977", "1979", "1981"],
        correctAnswer: 1
      },
      {
        id: 4,
        question: "Which band sang 'Bohemian Rhapsody'?",
        options: ["The Beatles", "Led Zeppelin", "Queen", "Pink Floyd"],
        correctAnswer: 2
      },
      {
        id: 5,
        question: "Who wrote the Harry Potter book series?",
        options: ["J.R.R. Tolkien", "C.S. Lewis", "J.K. Rowling", "Suzanne Collins"],
        correctAnswer: 2
      }
    ],
    hard: [
      {
        id: 1,
        question: "Which film won the first Academy Award for Best Picture?",
        options: ["Wings", "The Jazz Singer", "Sunrise", "7th Heaven"],
        correctAnswer: 0
      },
      {
        id: 2,
        question: "Who composed the music for 'The Lord of the Rings' trilogy?",
        options: ["John Williams", "Hans Zimmer", "Howard Shore", "James Horner"],
        correctAnswer: 2
      },
      {
        id: 3,
        question: "What is the longest-running Broadway show?",
        options: ["The Lion King", "Cats", "Les Misérables", "The Phantom of the Opera"],
        correctAnswer: 3
      },
      {
        id: 4,
        question: "Which actress has won the most Academy Awards?",
        options: ["Meryl Streep", "Katharine Hepburn", "Bette Davis", "Ingrid Bergman"],
        correctAnswer: 1
      },
      {
        id: 5,
        question: "What was the first feature-length animated movie ever released?",
        options: ["Fantasia", "Pinocchio", "Snow White and the Seven Dwarfs", "Bambi"],
        correctAnswer: 2
      }
    ]
  }
};
