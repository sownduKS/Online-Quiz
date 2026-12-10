// ================= QUESTION BANK =================

const questionBank = {

History: [
{
q: "Who founded the Mughal Empire?",
options: ["Akbar", "Babur", "Humayun", "Shah Jahan"],
answer: 1, level: "Easy",
explanation: "Babur founded the Mughal Empire in 1526."
},
{
q: "Who built the Taj Mahal?",
options: ["Akbar", "Shah Jahan", "Jahangir", "Aurangzeb"],
answer: 1, level: "Easy",
explanation: "Shah Jahan built the Taj Mahal in memory of Mumtaz Mahal."
},
{
q: "In which year did India gain independence?",
options: ["1942", "1945", "1947", "1950"],
answer: 2, level: "Easy",
explanation: "India became independent on 15 August 1947."
},
{
q: "Who founded the Maurya Empire?",
options: ["Ashoka", "Bindusara", "Chandragupta Maurya", "Harsha"],
answer: 2, level: "Medium",
explanation: "Chandragupta Maurya founded the Maurya Empire."
},
{
q: "Who led the Salt March in 1930?",
options: ["Nehru", "Gandhi", "Tilak", "Subhash Bose"],
answer: 1, level: "Hard",
explanation: "Mahatma Gandhi led the Salt March to protest British salt laws."
}
],

Geography: [
{
q: "Which is the largest continent?",
options: ["Africa", "Europe", "Asia", "Australia"],
answer: 2, level: "Easy",
explanation: "Asia is the largest continent by area."
},
{
q: "What is the capital of Japan?",
options: ["Seoul", "Tokyo", "Beijing", "Bangkok"],
answer: 1, level: "Easy",
explanation: "Tokyo is the capital of Japan."
},
{
q: "Which is the longest river in India?",
options: ["Yamuna", "Godavari", "Ganga", "Krishna"],
answer: 2, level: "Medium",
explanation: "The Ganga is generally recognized as India's longest river."
},
{
q: "Which is the largest ocean?",
options: ["Atlantic", "Indian", "Arctic", "Pacific"],
answer: 3, level: "Easy",
explanation: "The Pacific Ocean is the largest ocean."
},
{
q: "Which mountain range separates Europe and Asia?",
options: ["Alps", "Andes", "Ural Mountains", "Himalayas"],
answer: 2, level: "Hard",
explanation: "The Ural Mountains are traditionally considered part of the boundary between Europe and Asia."
}
],

Science: [
{
q: "Which planet is known as the Red Planet?",
options: ["Earth", "Mars", "Venus", "Jupiter"],
answer: 1, level: "Easy",
explanation: "Mars appears reddish due to iron oxide on its surface."
},
{
q: "What is the chemical formula of water?",
options: ["CO2", "O2", "H2O", "NaCl"],
answer: 2, level: "Easy",
explanation: "Water contains two hydrogen atoms and one oxygen atom."
},
{
q: "Which organ pumps blood in the human body?",
options: ["Lungs", "Brain", "Heart", "Kidney"],
answer: 2, level: "Easy",
explanation: "The heart pumps blood throughout the body."
},
{
q: "What is the SI unit of force?",
options: ["Joule", "Newton", "Watt", "Pascal"],
answer: 1, level: "Medium",
explanation: "The SI unit of force is Newton."
},
{
q: "Which gas do plants absorb during photosynthesis?",
options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
answer: 2, level: "Hard",
explanation: "Plants absorb carbon dioxide during photosynthesis."
}
],

Sports: [
{
q: "How many players are there in a cricket team?",
options: ["9", "10", "11", "12"],
answer: 2, level: "Easy",
explanation: "A standard cricket team has 11 players."
},
{
q: "Which sport is associated with Wimbledon?",
options: ["Football", "Tennis", "Hockey", "Golf"],
answer: 1, level: "Easy",
explanation: "Wimbledon is a famous tennis championship."
},
{
q: "How many rings are there in the Olympic symbol?",
options: ["4", "5", "6", "7"],
answer: 1, level: "Easy",
explanation: "The Olympic symbol has five interlocking rings."
},
{
q: "Where did chess originate?",
options: ["India", "China", "Greece", "Egypt"],
answer: 0, level: "Medium",
explanation: "Chess developed from the Indian game Chaturanga."
},
{
q: "Which country hosted the first modern Olympic Games in 1896?",
options: ["France", "Greece", "Italy", "Germany"],
answer: 1, level: "Hard",
explanation: "The first modern Olympic Games were held in Athens, Greece."
}
],

"General Knowledge": [
{
q: "What is the national animal of India?",
options: ["Lion", "Elephant", "Tiger", "Leopard"],
answer: 2, level: "Easy",
explanation: "The Bengal tiger is India's national animal."
},
{
q: "Which is the smallest prime number?",
options: ["0", "1", "2", "3"],
answer: 2, level: "Easy",
explanation: "2 is the smallest prime number and the only even prime."
},
{
q: "How many colours are traditionally listed in a rainbow?",
options: ["5", "6", "7", "8"],
answer: 2, level: "Easy",
explanation: "A rainbow is traditionally described as having seven colours."
},
{
q: "Which is the currency of Japan?",
options: ["Dollar", "Yen", "Won", "Euro"],
answer: 1, level: "Medium",
explanation: "The Japanese currency is the Yen."
},
{
q: "Which organisation publishes the World Economic Outlook?",
options: ["WHO", "UNESCO", "IMF", "UNICEF"],
answer: 2, level: "Hard",
explanation: "The International Monetary Fund publishes the World Economic Outlook."
}
]

};


