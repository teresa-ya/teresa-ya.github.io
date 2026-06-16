// 氣球破破遊戲邏輯

var difficultySettings = {
    easy: { speed: 1, spawnRate: 1200, specialChance: 0.15 },
    medium: { speed: 1.8, spawnRate: 800, specialChance: 0.2 },
    hard: { speed: 2.8, spawnRate: 500, specialChance: 0.25 }
};

var balloonColors = ['red', 'blue', 'green', 'yellow', 'purple', 'pink', 'orange'];

var gameRunning = false;
var score = 0;
var missed = 0;
var popped = 0;
var timeLeft = 30;
var timerInterval = null;
var spawnInterval = null;
var animFrame = null;
var balloons = [];
var maxMissed = 10;
var currentDifficulty = 'easy';
var playAreaWidth = 700;
var playAreaHeight = 450;

// 開始遊戲
function startGame(difficulty) {
    currentDifficulty = difficulty;
    score = 0;
    missed = 0;
    popped = 0;
    timeLeft = 30;
    balloons = [];
    gameRunning = true;

    document.getElementById('score').textContent = '0';
    document.getElementById('missed').textContent = '0';
    document.getElementById('timer').textContent = '30';

    document.getElementById('menuScreen').style.display = 'none';
    document.getElementById('gameArea').style.display = 'block';

    var playArea = document.getElementById('playArea');
    playArea.innerHTML = '';
    playAreaWidth = playArea.offsetWidth;
    playAreaHeight = playArea.offsetHeight;

    // 啟動計時器
    timerInterval = setInterval(function() {
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;
        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);

    // 啟動氣球生成
    spawnBalloon();
    spawnInterval = setInterval(spawnBalloon, difficultySettings[difficulty].spawnRate);

    // 啟動動畫
    animate();
}

// 生成氣球
function spawnBalloon() {
    if (!gameRunning) return;

    var settings = difficultySettings[currentDifficulty];
    var isSpecial = Math.random() < settings.specialChance;
    var color = balloonColors[Math.floor(Math.random() * balloonColors.length)];

    var x = Math.random() * (playAreaWidth - 70) + 10;

    var el = document.createElement('div');
    el.className = 'balloon balloon-' + color + (isSpecial ? ' balloon-star' : '');
    el.innerHTML = '<div class="balloon-body"><div class="balloon-shine"></div></div><div class="balloon-string"></div>';
    el.style.left = x + 'px';
    el.style.bottom = '320px';

    el.onclick = function(e) {
        e.stopPropagation();
        popBalloon(balloon);
    };

    var balloon = {
        el: el,
        x: x,
        y: 320,
        speed: settings.speed + Math.random() * 0.5,
        special: isSpecial,
        wobbleOffset: Math.random() * Math.PI * 2
    };

    balloons.push(balloon);
    document.getElementById('playArea').appendChild(el);
}

// 破氣球
function popBalloon(balloon) {
    if (!balloon.el.parentNode) return;

    var rect = balloon.el.getBoundingClientRect();
    var centerX = rect.left + rect.width / 2;
    var centerY = rect.top + rect.height / 2;

    // 計算得分
    var points = balloon.special ? 3 : 1;
    score += points;
    popped++;
    document.getElementById('score').textContent = score;

    // 顯示得分
    showScorePopup(centerX, centerY, '+' + points);

    // 破掉動畫
    createBurstEffect(centerY, balloon);

    // 移除氣球
    balloon.el.remove();
    balloon.removed = true;

    // 音效
    playPopSound();
}

// 破掉特效
function createBurstEffect(y, balloon) {
    var colors = {
        'red': '#ff6b6b', 'blue': '#74b9ff', 'green': '#55efc4',
        'yellow': '#ffeaa7', 'purple': '#a29bfe', 'pink': '#fd79a8',
        'orange': '#fab1a0'
    };

    var colorClass = balloon.el.className.split(' ').find(function(c) {
        return c.startsWith('balloon-') && c !== 'balloon-star';
    });
    var colorName = colorClass ? colorClass.replace('balloon-', '') : 'red';
    var burstColor = colors[colorName] || '#ff6b6b';

    var burst = document.createElement('div');
    burst.className = 'burst';
    burst.style.left = (balloon.x + 30) + 'px';
    burst.style.top = y + 'px';

    for (var i = 0; i < 8; i++) {
        var piece = document.createElement('div');
        piece.className = 'burst-piece';
        piece.style.background = burstColor;
        var angle = (i / 8) * Math.PI * 2;
        var dist = 40 + Math.random() * 30;
        piece.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
        piece.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
        burst.appendChild(piece);
    }

    document.getElementById('playArea').appendChild(burst);
    setTimeout(function() { burst.remove(); }, 500);
}

// 得分顯示
function showScorePopup(x, y, text) {
    var popup = document.createElement('div');
    popup.className = 'score-popup';
    popup.textContent = text;
    popup.style.left = x + 'px';
    popup.style.top = y + 'px';
    popup.style.position = 'fixed';
    popup.style.zIndex = '50';
    document.body.appendChild(popup);
    setTimeout(function() { popup.remove(); }, 800);
}

// 動畫循環
function animate() {
    if (!gameRunning) return;

    var playArea = document.getElementById('playArea');

    for (var i = balloons.length - 1; i >= 0; i--) {
        var b = balloons[i];
        if (b.removed) continue;

        // 向上移動
        b.y -= b.speed;
        // 左右搖擺
        var wobble = Math.sin(Date.now() / 300 + b.wobbleOffset) * 15;

        b.el.style.bottom = b.y + 'px';
        b.el.style.left = (b.x + wobble) + 'px';

        // 超出畫面
        if (b.y > playAreaHeight + 20) {
            b.el.remove();
            b.removed = true;
            if (!b.special) {
                missed++;
                document.getElementById('missed').textContent = missed;
                if (missed >= maxMissed) {
                    endGame();
                }
            }
        }
    }

    // 清理已移除的氣球
    balloons = balloons.filter(function(b) { return !b.removed; });

    animFrame = requestAnimationFrame(animate);
}

// 結束遊戲
function endGame() {
    gameRunning = false;
    clearInterval(timerInterval);
    clearInterval(spawnInterval);
    cancelAnimationFrame(animFrame);

    // 移除所有氣球
    balloons.forEach(function(b) {
        if (b.el.parentNode) b.el.remove();
    });
    balloons = [];

    // 顯示結果
    document.getElementById('finalPopped').textContent = popped;
    document.getElementById('finalScore').textContent = score;
    document.getElementById('celebrationOverlay').classList.add('show');
    createConfetti();
    playVictorySound();
}

// 慶祝動畫
function createConfetti() {
    var container = document.getElementById('confetti');
    container.innerHTML = '';
    var colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#55efc4', '#a29bfe'];

    for (var i = 0; i < 50; i++) {
        var span = document.createElement('span');
        span.style.left = Math.random() * 100 + '%';
        span.style.background = colors[Math.floor(Math.random() * colors.length)];
        span.style.animationDelay = Math.random() * 2 + 's';
        span.style.animationDuration = (Math.random() * 2 + 1) + 's';
        container.appendChild(span);
    }
}

// 音效
function playPopSound() {
    if (!window.AudioContext) return;
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 800;
    osc.type = 'sine';
    gain.gain.value = 0.3;
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    osc.stop(ctx.currentTime + 0.1);
}

function playVictorySound() {
    if (!window.AudioContext) return;
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var notes = [523, 587, 659, 698, 784, 880, 988, 1047];

    notes.forEach(function(freq, i) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.value = freq;
        osc.type = 'sine';
        gain.gain.value = 0.2;
        osc.start(ctx.currentTime + i * 0.12);
        osc.stop(ctx.currentTime + i * 0.12 + 0.15);
    });
}

// 返回選單
function backToMenu() {
    document.getElementById('celebrationOverlay').classList.remove('show');
    document.getElementById('menuScreen').style.display = 'block';
    document.getElementById('gameArea').style.display = 'none';
}
