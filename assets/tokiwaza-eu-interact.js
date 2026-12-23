(() => {
  'use strict';

  const { file, pause, resume } = document.body.dataset;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const show = document.getElementById('show');
  const movie = show.querySelector('video');
  const players = new Map();
  const dialogs = [...document.querySelectorAll('dialog')];
  let previousOverflow;

  // Removing the failed source also clears a stale or partially decoded frame.
  function resetVideo(video) {
    video.pause();
    video.removeAttribute('src');
    video.load();
  }

  function setClip(video, clip, label) {
    video.dataset.clip = clip;
    video.setAttribute('aria-label', label);
    video.poster = file + clip + '.jpg';
    video.muted = true;
    video.src = file + clip + '.mp4';
    video.load();
  }

  function updateButton(player) {
    const paused = player.video.paused;
    player.button.classList.toggle('is-paused', paused);
    player.button.setAttribute('aria-label', paused ? resume : pause);
  }

  function sync(player) {
    const { video } = player;
    if (!player.visible || player.stopped || document.hidden || dialogs.some(d => d.open)) {
      video.pause();
    } else if (video.paused && video.hasAttribute('src')) {
      video.muted = true;
      video.play().catch(() => {
        // The browser may block autoplay. The button allows an explicit retry.
        updateButton(player);
      });
    }
    updateButton(player);
  }

  function syncAll() {
    players.forEach(sync);
  }

  function inlinePlayer(video) {
    const button = video.parentElement.closest('.orb, .study').querySelector('.playback');
    const player = { video, button, visible: false, stopped: reducedMotion.matches };
    players.set(video, player);
    setClip(video, video.dataset.clip, video.getAttribute('aria-label'));
    for (const event of ['play', 'pause']) {
      video.addEventListener(event, () => updateButton(player));
    }
    video.addEventListener('error', () => {
      if (!video.error) return;
      resetVideo(video);
      updateButton(player);
    });
    button.addEventListener('click', () => {
      player.stopped = !video.paused;
      if (!video.hasAttribute('src')) {
        setClip(video, video.dataset.clip, video.getAttribute('aria-label'));
      }
      sync(player);
    });
    updateButton(player);
    return player;
  }

  const hero = inlinePlayer(document.getElementById('lead'));
  const study = inlinePlayer(document.querySelector('.study video'));
  const chapters = [...document.querySelectorAll('#mechanism .chapter')];

  function choices(player, key) {
    const buttons = [...document.querySelectorAll('[data-' + key + ']')];
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        const clip = button.dataset[key];
        if (clip === player.video.dataset.clip && player.video.hasAttribute('src')) return;
        buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
        let label = button.textContent.trim();
        if (player === study) {
          chapters.forEach((chapter, i) => { chapter.hidden = index !== i; });
          label = chapters[index].querySelector('h3').textContent.trim();
        }
        setClip(player.video, clip, label);
        sync(player);
      });
    });
  }
  choices(hero, 'model');
  choices(study, 'study');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const player = players.get(entry.target);
        player.visible = entry.isIntersecting;
        sync(player);
      }
    });
    players.forEach(({ video }) => observer.observe(video));
  } else {
    const measure = () => players.forEach(player => {
      const box = player.video.getBoundingClientRect();
      player.visible = box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth;
      sync(player);
    });
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    measure();
  }

  document.addEventListener('visibilitychange', syncAll);
  window.addEventListener('pageshow', syncAll);
  reducedMotion.addEventListener('change', event => {
    if (event.matches) players.forEach(player => { player.stopped = true; });
    syncAll();
  });

  function openDialog(dialog) {
    previousOverflow = document.documentElement.style.overflow;
    dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    dialog.scrollTop = 0;
    syncAll();
  }

  document.querySelectorAll('[data-show]').forEach(button => {
    button.addEventListener('click', () => {
      const { show: clip, label } = button.dataset;
      document.getElementById('showlabel').textContent = label;
      movie.controls = true;
      setClip(movie, clip, label);
      openDialog(show);
      // The film is explicitly requested, even when inline autoplay is off.
      movie.play().catch(() => { /* Native controls remain available. */ });
    });
  });
  movie.addEventListener('error', () => {
    if (!movie.error) return;
    resetVideo(movie);
    movie.controls = false;
  });

  document.querySelectorAll('[data-open]').forEach(button => {
    button.addEventListener('click', () => openDialog(document.getElementById(button.dataset.open)));
  });
  dialogs.forEach(dialog => {
    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right ||
          event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => {
      if (dialog.open) return;
      if (dialog === show) resetVideo(movie);
      if (!dialogs.some(d => d.open)) document.documentElement.style.overflow = previousOverflow;
      syncAll();
    });
  });
})();
