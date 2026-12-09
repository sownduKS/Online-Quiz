// History Question Bank

const questionBank = {

    History: [

        {
            q: "Who was the first Emperor of the Mughal Empire?",
            options: ["Akbar", "Babur", "Shah Jahan", "Aurangzeb"],
            answer: 1
        },

        {
            q: "Who is known as the Father of the Nation in India?",
            options: [
                "Jawaharlal Nehru",
                "Subhash Chandra Bose",
                "Mahatma Gandhi",
                "Bhagat Singh"
            ],
            answer: 2
        },

        {
            q: "In which year did India gain independence?",
            options: ["1942", "1945", "1947", "1950"],
            answer: 2
        },

        {
            q: "Who built the Taj Mahal?",
            options: ["Akbar", "Shah Jahan", "Babur", "Humayun"],
            answer: 1
        },

        {
            q: "Who was the first Prime Minister of India?",
            options: [
                "Sardar Patel",
                "Rajendra Prasad",
                "Lal Bahadur Shastri",
                "Jawaharlal Nehru"
            ],
            answer: 3
        },

        {
            q: "Who founded the Maurya Empire?",
            options: [
                "Ashoka",
                "Chandragupta Maurya",
                "Harsha",
                "Bindusara"
            ],
            answer: 1
        },

        {
            q: "Who gave the slogan 'Give me blood, and I shall give you freedom'?",
            options: [
                "Mahatma Gandhi",
                "Bhagat Singh",
                "Subhash Chandra Bose",
                "Bal Gangadhar Tilak"
            ],
            answer: 2
        },

        {
            q: "Where did the Jallianwala Bagh massacre take place?",
            options: [
                "Delhi",
                "Amritsar",
                "Mumbai",
                "Kolkata"
            ],
            answer: 1
        },

        {
            q: "Who was the first woman ruler of the Delhi Sultanate?",
            options: [
                "Nur Jahan",
                "Rani Lakshmibai",
                "Raziyya Sultan",
                "Chand Bibi"
            ],
            answer: 2
        },

        {
            q: "In which year was the Quit India Movement launched?",
            options: ["1930", "1942", "1947", "1920"],
            answer: 1
        }

    ]
};

let currentQuestions = [];
let timer;
let timeLeft = 60;
let submitted = false;


// Start Quiz

function startQuiz() {

    let type = document.getElementById("quizType").value;

    currentQuestions = questionBank[type];

    document.getElementById("start").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    document.getElementById("result").innerHTML = "";

    let output = "";

    currentQuestions.forEach((q, i) => {

        output += `
            <div class="question">
                <h3>${i + 1}. ${q.q}</h3>
        `;

        q.options.forEach((option, j) => {

            output += `
                <label>
                    <input type="radio" name="q${i}" value="${j}">
                    ${option}
                </label><br>
            `;

        });

        output += "</div>";

    });

    document.getElementById("questions").innerHTML = output;

    timeLeft = 60;
    submitted = false;

    document.getElementById("time").innerText = timeLeft;

    clearInterval(timer);

    timer = setInterval(() => {

        timeLeft--;

        document.getElementById("time").innerText = timeLeft;

        if (timeLeft <= 0) {
            submitQuiz();
        }

    }, 1000);

}


// Submit Quiz

function submitQuiz() {

    if (submitted) return;

    submitted = true;

    clearInterval(timer);

    let score = 0;
    let output = "<h2>History Quiz Result</h2>";

    currentQuestions.forEach((q, i) => {

        let selected = document.querySelector(
            `input[name="q${i}"]:checked`
        );

        let userAnswer = selected ? Number(selected.value) : -1;

        if (userAnswer === q.answer) {
            score++;
        }

        output += `
            <div class="question">

                <p><b>${i + 1}. ${q.q}</b></p>

                <p>Your Answer:
                ${userAnswer === -1 ?
                "Not Answered" : q.options[userAnswer]}</p>

                <p class="correct">
                Correct Answer: ${q.options[q.answer]}
                </p>

                <p class="${userAnswer === q.answer ?
                "correct" : "wrong"}">

                ${userAnswer === q.answer ?
                "Correct!" : "Incorrect!"}

                </p>

            </div>
        `;

    });

    let percentage = (score / currentQuestions.length) * 100;

    output += `
        <h2>Your Score: ${score}/10</h2>

        <h3>Percentage: ${percentage.toFixed(2)}%</h3>

        <h3>${percentage >= 50 ?
        "Well Done!" : "Keep Practicing!"}</h3>

        <button onclick="location.reload()">
            Try Again
        </button>
    `;

    document.getElementById("quiz").style.display = "none";

    document.getElementById("result").innerHTML = output;

    saveScore(score, currentQuestions.length);

}


// Save Scores

function saveScore(score, total) {

    let history = JSON.parse(
        localStorage.getItem("quizScores") || "[]"
    );

    history.unshift({
        score: score,
        total: total,
        date: new Date().toLocaleString()
    });

    history = history.slice(0, 5);

    localStorage.setItem(
        "quizScores",
        JSON.stringify(history)
    );

    displayHistory();

}


// Display Recent Scores

function displayHistory() {

    let history = JSON.parse(
        localStorage.getItem("quizScores") || "[]"
    );

    document.getElementById("scoreHistory").innerHTML =
        history.map(item =>
            `<li>${item.score}/${item.total} - ${item.date}</li>`
        ).join("");

}

displayHistory();