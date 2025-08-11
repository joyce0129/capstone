// 角色滑動
const scrollContainer = document.querySelector('.character-scroll');

// 讀取暱稱並顯示
const nickname = localStorage.getItem('nickname') || '玩家';
const nicknameLabel = document.getElementById('nickname-label');
if (nicknameLabel) {
  nicknameLabel.innerText = `你好，${nickname}，請選擇角色`;
}

// 初始主角資料
let currentMainData = {
  name: "green",
  speed: "8",
  power: "10",
  skill: "7",
  src: "images/green.png"
};

// 點擊角色縮圖時更新主角色
function handleThumbClick(el) {
  const newData = {
    name: el.dataset.name,
    speed: el.dataset.speed,
    power: el.dataset.power,
    skill: el.dataset.skill,
    src: el.querySelector("img").src
  };

  // 將原主角色加入滑動區
  const oldThumb = createThumb(currentMainData);
  scrollContainer.appendChild(oldThumb);

  // 更新畫面
  document.getElementById("character-name").innerText = newData.name;
  document.getElementById("stat-speed").innerText = newData.speed;
  document.getElementById("stat-power").innerText = newData.power;
  document.getElementById("stat-skill").innerText = newData.skill;
  document.getElementById("main-character-img").src = newData.src;

  // 記住目前角色
  currentMainData = newData;

  // 刪除已點選的縮圖
  el.remove();
}

// 建立縮圖 DOM 元素
function createThumb({ name, speed, power, skill, src }) {
  const div = document.createElement("div");
  div.className = "character-thumb";
  div.dataset.name = name;
  div.dataset.speed = speed;
  div.dataset.power = power;
  div.dataset.skill = skill;
  div.innerHTML = `<img src="${src}" alt="${name}" />`;
  div.addEventListener("click", () => handleThumbClick(div));
  return div;
}

// 綁定所有縮圖初始點擊事件
document.querySelectorAll(".character-thumb").forEach(el => {
  el.addEventListener("click", () => handleThumbClick(el));
});

// 點擊確定按鈕儲存角色資料並跳轉
document.querySelector('.button').addEventListener('click', () => {
  localStorage.setItem('character', JSON.stringify(currentMainData));
  localStorage.setItem('characterImage', currentMainData.src); 
  window.location.href = 'waiting_room.html';
  // window.location.href = 'waiting_room_host.html';
});
