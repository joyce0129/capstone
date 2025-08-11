const levelList = document.getElementById("level-list");

// 關卡資料（與host同步）
const levels = [
  { name: "齒輪城堡", image: "images/level1.png" },
  { name: "書桌探險", image: "images/level2.png" },
  { name: "陰暗床底", image: "images/level3.png" }
];

// 取得房主選擇的關卡（模擬從 localStorage，實際上應從後端同步）
const selectedLevel = localStorage.getItem("selectedLevel");

// 建立畫面
levels.forEach(level => {
  const div = document.createElement("div");
  div.className = "level-item" + (level.name === selectedLevel ? " selected" : "");
  div.innerHTML = `
    <img src="${level.image}" alt="${level.name}" class="level-image" />
    <div class="level-name">${level.name}</div>
  `;
  levelList.appendChild(div);
});

// 離開按鈕
document.getElementById("leaveBtn").addEventListener("click", () => {
  window.location.href = "enterName.html";
});
