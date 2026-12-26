(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const WORDS = [
    'amber','anchor','atlas','aurora','bamboo','beacon','breeze','canyon','cedar','cipher',
    'cobalt','comet','compass','coral','crystal','cypress','delta','drift','echo','ember',
    'falcon','fern','flint','forest','frost','glacier','granite','harbor','horizon','indigo',
    'island','ivory','jasper','juniper','kestrel','lagoon','lantern','laurel','lunar','maple',
    'meadow','meteor','mist','nebula','noble','nordic','oak','obsidian','olive','onyx',
    'opal','orbit','osprey','pebble','phoenix','pine','pixel','prism','quartz','raven',
    'reef','ridge','river','saffron','sierra','signal','silver','slate','solstice','spark',
    'spruce','starlight','summit','timber','topaz','tundra','umber','valley','velvet','vertex',
    'voyage','willow','zephyr','zenith','acorn','alpine','bison','cactus','clover','dune',
    'fjord','geyser','grove','haven','iris','kelp','lichen','lotus','mango','nectar'
  ];

  let mode = 'random';
  let currentPassword = '';

  function randInt(max) {
    const a = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    do {
      crypto.getRandomValues(a);
    } while (a[0] >= limit);
    return a[0] % max;
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function colorizePassword(pw) {
    return [...pw]
      .map((ch) => {
        if (/[A-Z]/.test(ch)) return `<span class="ch-upper">${escapeHtml(ch)}</span>`;
        if (/[0-9]/.test(ch)) return `<span class="ch-num">${escapeHtml(ch)}</span>`;
        if (/[^A-Za-z0-9]/.test(ch)) return `<span class="ch-sym">${escapeHtml(ch)}</span>`;
        return `<span class="ch-lower">${escapeHtml(ch)}</span>`;
      })
      .join('');
  }

  function formatCrackTime(seconds) {
    if (seconds < 1) return 'Instantly';
    if (seconds < 60) return `${Math.round(seconds)} seconds`;
    const mins = seconds / 60;
    if (mins < 60) return `${Math.round(mins)} minutes`;
    const hours = mins / 60;
    if (hours < 24) return `${Math.round(hours)} hours`;
    const days = hours / 24;
    if (days < 365) return `${Math.round(days)} days`;
    const years = days / 365.25;
    if (years < 100) return `${Math.round(years)} years`;
    if (years < 1000) return 'Centuries';
    if (years < 1e6) return 'Thousands of years';
    if (years < 1e9) return 'Millions of years';
    return 'Billions of years+';
  }

  function buildOneRandom() {
    const noAmbig = $('#pg-ambig').checked;
    const lower = noAmbig ? 'abcdefghijkmnopqrstuvwxyz' : 'abcdefghijklmnopqrstuvwxyz';
    const upper = noAmbig ? 'ABCDEFGHJKLMNPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const nums = noAmbig ? '23456789' : '0123456789';
    const syms = '!@#$%^&*-_=+?';

    const sets = [];
    if ($('#pg-lower').checked) sets.push(lower);
    if ($('#pg-upper').checked) sets.push(upper);
    if ($('#pg-number').checked) sets.push(nums);
    if ($('#pg-symbol').checked) sets.push(syms);
    if (!sets.length) {
      $('#pg-lower').checked = true;
      sets.push(lower);
    }

    const len = Number($('#pg-length').value);
    const all = sets.join('');
    const chars = sets.map((s) => s[randInt(s.length)]);
    while (chars.length < len) chars.push(all[randInt(all.length)]);
    for (let i = chars.length - 1; i > 0; i--) {
      const j = randInt(i + 1);
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    return { value: chars.join(''), entropy: len * Math.log2(all.length) };
  }

  function buildOneMemorable() {
    const count = Number($('#pg-words').value);
    const sep = $('#pg-sep').value;
    const cap = $('#pg-cap').checked;
    const addNum = $('#pg-mem-num').checked;
    const parts = [];
    for (let i = 0; i < count; i++) {
      let w = WORDS[randInt(WORDS.length)];
      if (cap) w = w[0].toUpperCase() + w.slice(1);
      parts.push(w);
    }
    if (addNum) parts[randInt(parts.length)] += String(10 + randInt(90));
    const entropy = count * Math.log2(WORDS.length) + (addNum ? Math.log2(90) : 0) + (cap ? count : 0);
    return { value: parts.join(sep), entropy };
  }

  function updateGauge(entropy) {
    const score = Math.min(100, Math.round((entropy / 100) * 100));
    const arc = $('#pg-gauge-arc');
    const totalLen = 220;
    const offset = totalLen - (totalLen * Math.max(6, score)) / 100;
    arc.style.strokeDashoffset = String(offset);

    let label = 'Weak';
    let color = '#e5534b';
    if (entropy >= 80) {
      label = 'Very Strong';
      color = '#1fb874';
    } else if (entropy >= 60) {
      label = 'Strong';
      color = '#27c281';
    } else if (entropy >= 45) {
      label = 'Good';
      color = '#d9a441';
    } else if (entropy >= 32) {
      label = 'Fair';
      color = '#e07a3d';
    }

    arc.style.stroke = color;
    const badge = $('#pg-score-badge');
    badge.textContent = label;
    badge.style.background = color;

    // Assume offline GPU cluster: 10^10 guesses/sec, average 50% search space
    const guesses = Math.pow(2, entropy) / 2;
    const seconds = guesses / 1e10;
    $('#pg-crack-time').textContent = formatCrackTime(seconds);
    $('#pg-entropy-bits').textContent = `${Math.round(entropy)} bits of entropy`;
  }

  function generate(announce = false) {
    const res = mode === 'random' ? buildOneRandom() : buildOneMemorable();
    currentPassword = res.value;
    $('#pg-display').innerHTML = colorizePassword(currentPassword);
    updateGauge(res.entropy);
    if (announce) $('#pg-status').textContent = 'New password generated locally.';
  }

  function generateBulk() {
    const list = $('#pg-bulk-list');
    list.replaceChildren();
    for (let i = 0; i < 5; i++) {
      const res = mode === 'random' ? buildOneRandom() : buildOneMemorable();
      const row = document.createElement('div');
      row.className = 'bulk-row';
      const code = document.createElement('code');
      code.innerHTML = colorizePassword(res.value);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-sm';
      btn.textContent = 'Copy';
      btn.addEventListener('click', () => copyText(res.value, btn));
      row.append(code, btn);
      list.append(row);
    }
    $('#pg-bulk-wrap').hidden = false;
  }

  async function copyText(text, btn) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      const orig = btn.textContent;
      btn.textContent = 'Copied!';
      $('#pg-status').textContent = 'Copied to clipboard.';
      setTimeout(() => {
        btn.textContent = orig;
      }, 1800);
    } catch (e) {
      $('#pg-status').textContent = 'Copy failed — select the password manually.';
    }
  }

  // Mode tabs
  $$('[data-pg-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.pgMode;
      $$('[data-pg-mode]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      $('#pg-random-opts').hidden = mode !== 'random';
      $('#pg-mem-opts').hidden = mode !== 'memorable';
      generate(false);
    });
  });

  $('#pg-length').addEventListener('input', (e) => {
    $('#pg-length-out').textContent = e.target.value;
    generate(false);
  });
  $('#pg-words').addEventListener('input', (e) => {
    $('#pg-words-out').textContent = e.target.value;
    generate(false);
  });

  ['#pg-lower', '#pg-upper', '#pg-number', '#pg-symbol', '#pg-ambig', '#pg-cap', '#pg-mem-num', '#pg-sep'].forEach(
    (sel) => $(sel).addEventListener('change', () => generate(false))
  );

  $('#pg-regen').addEventListener('click', () => generate(true));
  $('#pg-copy').addEventListener('click', (e) => copyText(currentPassword, e.currentTarget));
  $('#pg-bulk-btn').addEventListener('click', generateBulk);

  generate(false);
})();
