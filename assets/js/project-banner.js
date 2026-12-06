const banner = document.querySelector('#project-banner');
const group = banner.querySelector('.banner-group');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

if (group.childElementCount) {
  let previousTime = 0;
  let fraction = 0;
  let touching = false;
  let resumeAfter = 0;

  function fitCopies() {
    const width = group.getBoundingClientRect().width;
    if (!width) return;
    const needed = 1 + Math.ceil(banner.clientWidth / width);
    while (banner.children.length < needed) {
      const copy = group.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('a').forEach(link => link.tabIndex = -1);
      banner.append(copy);
    }
    while (banner.children.length > needed) banner.lastElementChild.remove();
  }

  function advance(time) {
    const elapsed = Math.min(time - previousTime, 50);
    previousTime = time;
    if (!motion.matches && !touching && time > resumeAfter &&
        !banner.matches(':focus-within') &&
        !(matchMedia('(hover: hover)').matches && banner.matches(':hover'))) {
      fraction += elapsed * 0.032;
      const pixels = Math.floor(fraction);
      if (pixels) {
        fraction -= pixels;
        banner.scrollLeft = (banner.scrollLeft + pixels) % group.getBoundingClientRect().width;
      }
    }
    requestAnimationFrame(advance);
  }

  banner.addEventListener('pointerdown', () => touching = true);
  function release() {
    if (touching) resumeAfter = performance.now() + 1800;
    touching = false;
  }
  window.addEventListener('pointerup', release);
  window.addEventListener('pointercancel', release);
  banner.addEventListener('wheel', () => resumeAfter = performance.now() + 1800, { passive: true });

  fitCopies();
  const observer = new ResizeObserver(fitCopies);
  observer.observe(banner);
  observer.observe(group);
  requestAnimationFrame(advance);
}
