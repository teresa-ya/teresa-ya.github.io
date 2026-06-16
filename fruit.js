var canvas = document.getElementById('gameCanvas');
var ctx = canvas.getContext('2d');

var menuScreen = document.getElementById('menuScreen');
var gameArea = document.getElementById('gameArea');
var celebrationOverlay = document.getElementById('celebrationOverlay');

var scoreEl = document.getElementById('score');
var timerEl = document.getElementById('timer');
var missedEl = document.getElementById('missed');
var finalScoreEl = document.getElementById('finalScore');
var resultTitle = document.getElementById('resultTitle');
var resultMessage = document.getElementById('resultMessage');

var fruits = [];
var slices = [];
var effects = [];
var trailPoints = [];
var knifeX = canvas.width / 2;
var knifeY = canvas.height / 2;
var prevKnifeX = knifeX;
var prevKnifeY = knifeY;
var score = 0;
var timeLeft = 60;
var missed = 0;
var maxMissed = 5;
var gameRunning = false;
var gameTimer = null;
var fruitTimer = null;
var difficulty = 'beginner';
var animFrame = null;

var fruitTypes = [
    { name: '蘋果', emoji: '🍎', color: '#e53e3e', radius: 38 },
    { name: '柳橙', emoji: '🍊', color: '#ed8936', radius: 36 },
    { name: '西瓜', emoji: '🍉', color: '#48bb78', radius: 42 },
    { name: '葡萄', emoji: '🍇', color: '#805ad5', radius: 34 },
    { name: '草莓', emoji: '🍓', color: '#e53e3e', radius: 32 },
    { name: '桃子', emoji: '🍑', color: '#ed8936', radius: 35 },
    { name: '鳳梨', emoji: '🍍', color: '#ecc94b', radius: 40 },
    { name: '櫻桃', emoji: '🍒', color: '#c53030', radius: 30 }
];

var speedSettings = {
    beginner: { fallSpeed: 2, spawnRate: 1200 },
    intermediate: { fallSpeed: 3.5, spawnRate: 800 },
    advanced: { fallSpeed: 5.5, spawnRate: 500 }
};

function startGame(level) {
    difficulty = level;
    score = 0;
    timeLeft = 60;
    missed = 0;
    fruits = [];
    slices = [];
    effects = [];
    trailPoints = [];
    gameRunning = true;

    scoreEl.textContent = '0';
    timerEl.textContent = '60';
    missedEl.textContent = '0';

    menuScreen.style.display = 'none';
    gameArea.style.display = 'block';
    celebrationOverlay.style.display = 'none';

    gameTimer = setInterval(function() {
        timeLeft--;
        timerEl.textContent = timeLeft;
        if (timeLeft <= 0) {
            endGame(true);
        }
    }, 1000);

    var spawnInterval = speedSettings[difficulty].spawnRate;
    fruitTimer = setInterval(spawnFruit, spawnInterval);

    gameLoop();
}

function spawnFruit() {
    if (!gameRunning) return;

    var type = fruitTypes[Math.floor(Math.random() * fruitTypes.length)];
    var x = Math.random() * (canvas.width - 80) + 40;

    fruits.push({
        x: x,
        y: -40,
        radius: type.radius,
        emoji: type.emoji,
        color: type.color,
        speedY: speedSettings[difficulty].fallSpeed + Math.random() * 1.5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.1,
        sliced: false,
        sliceTimer: 0,
        sliceDir: Math.random() > 0.5 ? 1 : -1
    });
}

function gameLoop() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBackground();
    updateTrail();
    drawTrail();

    updateFruits();
    drawFruits();

    updateEffects();
    drawEffects();

    updateSlices();
    drawSlices();

    drawKnife();

    prevKnifeX = knifeX;
    prevKnifeY = knifeY;

    animFrame = requestAnimationFrame(gameLoop);
}

