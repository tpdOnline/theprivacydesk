(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  // Menu toggle (desktop + mobile)
  const toggle = $('.menu-btn');
  const menu = $('.menu');
  if (toggle && menu) {
    const close = () => {
      menu.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
    };

    toggle.addEventListener('click', () => {
      const open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) close();
    });

    document.addEventListener('click', (e) => {
      if (!menu.hidden && !menu.contains(e.target) && !toggle.contains(e.target)) close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  // Theme toggle + theme-color meta sync
  const themeBtn = $('.theme-btn');
  const themeMeta = $('meta[name="theme-color"]');
  const syncThemeUI = () => {
    const isLight = document.documentElement.dataset.theme === 'light';
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', isLight ? '#eef0f2' : '#0b0d10');
    }
  };

  if (themeBtn) {
    syncThemeUI();
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('tpd-theme', next);
      } catch (e) {}
      syncThemeUI();
    });
  }

  // Copyright year
  $$('.year').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Home page dynamic stats strip
  const statTools = $('#stat-tools');
  if (statTools && Array.isArray(window.TPD_TOOLS)) {
    statTools.textContent = String(window.TPD_TOOLS.length);
  }
  const statRes = $('#stat-resources');
  if (statRes && window.TPD_RESOURCES && Array.isArray(window.TPD_RESOURCES.categories)) {
    const totalRes = window.TPD_RESOURCES.categories.reduce((acc, c) => acc + c.items.length, 0);
    statRes.textContent = totalRes + '+';
  }

  // Home page featured privacy tools preview (auto-populated from tools-data.js)
  const featuredWrap = $('#home-featured-tools');
  if (featuredWrap && Array.isArray(window.TPD_TOOLS)) {
    const icons = window.TPD_TOOL_ICONS || {};
    const featured = window.TPD_TOOLS.filter((t) => t.featured).slice(0, 6);
    featuredWrap.replaceChildren();
    featured.forEach((t) => {
      const a = document.createElement('a');
      a.className = 'hub-card';
      a.href = t.href;
      a.innerHTML = `
        <div class="hub-card-top">
          <span class="hub-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[t.icon] || ''}</svg></span>
          <span class="hub-badge">${t.badge || '100% Local'}</span>
        </div>
        <h3>${t.name}</h3>
        <p>${t.desc}</p>
        <span class="hub-cta">Open tool →</span>
      `;
      featuredWrap.append(a);
    });
  }

  // Format ISO date (YYYY-MM-DD) -> "1 Jan 2026"
  const formatDate = (iso) => {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00Z');
    if (Number.isNaN(d.getTime())) return iso;
    return d.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    });
  };

  // Automatically display the single latest blog post on the home page from posts.js
  const latestEl = $('#latest');
  if (latestEl && Array.isArray(window.TPD_POSTS) && window.TPD_POSTS.length > 0) {
    const sorted = [...window.TPD_POSTS].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
    const newest = sorted[0];

    const card = document.createElement('article');
    card.className = 'latest-card';

    const meta = document.createElement('div');
    meta.className = 'latest-meta';

    const cat = document.createElement('span');
    cat.className = 'post-category';
    cat.textContent = (newest.category || 'Journal').toUpperCase();

    const time = document.createElement('time');
    time.className = 'latest-date';
    time.dateTime = newest.date || '';
    time.textContent = formatDate(newest.date);

    meta.append(cat, time);

    const h3 = document.createElement('h3');
    const titleLink = document.createElement('a');
    titleLink.href = 'blog.html#' + newest.id;
    titleLink.textContent = newest.title || 'Latest post';
    h3.append(titleLink);

    const excerpt = document.createElement('p');
    excerpt.className = 'muted';
    excerpt.textContent = newest.excerpt || '';

    const links = document.createElement('div');
    links.className = 'latest-links';

    const readLink = document.createElement('a');
    readLink.href = 'blog.html#' + newest.id;
    readLink.textContent = 'Read article →';

    const allLink = document.createElement('a');
    allLink.className = 'muted';
    allLink.href = 'blog.html';
    allLink.textContent = 'All blog posts →';

    links.append(readLink, allLink);
    card.append(meta, h3, excerpt, links);
    latestEl.replaceChildren(card);
  }
})();
