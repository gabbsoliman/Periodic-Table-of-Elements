(function () {
  const cv = document.getElementById('quantum'), ctx = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w, h, dpr, parts = [], t = 0;
  const mouse = { x: -999, y: -999 };
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = cv.width = innerWidth * dpr; h = cv.height = innerHeight * dpr;
    const n = Math.min(80, Math.floor(innerWidth * innerHeight / 20000));
    parts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .35 * dpr, vy: (Math.random() - .5) * .35 * dpr,
      r: (Math.random() * 2 + .6) * dpr, hue: 180 + Math.random() * 140, ph: Math.random() * 6.28
    }));
  }

  function frame() {
    t += .01;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < 4; i++) {
      const x = w * (.5 + .4 * Math.sin(t * .6 + i * 1.7)), y = h * (.5 + .4 * Math.cos(t * .5 + i * 2.3));
      const r = Math.max(w, h) * (.28 + .05 * Math.sin(t + i));
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      const hue = (230 + i * 40 + t * 8) % 360;
      g.addColorStop(0, `hsla(${hue},90%,55%,.14)`); g.addColorStop(1, 'transparent');
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }

    ctx.lineWidth = dpr;
    for (let k = 0; k < 5; k++) {
      ctx.beginPath();
      for (let x = 0; x <= w; x += 12 * dpr) {
        const y = h * (.2 + k * .15) + Math.sin(x * .004 + t * 1.5 + k) * 30 * dpr * Math.sin(t * .7 + k * .9)
          + Math.sin(x * .011 - t * 2 + k * 2) * 12 * dpr;
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `hsla(${190 + k * 30},60%,65%,.035)`; ctx.stroke();
    }

    for (const p of parts) {
      p.x += p.vx; p.y += p.vy;
      const dx = p.x - mouse.x * dpr, dy = p.y - mouse.y * dpr, d2 = dx * dx + dy * dy;
      if (d2 < 22000 * dpr * dpr) { const f = 1 - d2 / (22000 * dpr * dpr); p.x += dx * f * .02; p.y += dy * f * .02; }
      if (p.x < 0) p.x = w; else if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h; else if (p.y > h) p.y = 0;
      const a = .5 + .5 * Math.sin(t * 3 + p.ph);
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (.7 + a * .6), 0, 6.283);
      ctx.fillStyle = `hsla(${p.hue},60%,70%,${.2 + a * .3})`;
      ctx.fill();
    }

    const lim = 110 * dpr;
    for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) {
      const a = parts[i], b = parts[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
      if (d < lim) {
        ctx.strokeStyle = `hsla(${(a.hue + b.hue) / 2},100%,70%,${(1 - d / lim) * .12})`;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    }
    if (!reduce) requestAnimationFrame(frame);
  }

  addEventListener('resize', resize);
  resize(); frame();
})();
