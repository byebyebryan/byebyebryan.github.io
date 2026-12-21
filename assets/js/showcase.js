(() => {
  const videos = [...document.querySelectorAll('.project-video')];
  const images = [...document.querySelectorAll('img[data-motion-src]')];
  const button = document.querySelector('.motion-toggle');
  if ((!videos.length && !images.length) || !button || !('IntersectionObserver' in window)) return;

  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches;
  const visible = new Set();
  const manuallyPaused = new Set();

  function sync() {
    for (const video of videos) {
      if (document.hidden || !visible.has(video)) {
        video.pause();
      } else if (!paused && video.paused && !manuallyPaused.has(video)) {
        video.play().catch(() => {});
      }
    }
    for (const image of images) {
      const source = paused || document.hidden || !visible.has(image)
        ? image.dataset.stillSrc : image.dataset.motionSrc;
      if (image.getAttribute('src') !== source) image.src = source;
    }
    button.textContent = paused ? 'Play motion' : 'Pause motion';
  }

  // A global pause stops playback once. Native controls still work after that,
  // even when another preview enters the viewport.
  function setPaused(value) {
    paused = value;
    if (paused) videos.forEach(video => video.pause());
    else manuallyPaused.clear();
    sync();
  }

  button.hidden = false;
  button.addEventListener('click', () => setPaused(!paused));
  preference.addEventListener('change', () => setPaused(preference.matches));
  document.addEventListener('visibilitychange', sync);

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.15) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    sync();
  }, { threshold: 0.15 });
  videos.forEach(video => {
    video.addEventListener('pause', () => {
      if (!paused && !document.hidden && visible.has(video)) manuallyPaused.add(video);
    });
    video.addEventListener('play', () => manuallyPaused.delete(video));
    observer.observe(video);
  });
  images.forEach(image => observer.observe(image));
  sync();
})();
