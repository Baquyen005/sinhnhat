// 🌸 Hiệu ứng cánh hoa rơi
const canvas = document.getElementById("petals");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const petalColors = ["#ffb6c1", "#ffc0cb", "#ff99aa", "#ffd1dc", "#fff0f5"];
const petals = [];

for (let i = 0; i < 60; i++) {
  petals.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 20 + 15,
    speedY: Math.random() * 1 + 0.5,
    speedX: Math.random() * 0.6 - 0.3,
    angle: Math.random() * 360,
    spin: Math.random() * 0.05 + 0.02,
    color: petalColors[Math.floor(Math.random() * petalColors.length)],
  });
}

function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate((p.angle * Math.PI) / 180);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(p.size / 2, -p.size / 2, p.size, p.size / 2, 0, p.size);
  ctx.bezierCurveTo(-p.size, p.size / 2, -p.size / 2, -p.size / 2, 0, 0);
  ctx.fillStyle = p.color;
  ctx.fill();
  ctx.restore();
}

function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let p of petals) {
    drawPetal(p);
    p.y += p.speedY;
    p.x += p.speedX + Math.sin(p.angle / 20) * 0.5;
    p.angle += p.spin * 100;

    if (p.y > canvas.height + 40) {
      p.y = -20;
      p.x = Math.random() * canvas.width;
    }
  }
  requestAnimationFrame(animatePetals);
}
animatePetals();

// ✉️ Hiệu ứng mở thư và thiệp
const envelope = document.getElementById("envelope");
const card = document.getElementById("card");
const hint = document.getElementById("hint");
const music = document.getElementById("bg-music");

envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  hint.style.display = "none";
  music.play();

  setTimeout(() => {
    envelope.style.transform = "translateX(-200%) rotate(-10deg)";
    envelope.style.opacity = "0";
  }, 1000);

  setTimeout(() => {
    card.classList.add("show");
  }, 1600);
});

// 🕒 Ẩn hướng dẫn sau 10 giây nếu chưa bấm
setTimeout(() => {
  hint.style.opacity = "0";
  setTimeout(() => (hint.style.display = "none"), 500);
}, 10000);