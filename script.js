const wheel = document.getElementById('roulette-wheel');
const pointerWrapper = document.getElementById('pointer-wrapper');
const spinButton = document.getElementById('spin-button');
const candidatesInput = document.getElementById('candidates');
const resultDisplay = document.getElementById('result');

let choices = [];
const colors = ['#ff7f50', '#ffc04c', '#50a0ff', '#4caf50', '#8a2be2', '#00bcd4', '#e91e63'];

function updateWheel() {
    const text = candidatesInput.value.trim();
    choices = text ? text.split(',').map(s => s.trim()).filter(s => s) : [];
    
    wheel.innerHTML = '';
    if (choices.length === 0) {
        resultDisplay.textContent = "候補を入力して「候補を更新」を押してください";
        return;
    }

    const segmentAngle = 360 / choices.length;
    let stops = [];

    choices.forEach((choice, i) => {
        const color = colors[i % colors.length];
        stops.push(`${color} ${i * segmentAngle}deg ${ (i+1) * segmentAngle }deg`);

        // テキスト配置
        const div = document.createElement('div');
        div.className = 'segment-text';
        div.style.transform = `rotate(${i * segmentAngle}deg)`;
        
        const span = document.createElement('div');
        span.className = 'text-content';
        span.textContent = choice;
        span.style.transform = `rotate(${90 + segmentAngle/2}deg)`;
        
        div.appendChild(span);
        wheel.appendChild(div);
    });

    wheel.style.background = `conic-gradient(from 0deg, ${stops.join(', ')})`;
    resultDisplay.textContent = `${choices.length}個の候補で更新されました。`;
}

function spin() {
    if (choices.length === 0) return;
    
    spinButton.disabled = true;
    resultDisplay.textContent = "抽選中...";

    const segmentAngle = 360 / choices.length;
    const randomIndex = Math.floor(Math.random() * choices.length);
    const winner = choices[randomIndex];

    // 目標のセグメント中央を指すための角度計算（-90度は針の初期向き補正）
    const targetAngle = (randomIndex * segmentAngle) + (segmentAngle / 2);
    const totalRotation = 3600 + targetAngle - 90;

    pointerWrapper.style.transition = 'transform 5s cubic-bezier(0.15, 0, 0.15, 1)';
    pointerWrapper.style.transform = `rotate(${totalRotation}deg)`;

    setTimeout(() => {
        // ★ 記号を【 】に変更しました
        resultDisplay.innerHTML = `🎉 【${winner}】 に決定！ 🎉`;
        spinButton.disabled = false;
        
        // 角度を360度以内にリセット
        const finalAngle = totalRotation % 360;
        pointerWrapper.style.transition = 'none';
        pointerWrapper.style.transform = `rotate(${finalAngle}deg)`;
    }, 5100);
}

document.getElementById('update-button').onclick = updateWheel;
spinButton.onclick = spin;

// 初回起動
updateWheel();