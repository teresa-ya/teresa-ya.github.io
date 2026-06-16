const animals = [
    { emoji: '🐶', english: 'Dog' },
    { emoji: '🐱', english: 'Cat' },
    { emoji: '🐰', english: 'Rabbit' },
    { emoji: '🐦', english: 'Bird' },
    { emoji: '🐟', english: 'Fish' },
    { emoji: '🐘', english: 'Elephant' },
    { emoji: '🦁', english: 'Lion' },
    { emoji: '🐼', english: 'Panda' },
    { emoji: '🦋', english: 'Butterfly' }
];

let cards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;
let timer = null;
let seconds = 0;
let gameStarted = false;

const gameBoard = document.getElementById('gameBoard');
const movesCount = document.getElementById('movesCount');
const timerDisplay = document.getElementById('timer');
const restartBtn = document.getElementById('restartBtn');
const celebrationOverlay = document.getElementById('celebrationOverlay');
const playAgainBtn = document.getElementById('playAgainBtn');
const finalMoves = document.getElementById('finalMoves');
const finalTime = document.getElementById('finalTime');

function initGame() {
    cards = [];
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    seconds = 0;
    gameStarted = false;

    movesCount.textContent = '0';
    timerDisplay.textContent = '00:00';

    if (timer) {
        clearInterval(timer);
        timer = null;
    }

    animals.forEach((animal, index) => {
        cards.push({
            type: 'emoji',
            content: animal.emoji,
            pairId: index,
            isFlipped: false,
            isMatched: false
        });
        cards.push({
            type: 'english',
            content: animal.english,
            pairId: index,
            isFlipped: false,
            isMatched: false
        });
    });

    shuffleCards();
    renderGameBoard();
}

function shuffleCards() {
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
}

function renderGameBoard() {
    gameBoard.innerHTML = '';

    cards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'card';
        cardElement.dataset.index = index;

        const cardHidden = document.createElement('div');
        cardHidden.className = 'card-hidden';
        cardHidden.innerHTML = '?';

        const cardContent = document.createElement('div');
        cardContent.className = 'card-content';

        if (card.type === 'emoji') {
            cardContent.innerHTML = '<span class="emoji-content">' + card.content + '</span>';
        } else {
            cardContent.innerHTML = '<span class="english-content">' + card.content + '</span>';
        }

        cardElement.appendChild(cardHidden);
        cardElement.appendChild(cardContent);

        cardElement.addEventListener('click', function() {
            flipCard(index);
        });

        gameBoard.appendChild(cardElement);
    });
}

function flipCard(index) {
    var card = cards[index];
    var cardElement = gameBoard.children[index];

    if (card.isFlipped || card.isMatched || flippedCards.length >= 2) {
        return;
    }

    if (!gameStarted) {
        gameStarted = true;
        startTimer();
    }

    card.isFlipped = true;
    cardElement.classList.add('flipped');
    flippedCards.push(index);

    if (flippedCards.length === 2) {
        moves++;
        movesCount.textContent = moves;
        checkMatch();
    }
}

function checkMatch() {
    var index1 = flippedCards[0];
    var index2 = flippedCards[1];
    var card1 = cards[index1];
    var card2 = cards[index2];

    if (card1.pairId === card2.pairId && card1.type !== card2.type) {
        card1.isMatched = true;
        card2.isMatched = true;

        gameBoard.children[index1].classList.add('matched');
        gameBoard.children[index2].classList.add('matched');

        matchedPairs++;
        playSuccessSound();

        if (matchedPairs === animals.length) {
            setTimeout(showCelebration, 500);
        }

        flippedCards = [];
    } else {
        setTimeout(function() {
            card1.isFlipped = false;
            card2.isFlipped = false;
            gameBoard.children[index1].classList.remove('flipped');
            gameBoard.children[index2].classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

function startTimer() {
    timer = setInterval(function() {
        seconds++;
        var mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        var secs = (seconds % 60).toString().padStart(2, '0');
        timerDisplay.textContent = mins + ':' + secs;
    }, 1000);
}

function playSuccessSound() {
    var audioContext = new (window.AudioContext || window.webkitAudioContext)();
    var notes = [523.25, 659.25, 783.99];

    notes.forEach(function(frequency, index) {
        var oscillator = audioContext.createOscillator();
        var gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        oscillator.start(audioContext.currentTime + index * 0.2);
        oscillator.stop(audioContext.currentTime + index * 0.2 + 0.5);
    });
}

function showCelebration() {
    clearInterval(timer);

    finalMoves.textContent = moves;
    finalTime.textContent = timerDisplay.textContent;

    celebrationOverlay.style.display = 'flex';

    playCelebrationSound();
    createConfetti();
}

function playCelebrationSound() {
    var audioContext = new (window.AudioContext || window.webkitAudioContext)();

    var melody = [
        { freq: 523.25, time: 0 },
        { freq: 587.33, time: 0.15 },
        { freq: 659.25, time: 0.3 },
        { freq: 698.46, time: 0.45 },
        { freq: 783.99, time: 0.6 },
        { freq: 880.00, time: 0.75 },
        { freq: 987.77, time: 0.9 },
        { freq: 1046.50, time: 1.05 }
    ];

    melody.forEach(function(note) {
        var oscillator = audioContext.createOscillator();
        var gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = note.freq;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime + note.time);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + note.time + 0.3);

        oscillator.start(audioContext.currentTime + note.time);
        oscillator.stop(audioContext.currentTime + note.time + 0.3);
    });
}

function createConfetti() {
    var confettiContainer = document.getElementById('confetti');
    confettiContainer.innerHTML = '';

    var colors = ['#f6e05e', '#fc8181', '#68d391', '#63b3ed', '#b794f4'];

    for (var i = 0; i < 50; i++) {
        var confettiPiece = document.createElement('div');
        confettiPiece.className = 'confetti-piece';
        confettiPiece.style.left = Math.random() * 100 + '%';
        confettiPiece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confettiPiece.style.animationDelay = Math.random() * 2 + 's';
        confettiPiece.style.animationDuration = (Math.random() * 2 + 2) + 's';

        confettiContainer.appendChild(confettiPiece);
    }
}

restartBtn.addEventListener('click', initGame);
playAgainBtn.addEventListener('click', function() {
    celebrationOverlay.style.display = 'none';
    initGame();
});

initGame();