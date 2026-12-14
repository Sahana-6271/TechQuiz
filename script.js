// ===============================
// QUIZ QUESTIONS
// ===============================

const quizData = {

    Java: [

        {
            question: "Which keyword is used to inherit a class in Java?",
            options: ["implements", "extends", "inherits", "super"],
            answer: "extends"
        },

        {
            question: "Which method is the entry point of a Java program?",
            options: ["start()", "run()", "main()", "execute()"],
            answer: "main()"
        },

        {
            question: "Which of the following is not a primitive data type?",
            options: ["int", "float", "boolean", "String"],
            answer: "String"
        },

        {
            question: "Which keyword is used to create an object in Java?",
            options: ["class", "new", "this", "static"],
            answer: "new"
        },

        {
            question: "What is method overloading?",
            options: [
                "Same method name with different parameters",
                "Different method names",
                "Deleting a method",
                "Calling a method repeatedly"
            ],
            answer: "Same method name with different parameters"
        }

    ],


    Python: [

        {
            question: "Which keyword is used to define a function in Python?",
            options: ["function", "def", "fun", "define"],
            answer: "def"
        },

        {
            question: "Which data structure stores key-value pairs?",
            options: ["List", "Tuple", "Dictionary", "Set"],
            answer: "Dictionary"
        },

        {
            question: "Which symbol is used for comments in Python?",
            options: ["//", "#", "/*", "--"],
            answer: "#"
        },

        {
            question: "Which function is used to display output in Python?",
            options: ["display()", "echo()", "print()", "show()"],
            answer: "print()"
        },

        {
            question: "Which data type is mutable in Python?",
            options: ["Tuple", "String", "List", "Integer"],
            answer: "List"
        }

    ],


    DBMS: [

        {
            question: "What does DBMS stand for?",
            options: [
                "Database Management System",
                "Data Backup Management System",
                "Database Monitoring System",
                "Data Management Software"
            ],
            answer: "Database Management System"
        },

        {
            question: "Which SQL command is used to retrieve data?",
            options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
            answer: "SELECT"
        },

        {
            question: "Which key uniquely identifies each record in a table?",
            options: [
                "Foreign Key",
                "Primary Key",
                "Candidate Key",
                "Alternate Key"
            ],
            answer: "Primary Key"
        },

        {
            question: "Which SQL command removes a table completely?",
            options: ["DELETE", "REMOVE", "DROP", "CLEAR"],
            answer: "DROP"
        },

        {
            question: "What does SQL stand for?",
            options: [
                "Structured Query Language",
                "Simple Query Language",
                "Sequential Query Language",
                "System Query Language"
            ],
            answer: "Structured Query Language"
        }

    ],


    DSA: [

        {
            question: "Which principle does a Stack follow?",
            options: ["FIFO", "LIFO", "Random", "Priority"],
            answer: "LIFO"
        },

        {
            question: "Which principle does a Queue follow?",
            options: ["LIFO", "FIFO", "Random", "Priority"],
            answer: "FIFO"
        },

        {
            question: "What is the time complexity of Binary Search?",
            options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
            answer: "O(log n)"
        },

        {
            question: "Which algorithm follows the Divide and Conquer approach?",
            options: ["Linear Search", "Merge Sort", "Bubble Sort", "Selection Sort"],
            answer: "Merge Sort"
        },

        {
            question: "A Linked List consists of:",
            options: [
                "Only arrays",
                "Nodes and pointers",
                "Only variables",
                "Only functions"
            ],
            answer: "Nodes and pointers"
        }

    ],


    CN: [

        {
            question: "How many layers are present in the OSI model?",
            options: ["4", "5", "7", "8"],
            answer: "7"
        },

        {
            question: "Which protocol is used for web communication?",
            options: ["FTP", "HTTP", "SMTP", "TCP"],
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
                "Internet Process"
            ],
            answer: "Internet Protocol"
        },

        {
            question: "Which protocol provides reliable data transmission?",
            options: ["UDP", "IP", "TCP", "HTTP"],
            answer: "TCP"
        }

    ]

};


// ===============================
// GLOBAL VARIABLES
// ===============================

let currentSubject = "";
let currentQuestion = 0;

let selectedAnswer = null;

let userAnswers = [];


// ===============================
// SHOW SUBJECTS
// ===============================

function showSubjects() {

    document.getElementById("subjects").scrollIntoView({
        behavior: "smooth"
    });

}


// ===============================
// START QUIZ
// ===============================

