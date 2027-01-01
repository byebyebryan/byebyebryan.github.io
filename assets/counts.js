// No absolute URL, query string, referrer or personal identifier is sent.
(() => {
  if (location.origin !== 'https://dev.byebyebryan.com' || window.top !== window ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  const pages = new Map([
    ['/', 'portfolio'],
    ['/notes/', 'notes'],
    ['/tools/2026/10/29/keeping-codex-sessions-in-view/', 'note-view'],
    ['/tools/2026/10/23/read-only-agent-state-across-machines/', 'note-state'],
    ['/tools/2026/10/23/from-tmux-to-native-runtimes/', 'note-runtime'],
  ]);
  const page = pages.get(location.pathname.replace(/\/index\.html$/, '/'));
  if (!page) return;

  function count(code) {
    try {
      fetch('https://yupu-events.byebyebryan.com/api/event', {
        method: 'POST', body: code, keepalive: true, credentials: 'omit',
        referrerPolicy: 'no-referrer', redirect: 'error',
      }).catch(() => {});
    } catch { /* Outbound navigation never depends on this request. */ }
  }

  const projects = ['cubey', 'gomoku2d', 'raster90', 'niri-plus', 'fleet-plus', 'codex-plus'];
  const repositories = ['cubey', 'powered-descent-lab', 'gomoku2d', 'raster90', 'codex-plus',
    'remote-chrome', 'lazy-serializable'];
  function click(event) {
    if (!event.isTrusted || event.defaultPrevented || event.button !== 0) return;
    const link = event.target.closest('a');
    if (!link) return;
    if (link.origin === 'https://github.com') {
      const [, owner, repo] = link.pathname.split('/');
      if (owner !== 'byebyebryan') return;
      if (!repo) count('gh-profile');
      else if (['esp32-349', 'esp32-rlcd'].includes(repo)) count('gh-desk-displays');
      // Keep the historical counters across the repository and domain move.
      else if (repo === 'bryan-linux') count('gh-niri-plus');
      else if (repositories.includes(repo)) count('gh-' + repo);
    } else if (link.origin === 'https://linux.byebyebryan.com') {
      count('open-niri-plus');
    } else if (link.origin === 'https://gomoku2d.byebyebryan.com') {
      count('open-gomoku2d');
    } else if (link.origin === location.origin) {
      const project = link.pathname.split('/')[1];
      if (projects.includes(project)) count('open-' + project);
    }
  }
  function start() {
    count(page);
    if (page === 'portfolio') document.addEventListener('click', click);
  }
  if (document.prerendering) document.addEventListener('prerenderingchange', start, { once: true });
  else start();
})();