// ================= VARIABLES =================

let currentQuestions = [];
let currentIndex = 0;
let userAnswers = {};
let markedQuestions = new Set();
let timer;
let timeLeft = 0;
let quizCategory = "";


// ================= HELPER =================

function shuffleArray(array) {
    let arr = [...array];

    for (let i = arr.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
}


// ================= START QUIZ =================

function startQuiz() {

    clearInterval(timer);

    let category = document.getElementById("category").value;
    let difficulty = document.getElementById("difficulty").value;
    let count = Number(document.getElementById("questionCount").value);
    let shuffle = document.getElementById("shuffle").checked;

    let pool = [];

    if (category === "All") {
        Object.entries(questionBank).forEach(([name, questions]) => {
            questions.forEach(q => {
                pool.push({...q, category: name});
            });
        });
    } else {
        pool = questionBank[category].map(q => ({
            ...q,
            category: category
        }));
    }

    if (difficulty !== "All") {
        pool = pool.filter(q => q.level === difficulty);
    }

    if (pool.length === 0) {
        alert("No questions available for this selection.");
        return;
    }

    if (shuffle) {
        pool = shuffleArray(pool);
    }

    if (count > pool.length) {
        alert("Only " + pool.length +
              " questions are available for this selection. Starting with those.");
    }

    currentQuestions = pool.slice(0, count);

    if (shuffle) {
        currentQuestions = currentQuestions.map(q => {
            let options = q.options.map((text, index) => ({
                text,
                correct: index === q.answer
            }));

            options = shuffleArray(options);

            return {
                ...q,
                options: options.map(o => o.text),
                answer: options.findIndex(o => o.correct)
            };
        });
    }

    quizCategory = category === "All" ? "Mixed Quiz" : category;

    currentIndex = 0;
    userAnswers = {};
    markedQuestions.clear();

    document.getElementById("home").classList.add("hidden");
    document.getElementById("result").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");

    document.getElementById("categoryName").innerText = quizCategory;

    // 15 seconds per question
    timeLeft = currentQuestions.length * 15;

    updateTimer();
    renderQuestion();

    timer = setInterval(() => {

        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            submitQuiz(true);
        }

    }, 1000);
}


// ================= TIMER =================

function updateTimer() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    document.getElementById("timer").innerText =
        "Time: " +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}


// ================= DISPLAY QUESTION =================

function renderQuestion() {

    let q = currentQuestions[currentIndex];

    document.getElementById("questionNumber").innerText =
        "Question " + (currentIndex + 1) +
        " of " + currentQuestions.length;

    document.getElementById("difficultyLabel").innerText = q.level;

    document.getElementById("questionText").innerText = q.q;

    document.getElementById("progressBar").style.width =
        ((currentIndex + 1) / currentQuestions.length * 100) + "%";

    let output = "";

    q.options.forEach((option, i) => {

        output += `
            <label>
                <input type="radio"
                    name="answer"
                    value="${i}"
                    ${userAnswers[currentIndex] === i ? "checked" : ""}
                    onchange="selectAnswer(${i})">
                ${option}
            </label>
        `;

    });

    document.getElementById("options").innerHTML = output;

    document.getElementById("markBtn").innerText =
        markedQuestions.has(currentIndex)
        ? "★ Marked for Review"
        : "☆ Mark for Review";

    renderPalette();
}


// ================= SELECT ANSWER =================

function selectAnswer(value) {

    userAnswers[currentIndex] = value;

    renderPalette();
}


// ================= QUESTION NAVIGATOR =================