function drawBackground() {
    ctx.save();
    var grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#ebf8ff');
    grad.addColorStop(0.5, '#e6fffa');
    grad.addColorStop(1, '#f0fff4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
}

/* ===== 刀子軌跡 ===== */
function updateTrail() {
    var dx = knifeX - prevKnifeX;
    var dy = knifeY - prevKnifeY;
    var dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > 3) {
        trailPoints.push({ x: knifeX, y: knifeY - 40, life: 12 });
    }

    for (var i = trailPoints.length - 1; i >= 0; i--) {
        trailPoints[i].life--;
        if (trailPoints[i].life <= 0) {
            trailPoints.splice(i, 1);
        }
    }
}

function drawTrail() {
    trailPoints.forEach(function(p, idx) {
        ctx.save();
        ctx.globalAlpha = p.life / 12 * 0.4;
        var size = (p.life / 12) * 6;
        var grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, size);
        grad.addColorStop(0, 'rgba(200,220,255,0.8)');
        grad.addColorStop(1, 'rgba(200,220,255,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    });
}

/* ===== 水果 ===== */
function updateFruits() {
    for (var i = fruits.length - 1; i >= 0; i--) {
        var f = fruits[i];
        f.y += f.speedY;
        f.rotation += f.rotSpeed;

        if (!f.sliced && f.y - f.radius > canvas.height) {
            missed++;
            missedEl.textContent = missed;
            fruits.splice(i, 1);

            if (missed >= maxMissed) {
                endGame(false);
                return;
            }
        }

        if (f.sliced) {
            f.sliceTimer++;
            f.x += f.sliceDir * 3;
            f.y += 2;
            if (f.sliceTimer > 25) {
                fruits.splice(i, 1);
            }
        }
    }
}

function drawFruits() {
    fruits.forEach(function(f) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rotation);

        if (f.sliced) {
            var progress = f.sliceTimer / 25;
            ctx.globalAlpha = 1 - progress;
            ctx.scale(1 + progress * 0.5, 1 - progress * 0.4);
        }

        ctx.font = (f.radius * 2) + 'px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(f.emoji, 0, 0);

        ctx.restore();
    });
}

/* ===== 切割特效（光環 + 粒子） ===== */
function updateEffects() {
    for (var i = effects.length - 1; i >= 0; i--) {
        var e = effects[i];
        e.life--;
        e.radius += 2.5;
        e.alpha = e.life / e.maxLife;

        for (var j = e.particles.length - 1; j >= 0; j--) {
            var p = e.particles[j];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.15;
            p.life--;
            if (p.life <= 0) {
                e.particles.splice(j, 1);
            }
        }

        if (e.life <= 0 && e.particles.length === 0) {
            effects.splice(i, 1);
        }
    }
}

