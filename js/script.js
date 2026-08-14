const ui = document.getElementById('ui');
const totalItems = 60;

// Precompute a heart shape using the parametric heart equation
function heartPoint(t) {
  // t from 0 to 2*PI
  const x = 16 * Math.pow(Math.sin(t), 3);
  const y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
  return { x, y };
}

for (let i = 1; i <= totalItems; i++) {
  const love = document.createElement('div');
  love.className = 'love';
  love.style.setProperty('--i', i);
  love.innerHTML = `
    <div class="love_vertical">
      <div class="love_word">HAPPY BIRTHDAY</div>
    </div>
  `;
  ui.appendChild(love);
}

// Animate each strand along the heart curve using JS for smooth parametric motion
const strands = document.querySelectorAll('.love');
const scale = 18;

function animateHeart(time) {
  strands.forEach((strand, index) => {
    const offset = (index / totalItems) * Math.PI * 2;
    const t = (time / 1200) + offset;
    const p = heartPoint(t % (Math.PI * 2));
    const x = p.x * scale;
    const y = p.y * scale;
    const angle = Math.atan2(y, x) * (180 / Math.PI) + 90;
    strand.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg)`;
  });
  requestAnimationFrame(animateHeart);
}
requestAnimationFrame(animateHeart);