function renderPalette() {

    let output = "";

    currentQuestions.forEach((q, i) => {

        let classes = [];

        if (userAnswers[i] !== undefined) {
            classes.push("answered");
        }

        if (markedQuestions.has(i)) {
            classes.push("marked");
        }

        if (i === currentIndex) {
            classes.push("current");
        }

        output += `
            <button class="${classes.join(" ")}"
                onclick="goToQuestion(${i})">
                ${i + 1}
            </button>
        `;

    });

    document.getElementById("palette").innerHTML = output;
}


function goToQuestion(index) {

    currentIndex = index;
    renderQuestion();

}


function nextQuestion() {

    if (currentIndex < currentQuestions.length - 1) {
        currentIndex++;
        renderQuestion();
    }

}


function previousQuestion() {

    if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
    }

}


// ================= MARK FOR REVIEW =================

function toggleReview() {

    if (markedQuestions.has(currentIndex)) {
        markedQuestions.delete(currentIndex);
    } else {
        markedQuestions.add(currentIndex);
    }

    renderQuestion();

}


// ================= SUBMIT QUIZ =================

function submitQuiz(autoSubmit = false) {

    if (!autoSubmit) {
        let unanswered = currentQuestions.length -
            Object.keys(userAnswers).length;

        if (unanswered > 0) {
            let confirmSubmit = confirm(
                unanswered + " questions are unanswered. Submit anyway?"
            );

            if (!confirmSubmit) return;
        }
    }

    clearInterval(timer);

    let score = 0;
    let review = "";

    currentQuestions.forEach((q, i) => {

        let selected = userAnswers[i];
        let isCorrect = selected === q.answer;

        if (isCorrect) score++;

        let selectedText = selected === undefined
            ? "Not Answered"
            : q.options[selected];

        review += `
            <div class="answer-item">

                <h3>Q${i + 1}. ${q.q}</h3>

                <p>Your Answer: ${selectedText}</p>

                <p class="correct">
                    Correct Answer: ${q.options[q.answer]}
                </p>

                <p class="${isCorrect ? "correct" : "wrong"}">
                    ${isCorrect ? "Correct!" : "Incorrect!"}
                </p>

                <p><b>Explanation:</b> ${q.explanation}</p>

                <small>Category: ${q.category}</small>

            </div>
        `;

    });

    let percentage = (score / currentQuestions.length) * 100;

    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("finalScore").innerText =
        score + "/" + currentQuestions.length;

    document.getElementById("percentage").innerText =
        percentage.toFixed(1) + "%";

    document.getElementById("feedback").innerText =
        percentage >= 80 ? "Excellent Performance!" :
        percentage >= 50 ? "Good Job! Keep Practicing!" :
        "Keep Learning and Try Again!";

    document.getElementById("resultDetails").innerHTML = `
        <p>Correct Answers: ${score}</p>
        <p>Wrong or Unanswered: ${currentQuestions.length - score}</p>
        <p>Questions Marked for Review: ${markedQuestions.size}</p>
        <p>Time Remaining: ${timeLeft} seconds</p>
    `;

    document.getElementById("answerReview").innerHTML = review;

    saveHistory(score, currentQuestions.length, percentage);
}


// ================= SAVE QUIZ HISTORY =================

function saveHistory(score, total, percentage) {

    let history = JSON.parse(
        localStorage.getItem("quizHistory") || "[]"
    );

    history.unshift({
        category: quizCategory,
        score: score,
        total: total,
        percentage: percentage,
        date: new Date().toLocaleString()
    });

    history = history.slice(0, 10);

    localStorage.setItem("quizHistory", JSON.stringify(history));

    displayHistory();

}


// ================= DISPLAY HISTORY =================

function displayHistory() {

    let history = JSON.parse(
        localStorage.getItem("quizHistory") || "[]"
    );

    if (history.length === 0) {
        document.getElementById("historyList").innerHTML =
            "<p>No quiz attempts yet. Start your first quiz!</p>";
        return;
    }

    let best = Math.max(...history.map(h => h.percentage));

    let output = `<p><b>Best Score:</b> ${best.toFixed(1)}%</p>`;

    history.forEach(h => {

        output += `
            <div class="history-item">
                <b>${h.category}</b>
                <p>Score: ${h.score}/${h.total}</p>
                <p>Percentage: ${h.percentage.toFixed(1)}%</p>
                <small>${h.date}</small>
            </div>
        `;

    });

    document.getElementById("historyList").innerHTML = output;

}


// ================= HOME PAGE =================

function goHome() {

    clearInterval(timer);

    document.getElementById("result").classList.add("hidden");
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("home").classList.remove("hidden");

    displayHistory();

}


// Load History

displayHistory();