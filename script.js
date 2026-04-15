const layers = document.querySelectorAll('.layer');
const parallaxBlocks = document.querySelectorAll('.parallax-block');

function applyParallax() {
  const y = window.scrollY;

  layers.forEach((layer) => {
    const speed = Number(layer.dataset.speed || 0);
    const translateY = y * speed;
    layer.style.transform = `translate3d(0, ${translateY}px, 0)`;
  });

  parallaxBlocks.forEach((block) => {
    const speed = Number(block.dataset.parallax || 0);
    const offset = (y - block.offsetTop) * speed;
    block.style.backgroundPosition = `center ${offset}px`;
  });
}

window.addEventListener('scroll', applyParallax, { passive: true });
window.addEventListener('load', applyParallax);
