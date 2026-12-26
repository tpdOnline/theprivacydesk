(() => {
  const $ = (s, r = document) => r.querySelector(s);

  let latestReport = null;

  async function sha256Hex(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function getWebGLInfo() {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
      if (!gl) return { vendor: 'Unavailable / Blocked', renderer: 'Unavailable / Blocked' };
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        return {
          vendor: gl.getParameter(dbg.UNMASKED_VENDOR_WEBGL) || 'Masked',
          renderer: gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || 'Masked',
        };
      }
      return {
        vendor: gl.getParameter(gl.VENDOR) || 'Generic',
        renderer: gl.getParameter(gl.RENDERER) || 'Generic',
      };
    } catch (e) {
      return { vendor: 'Blocked', renderer: 'Blocked' };
    }
  }

  async function getCanvasHash() {
    try {
      const c = document.createElement('canvas');
      c.width = 240;
      c.height = 50;
      const ctx = c.getContext('2d');
      ctx.textBaseline = 'top';
      ctx.font = '16px Arial, sans-serif';
      ctx.fillStyle = '#11151a';
      ctx.fillRect(0, 0, 240, 50);
      ctx.fillStyle = '#27c281';
      ctx.fillText('The Privacy Desk · Local Test', 8, 12);
      ctx.strokeStyle = '#9c82ff';
      ctx.beginPath();
      ctx.arc(210, 25, 14, 0, Math.PI * 2);
      ctx.stroke();
      const dataUrl = c.toDataURL();
      const hash = await sha256Hex(dataUrl);
      return hash.slice(0, 16);
    } catch (e) {
      return 'Blocked / Protected';
    }
  }

  function addRows(containerId, rows) {
    const el = $(containerId);
    el.replaceChildren();
    rows.forEach(([k, v]) => {
      const row = document.createElement('div');
      row.className = 'exif-row';
      const ks = document.createElement('span');
      ks.className = 'exif-k';
      ks.textContent = k;
      const vs = document.createElement('span');
      vs.className = 'exif-v';
      vs.textContent = String(v);
      row.append(ks, vs);
      el.append(row);
    });
  }

  async function runAudit() {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown';
    const utcOffset = -new Date().getTimezoneOffset() / 60;
    const utcStr = `UTC${utcOffset >= 0 ? '+' : ''}${utcOffset}`;
    const langs = navigator.languages?.join(', ') || navigator.language || 'Unknown';
    const gl = getWebGLInfo();
    const canvasHash = await getCanvasHash();
    const dnt = navigator.doNotTrack === '1' ? 'Enabled (1)' : 'Not set';
    const gpc = navigator.globalPrivacyControl ? 'Enabled (True)' : 'Not set';

    const browserRows = [
      ['User-Agent', navigator.userAgent],
      ['Platform', navigator.platform || 'Masked'],
      ['Languages', langs],
      ['Cookies enabled', navigator.cookieEnabled ? 'Yes' : 'No'],
      ['PDF viewer built-in', navigator.pdfViewerEnabled ? 'Yes' : 'No'],
    ];

    const hardwareRows = [
      ['Screen resolution', `${screen.width} × ${screen.height} px`],
      ['Browser viewport', `${window.innerWidth} × ${window.innerHeight} px`],
      ['Color depth / Pixel ratio', `${screen.colorDepth}-bit · ${window.devicePixelRatio || 1}x`],
      ['CPU cores exposed', navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} cores` : 'Hidden'],
      ['Approx RAM exposed', navigator.deviceMemory ? `${navigator.deviceMemory} GB` : 'Hidden'],
      ['Touch points', String(navigator.maxTouchPoints ?? 0)],
    ];

    const privacyRows = [
      ['Timezone (VPN leak clue)', `${tz} (${utcStr})`],
      ['Global Privacy Control (GPC)', gpc],
      ['Do Not Track (DNT)', dnt],
      ['WebGL GPU Vendor', gl.vendor],
      ['WebGL GPU Renderer', gl.renderer],
      ['Local Canvas hash', canvasHash],
    ];

    addRows('#fp-browser', browserRows);
    addRows('#fp-hardware', hardwareRows);
    addRows('#fp-privacy', privacyRows);

    const reportObj = {
      browser: Object.fromEntries(browserRows),
      hardware: Object.fromEntries(hardwareRows),
      privacy: Object.fromEntries(privacyRows),
    };
    const fullHash = await sha256Hex(JSON.stringify(reportObj));
    latestReport = { fingerprintHash: fullHash, ...reportObj };

    $('#fp-hash').textContent = fullHash.slice(0, 32);

    // Simple exposure assessment
    let exposurePoints = 0;
    if (gl.renderer && !/blocked|masked|generic/i.test(gl.renderer)) exposurePoints += 2;
    if (navigator.deviceMemory) exposurePoints += 1;
    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency > 2) exposurePoints += 1;
    if (!navigator.globalPrivacyControl) exposurePoints += 1;
    if (canvasHash !== 'Blocked / Protected') exposurePoints += 2;

    const pill = $('#fp-exposure');
    if (exposurePoints >= 5) {
      pill.textContent = 'High Fingerprinting Exposure';
      pill.className = 'risk-pill risk-high';
    } else if (exposurePoints >= 3) {
      pill.textContent = 'Moderate Fingerprinting Exposure';
      pill.className = 'risk-pill risk-medium';
    } else {
      pill.textContent = 'Strong Anti-Fingerprinting Protection';
      pill.className = 'risk-pill risk-clean';
    }

    $('#fp-results').hidden = false;
  }

  $('#fp-run').addEventListener('click', runAudit);
  $('#fp-copy').addEventListener('click', async (e) => {
    if (!latestReport) return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(latestReport, null, 2));
      const btn = e.currentTarget;
      btn.textContent = 'Copied JSON!';
      setTimeout(() => (btn.textContent = 'Copy JSON report'), 1600);
    } catch (err) {}
  });

  runAudit();
})();
