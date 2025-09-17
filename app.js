// Quiz Application JavaScript

// Quiz data structure
const quizData = {
  "Sports": {
    "Football": [
      {"question": "How many players are in a football team?", "options": ["9", "10", "11", "12"], "correct": 2},
      {"question": "Which country won the 2018 FIFA World Cup?", "options": ["Germany", "France", "Brazil", "Argentina"], "correct": 1},
      {"question": "What is the duration of a football match?", "options": ["80 minutes", "90 minutes", "100 minutes", "120 minutes"], "correct": 1},
      {"question": "Where was the first FIFA World Cup held?", "options": ["France", "Brazil", "Uruguay", "Italy"], "correct": 2},
      {"question": "Who has won the most Ballon d'Or awards?", "options": ["Cristiano Ronaldo", "Lionel Messi", "Pelé", "Maradona"], "correct": 1}
    ],
    "Cricket": [
      {"question": "How many balls are there in an over in cricket?", "options": ["5", "6", "7", "8"], "correct": 1},
      {"question": "What is the term 'silly point' associated with?", "options": ["Hockey", "Cricket", "Football", "Tennis"], "correct": 1},
      {"question": "How many players are in a cricket team?", "options": ["9", "10", "11", "12"], "correct": 2},
      {"question": "What is India's national sport?", "options": ["Football", "Kabaddi", "Cricket", "Hockey"], "correct": 3},
      {"question": "Who is the current captain of Indian cricket team?", "options": ["Virat Kohli", "Rohit Sharma", "MS Dhoni", "KL Rahul"], "correct": 1}
    ],
    "Tennis": [
      {"question": "What sport is played at Wimbledon?", "options": ["Football", "Tennis", "Basketball", "Golf"], "correct": 1},
      {"question": "What surface is the French Open played on?", "options": ["Grass", "Clay", "Hard court", "Carpet"], "correct": 1},
      {"question": "What is a score of zero called in tennis?", "options": ["Nil", "Zero", "Love", "Nothing"], "correct": 2},
      {"question": "How many Grand Slam tournaments are there in tennis?", "options": ["3", "4", "5", "6"], "correct": 1},
      {"question": "Who has won more Grand Slam titles, Venus or Serena Williams?", "options": ["Venus Williams", "Serena Williams", "Equal", "Neither"], "correct": 1}
    ]
  },
  "Movies": {
    "English": [
      {"question": "Which movie won the Academy Award for Best Picture in 2020?", "options": ["Parasite", "1917", "Joker", "Once Upon a Time in Hollywood"], "correct": 0},
      {"question": "Who directed the movie 'Inception'?", "options": ["Christopher Nolan", "Steven Spielberg", "Martin Scorsese", "Quentin Tarantino"], "correct": 0},
      {"question": "Which film features the famous line 'May the Force be with you'?", "options": ["Star Trek", "Star Wars", "Guardians of Galaxy", "Avengers"], "correct": 1},
      {"question": "Who played the main character in 'The Matrix'?", "options": ["Brad Pitt", "Keanu Reeves", "Tom Cruise", "Will Smith"], "correct": 1},
      {"question": "Which movie is known for the quote 'I'll be back'?", "options": ["Predator", "Terminator", "Commando", "Total Recall"], "correct": 1}
    ],
    "Hindi": [
      {"question": "Who is known as the Father of Indian cinema?", "options": ["Dadasaheb Phalke", "Raj Kapoor", "Yash Chopra", "Satyajit Ray"], "correct": 0},
      {"question": "Which was the first color movie in India?", "options": ["Alam Ara", "Kisan Kanya", "Mother India", "Mughal-e-Azam"], "correct": 1},
      {"question": "Which Hindi movie got the first National Award?", "options": ["Shree 420", "Jagriti", "Mirza Ghalib", "Do Bigha Zamin"], "correct": 2},
      {"question": "Which was the first Indian movie nominated for Oscar?", "options": ["Salaam Bombay", "Lagaan", "Mother India", "Gandhi"], "correct": 2},
      {"question": "Who composed music for the movie 'Mughal-e-Azam'?", "options": ["Naushad", "SD Burman", "Shankar Jaikishan", "Lata Mangeshkar"], "correct": 0}
    ],
    "Tamil": [
      {"question": "Tamil cinema is referred to as?", "options": ["Tollywood", "Kollywood", "Mollywood", "Bollywood"], "correct": 1},
      {"question": "Which was the first Tamil film?", "options": ["Keechaka Vadham", "Kalidas", "Raja Harishchandra", "Alam Ara"], "correct": 0},
      {"question": "Who directed the first Tamil film 'Keechaka Vadham'?", "options": ["H M Reddy", "Nataraja Mudaliar", "B S Ranga", "Ellis R. Dungan"], "correct": 1},
      {"question": "Which Tamil movie was the first South Indian film released in Japan?", "options": ["Muthu", "Padaiyappa", "Baasha", "Veera"], "correct": 0},
      {"question": "In which year was 'Keechaka Vadham' made?", "options": ["1915", "1916", "1917", "1918"], "correct": 1}
    ]
  },
  "Current Affairs": {
    "World News": [
      {"question": "Who is the 47th President of the United States?", "options": ["Joe Biden", "Donald Trump", "Kamala Harris", "Ron DeSantis"], "correct": 1},
      {"question": "Which country hosted the 2024 Summer Olympics?", "options": ["Japan", "France", "USA", "Australia"], "correct": 1},
      {"question": "Who won the 2024 Nobel Peace Prize?", "options": ["Nihon Hidankyo", "Narges Mohammadi", "Maria Ressa", "Dmitry Muratov"], "correct": 0},
      {"question": "Which organization launched the quantum processor 'Willow' in 2024?", "options": ["Amazon", "Meta", "Google", "Microsoft"], "correct": 2},
      {"question": "Who was appointed as the Prime Minister of France in 2024?", "options": ["Emmanuel Macron", "Gabriel Attal", "Elisabeth Borne", "Marine Le Pen"], "correct": 1}
    ],
    "India News": [
      {"question": "Which state topped the Fiscal Health Index Report 2025 by NITI Aayog?", "options": ["Karnataka", "Tamil Nadu", "Kerala", "Odisha"], "correct": 3},
      {"question": "In which state is Kokborak Day celebrated?", "options": ["Tripura", "Ladakh", "Arunachal Pradesh", "Rajasthan"], "correct": 0},
      {"question": "When does the National Disaster Response Force (NDRF) celebrate its foundation day?", "options": ["18th January", "20th January", "19th January", "21st January"], "correct": 2},
      {"question": "Who has taken oath as the New Governor of Bihar in 2024?", "options": ["Sanjay Malhotra", "Sushil Kumar", "Junaid Ahmad", "Arif Mohammad"], "correct": 3},
      {"question": "Which Indian shooter won gold in men's 10m air pistol at the Topgun Cup 2024?", "options": ["Abhinav Bindra", "Gagan Narang", "Saurabh Chaudhary", "Arjun Babuta"], "correct": 2}
    ],
    "Technology News": [
      {"question": "Which company developed the 'Willow' quantum processor?", "options": ["IBM", "Google", "Microsoft", "Amazon"], "correct": 1},
      {"question": "India holds which position globally in implementing Digital pilot licenses?", "options": ["1st", "2nd", "3rd", "4th"], "correct": 1},
      {"question": "Which AI model was released by OpenAI in 2024?", "options": ["GPT-4", "GPT-4.5", "GPT-5", "ChatGPT-4o"], "correct": 3},
      {"question": "What is the primary focus of Apple's Vision Pro?", "options": ["Gaming", "Mixed Reality", "Photography", "Music"], "correct": 1},
      {"question": "Which company acquired Twitter and renamed it to X?", "options": ["Meta", "Google", "Elon Musk", "Microsoft"], "correct": 2}
    ]
  },
  "Technology": {
    "AI/ML": [
      {"question": "What does AI stand for?", "options": ["Automated Intelligence", "Artificial Intelligence", "Advanced Intelligence", "Applied Intelligence"], "correct": 1},
      {"question": "Which algorithm is commonly used for classification?", "options": ["Linear Regression", "Decision Tree", "K-means", "PCA"], "correct": 1},
      {"question": "What is the primary goal of supervised learning?", "options": ["Find patterns", "Predict outcomes", "Reduce dimensions", "Cluster data"], "correct": 1},
      {"question": "Which company developed ChatGPT?", "options": ["Google", "Microsoft", "OpenAI", "Meta"], "correct": 2},
      {"question": "What does GPU stand for in AI computing?", "options": ["General Processing Unit", "Graphics Processing Unit", "Graphical Program Unit", "Global Processing Unit"], "correct": 1}
    ],
    "Web Development": [
      {"question": "What does HTML stand for?", "options": ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"], "correct": 0},
      {"question": "Which is NOT a JavaScript framework?", "options": ["React", "Angular", "Vue", "Laravel"], "correct": 3},
      {"question": "What does CSS stand for?", "options": ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], "correct": 1},
      {"question": "Which HTTP status code indicates 'Not Found'?", "options": ["200", "301", "404", "500"], "correct": 2},
      {"question": "What is the latest version of HTML?", "options": ["HTML4", "HTML5", "XHTML", "HTML6"], "correct": 1}
    ],
    "Mobile Apps": [
      {"question": "Which language is primarily used for Android development?", "options": ["Swift", "Kotlin", "C#", "Python"], "correct": 1},
      {"question": "What is the primary language for iOS development?", "options": ["Java", "Kotlin", "Swift", "C++"], "correct": 2},
      {"question": "Which framework allows cross-platform mobile development?", "options": ["React Native", "Android Studio", "Xcode", "IntelliJ"], "correct": 0},
      {"question": "What does APK stand for?", "options": ["Android Package Kit", "Application Package Kit", "Android Program Kit", "App Package Kit"], "correct": 0},
      {"question": "Which company developed Flutter?", "options": ["Facebook", "Google", "Microsoft", "Apple"], "correct": 1}
    ]
  },
  "Technical": {
    "C": [
      {"question": "Who is the father of C language?", "options": ["Dennis Ritchie", "Ken Thompson", "Brian Kernighan", "Bjarne Stroustrup"], "correct": 0},
      {"question": "All keywords in C are in?", "options": ["Lowercase", "Uppercase", "Camelcase", "Mixed case"], "correct": 0},
      {"question": "Which is NOT a valid C variable name?", "options": ["int number", "float rate", "int variable_count", "int $main"], "correct": 3},
      {"question": "What is the result of logical expression in C?", "options": ["True or False", "0 or 1", "0 if false, positive if true", "None"], "correct": 1},
      {"question": "C language was developed in which year?", "options": ["1970", "1972", "1975", "1980"], "correct": 1}
    ],
    "Java": [
      {"question": "Who invented Java Programming?", "options": ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"], "correct": 0},
      {"question": "Which component is responsible for running Java bytecode?", "options": ["JDK", "JVM", "JRE", "JIT"], "correct": 1},
      {"question": "Java is?", "options": ["Platform dependent", "Platform independent", "Hardware dependent", "OS specific"], "correct": 1},
      {"question": "What is the default value of boolean in Java?", "options": ["true", "false", "0", "null"], "correct": 1},
      {"question": "Which keyword is used to define constants in Java?", "options": ["final", "static", "const", "immutable"], "correct": 0}
    ],
    "Python": [
      {"question": "Who developed Python Programming Language?", "options": ["Guido van Rossum", "Dennis Ritchie", "James Gosling", "Bjarne Stroustrup"], "correct": 0},
      {"question": "Python is?", "options": ["Compiled", "Interpreted", "Both", "Neither"], "correct": 1},
      {"question": "Which version of Python removed the print statement?", "options": ["Python 1.x", "Python 2.x", "Python 3.x", "Python 4.x"], "correct": 2},
      {"question": "Which is a mutable data type in Python?", "options": ["String", "Tuple", "List", "Integer"], "correct": 2},
      {"question": "What does pip stand for in Python?", "options": ["Pip Installs Python", "Pip Installs Packages", "Preferred Installer Program", "All of the above"], "correct": 3}
    ],
    "C++": [
      {"question": "Who developed C++?", "options": ["Dennis Ritchie", "Bjarne Stroustrup", "James Gosling", "Ken Thompson"], "correct": 1},
      {"question": "C++ is an extension of which language?", "options": ["C", "Java", "Pascal", "COBOL"], "correct": 0},
      {"question": "Which is NOT a feature of C++?", "options": ["Object-oriented", "Platform independent", "Compiled", "Multiple inheritance"], "correct": 1},
      {"question": "What is the original name of C++?", "options": ["C with Classes", "Advanced C", "New C", "Object C"], "correct": 0},
      {"question": "Which operator is used for dynamic memory allocation in C++?", "options": ["malloc", "calloc", "new", "alloc"], "correct": 2}
    ],
    "JavaScript": [
      {"question": "Who created JavaScript?", "options": ["Brendan Eich", "Douglas Crockford", "John Resig", "Ryan Dahl"], "correct": 0},
      {"question": "JavaScript is?", "options": ["Compiled", "Interpreted", "Both", "Neither"], "correct": 1},
      {"question": "Which is NOT a JavaScript data type?", "options": ["Number", "String", "Float", "Boolean"], "correct": 2},
      {"question": "What does DOM stand for?", "options": ["Document Object Model", "Data Object Management", "Dynamic Object Model", "Document Oriented Model"], "correct": 0},
      {"question": "Which method is used to parse JSON in JavaScript?", "options": ["JSON.parse()", "JSON.stringify()", "parseJSON()", "eval()"], "correct": 0}
    ]
  }
};

// Application state
let currentState = {
    topic: '',
    subcategory: '',
    questions: [],
    currentQuestionIndex: 0,
    score: 0,
    selectedAnswer: null,
    answered: false
};

// Subcategory mappings
const subcategories = {
    'Sports': ['Football', 'Cricket', 'Tennis'],
    'Movies': ['English', 'Hindi', 'Tamil'],
    'Current Affairs': ['World News', 'India News', 'Technology News'],
    'Technology': ['AI/ML', 'Web Development', 'Mobile Apps'],
    'Technical': ['C', 'Java', 'Python', 'C++', 'JavaScript']
};

// Utility functions
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Topic selection handling
function showTopicScreen() {
    showScreen('topic-screen');
    currentState = {
        topic: '',
        subcategory: '',
        questions: [],
        currentQuestionIndex: 0,
        score: 0,
        selectedAnswer: null,
        answered: false
    };
}

function handleTopicSelection(topic) {
    console.log('Topic selected:', topic); // Debug log
    currentState.topic = topic;
    showSubcategoryScreen();
}

function showSubcategoryScreen() {
    console.log('Showing subcategory screen for:', currentState.topic); // Debug log
    showScreen('subcategory-screen');
    const grid = document.getElementById('subcategory-grid');
    grid.innerHTML = '';
    
    const subs = subcategories[currentState.topic];
    console.log('Subcategories:', subs); // Debug log
    
    if (!subs) {
        console.error('No subcategories found for topic:', currentState.topic);
        return;
    }
    
    subs.forEach(sub => {
        const button = document.createElement('button');
        button.className = 'subcategory-btn';
        button.textContent = sub;
        button.onclick = () => handleSubcategorySelection(sub);
        grid.appendChild(button);
    });
}

function handleSubcategorySelection(subcategory) {
    console.log('Subcategory selected:', subcategory); // Debug log
    currentState.subcategory = subcategory;
    startQuiz();
}

// Quiz functionality
function startQuiz() {
    console.log('Starting quiz for:', currentState.topic, currentState.subcategory); // Debug log
    const questionsData = quizData[currentState.topic][currentState.subcategory];
    
    if (!questionsData) {
        console.error('No questions found for:', currentState.topic, currentState.subcategory);
        return;
    }
    
    currentState.questions = shuffleArray(questionsData);
    currentState.currentQuestionIndex = 0;
    currentState.score = 0;
    currentState.answered = false;
    
    showScreen('quiz-screen');
    displayQuestion();
}

function displayQuestion() {
    const question = currentState.questions[currentState.currentQuestionIndex];
    const shuffledOptions = shuffleArray(question.options.map((option, index) => ({
        text: option,
        originalIndex: index
    })));
    
    // Store the shuffled mapping for answer checking
    currentState.shuffledOptions = shuffledOptions;
    
    // Update progress
    updateProgress();
    
    // Display question
    document.getElementById('quiz-question').textContent = question.question;
    
    // Display options
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    
    shuffledOptions.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option.text;
        button.onclick = () => selectAnswer(index);
        optionsContainer.appendChild(button);
    });
    
    // Hide feedback and next button
    document.getElementById('quiz-feedback').innerHTML = '';
    document.getElementById('next-btn').style.display = 'none';
    currentState.answered = false;
}

