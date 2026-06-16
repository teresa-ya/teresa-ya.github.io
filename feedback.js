// 遊戲設計心得邏輯

var designData = {
    animal: {
        title: '🃏 動物英文配對遊戲',
        content: `
            <div class="design-section">
                <h3>設計理念</h3>
                <p>這個遊戲的目的是讓 4-6 歲的幼兒在玩樂中學習動物的英文單字。透過翻牌配對的方式，讓小朋友在遊戲過程中自然地記住動物的圖案和對應的英文名稱。</p>
            </div>
            <div class="design-section">
                <h3>設計過程</h3>
                <ul>
                    <li><strong>選材：</strong>選擇了 9 種常見且小朋友喜歡的動物，如貓、狗、大象、兔子等</li>
                    <li><strong>介面設計：</strong>使用鮮豔的顏色和可愛的動物圖案，吸引小朋友的注意力</li>
                    <li><strong>遊戲機制：</strong>設計翻牌配對的玩法，每次可以翻開兩張卡片，配對成功則保持翻開</li>
                    <li><strong>回饋系統：</strong>加入鼓勵動畫和音效，讓小朋友在完成遊戲時獲得成就感</li>
                </ul>
            </div>
            <div class="design-section">
                <h3>遇到的困難</h3>
                <ul>
                    <li>卡片翻轉動畫的流暢度需要調整</li>
                    <li>配對成功後的獎勵效果要夠明顯，讓小朋友知道配對成功</li>
                    <li>計時器和翻牌次數的顯示要簡單易懂</li>
                </ul>
            </div>
            <div class="design-section">
                <h3>學習成效</h3>
                <ul>
                    <li>小朋友可以認識 9 種動物的英文單字</li>
                    <li>訓練記憶力和觀察力</li>
                    <li>培養耐心和專注力</li>
                </ul>
            </div>
        `
    },
    fruit: {
        title: '🍉 水果切盤遊戲',
        content: `
            <div class="design-section">
                <h3>設計理念</h3>
                <p>這個遊戲的靈感來自於手機遊戲「水果忍者」，但簡化為適合幼兒的版本。讓小朋友透過滑鼠操作，訓練手眼協調和反應能力。</p>
            </div>
            <div class="design-section">
                <h3>設計過程</h3>
                <ul>
                    <li><strong>選材：</strong>選擇了多種常見的水果，如蘋果、香蕉、西瓜等</li>
                    <li><strong>介面設計：</strong>使用 Canvas 技術繪製遊戲畫面，水果會從上方掉下來</li>
                    <li><strong>遊戲機制：</strong>設計三種難度，讓不同年齡的小朋友都能享受遊戲樂趣</li>
                    <li><strong>視覺效果：</strong>加入切水果時的光影效果和粒子特效，增加遊戲的爽快感</li>
                </ul>
            </div>
            <div class="design-section">
                <h3>遇到的困難</h3>
                <ul>
                    <li>滑鼠移動偵測的精確度需要調整</li>
                    <li>水果掉落的速度要適中，不能太快也不能太慢</li>
                    <li>切水果的效果要夠明顯，讓小朋友知道切成功了</li>
                    <li>手機版的觸控操作需要另外處理</li>
                </ul>
            </div>
            <div class="design-section">
                <h3>學習成效</h3>
                <ul>
                    <li>訓練手眼協調能力</li>
                    <li>提升反應速度</li>
                    <li>認識各種水果</li>
                    <li>練習滑鼠操作技巧</li>
                </ul>
            </div>
        `
    },
    balloon: {
        title: '🎈 氣球破破遊戲',
        content: `
            <div class="design-section">
                <h3>設計理念</h3>
                <p>這個遊戲的目的是讓小朋友在點擊氣球的過程中，訓練反應力和專注力。氣球從下方升起的設計，增加了遊戲的趣味性和挑戰性。</p>
            </div>
            <div class="design-section">
                <h3>設計過程</h3>
                <ul>
                    <li><strong>選材：</strong>使用多彩多姿的氣球作為遊戲元素，加入特殊的金色星星氣球</li>
                    <li><strong>介面設計：</strong>模擬天空和草地的背景，營造戶外遊戲的氛圍</li>
                    <li><strong>遊戲機制：</strong>設計三種難度，氣球上升速度和出現頻率會隨著難度增加</li>
                    <li><strong>互動設計：</strong>游標變成長針的造型，增加遊戲的代入感</li>
                </ul>
            </div>
            <div class="design-section">
                <h3>遇到的困難</h3>
                <ul>
                    <li>氣球的上升速度要適中，不能太快讓小朋友來不及反應</li>
                    <li>點擊氣球的判定範圍要夠大，讓小朋友容易點到</li>
                    <li>漏掉氣球的懲罰機制要適度，不能讓小朋友太挫折</li>
                    <li>特殊氣球的出現機率要平衡，不能太多也不能太少</li>
                </ul>
            </div>
            <div class="design-section">
                <h3>學習成效</h3>
                <ul>
                    <li>訓練反應力和手眼協調</li>
                    <li>提升專注力和觀察力</li>
                    <li>認識不同顏色的氣球</li>
                    <li>練習點擊操作技巧</li>
                </ul>
            </div>
        `
    },
    summary: {
        title: '📊 總結',
        content: `
            <div class="design-section">
                <h3>整體設計原則</h3>
                <ul>
                    <li><strong>簡單易懂：</strong>遊戲規則簡單，4-6 歲的幼兒都能輕鬆上手</li>
                    <li><strong>視覺吸引力：</strong>使用鮮豔的顏色和可愛的圖案，吸引小朋友的注意力</li>
                    <li><strong>即時回饋：</strong>每個操作都有即時的視覺和音效回饋</li>
                    <li><strong>鼓勵機制：</strong>遊戲結束時給予鼓勵，讓小朋友有成就感</li>
                    <li><strong>難度適中：</strong>提供多種難度選擇，適合不同能力的小朋友</li>
                </ul>
            </div>
            <div class="design-section">
                <h3>技術選用</h3>
                <ul>
                    <li><strong>前端技術：</strong>HTML5、CSS3、JavaScript</li>
                    <li><strong>動畫技術：</strong>CSS 動畫、Canvas</li>
                    <li><strong>音效：</strong>Web Audio API 生成簡單音效</li>
                    <li><strong>響應式設計：</strong>支援手機和平板電腦</li>
                </ul>
            </div>
            <div class="design-section">
                <h3>未來改進方向</h3>
                <ul>
                    <li>增加更多遊戲關卡和變化</li>
                    <li>加入排行榜功能</li>
                    <li>增加更多互動元素</li>
                    <li>優化手機版的操作體驗</li>
                </ul>
            </div>
        `
    }
};

// 顯示設計心得
function showDesign(game) {
    var data = designData[game];
    document.getElementById('designTitle').textContent = data.title;
    document.getElementById('designContent').innerHTML = data.content;

    document.getElementById('menuScreen').style.display = 'none';
    document.getElementById('designArea').style.display = 'block';

    // 音效
    playSelectSound();
}

// 返回選單
function backToMenu() {
    document.getElementById('menuScreen').style.display = 'block';
    document.getElementById('designArea').style.display = 'none';
}

// 音效
function playSelectSound() {
    if (!window.AudioContext) return;
    var ctx = new (window.AudioContext || window.webkitAudioContext)();
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 523;
    osc.type = 'sine';
    gain.gain.value = 0.2;
    osc.start();
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
    osc.stop(ctx.currentTime + 0.15);
}