function drawEffects() {
    effects.forEach(function(e) {
        ctx.save();

        // 外圈光環
        ctx.globalAlpha = e.alpha * 0.6;
        var grad = ctx.createRadialGradient(e.x, e.y, e.radius * 0.3, e.x, e.y, e.radius);
        grad.addColorStop(0, e.color);
        grad.addColorStop(0.5, e.color + '88');
        grad.addColorStop(1, e.color + '00');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        ctx.fill();

        // 中心白色閃光
        ctx.globalAlpha = e.alpha * 0.9;
        var grad2 = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.radius * 0.4);
        grad2.addColorStop(0, 'rgba(255,255,255,1)');
        grad2.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad2;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius * 0.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();

        // 粒子
        e.particles.forEach(function(p) {
            ctx.save();
            ctx.globalAlpha = p.life / p.maxLife;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
    });
}

function createSliceEffect(x, y, color) {
    var particles = [];
    var colors = [color, '#ffffff', '#ffff88', color];

    for (var i = 0; i < 16; i++) {
        var angle = (Math.PI * 2 / 16) * i + Math.random() * 0.5;
        var speed = 2 + Math.random() * 4;
        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 2,
            size: 2 + Math.random() * 4,
            life: 20 + Math.floor(Math.random() * 15),
            maxLife: 35,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }

    effects.push({
        x: x,
        y: y,
        radius: 10,
        alpha: 1,
        life: 18,
        maxLife: 18,
        color: color,
        particles: particles
    });
}

/* ===== 分數文字 ===== */
function updateSlices() {
    for (var i = slices.length - 1; i >= 0; i--) {
        slices[i].life--;
        slices[i].y -= 1.2;
        if (slices[i].life <= 0) {
            slices.splice(i, 1);
        }
    }
}

function drawSlices() {
    slices.forEach(function(s) {
        ctx.save();
        var alpha = s.life / 30;
        var scale = 1 + (1 - alpha) * 0.5;

        ctx.globalAlpha = alpha;
        ctx.translate(s.x, s.y);
        ctx.scale(scale, scale);

        ctx.font = 'bold 28px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineWidth = 3;
        ctx.strokeText('+1', 0, 0);

        ctx.fillStyle = '#ffd700';
        ctx.fillText('+1', 0, 0);

        ctx.restore();
    });
}

/* ===== 刀子繪製 ===== */
function drawRoundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

function drawKnife() {
    ctx.save();
    ctx.translate(knifeX, knifeY);

    // --- 刀刃（金屬色梯形） ---
    ctx.beginPath();
    ctx.moveTo(-3, -55);
    ctx.lineTo(3, -55);
    ctx.lineTo(8, -10);
    ctx.lineTo(-8, -10);
    ctx.closePath();

    var bladeGrad = ctx.createLinearGradient(-8, -55, 8, -10);
    bladeGrad.addColorStop(0, '#e8e8e8');
    bladeGrad.addColorStop(0.3, '#ffffff');
    bladeGrad.addColorStop(0.6, '#cccccc');
    bladeGrad.addColorStop(1, '#aaaaaa');
    ctx.fillStyle = bladeGrad;
    ctx.fill();

    ctx.strokeStyle = '#888888';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 刀刃反光
    ctx.beginPath();
    ctx.moveTo(-1, -52);
    ctx.lineTo(1, -52);
    ctx.lineTo(4, -15);
    ctx.lineTo(-2, -15);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.fill();

    // --- 刀刃底部護手（金屬片） ---
    ctx.beginPath();
    drawRoundRect(-14, -12, 28, 8, 2);
    var guardGrad = ctx.createLinearGradient(-14, -12, 14, -4);
    guardGrad.addColorStop(0, '#b8860b');
    guardGrad.addColorStop(0.5, '#daa520');
    guardGrad.addColorStop(1, '#b8860b');
    ctx.fillStyle = guardGrad;
    ctx.fill();
    ctx.strokeStyle = '#8b6914';
    ctx.lineWidth = 1;
    ctx.stroke();

    // --- 木刀柄 ---
    ctx.beginPath();
    drawRoundRect(-7, -4, 14, 40, 4);
    var handleGrad = ctx.createLinearGradient(-7, 0, 7, 0);
    handleGrad.addColorStop(0, '#8B4513');
    handleGrad.addColorStop(0.3, '#D2691E');
    handleGrad.addColorStop(0.5, '#DEB887');
    handleGrad.addColorStop(0.7, '#D2691E');
    handleGrad.addColorStop(1, '#8B4513');
    ctx.fillStyle = handleGrad;
    ctx.fill();
    ctx.strokeStyle = '#5C3317';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // 木紋線條
    ctx.strokeStyle = 'rgba(92,51,23,0.3)';
    ctx.lineWidth = 1;
    for (var i = 0; i < 4; i++) {
        var yOff = i * 9 + 2;
        ctx.beginPath();
        ctx.moveTo(-5, yOff);
        ctx.lineTo(5, yOff);
        ctx.stroke();
    }

    // 柄尾釘子
    ctx.beginPath();
    ctx.arc(0, 36, 3, 0, Math.PI * 2);
    var rivetGrad = ctx.createRadialGradient(-1, 35, 0, 0, 36, 3);
    rivetGrad.addColorStop(0, '#daa520');
    rivetGrad.addColorStop(1, '#8b6914');
    ctx.fillStyle = rivetGrad;
    ctx.fill();
    ctx.strokeStyle = '#5C3317';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    ctx.restore();
}

/* ===== 滑鼠與觸控 ===== */
canvas.addEventListener('mousemove', function(e) {
    var rect = canvas.getBoundingClientRect();
    var scaleX = canvas.width / rect.width;
    var scaleY = canvas.height / rect.height;
    knifeX = (e.clientX - rect.left) * scaleX;
    knifeY = (e.clientY - rect.top) * scaleY;
    checkSlice();
});

canvas.addEventListener('touchmove', function(e) {
    e.preventDefault();
    var rect = canvas.getBoundingClientRect();
    var scaleX = canvas.width / rect.width;
    var scaleY = canvas.height / rect.height;
    var touch = e.touches[0];
    knifeX = (touch.clientX - rect.left) * scaleX;
    knifeY = (touch.clientY - rect.top) * scaleY;
    checkSlice();
}, { passive: false });

function checkSlice() {
    if (!gameRunning) return;

    for (var i = fruits.length - 1; i >= 0; i--) {
        var f = fruits[i];
        if (f.sliced) continue;

        var dx = knifeX - f.x;
        var dy = knifeY - (f.y - 40);
        var dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < f.radius + 18) {
            f.sliced = true;
            score++;
            scoreEl.textContent = score;

            playSliceSound();
            createSliceEffect(f.x, f.y, f.color);

            slices.push({ x: f.x, y: f.y - 30, life: 30 });
        }
    }
}

