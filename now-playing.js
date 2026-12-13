const audioElements = [...document.querySelectorAll('audio')];

if (audioElements.length) {
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('now-playing.css', document.currentScript.src).href;
  document.head.append(stylesheet);

  const toast = document.createElement('aside');
  toast.className = 'now-playing';
  toast.id = 'now-playing';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  toast.setAttribute('aria-hidden', 'true');
  toast.innerHTML = `
    <div class="xp-titlebar">
      <span class="xp-app-icon" aria-hidden="true">&#9835;</span>
      <span class="xp-title">Windows Media Player</span>
      <button class="xp-close" type="button" aria-label="Close now playing window">x</button>
    </div>
    <div class="xp-content">
      <span class="xp-music-icon" aria-hidden="true">&#9835;</span>
      <div class="now-playing-copy">
        <span class="now-playing-label">Now playing:</span>
        <span class="track-name"></span>
      </div>
    </div>`;
  document.body.append(toast);

  const trackName = toast.querySelector('.track-name');
  let toastTimer;

  function dismissNowPlaying() {
    clearTimeout(toastTimer);
    toast.classList.remove('is-visible');
    toast.setAttribute('aria-hidden', 'true');
  }

  function showNowPlaying(audio) {
    const source = audio.querySelector('source')?.getAttribute('src') || audio.currentSrc;
    const filename = decodeURIComponent(source.split('/').pop().split('?')[0]);
    trackName.textContent = filename.replace(/\.[^.]+$/, '');
    toast.classList.add('is-visible');
    toast.setAttribute('aria-hidden', 'false');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(dismissNowPlaying, 5000);
  }

  audioElements.forEach((audio) => {
    audio.addEventListener('play', () => showNowPlaying(audio));
  });
  toast.querySelector('.xp-close').addEventListener('click', dismissNowPlaying);

  document.addEventListener('click', () => {
    audioElements[0].play().catch(() => {});
  }, { once: true });
}