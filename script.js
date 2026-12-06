(() => {
  // Event time: 20 December 2026, 11:00 AM in Ludhiana (IST, UTC+05:30).
  const target = new Date('2026-12-20T11:00:00+05:30').getTime();
  const ids = ['days', 'hours', 'minutes', 'seconds'];
  const pad = n => String(n).padStart(2, '0');
  function updateCountdown() {
    const now = Date.now();
    let remaining = Math.max(0, target - now);
    const values = [
      Math.floor(remaining / 86400000),
      Math.floor((remaining % 86400000) / 3600000),
      Math.floor((remaining % 3600000) / 60000),
      Math.floor((remaining % 60000) / 1000)
    ];
    ids.forEach((id, i) => {
      const el = document.getElementById(id);
      if (el) el.textContent = pad(values[i]);
    });
    if (remaining === 0) {
      const label = document.querySelector('.timer-foot span:first-child');
      if (label) label.textContent = 'THE MIC IS LIVE';
    }
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const toggle = document.querySelector('.menu-toggle');
  if (toggle) toggle.addEventListener('click', () => {
    const nav = document.querySelector('.site-header nav');
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    nav.classList.toggle('menu-open', !open);
  });
})();