document.getElementById('enterBtn').addEventListener('click', () => {
  const nicknameInput = document.getElementById('nickname');
  const nickname = nicknameInput.value.trim();

  if (nickname) {
    // 儲存到 localStorage
    localStorage.setItem('nickname', nickname);

    // 跳轉
    window.location.href = 'choose_char.html';
  } else {
    alert('請輸入暱稱');
  }
});
