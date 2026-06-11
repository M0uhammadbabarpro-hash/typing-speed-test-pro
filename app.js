const paragraphs = [
    "Technology is changing the world faster than ever before. Learning new skills and adapting to modern tools can help individuals grow their careers and achieve their goals.",
    "Programming is one of the most valuable skills in today's digital world. Consistent practice and problem solving can make you a better developer over time.",
    "Success does not come overnight. It requires dedication, patience, and continuous effort. Small improvements every day lead to significant results.",
    "Web development combines creativity and logic to build useful applications. Modern technologies make it easier than ever to create powerful websites."
];

const paragraph = document.getElementById("paragraph");
const inputField = document.getElementById("inputField");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const mistakesEl = document.getElementById("mistakes");
const resultEl = document.getElementById("result");

let timer = null;
let timeLeft = 60;
let mistakes = 0;
let started = false;

function loadParagraph() {
    const random =
        paragraphs[
            Math.floor(
                Math.random() * paragraphs.length
            )
        ];

    paragraph.textContent = random;
}

loadParagraph();

function startTest() {

    if (started) return;

    started = true;

    inputField.disabled = false;
    inputField.focus();

    timer = setInterval(() => {

        timeLeft--;

        timeEl.textContent = timeLeft;

        calculateStats();

        if (timeLeft <= 0) {

            clearInterval(timer);

            inputField.disabled = true;

            showResult();

        }

    }, 1000);
}

function calculateStats() {

    const typedText =
        inputField.value;

    const originalText =
        paragraph.textContent;

    let correctChars = 0;
    mistakes = 0;

    for (
        let i = 0;
        i < typedText.length;
        i++
    ) {

        if (
            typedText[i] ===
            originalText[i]
        ) {

            correctChars++;

        } else {

            mistakes++;

        }

    }

    mistakesEl.textContent =
        mistakes;

    const wordsTyped =
        typedText.trim().split(/\s+/).length;

    const minutes =
        (60 - timeLeft) / 60;

    const wpm =
        minutes > 0
        ? Math.round(wordsTyped / minutes)
        : 0;

    wpmEl.textContent =
        wpm;

    const accuracy =
        typedText.length > 0
        ? Math.round(
            (correctChars /
            typedText.length) * 100
        )
        : 100;

    accuracyEl.textContent =
        accuracy + "%";
}

function showResult() {

    resultEl.innerHTML = `
        🎉 Test Completed! <br><br>
        WPM: ${wpmEl.textContent}<br>
        Accuracy: ${accuracyEl.textContent}<br>
        Mistakes: ${mistakesEl.textContent}
    `;
}

startBtn.addEventListener(
    "click",
    startTest
);

restartBtn.addEventListener(
    "click",
    () => {

        clearInterval(timer);

        started = false;

        timeLeft = 60;

        mistakes = 0;

        inputField.value = "";

        inputField.disabled = true;

        timeEl.textContent = "60";
        wpmEl.textContent = "0";
        accuracyEl.textContent = "100%";
        mistakesEl.textContent = "0";

        resultEl.textContent =
            "Complete the test to see your score.";

        loadParagraph();

    }
);

inputField.addEventListener(
    "input",
    calculateStats
);