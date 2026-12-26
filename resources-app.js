(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const data = window.TPD_RESOURCES;
  if (!data) return;

  const ICONS = {
    mail: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>',
    globe: '<path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14a8.18 8.18 0 0 1 0-4h3.38a16.52 16.52 0 0 0-.14 2c0 .68.05 1.35.14 2H4.26zm.81 2h2.95a15.65 15.65 0 0 0 1.38 3.56A8.03 8.03 0 0 1 5.07 16zm2.95-8H5.07a8.03 8.03 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.02 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66a14.7 14.7 0 0 1-.16-2c0-.69.06-1.36.16-2h4.68c.1.64.16 1.31.16 2s-.06 1.36-.16 2zm.26 5.56A15.65 15.65 0 0 0 15.98 16h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14c.09-.65.14-1.32.14-2s-.05-1.35-.14-2h3.38a8.18 8.18 0 0 1 0 4h-3.38z"/>',
    search: '<path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>',
    chat: '<path d="M20 2H4a2 2 0 0 0-2 2v18l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/>',
    key: '<path d="M12.65 10A6 6 0 1 0 7 18a6 6 0 0 0 5.65-4H17v4h4v-4h2v-4H12.65zM7 14a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/>',
    shield: '<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>',
    cloud: '<path d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14a6 6 0 0 0 6 6h13a5 5 0 0 0 .35-9.96z"/>',
    lock: '<path d="M18 8h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2zm-6 9a2 2 0 1 1 2-2 2 2 0 0 1-2 2zm3-9H9V6a3 3 0 0 1 6 0v2z"/>',
  };

  let activeCategory = 'all';

  function levelClass(level) {
    const l = String(level || '').toLowerCase();
    if (l === 'beginner') return 'lvl-beg';
    if (l === 'intermediate') return 'lvl-int';
    return 'lvl-adv';
  }

  function renderCategoryFilters() {
    const wrap = $('#res-cat-pills');
    if (!wrap) return;
    wrap.replaceChildren();

    const makeBtn = (id, label) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pill-btn' + (activeCategory === id ? ' active' : '');
      b.textContent = label;
      b.addEventListener('click', () => {
        activeCategory = id;
        renderCategoryFilters();
        renderAlternatives();
      });
      return b;
    };

    wrap.append(makeBtn('all', 'All Categories'));
    data.categories.forEach((cat) => wrap.append(makeBtn(cat.id, cat.name)));
  }

  function renderAlternatives() {
    const wrap = $('#res-alternatives');
    if (!wrap) return;
    wrap.replaceChildren();

    const cats =
      activeCategory === 'all' ? data.categories : data.categories.filter((c) => c.id === activeCategory);

    cats.forEach((cat) => {
      const section = document.createElement('section');
      section.className = 'res-cat-block';
      section.id = 'cat-' + cat.id;

      const head = document.createElement('div');
      head.className = 'res-cat-head';

      const iconWrap = document.createElement('span');
      iconWrap.className = 'hub-icon';
      iconWrap.setAttribute('aria-hidden', 'true');
      iconWrap.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[cat.icon] || ICONS.shield}</svg>`;

      const titleWrap = document.createElement('div');
      const h3 = document.createElement('h3');
      h3.textContent = cat.name;
      const sub = document.createElement('p');
      sub.className = 'small muted';
      sub.textContent = `Private alternatives to ${cat.replaces}`;
      titleWrap.append(h3, sub);

      head.append(iconWrap, titleWrap);
      section.append(head);

      const grid = document.createElement('div');
      grid.className = 'res-grid';

      cat.items.forEach((item) => {
        const card = document.createElement('a');
        card.className = 'res-card';
        card.href = item.url;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';

        const top = document.createElement('div');
        top.className = 'res-card-top';

        const mark = document.createElement('span');
        mark.className = 'res-monogram';
        mark.setAttribute('aria-hidden', 'true');
        mark.textContent = item.name.slice(0, 2).toUpperCase();

        const badges = document.createElement('div');
        badges.className = 'res-badges';
        if (item.level) {
          const lv = document.createElement('span');
          lv.className = `lvl-badge ${levelClass(item.level)}`;
          lv.textContent = item.level;
          badges.append(lv);
        }
        if (item.tag) {
          const tg = document.createElement('span');
          tg.className = 'tag-badge';
          tg.textContent = item.tag;
          badges.append(tg);
        }
        top.append(mark, badges);

        const title = document.createElement('h4');
        title.textContent = item.name;

        const rep = document.createElement('p');
        rep.className = 'res-replaces';
        rep.textContent = `Instead of ${item.replaces}`;

        const desc = document.createElement('p');
        desc.className = 'res-desc';
        desc.textContent = item.desc;

        const cta = document.createElement('span');
        cta.className = 'hub-cta';
        cta.textContent = 'Visit official site ↗';

        card.append(top, title, rep, desc, cta);
        grid.append(card);
      });

      section.append(grid);
      wrap.append(section);
    });
  }

  function renderMyths() {
    const wrap = $('#res-myths');
    if (!wrap) return;
    wrap.replaceChildren();

    data.myths.forEach((m) => {
      const card = document.createElement('article');
      card.className = 'res-info-card';
      const mythLabel = document.createElement('span');
      mythLabel.className = 'risk-pill risk-high';
      mythLabel.textContent = 'Myth';
      const h4 = document.createElement('h3');
      h4.textContent = m.myth;
      const factLabel = document.createElement('span');
      factLabel.className = 'risk-pill risk-clean';
      factLabel.textContent = 'Fact';
      const p = document.createElement('p');
      p.className = 'muted';
      p.textContent = m.fact;
      card.append(mythLabel, h4, factLabel, p);
      wrap.append(card);
    });
  }

  function renderGuides() {
    const wrap = $('#res-guides');
    if (!wrap) return;
    wrap.replaceChildren();

    data.guides.forEach((g) => {
      const card = document.createElement('article');
      card.className = 'res-info-card';
      const lv = document.createElement('span');
      lv.className = `lvl-badge ${levelClass(g.level)}`;
      lv.textContent = g.level;
      const h3 = document.createElement('h3');
      h3.textContent = g.title;
      const ul = document.createElement('ul');
      ul.className = 'res-guide-list';
      g.points.forEach((pt) => {
        const li = document.createElement('li');
        li.textContent = pt;
        ul.append(li);
      });
      card.append(lv, h3, ul);
      wrap.append(card);
    });
  }

  function renderGlossary() {
    const wrap = $('#res-glossary');
    if (!wrap) return;
    wrap.replaceChildren();

    data.glossary.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'res-gloss-card';
      const dt = document.createElement('h3');
      dt.textContent = item.term;
      const dd = document.createElement('p');
      dd.className = 'muted';
      dd.textContent = item.def;
      card.append(dt, dd);
      wrap.append(card);
    });
  }

  function renderStarterPacks() {
    const wrap = $('#res-packs');
    if (!wrap) return;
    wrap.replaceChildren();

    data.starterPacks.forEach((pack) => {
      const card = document.createElement('article');
      card.className = 'res-info-card';
      const lv = document.createElement('span');
      lv.className = `lvl-badge ${levelClass(pack.level)}`;
      lv.textContent = pack.level;
      const h3 = document.createElement('h3');
      h3.textContent = pack.name;
      const p = document.createElement('p');
      p.className = 'muted small';
      p.textContent = pack.desc;
      const ul = document.createElement('ul');
      ul.className = 'res-guide-list';
      pack.stack.forEach((s) => {
        const li = document.createElement('li');
        li.textContent = s;
        ul.append(li);
      });
      card.append(lv, h3, p, ul);
      wrap.append(card);
    });
  }

  renderCategoryFilters();
  renderAlternatives();
  renderMyths();
  renderGuides();
  renderGlossary();
  renderStarterPacks();
})();
