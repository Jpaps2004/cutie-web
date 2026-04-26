let musicStarted = false;

function showMessage() {
  document.getElementById("message").style.display = "block";

  // 🎵 play music once
  const music = document.getElementById("bgMusic");
  if (!musicStarted) {
    music.volume = 0.5;
    music.play();
    musicStarted = true;
  }

  // 💖 hearts effect
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (Math.random() * 20 + 10) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 5000);
  }, 300);
}