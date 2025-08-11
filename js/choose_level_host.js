const levelList = document.getElementById("level-list");

// 關卡資料
const levels = [
  { name: "齒輪城堡", image: "images/level1.png" },
  { name: "書桌探險", image: "images/level2.png" },
  { name: "陰暗床底", image: "images/level3.png" }
];

// 從 localStorage 取得之前選擇的關卡
const selectedLevel = localStorage.getItem("selectedLevel");

// 建立每一個關卡項目
levels.forEach(level => {
  const div = document.createElement("div");
  div.className = "level-item";
  div.innerHTML = `
    <img src="${level.image}" alt="${level.name}" class="level-image" />
    <div class="level-name">${level.name}</div>
  `;

  // 如果是之前選過的，就加上 selected 樣式
  if (level.name === selectedLevel) {
    div.classList.add("selected");
  }

  // 點擊時切換選擇
  div.addEventListener("click", () => {
    // 移除先前所有選取狀態
    document.querySelectorAll(".level-item").forEach(item => {
      item.classList.remove("selected");
    });

    // 加上目前點擊的 selected 狀態
    div.classList.add("selected");

    // 儲存到 localStorage，供玩家畫面讀取
    localStorage.setItem("selectedLevel", level.name);
  });

  levelList.appendChild(div);
});

// 離開按鈕
document.getElementById('leaveBtn').addEventListener('click', () => {
  window.location.href = 'enterName.html';
});

// 開始按鈕
document.getElementById('startBtn').addEventListener('click', () => {
  window.location.href = 'gameStart.html';
});
