// 資料
const mock = [
  { name: '黃小姿', score: 200, avatar: 'images/green.png' },
  { name: '爆香怪人', score: 150, avatar: 'images/red.png' },
  { name: '柳橙恩', score: 100, avatar: 'images/yellow.png' },
  { name: 'Judy', score: 20,  avatar: 'images/blue.png' },
  { name: 'Candy', score: 20,  avatar: 'images/blue.png' },
  { name: 'Nancy', score: 15,  avatar: 'images/blue.png' },
  { name: 'Carol', score: 10,  avatar: 'images/blue.png' }
];

const saved = JSON.parse(localStorage.getItem('results') || 'null');
let results = Array.isArray(saved) ? saved : mock;

// 玩家資料
const meName  = localStorage.getItem('nickname');
const meScore = Number(localStorage.getItem('finalScore')); 
if (meName && !Number.isNaN(meScore)) {
  results = results.filter(r => r.name !== meName);
  results.push({ name: meName, score: meScore, avatar: localStorage.getItem('characterImage') || '' });
}

// 排序
results.sort((a, b) => b.score - a.score);

// 頒獎台
const top3 = results.slice(0, 3);
const setTop = (idx, id, fallback) => {
  const slot = top3[idx] || fallback;
  const nameEl = document.getElementById(id);
  if (nameEl) nameEl.textContent = slot.name || '—';
  const avatar = nameEl ? nameEl.previousElementSibling : null;
  if (avatar && slot.avatar) {
    avatar.style.backgroundImage = `url(${slot.avatar})`;
    avatar.style.backgroundSize = 'cover';
    avatar.style.backgroundPosition = 'center';
  }
};
setTop(1, 'p2-name', {});
setTop(0, 'p1-name', {});
setTop(2, 'p3-name', {});

// 排行榜 
const body = document.getElementById('board-body');
body.innerHTML = '';

const myIndex = results.findIndex(r => r.name === meName);

// 把全部排名加到可滾動區
results.forEach((r, i) => {
  const row = document.createElement('div');
  row.className = 'board-row' + (r.name === meName ? ' me-highlight' : '');
  row.innerHTML = `
    <div>${i + 1}</div>
    <div>${r.name}</div>
    <div style="text-align:right">${r.score}</div>
  `;
  body.appendChild(row);
});

// 固定自己在底部 
const myFixedRow = document.getElementById('my-row');
if (myIndex >= 0) {
  myFixedRow.innerHTML = `
    <div>${myIndex + 1}</div>
    <div>${meName}</div>
    <div style="text-align:right">${meScore}</div>
  `;
} else {
  myFixedRow.innerHTML = `<div>-</div><div>${meName || '我'}</div><div style="text-align:right">0</div>`;
}

// 離開
document.getElementById('leaveBtn').addEventListener('click', () => {
  window.location.href = 'enterName.html';
});

// 再玩一次
document.getElementById('startBtn').addEventListener('click', () => {
  window.location.href = 'choose_level.html';
});