function startQuiz(subject) {

    currentSubject = subject;

    currentQuestion = 0;

    selectedAnswer = null;

    userAnswers = [];

    document.querySelector(".hero").style.display = "none";

    document.getElementById("subjects").style.display = "none";

    document.getElementById("result-section").style.display = "none";

    document.getElementById("review-section").style.display = "none";

    document.getElementById("quiz-section").style.display = "block";

    document.getElementById("quiz-title").textContent =
        subject + " Quiz";

    loadQuestion();

    window.scrollTo(0, 0);

}


// ===============================
// LOAD QUESTION
// ===============================

function loadQuestion() {

    const questions = quizData[currentSubject];

    const questionData = questions[currentQuestion];

    selectedAnswer = null;

    document.getElementById("question-count").textContent =
        "Question " + (currentQuestion + 1) +
        " of " + questions.length;

    document.getElementById("question").textContent =
        questionData.question;


    // Update progress bar

    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";


    // Display options

    const optionsContainer =
        document.getElementById("options");

    optionsContainer.innerHTML = "";


    questionData.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;

        button.classList.add("option-btn");


        button.onclick = function () {

            selectedAnswer = option;

            document.querySelectorAll(".option-btn").forEach(btn => {
                btn.classList.remove("selected");
            });

            button.classList.add("selected");

        };


        optionsContainer.appendChild(button);

    });


    // Change button text on last question

    if (currentQuestion === questions.length - 1) {

        document.getElementById("next-btn").textContent =
            "Submit Quiz";

    } else {

        document.getElementById("next-btn").textContent =
            "Next";

    }

}


// ===============================
// NEXT QUESTION
// ===============================

function nextQuestion() {

    if (selectedAnswer === null) {

        alert("Please select an answer!");

        return;

    }


    // Save selected answer

    userAnswers[currentQuestion] = selectedAnswer;


    currentQuestion++;


    // Check remaining questions

    if (currentQuestion < quizData[currentSubject].length) {

        loadQuestion();

    } else {

        showResult();

    }

}


// ===============================
// FINISH QUIZ EARLY
// ===============================

function finishQuiz() {

    // Save answer if selected

    if (selectedAnswer !== null) {

        userAnswers[currentQuestion] = selectedAnswer;

    }


    // Show result immediately

    showResult();

}


// ===============================
// SHOW RESULT
// ===============================

function showResult() {

    document.getElementById("quiz-section").style.display = "none";

    document.getElementById("result-section").style.display = "block";


    const questions = quizData[currentSubject];

    let correct = 0;

    let attended = 0;


    // Calculate score

    questions.forEach((question, index) => {

        if (userAnswers[index] !== undefined) {

            attended++;

            if (userAnswers[index] === question.answer) {

                correct++;

            }

        }

    });


    let wrong = attended - correct;

    let unattempted = questions.length - attended;


    let percentage = attended > 0
        ? Math.round((correct / attended) * 100)
        : 0;


    // Display result

    document.getElementById("final-score").innerHTML =

        `Correct Answers: ${correct} / ${attended}`;


    document.getElementById("final-percentage").innerHTML =

        `Percentage: ${percentage}%<br><br>

         Total Questions: ${questions.length}<br>

         Attended: ${attended}<br>

         Correct Answers: ${correct}<br>

         Wrong Answers: ${wrong}<br>

         Unattempted: ${unattempted}`;


    window.scrollTo(0, 0);

}


// ===============================
// REVIEW ANSWERS
// ===============================

function reviewAnswers() {

    document.getElementById("result-section").style.display = "none";

    document.getElementById("review-section").style.display = "block";


    const questions = quizData[currentSubject];

    const reviewContainer =
        document.getElementById("review-content");

    reviewContainer.innerHTML = "";


    questions.forEach((question, index) => {

        const userAnswer = userAnswers[index];

        const isCorrect = userAnswer === question.answer;


        const div = document.createElement("div");

        div.classList.add("review-card");


        div.innerHTML = `

            <h3>Question ${index + 1}</h3>

            <p>${question.question}</p>

            <p>
                Your Answer:
                ${userAnswer !== undefined ? userAnswer : "Not Attempted"}
            </p>

            <p>
                Correct Answer: ${question.answer}
            </p>

            <p>
                Status:
                ${
                    userAnswer === undefined
                        ? "Not Attempted"
                        : isCorrect
                            ? "Correct"
                            : "Incorrect"
                }
            </p>

        `;


        reviewContainer.appendChild(div);

    });


    window.scrollTo(0, 0);

}


// ===============================
// BACK TO HOME
// ===============================

function backToHome() {

    document.getElementById("quiz-section").style.display = "none";

    document.getElementById("result-section").style.display = "none";

    document.getElementById("review-section").style.display = "none";


    document.querySelector(".hero").style.display = "block";

    document.getElementById("subjects").style.display = "block";


    window.scrollTo(0, 0);

}