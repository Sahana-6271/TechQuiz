const quizData = {

    Java: [
        {
            question: "Which keyword is used to inherit a class in Java?",
            options: ["implements", "extends", "inherits", "super"],
            answer: "extends"
        },
        {
            question: "Which method is the entry point of a Java program?",
            options: ["start()", "run()", "main()", "init()"],
            answer: "main()"
        },
        {
            question: "Which of these is not a primitive data type?",
            options: ["int", "float", "String", "boolean"],
            answer: "String"
        },
        {
            question: "Which keyword creates an object in Java?",
            options: ["class", "new", "this", "static"],
            answer: "new"
        },
        {
            question: "Which concept allows the same method name with different parameters?",
            options: ["Inheritance", "Encapsulation", "Method Overloading", "Abstraction"],
            answer: "Method Overloading"
        }
    ],

    Python: [
        {
            question: "Which keyword defines a function in Python?",
            options: ["function", "def", "fun", "define"],
            answer: "def"
        },
        {
            question: "Which data type stores key-value pairs?",
            options: ["List", "Tuple", "Dictionary", "Set"],
            answer: "Dictionary"
        },
        {
            question: "Which symbol is used for comments in Python?",
            options: ["//", "#", "/*", "--"],
            answer: "#"
        },
        {
            question: "Which function displays output?",
            options: ["show()", "display()", "print()", "output()"],
            answer: "print()"
        },
        {
            question: "Which collection is ordered and mutable?",
            options: ["Tuple", "Set", "List", "Frozen set"],
            answer: "List"
        }
    ],

    DBMS: [
        {
            question: "What does DBMS stand for?",
            options: [
                "Database Management System",
                "Data Backup Management System",
                "Digital Base Management Software",
                "Database Machine System"
            ],
            answer: "Database Management System"
        },
        {
            question: "Which SQL command retrieves data?",
            options: ["INSERT", "SELECT", "UPDATE", "DELETE"],
            answer: "SELECT"
        },
        {
            question: "Which key uniquely identifies a record?",
            options: ["Foreign Key", "Primary Key", "Candidate Key", "Alternate Key"],
            answer: "Primary Key"
        },
        {
            question: "Which command removes a table?",
            options: ["DELETE", "REMOVE", "DROP", "CLEAR"],
            answer: "DROP"
        },
        {
            question: "What does SQL stand for?",
            options: [
                "Structured Query Language",
                "Simple Question Language",
                "System Query Logic",
                "Standard Question List"
            ],
            answer: "Structured Query Language"
        }
    ],

    DSA: [
        {
            question: "Which data structure follows LIFO?",
            options: ["Queue", "Stack", "Array", "Linked List"],
            answer: "Stack"
        },
        {
            question: "Which data structure follows FIFO?",
            options: ["Stack", "Tree", "Queue", "Graph"],
            answer: "Queue"
        },
        {
            question: "What is the time complexity of binary search?",
            options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
            answer: "O(log n)"
        },
        {
            question: "Which sorting algorithm uses divide and conquer?",
            options: ["Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort"],
            answer: "Merge Sort"
        },
        {
            question: "Which data structure uses nodes and pointers?",
            options: ["Array", "Linked List", "Stack", "Queue"],
            answer: "Linked List"
        }
    ],

    CN: [
        {
            question: "How many layers are in the OSI model?",
            options: ["4", "5", "7", "8"],
            answer: "7"
        },
        {
            question: "Which protocol is used to transfer web pages?",
            options: ["FTP", "HTTP", "SMTP", "SSH"],
            answer: "HTTP"
        },
        {
            question: "Which device connects different networks?",
            options: ["Switch", "Hub", "Router", "Repeater"],
            answer: "Router"
        },
        {
            question: "What does IP stand for?",
            options: [
                "Internet Protocol",
                "Internal Process",
                "Information Program",
                "Internet Provider"
            ],
            answer: "Internet Protocol"
        },
        {
            question: "Which protocol provides reliable data transmission?",
            options: ["UDP", "IP", "TCP", "ARP"],
            answer: "TCP"
        }
    ]
};

let currentSubject = "";
let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";
let userAnswers = [];

function showSubjects() {
    document.getElementById("subjects").scrollIntoView({
        behavior: "smooth"
    });
}

function startQuiz(subject) {
    currentSubject = subject;
    currentQuestion = 0;
    score = 0;
    userAnswers = [];

    document.querySelector(".hero").style.display = "none";
    document.getElementById("subjects").style.display = "none";
    document.getElementById("quiz-section").style.display = "block";
    document.getElementById("result-section").style.display = "none";
    document.getElementById("review-section").style.display = "none";

    document.getElementById("quiz-title").textContent = subject + " Quiz";

    loadQuestion();

    window.scrollTo(0, 0);
}

function loadQuestion() {
    selectedAnswer = "";

    const q = quizData[currentSubject][currentQuestion];

    document.getElementById("question-count").textContent =
        `Question ${currentQuestion + 1} / ${quizData[currentSubject].length}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("progress-bar").style.width =
        ((currentQuestion + 1) / quizData[currentSubject].length) * 100 + "%";

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.className = "option";

        button.onclick = () => {
            selectedAnswer = option;

            document.querySelectorAll(".option").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");
        };

        optionsDiv.appendChild(button);
    });

    document.getElementById("next-btn").textContent =
        currentQuestion === quizData[currentSubject].length - 1
        ? "Submit Quiz"
        : "Next Question";
}

function nextQuestion() {
    if (!selectedAnswer) {
        alert("Please select an answer!");
        return;
    }

    const q = quizData[currentSubject][currentQuestion];

    userAnswers.push({
        question: q.question,
        selected: selectedAnswer,
        correct: q.answer
    });

    if (selectedAnswer === q.answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < quizData[currentSubject].length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz-section").style.display = "none";
    document.getElementById("result-section").style.display = "block";

    const total = quizData[currentSubject].length;
    const percentage = (score / total) * 100;

    document.getElementById("final-score").textContent =
        `${score} / ${total}`;

    document.getElementById("final-percentage").textContent =
        `Your Score: ${percentage}%`;
}

function reviewAnswers() {
    document.getElementById("result-section").style.display = "none";
    document.getElementById("review-section").style.display = "block";

    const reviewContent = document.getElementById("review-content");
    reviewContent.innerHTML = "";

    userAnswers.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "review-item";

        const isCorrect = item.selected === item.correct;

        div.innerHTML = `
            <h3>Q${index + 1}. ${item.question}</h3>
            <p>Your Answer: ${item.selected}</p>
            <p>Correct Answer: ${item.correct}</p>
            <p class="${isCorrect ? "correct" : "incorrect"}">
                ${isCorrect ? "Correct Answer" : "Incorrect Answer"}
            </p>
        `;

        reviewContent.appendChild(div);
    });
}

function backToHome() {
    document.getElementById("quiz-section").style.display = "none";
    document.getElementById("result-section").style.display = "none";
    document.getElementById("review-section").style.display = "none";

    document.querySelector(".hero").style.display = "block";
    document.getElementById("subjects").style.display = "block";

    window.scrollTo(0, 0);
}