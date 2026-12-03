/* BookStack v26.09.3 Custom Theme (Lattisage) — Custom Scripts */

/* --------------------------------------------------------------------------
   Quiet Constellation — decorative background, dark mode only
   The light-mode glow background lives in theme.css
   Colors/opacity: --stars-* tokens in theme.css / count, speed, behavior: CFG below
   To disable: delete this block (the whole function below)
   -------------------------------------------------------------------------- */
(() => {
  // Do not run on admin screens
  if (/^\/settings(\/|$)/.test(location.pathname)) return;

  document.addEventListener('DOMContentLoaded', () => {
    // Do not run on screens without the normal layout (TinyMCE help, 503 error)
    if (!document.getElementById('content')) return;

    const CFG = {
      density: 15000,   // screen area per dot (px²); larger = fewer dots
      minPts: 18, maxPts: 140,
      speed: [1.5, 4],   // movement range in px per second
      link: 140,        // dots closer than this (px) are joined by a line
      repelR: 130,      // radius (px) within which the mouse pushes dots away
      repelPx: 30,      // maximum push distance (px); 0 disables the mouse reaction
      fps: 30
    };
    // 4ms of slack so 30fps holds even when frame timing jitters on 60Hz screens
    const frameGap = 1 / CFG.fps - 0.004;

    const root = document.documentElement;
    const isDark = () => root.classList.contains('dark-mode');
    const cv = document.createElement('canvas');
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    cv.id = 'bg-stars';
    cv.setAttribute('aria-hidden', 'true');
    document.body.prepend(cv);

    // Read theme tokens (re-read when switching between light and dark)
    // Fallbacks if the tokens cannot be read (rgb = light accent; dot/line = same values as the dark tokens)
    let T = { rgb: '47,111,94', dot: .42, line: .22 };
    function readTheme() {
      const cs = getComputedStyle(root);
      T = {
        rgb:  cs.getPropertyValue('--stars-rgb').trim() || T.rgb,
        dot:  parseFloat(cs.getPropertyValue('--stars-dot'))  || T.dot,
        line: parseFloat(cs.getPropertyValue('--stars-line')) || T.line
      };
    }

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1;
    const pts = [];
    const mouse = { x: 0, y: 0, on: false };

    function resize() {
      // Use the canvas's real size so the drawing does not stretch when the mobile address bar changes
      const cw = cv.clientWidth, ch = cv.clientHeight;
      if (!cw || !ch) return;   // keep the size while hidden (light mode or print)
      dpr = Math.min(window.devicePixelRatio || 1, 2);   // cap high-DPI rendering at 2x to limit the cost
      w = cw; h = ch;
      cv.width = w * dpr; cv.height = h * dpr;
      const n = Math.max(CFG.minPts, Math.min(CFG.maxPts, Math.round(w * h / CFG.density)));
      while (pts.length < n) {
        const a = Math.random() * Math.PI * 2;
        const v = CFG.speed[0] + Math.random() * (CFG.speed[1] - CFG.speed[0]);
        // x/y: position, vx/vy: velocity per second, ox/oy: offset pushed by the mouse, z: dot size factor (0.6-1.3)
        pts.push({ x: Math.random() * w, y: Math.random() * h,
                   vx: Math.cos(a) * v, vy: Math.sin(a) * v,
                   ox: 0, oy: 0, z: .6 + Math.random() * .7 });
      }
      pts.length = n;
      draw(0);
    }

    function draw(dt) {
      // m: off-screen margin (px). Dots wrap around only after leaving 20px past the edge,
      // so lines do not cut off abruptly inside the screen
      const L = CFG.link, R = CFG.repelR, m = 20;
      for (const p of pts) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < -m) p.x = w + m; else if (p.x > w + m) p.x = -m;
        if (p.y < -m) p.y = h + m; else if (p.y > h + m) p.y = -m;
        let tx = 0, ty = 0;
        if (mouse.on && CFG.repelPx) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy) || 1;   // || 1: avoid division by zero
          // The closer to the mouse, the further the push. (1 - distance/radius)² fades smoothly to 0 at the radius edge
          if (d < R) { const k = (1 - d / R) ** 2 * CFG.repelPx; tx = dx / d * k; ty = dy / d * k; }
        }
        // Ease toward the pushed position instead of jumping. 5 = easing speed (over 90% of the way within 0.5s)
        const e = Math.min(1, dt * 5);
        p.ox += (tx - p.ox) * e; p.oy += (ty - p.oy) * e;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = .8;   // line width (px)
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], ax = a.x + a.ox, ay = a.y + a.oy;
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], bx = b.x + b.ox, by = b.y + b.oy;
          const dx = ax - bx, dy = ay - by, d2 = dx * dx + dy * dy;
          if (d2 < L * L) {   // compare squared distances to avoid square roots
            // The further apart two dots are, the fainter their line
            ctx.strokeStyle = `rgba(${T.rgb},${(1 - Math.sqrt(d2) / L) * T.line})`;
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
          }
        }
      }
      ctx.fillStyle = `rgba(${T.rgb},${T.dot})`;
      // Dot radius: 1.4px × size factor (z) = about 0.8-1.8px
      for (const p of pts) {
        ctx.beginPath(); ctx.arc(p.x + p.ox, p.y + p.oy, 1.4 * p.z, 0, Math.PI * 2); ctx.fill();
      }
    }

    readTheme();
    resize();
    window.addEventListener('resize', resize);
    // Safety net: re-read the tokens and redraw once the page has fully loaded
    window.addEventListener('load', () => { readTheme(); draw(0); });
    // When switching to dark, recompute the size of the previously hidden canvas first
    new MutationObserver(() => { readTheme(); resize(); })
      .observe(root, { attributes: true, attributeFilter: ['class'] });

    if (still) return;   // with 'reduce motion', show a single still frame only

    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;   // react to the mouse only (not touch or pen)
      mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true;
    }, { passive: true });
    // Stop reacting when the mouse leaves the window
    document.addEventListener('mouseout', e => { if (!e.relatedTarget) mouse.on = false; });

    let last = performance.now(), acc = 0;
    function loop(now) {
      // dt: seconds since the last frame, capped at 0.1s so dots do not jump after a pause
      const dt = Math.max(0, Math.min(.1, (now - last) / 1000)); last = now;
      acc += dt;
      // Draw only while the tab is visible and in dark mode, about once every 1/30s
      if (!document.hidden && isDark() && acc >= frameGap) { draw(Math.min(acc, .1)); acc = 0; }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  });
})();