function playSliceSound() {
    try {
        var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'square';
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);

        var osc2 = audioCtx.createOscillator();
        var gain2 = audioCtx.createGain();
        osc2.connect(gain2);
        gain2.connect(audioCtx.destination);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1200, audioCtx.currentTime);
        osc2.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 0.15);
        gain2.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
        osc2.start();
        osc2.stop(audioCtx.currentTime + 0.15);
    } catch (e) {}
}

function endGame(completed) {
    gameRunning = false;
    clearInterval(gameTimer);
    clearInterval(fruitTimer);
    cancelAnimationFrame(animFrame);

    setTimeout(function() {
        finalScoreEl.textContent = score;

        if (completed) {
            resultTitle.textContent = '時間到！';
            resultMessage.textContent = '你切了 ' + score + ' 個水果！';
        } else {
            resultTitle.textContent = '錯過太多水果了！';
            resultMessage.textContent = '再試一次吧！';
        }

        if (score >= 30) {
            resultTitle.textContent = '太厲害了！';
            resultMessage.textContent = '你是水果切盤高手！切了 ' + score + ' 個水果！';
            playCelebrationSound();
        }

        celebrationOverlay.style.display = 'flex';
        createConfetti();
    }, 300);
}

function playCelebrationSound() {
    try {
        var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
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
            var osc = audioCtx.createOscillator();
            var gain = audioCtx.createGain();
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.frequency.value = note.freq;
            osc.type = 'sine';
            gain.gain.setValueAtTime(0.3, audioCtx.currentTime + note.time);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + note.time + 0.3);
            osc.start(audioCtx.currentTime + note.time);
            osc.stop(audioCtx.currentTime + note.time + 0.3);
        });
    } catch (e) {}
}

function createConfetti() {
    var container = document.getElementById('confetti');
    container.innerHTML = '';
    var colors = ['#f6e05e', '#fc8181', '#68d391', '#63b3ed', '#b794f4'];
    for (var i = 0; i < 50; i++) {
        var piece = document.createElement('div');
        piece.className = 'confetti-piece';
        piece.style.left = Math.random() * 100 + '%';
        piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = Math.random() * 2 + 's';
        piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
        container.appendChild(piece);
    }
}

function backToMenu() {
    celebrationOverlay.style.display = 'none';
    menuScreen.style.display = 'block';
    gameArea.style.display = 'none';
    cancelAnimationFrame(animFrame);
}