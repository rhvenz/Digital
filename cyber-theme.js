/* ResumiTools v44 — Neo-Tokyo Cyber Deck sidebar & active-state sync */
(() => {
  const sidebar = document.getElementById('cyber-sidebar');
  const toggleBtn = document.getElementById('sidebar-toggle');
  const sideLinks = Array.from(document.querySelectorAll('.cyber-side-link[data-v]'));
  const toolLinks = Array.from(document.querySelectorAll('.cyber-tool-link[data-jump-tool]'));

  // Restore sidebar collapse state on desktop
  try {
    if (localStorage.getItem('rt-sidebar-collapsed') === '1') {
      document.body.classList.add('sidebar-collapsed');
    }
  } catch (e) {}

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const collapsed = document.body.classList.toggle('sidebar-collapsed');
      toggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      try {
        localStorage.setItem('rt-sidebar-collapsed', collapsed ? '1' : '0');
      } catch (e) {}
    });
  }

  function currentViewFromHash() {
    const h = (location.hash || '#beranda').toLowerCase();
    if (h.startsWith('#tools')) return 'tools';
    if (h.startsWith('#profile') || h.startsWith('#support')) return 'profile';
    return 'home';
  }

  function syncActiveNav() {
    const v = currentViewFromHash();
    sideLinks.forEach(el => {
      const active = el.dataset.v === v;
      el.classList.toggle('is-active', active);
      if (active) el.setAttribute('aria-current', 'page');
      else el.removeAttribute('aria-current');
    });
  }

  function syncActiveTool(toolId) {
    toolLinks.forEach(el => {
      el.classList.toggle('is-active', el.dataset.jumpTool === toolId);
    });
  }

  // Click handler for 7-tool quick jump buttons in desktop sidebar
  toolLinks.forEach(btn => {
    btn.addEventListener('click', () => {
      const toolId = btn.dataset.jumpTool;
      if (currentViewFromHash() !== 'tools') {
        location.hash = '#tools';
      }
      setTimeout(() => {
        const sub = document.querySelector(`.ts[data-t="${toolId}"]`);
        const tab = document.getElementById(`tt-${toolId}`);
        if (tab) tab.click();
        else if (sub) sub.click();
        syncActiveTool(toolId);
      }, 60);
    });
  });

  // Keep sidebar tool highlight synced when user clicks in-page tool tabs
  document.addEventListener('click', e => {
    const t = e.target.closest('.ttab[data-t], .ts[data-t]');
    if (t && t.dataset.t) syncActiveTool(t.dataset.t);
  });

  // Keep meta theme-color in sync with dark/light mode
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  function syncThemeColor() {
    if (!themeMeta) return;
    const isLight = document.documentElement.dataset.theme === 'light';
    themeMeta.setAttribute('content', isLight ? '#F2F7FA' : '#0A0A0F');
  }

  const mo = new MutationObserver(syncThemeColor);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  window.addEventListener('hashchange', syncActiveNav);
  syncActiveNav();
  syncThemeColor();
})();
