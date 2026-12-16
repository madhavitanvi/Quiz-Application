// ==========================================
// QUIZMASTER - INTERACTIVE QUIZ APPLICATION
// ==========================================

// HTML Elements

const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");
const reviewScreen = document.getElementById("reviewScreen");

const userName = document.getElementById("userName");
const startBtn = document.getElementById("startBtn");

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");

const questionNumber = document.getElementById("questionNumber");
const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");

const timerElement = document.getElementById("timer");
const timerBox = document.querySelector(".timer-box");

const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

const questionPalette = document.getElementById("questionPalette");

const restartBtn = document.getElementById("restartBtn");
const reviewBtn = document.getElementById("reviewBtn");
const homeBtn = document.getElementById("homeBtn");

const themeToggle = document.getElementById("themeToggle");

// ==========================================
// 1. QUIZ QUESTIONS
// ==========================================

const questions = [

    {
        question: "Which language is used to structure web pages?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: 1
    },

    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style System",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        answer: 2
    },

    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Sun Microsystems", "Google", "Apple"],
        answer: 1
    },

    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["int", "string", "let", "define"],
        answer: 2
    },

    {
        question: "What is the capital of India?",
        options: ["Mumbai", "Delhi", "Pune", "Kolkata"],
        answer: 1
    },

    {
        question: "Which data structure follows FIFO?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: 1
    },

    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        answer: 1
    },

    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        options: ["<!-- -->", "#", "//", "**"],
        answer: 2
    },

    {
        question: "Which of these is a JavaScript array method?",
        options: ["push()", "print()", "display()", "input()"],
        answer: 0
    },

    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0
    }

];

// ==========================================
// 2. QUIZ VARIABLES
// ==========================================

let currentQuestion = 0;

let userAnswers = [];

let playerName = "Player";

let score = 0;

let timeLeft = 120;

let timerInterval = null;

let quizFinished = false;

const totalQuestions = questions.length;
const pointsPerQuestion = 10;

// ==========================================
// 3. SCREEN MANAGEMENT
// ==========================================

function showScreen(screen) {

    welcomeScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    reviewScreen.classList.add("hidden");

    screen.classList.remove("hidden");
}

// ==========================================
// 4. START QUIZ
// ==========================================

startBtn.addEventListener("click", startQuiz);

userName.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        startQuiz();
    }

});

function startQuiz() {

    playerName = userName.value.trim() || "Player";

    currentQuestion = 0;

    userAnswers = new Array(totalQuestions).fill(null);

    score = 0;

    timeLeft = 120;

    quizFinished = false;

    showScreen(quizScreen);

    document.getElementById("greeting").textContent =
        `Good luck, ${playerName}!`;

    renderQuestion();

    renderPalette();

    updateTimerDisplay();

    startTimer();
}

// ==========================================
// 5. DISPLAY QUESTION
// ==========================================

