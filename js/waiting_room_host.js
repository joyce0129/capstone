// 從 localStorage 取得玩家資訊
const nickname = localStorage.getItem('nickname') || '你';
const characterImage = localStorage.getItem('characterImage') || 'images/default.png';

const playerList = document.getElementById('player-list');

// 建立一個玩家列元素
function createPlayerRow(imageSrc, name) {
  const row = document.createElement('div');
  row.className = 'player-row';
  row.innerHTML = `
    <img src="${imageSrc}" alt="${name}" class="player-avatar" />
    <div class="player-name">${name}</div>
  `;
  return row;
}

// 加入當前玩家
playerList.appendChild(createPlayerRow(characterImage, nickname));

// 模擬其他玩家（用後端替換）
const otherPlayers = [
  { name: '黃小姿', image: 'images/green.png' },
  { name: '爆香怪人', image: 'images/red.png' },
  { name: '柳橙恩', image: 'images/yellow.png' }
];

otherPlayers.forEach(p => {
  playerList.appendChild(createPlayerRow(p.image, p.name));
});

// 離開按鈕邏輯
document.getElementById('leaveBtn').addEventListener('click', () => {
  window.location.href = 'enterName.html';
});

// 下一步按鈕邏輯
document.getElementById('nextBtn').addEventListener('click', () => {
  window.location.href = 'testing.html';
});
