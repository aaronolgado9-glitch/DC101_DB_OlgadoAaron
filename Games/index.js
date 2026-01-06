const board = document.getElementById("board");
const levelText = document.getElementById("level");
const timeText = document.getElementById("time");
const modal = document.getElementById("modal");
const modalText = document.getElementById("modalText");
const startBtn = document.getElementById("startBtn");

let level = 1;
let time;
let timer;
let firstCard = null;
let lockBoard = false;
let matches = 0;

const images = [
    "images/emoji1.jpg",
    "images/emoji2.jpg",
    "images/emoji3.jpg",
    "images/emoji4.jpg",
    "images/emoji5.jpg",
    "images/emoji6.jpg",
    "images/emoji7.jpg",
    "images/emoji8.jpg",
    "images/emoji9.jpg",
    "images/emoji10.jpg"
];

startBtn.addEventListener("click", startLevel);

function startLevel() {
    modal.classList.remove("show");
    board.innerHTML = "";
    matches = 0;
    firstCard = null;
    lockBoard = false;

    const pairs = level + 1;
    time = Math.max(10, 40 - level * 3);

    levelText.textContent = level;
    timeText.textContent = time;

    startTimer();
    createBoard(pairs);
}

function createBoard(pairs) {
    const selected = images.slice(0, pairs);
    const cards = [...selected, ...selected].sort(() => Math.random() - 0.5);

    const cols = Math.ceil(Math.sqrt(cards.length));
    board.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

    cards.forEach(src => {
        const card = document.createElement("li");
        card.className = "card";

        card.innerHTML = `
            <div class="card-face card-front">
                <img src="${src}">
            </div>
            <div class="card-face card-back"></div>
        `;

        card.addEventListener("click", () => flipCard(card, src));
        board.appendChild(card);
    });
}

function flipCard(card, src) {
    if (lockBoard || card.classList.contains("flip")) return;

    card.classList.add("flip");

    if (!firstCard) {
        firstCard = { card, src };
        return;
    }

    if (firstCard.src === src) {
        matches++;
        firstCard = null;

        if (matches === level + 1) nextLevel();
    } else {
        lockBoard = true;
        setTimeout(() => {
            card.classList.remove("flip");
            firstCard.card.classList.remove("flip");
            firstCard = null;
            lockBoard = false;
        }, 800);
    }
}

function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        time--;
        timeText.textContent = time;

        if (time === 0) {
            clearInterval(timer);
            showModal("⏰ Time's Up!");
        }
    }, 1000);
}

function nextLevel() {
    clearInterval(timer);

    if (level === 10) {
        showModal("🎉 You Finished All Levels!");
        level = 1;
    } else {
        level++;
        showModal("✅ Level Complete!");
    }
}

function showModal(text) {
    modalText.textContent = text;
    modal.classList.add("show");
}