function renderQuestion() {

    const question = questions[currentQuestion];

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${totalQuestions}`;

    const progress =
        ((currentQuestion + 1) / totalQuestions) * 100;

    progressPercent.textContent = `${progress}%`;

    progressFill.style.width = `${progress}%`;

    questionText.textContent = question.question;

    optionsContainer.innerHTML = "";

    const letters = ["A", "B", "C", "D"];

    question.options.forEach((option, index) => {

        const optionElement = document.createElement("div");

        optionElement.className = "option";

        if (userAnswers[currentQuestion] === index) {
            optionElement.classList.add("selected");
        }

        const letter = document.createElement("span");

        letter.className = "option-letter";

        letter.textContent = letters[index];

        const optionText = document.createElement("span");

        optionText.textContent = option;

        optionElement.append(letter, optionText);

        optionElement.addEventListener("click", () => {

            if (quizFinished) return;

            userAnswers[currentQuestion] = index;

            renderQuestion();

            renderPalette();

        });

        optionsContainer.appendChild(optionElement);

    });

    previousBtn.disabled = currentQuestion === 0;

    if (currentQuestion === totalQuestions - 1) {

        nextBtn.classList.add("hidden");

        submitBtn.classList.remove("hidden");

    } else {

        nextBtn.classList.remove("hidden");

        submitBtn.classList.add("hidden");

    }

}

// ==========================================
// 6. QUESTION NAVIGATION
// ==========================================

nextBtn.addEventListener("click", () => {

    if (currentQuestion < totalQuestions - 1) {

        currentQuestion++;

        renderQuestion();

        renderPalette();

    }

});

previousBtn.addEventListener("click", () => {

    if (currentQuestion > 0) {

        currentQuestion--;

        renderQuestion();

        renderPalette();

    }

});

// ==========================================
// 7. QUESTION PALETTE
// ==========================================

function renderPalette() {

    questionPalette.innerHTML = "";

    questions.forEach((question, index) => {

        const button = document.createElement("button");

        button.className = "palette-btn";

        button.textContent = index + 1;

        if (userAnswers[index] !== null) {
            button.classList.add("answered");
        }

        if (index === currentQuestion) {
            button.classList.add("current");
        }

        button.addEventListener("click", () => {

            currentQuestion = index;

            renderQuestion();

            renderPalette();

        });

        questionPalette.appendChild(button);

    });

}

// ==========================================
// 8. TIMER
// ==========================================

function startTimer() {

    clearInterval(timerInterval);

    timerInterval = setInterval(() => {

        if (quizFinished) return;

        timeLeft--;

        updateTimerDisplay();

        if (timeLeft <= 20) {
            timerBox.classList.add("warning");
        }

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            finishQuiz(true);

        }

    }, 1000);

}

function updateTimerDisplay() {

    const minutes = Math.floor(timeLeft / 60);

    const seconds = timeLeft % 60;

    timerElement.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}

// ==========================================
// 9. SUBMIT QUIZ
// ==========================================

submitBtn.addEventListener("click", () => {

    const unanswered = userAnswers.filter(
        answer => answer === null
    ).length;

    if (unanswered > 0) {

        const confirmSubmit = confirm(
            `You have ${unanswered} unanswered question(s). Are you sure you want to submit?`
        );

        if (!confirmSubmit) return;

    }

    finishQuiz(false);

});

// ==========================================
// 10. CALCULATE SCORE
// ==========================================

function finishQuiz(timeUp = false) {

    if (quizFinished) return;

    quizFinished = true;

    clearInterval(timerInterval);

    score = 0;

    let correct = 0;

    let wrong = 0;

    let unanswered = 0;

    questions.forEach((question, index) => {

        if (userAnswers[index] === null) {

            unanswered++;

        } else if (userAnswers[index] === question.answer) {

            correct++;

            score += pointsPerQuestion;

        } else {

            wrong++;

        }

    });

    displayResult(correct, wrong, unanswered, timeUp);

}

// ==========================================
// 11. DISPLAY RESULT
// ==========================================

function displayResult(correct, wrong, unanswered, timeUp) {

    showScreen(resultScreen);

    const percentage =
        Math.round((score / (totalQuestions * pointsPerQuestion)) * 100);

    document.getElementById("resultHeading").textContent =
        percentage >= 80
            ? `Excellent Work, ${playerName}!`
            : percentage >= 50
                ? `Good Job, ${playerName}!`
                : `Keep Practicing, ${playerName}!`;

    document.getElementById("resultMessage").textContent =
        timeUp
            ? "Time is up! Here are your results."
            : "You have successfully completed the quiz!";

    document.getElementById("resultIcon").textContent =
        percentage >= 80 ? "🏆" : percentage >= 50 ? "🌟" : "💪";

    document.getElementById("finalScore").textContent = score;

    document.getElementById("percentage").textContent =
        `${percentage}%`;

    document.getElementById("correctCount").textContent = correct;

    document.getElementById("wrongCount").textContent = wrong;

    document.getElementById("unansweredCount").textContent = unanswered;

}

// ==========================================
// 12. REVIEW ANSWERS
// ==========================================

reviewBtn.addEventListener("click", displayReview);

function displayReview() {

    showScreen(reviewScreen);

    const reviewContainer =
        document.getElementById("reviewContainer");

    reviewContainer.innerHTML = "";

    questions.forEach((question, index) => {

        const card = document.createElement("div");

        card.className = "review-card";

        const heading = document.createElement("h3");

        heading.textContent =
            `${index + 1}. ${question.question}`;

        const yourAnswer = document.createElement("p");

        const correctAnswer = document.createElement("p");

        const selectedAnswer = userAnswers[index];

        if (selectedAnswer === null) {

            yourAnswer.textContent = "Your answer: Not answered";

            yourAnswer.className = "review-wrong";

        } else {

            yourAnswer.textContent =
                `Your answer: ${question.options[selectedAnswer]}`;

            yourAnswer.className =
                selectedAnswer === question.answer
                    ? "review-correct"
                    : "review-wrong";

        }

        correctAnswer.textContent =
            `Correct answer: ${question.options[question.answer]}`;

        correctAnswer.className = "correct-answer";

        card.append(heading, yourAnswer, correctAnswer);

        reviewContainer.appendChild(card);

    });

}

// ==========================================
// 13. RESTART QUIZ
// ==========================================

restartBtn.addEventListener("click", () => {

    clearInterval(timerInterval);

    showScreen(welcomeScreen);

    userName.value = playerName;

    timerBox.classList.remove("warning");

});

homeBtn.addEventListener("click", () => {

    showScreen(welcomeScreen);

    userName.value = playerName;

});

// ==========================================
// 14. DARK / LIGHT MODE
// ==========================================

function setTheme(isDark) {

    document.body.classList.toggle("dark", isDark);

    themeToggle.textContent = isDark ? "☀️" : "🌙";

    localStorage.setItem("quizDarkMode", isDark);

}

const savedTheme =
    localStorage.getItem("quizDarkMode") === "true";

setTheme(savedTheme);

themeToggle.addEventListener("click", () => {

    const isDark =
        !document.body.classList.contains("dark");

    setTheme(isDark);

});