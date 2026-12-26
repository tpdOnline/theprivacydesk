(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const list = $('#posts');
  if (!list) return;

  const search = $('#search');
  const chips = $('#chips');
  const empty = $('#empty');
  let category = 'All';
  const LIMIT = 42;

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

  const setExpanded = (post, open) => {
    post.classList.toggle('expanded', open);
    const read = $('.read-more', post);
    if (read) {
      read.textContent = open ? 'Show less' : 'Read more…';
      read.setAttribute('aria-expanded', String(open));
    }
  };

  // Render posts from window.TPD_POSTS (sorted newest first by date)
  const rawPosts = Array.isArray(window.TPD_POSTS) ? [...window.TPD_POSTS] : [];
  rawPosts.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));

  list.replaceChildren();

  const posts = rawPosts.map((item) => {
    const article = document.createElement('article');
    article.className = 'post';
    article.id = item.id || '';
    article.dataset.date = item.date || '';
    article.dataset.category = item.category || 'General';

    // Header
    const head = document.createElement('div');
    head.className = 'post-head';

    const img = document.createElement('img');
    img.src = 'assets/tpd-logo.svg';
    img.alt = '';
    img.width = 48;
    img.height = 48;

    const authorWrap = document.createElement('div');
    const strong = document.createElement('strong');
    strong.textContent = 'The Privacy Desk';
    const handle = document.createElement('p');
    handle.className = 'muted small';
    handle.textContent = '@theprivacydesk';
    authorWrap.append(strong, handle);

    const time = document.createElement('time');
    time.className = 'post-date';
    time.dateTime = item.date || '';
    time.textContent = formatDate(item.date);

    head.append(img, authorWrap, time);

    // Category & Title
    const cat = document.createElement('p');
    cat.className = 'post-category';
    cat.textContent = (item.category || 'General').toUpperCase();

    const h2 = document.createElement('h2');
    h2.textContent = item.title || 'Untitled';

    // Excerpt & Full Content (auto-shorten long excerpts)
    const excerpt = document.createElement('p');
    excerpt.className = 'excerpt';
    const full = document.createElement('div');
    full.className = 'full';
    full.id = (item.id || 'post') + '-full';

    const excerptText = String(item.excerpt || '').trim();
    const words = excerptText ? excerptText.split(/\s+/) : [];
    if (words.length > LIMIT) {
      excerpt.textContent = words.slice(0, LIMIT).join(' ') + '…';
      const cont = document.createElement('p');
      cont.textContent = words.slice(LIMIT).join(' ');
      full.append(cont);
    } else {
      excerpt.textContent = excerptText;
    }

    const paragraphs = Array.isArray(item.content) ? item.content : item.content ? [item.content] : [];
    paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = String(text);
      full.append(p);
    });

    // Actions
    const actions = document.createElement('div');
    actions.className = 'post-actions';

    if (full.childNodes.length > 0) {
      const read = document.createElement('button');
      read.className = 'read-more';
      read.type = 'button';
      read.textContent = 'Read more…';
      read.setAttribute('aria-expanded', 'false');
      read.setAttribute('aria-controls', full.id);
      read.addEventListener('click', () => {
        setExpanded(article, !article.classList.contains('expanded'));
      });
      actions.append(read);
    }

    const share = document.createElement('button');
    share.className = 'share-post';
    share.type = 'button';
    share.textContent = 'Share';
    let resetTimer;
    share.addEventListener('click', async () => {
      const url = location.href.split('#')[0] + '#' + article.id;
      try {
        if (navigator.share) {
          await navigator.share({ title: item.title || document.title, url });
        } else if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(url);
          share.textContent = 'Copied';
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => {
            share.textContent = 'Share';
          }, 2000);
        }
      } catch (e) {}
    });
    actions.append(share);

    article.append(head, cat, h2, excerpt, full, actions);
    list.append(article);
    return article;
  });

  // Build category filter chips without duplicating "All"
  const categories = ['All', ...new Set(posts.map((p) => p.dataset.category).filter(Boolean))];
  chips.replaceChildren();
  categories.forEach((name) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn' + (name === 'All' ? ' selected' : '');
    b.dataset.category = name;
    b.textContent = name;
    b.addEventListener('click', () => {
      category = name;
      $$('button', chips).forEach((x) => x.classList.toggle('selected', x === b));
      render();
    });
    chips.append(b);
  });

  function searchableText(post) {
    return [
      post.dataset.category || '',
      $('h2', post)?.textContent || '',
      $('.excerpt', post)?.textContent || '',
      $('.full', post)?.textContent || '',
    ]
      .join(' ')
      .toLowerCase();
  }

  function render() {
    const q = search.value.trim().toLowerCase();
    let shown = 0;
    posts.forEach((p) => {
      const match = (category === 'All' || p.dataset.category === category) && (!q || searchableText(p).includes(q));
      p.hidden = !match;
      if (match) shown++;
    });
    empty.hidden = shown > 0;
  }

  function openHashTarget() {
    const id = location.hash.replace(/^#/, '');
    if (!id) return;
    const target = posts.find((p) => p.id === id);
    if (target) {
      setExpanded(target, true);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  search.addEventListener('input', render);
  window.addEventListener('hashchange', openHashTarget);
  render();
  openHashTarget();
})();
