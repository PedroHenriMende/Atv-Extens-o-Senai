const board = document.getElementById('memory-board');
let lives = 5;
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let matchesFound = 0;

// Pares do jogo (Conta e Resposta)
const cardPairs = [
    { id: 1, text: "5 + 3", matchId: 1 }, { id: 2, text: "8", matchId: 1 },
    { id: 3, text: "10 - 4", matchId: 2 }, { id: 4, text: "6", matchId: 2 },
    { id: 5, text: "2 x 4", matchId: 3 }, { id: 6, text: "8", matchId: 3 }, // Cuidado com respostas iguais, mas funciona pela lógica do matchId
    { id: 7, text: "9 ÷ 3", matchId: 4 }, { id: 8, text: "3", matchId: 4 },
    { id: 9, text: "7 + 5", matchId: 5 }, { id: 10, text: "12", matchId: 5 },
    { id: 11, text: "20 - 5", matchId: 6 }, { id: 12, text: "15", matchId: 6 }
];

// Para evitar conflito de cartas com texto "8", vamos garantir IDs únicos
cardPairs[5].text = "10"; cardPairs[5].matchId = 3; cardPairs[4].text = "5 x 2"; // Ajuste rápido

// Embaralha as cartas
function shuffle() {
    cardPairs.sort(() => Math.random() - 0.5);
}

// Cria as cartas na tela
function createBoard() {
    shuffle();
    cardPairs.forEach(card => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('memory-card');
        cardElement.dataset.match = card.matchId; // O segredo para saber se formam par

        cardElement.innerHTML = `
            <div class="front-face">${card.text}</div>
            <div class="back-face">🌟</div>
        `;
        cardElement.addEventListener('click', flipCard);
        board.appendChild(cardElement);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.classList.add('flip');

    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    secondCard = this;
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.match === secondCard.dataset.match;

    if (isMatch) {
        disableCards();
        matchesFound++;
        if (matchesFound === 6) {
            setTimeout(() => endGame(true), 500);
        }
    } else {
        unflipCards();
        lives--;
        document.getElementById('lives').innerText = lives;
        if (lives === 0) {
            setTimeout(() => endGame(false), 500);
        }
    }
}

function disableCards() {
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    resetBoard();
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

function endGame(win) {
    const modal = document.getElementById('game-over-modal');
    document.getElementById('modal-title').innerText = win ? "🎉 Genial! Você venceu!" : "💔 Fim de Jogo!";
    document.getElementById('modal-msg').innerText = win ? "Você encontrou todos os pares matemáticos." : "Suas chances acabaram. Tente de novo!";
    modal.classList.remove('hidden');
}

// Inicia
createBoard();