function updateProgress() {
    const progress = ((currentState.currentQuestionIndex + 1) / currentState.questions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('progress-text').textContent = 
        `Question ${currentState.currentQuestionIndex + 1} of ${currentState.questions.length}`;
}

function selectAnswer(selectedIndex) {
    if (currentState.answered) return;
    
    const question = currentState.questions[currentState.currentQuestionIndex];
    const selectedOption = currentState.shuffledOptions[selectedIndex];
    const isCorrect = selectedOption.originalIndex === question.correct;
    
    currentState.selectedAnswer = selectedIndex;
    currentState.answered = true;
    
    // Update score
    if (isCorrect) {
        currentState.score++;
    }
    
    // Show feedback
    showAnswerFeedback(isCorrect, question.correct);
    
    // Show next button or finish quiz
    if (currentState.currentQuestionIndex < currentState.questions.length - 1) {
        document.getElementById('next-btn').style.display = 'block';
    } else {
        setTimeout(() => {
            showResults();
        }, 2000);
    }
}

function showAnswerFeedback(isCorrect, correctIndex) {
    const options = document.querySelectorAll('.option-btn');
    
    options.forEach((button, index) => {
        button.classList.add('disabled');
        
        // Highlight selected answer
        if (index === currentState.selectedAnswer) {
            button.classList.add('selected');
        }
        
        // Show correct answer
        if (currentState.shuffledOptions[index].originalIndex === correctIndex) {
            button.classList.add('correct');
        } else if (index === currentState.selectedAnswer && !isCorrect) {
            button.classList.add('incorrect');
        }
    });
    
    // Show feedback message
    const feedbackContainer = document.getElementById('quiz-feedback');
    const feedbackMessage = document.createElement('div');
    feedbackMessage.className = `feedback-message ${isCorrect ? 'correct' : 'incorrect'}`;
    feedbackMessage.textContent = isCorrect ? '✓ Correct!' : '✗ Incorrect!';
    feedbackContainer.innerHTML = '';
    feedbackContainer.appendChild(feedbackMessage);
}

function nextQuestion() {
    currentState.currentQuestionIndex++;
    displayQuestion();
}

// Results functionality
function showResults() {
    showScreen('results-screen');
    
    const score = currentState.score;
    const total = currentState.questions.length;
    const percentage = Math.round((score / total) * 100);
    
    document.getElementById('final-score').textContent = `${score}/${total}`;
    document.getElementById('score-percentage').textContent = `${percentage}%`;
    document.getElementById('results-topic').textContent = `Topic: ${currentState.topic}`;
    document.getElementById('results-subcategory').textContent = `Category: ${currentState.subcategory}`;
    
    // Set appropriate message based on score
    let message = '';
    if (percentage >= 90) {
        message = 'Excellent! You\'re a true expert!';
    } else if (percentage >= 75) {
        message = 'Great job! You know your stuff!';
    } else if (percentage >= 60) {
        message = 'Good work! Room for improvement.';
    } else if (percentage >= 40) {
        message = 'Not bad! Keep learning and try again.';
    } else {
        message = 'Keep studying! You\'ll do better next time.';
    }
    
    document.getElementById('results-message').textContent = message;
}

function restartQuiz() {
    startQuiz();
}

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app'); // Debug log
    
    // Topic selection event listeners
    const topicButtons = document.querySelectorAll('.topic-btn');
    console.log('Found topic buttons:', topicButtons.length); // Debug log
    
    topicButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const topic = this.getAttribute('data-topic');
            console.log('Button clicked, topic:', topic); // Debug log
            handleTopicSelection(topic);
        });
    });
    
    // Initialize app
    showTopicScreen();
    console.log('App initialized'); // Debug log
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (document.getElementById('quiz-screen').classList.contains('active') && !currentState.answered) {
        if (e.key >= '1' && e.key <= '4') {
            const index = parseInt(e.key) - 1;
            const options = document.querySelectorAll('.option-btn');
            if (options[index]) {
                selectAnswer(index);
            }
        }
    } else if (document.getElementById('quiz-screen').classList.contains('active') && currentState.answered) {
        if (e.key === 'Enter' && document.getElementById('next-btn').style.display === 'block') {
            nextQuestion();
        }
    }
});