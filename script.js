// Play background music
window.onload = () => {
  const song = document.getElementById('rakhiSong');
  song.volume = 100;
  song.play();
};

// Fireworks
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createFirework(x, y) {
  const colors = ["#ff4d4d", "#ffcc00", "#33cc33", "#3399ff", "#cc33ff"];
  for (let i = 0; i < 30; i++) {
    particles.push({
      x,
      y,
      speed: random(2, 5),
      angle: random(0, Math.PI * 2),
      radius: random(2, 4),
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed;
    p.alpha -= 0.01;

    ctx.globalAlpha = p.alpha;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();

    if (p.alpha <= 0) particles.splice(i, 1);
  });
  requestAnimationFrame(animate);
}

setInterval(() => {
  createFirework(random(100, canvas.width - 100), random(50, canvas.height / 2));
}, 1000);

animate();
