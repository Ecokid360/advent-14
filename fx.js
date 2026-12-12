// fx.js: canvas motion. Smooth photo flight, particle explosions, snow.
(() => {
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const COLORS = ["#e5295f", "#ff7aa2", "#ffc857", "#ffe6a3", "#4fe3b5", "#a8dcff", "#f4f7ff"];
  const ratio = () => Math.min(devicePixelRatio || 1, 2);
  const clamp = v => Math.max(0, Math.min(1, v));
  const make = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });
  function fit(canvas, g) {
    const r = ratio(), w = innerWidth, h = innerHeight;
    if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) { canvas.width = Math.round(w * r); canvas.height = Math.round(h * r); }
    g.setTransform(r, 0, 0, r, 0, 0);
    return [w, h];
  }

  // ---- Vector shapes, drawn once into sprites (100 x 100 units, centred) ----
  function heart(g, s) {
    g.beginPath(); g.moveTo(0, s * .8);
    g.bezierCurveTo(-s * 1.3, -s * .1, -s * .6, -s, 0, -s * .35);
    g.bezierCurveTo(s * .6, -s, s * 1.3, -s * .1, 0, s * .8);
    g.fill();
  }
  const dot = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  const SHAPES = {
    heart(g, c) { g.fillStyle = c; heart(g, 46); g.fillStyle = "#fff8"; dot(g, -18, -18, 7); },
    flower(g, c) { g.fillStyle = c; for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.ellipse(0, -26, 16, 23, 0, 0, 7); g.fill(); }
      g.fillStyle = "#ffc857"; dot(g, 0, 0, 14); g.fillStyle = "#fff5e6"; dot(g, -4, -4, 5); },
    bauble(g, c) { g.fillStyle = "#ffc857"; g.fillRect(-9, -46, 18, 14); g.fillStyle = c; dot(g, 0, 6, 38); g.fillStyle = "#fff9"; dot(g, -13, -7, 9); },
    star(g) { g.fillStyle = "#ffc857"; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 20 : 46, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); },
    holly(g) { g.fillStyle = "#1f8a70"; for (const a of [-.9, .9]) { g.save(); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(22, -24, 0, -48); g.quadraticCurveTo(-22, -24, 0, 0); g.fill(); g.restore(); }
      g.fillStyle = "#e5295f"; dot(g, -9, 8, 10); dot(g, 9, 8, 10); dot(g, 0, 22, 10); },
    cane(g) { g.lineCap = "round"; g.lineWidth = 17; const path = () => { g.beginPath(); g.moveTo(14, 42); g.lineTo(14, -20); g.arc(-4, -20, 18, 0, Math.PI, true); g.stroke(); };
      g.strokeStyle = "#f4f7ff"; path(); g.setLineDash([11, 11]); g.lineCap = "butt"; g.strokeStyle = "#e5295f"; path(); },
    flake(g) { g.strokeStyle = "#f4f7ff"; g.lineWidth = 7; g.lineCap = "round"; for (let i = 0; i < 3; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, -42); g.lineTo(0, 42); g.stroke(); } },
  };
  const cache = {};
  function sprite(kind, colour) {
    return cache[kind + colour] ||= (() => { const c = make(128, 128), g = c.getContext("2d"); g.translate(64, 64); g.scale(1.2, 1.2); SHAPES[kind](g, colour); return c; })();
  }
  const glows = {};
  function glow(colour) {
    return glows[colour] ||= (() => { const c = make(64, 64), g = c.getContext("2d"), f = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      f.addColorStop(0, "#fff"); f.addColorStop(.18, colour); f.addColorStop(1, colour + "00"); g.fillStyle = f; g.fillRect(0, 0, 64, 64); return c; })();
  }

  // ---- Explosion ----
  let layer, parts = [], running = false;
  function burst({ x = innerWidth / 2, y = innerHeight / 2, count = 80, power = 1, kinds = Object.keys(SHAPES) } = {}) {
    if (calm) return;
    if (!layer) {
      layer = make(1, 1);
      layer.setAttribute("popover", "manual");
      layer.setAttribute("aria-hidden", "true");
      layer.style.cssText = "position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;pointer-events:none;z-index:50";
      document.body.append(layer);
    }
    if (layer.showPopover) { if (layer.matches(":popover-open")) layer.hidePopover(); layer.showPopover(); }  // move above open dialogs
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2, v = (180 + Math.random() * 720) * power;
      parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 220 * power, size: 14 + Math.random() * 28, spin: Math.random() * 6 - 3, turn: Math.random() * 6,
        flip: 3 + Math.random() * 6, age: 0, life: 1.8 + Math.random() * 1.6, img: sprite(kinds[i % kinds.length], COLORS[Math.floor(Math.random() * 5)]) });
    }
    parts = parts.slice(-500);
    if (running) return;
    running = true;
    const g = layer.getContext("2d");
    let last = performance.now();
    requestAnimationFrame(function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      const [w, h] = fit(layer, g);
      g.clearRect(0, 0, w, h);
      const drag = Math.pow(.16, dt);
      parts = parts.filter(p => (p.age += dt) < p.life && p.y < h + 80);
      for (const p of parts) {
        p.vx *= drag; p.vy = p.vy * drag + 420 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.turn += p.spin * dt;
        g.save(); g.translate(p.x, p.y); g.rotate(p.turn); g.scale(.35 + .65 * Math.abs(Math.cos(p.age * p.flip)), 1);
        g.globalAlpha = clamp((p.life - p.age) / .6);
        g.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size);
        g.restore();
      }
      if (parts.length) return requestAnimationFrame(frame);
      running = false;
      if (layer.hidePopover && layer.matches(":popover-open")) layer.hidePopover();
    });
  }

  // ---- Ambient snow ----
  function snow(canvas) {
    if (calm) return;
    const g = canvas.getContext("2d");
    const flakes = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.6, p: Math.random() * 7 }));
    let last = performance.now();
    requestAnimationFrame(function frame(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      const [w, h] = fit(canvas, g);
      g.clearRect(0, 0, w, h);
      g.fillStyle = "#f4f7ff";
      for (const f of flakes) {
        f.y = (f.y + dt * (.02 + f.r * .014)) % 1;
        g.globalAlpha = .25 + f.r * .18;
        dot(g, f.x * w + Math.sin(now / 1600 + f.p) * 18, f.y * h, f.r);
      }
      requestAnimationFrame(frame);
    });
  }

  // ---- Photo cards ----
  let cards = [];
  function card(img, caption, n) {
    // The frame takes the photo's own shape, so nobody gets cropped out
    const shape = img ? img.width / img.height : .75;
    const pw = Math.round(shape >= 1 ? 440 : 460 * shape), ph = Math.round(shape >= 1 ? 440 / shape : 460);
    const fw = pw + 32, fh = ph + 88, c = make(fw + 80, fh + 80), g = c.getContext("2d");
    Object.assign(c, { frameW: fw, frameH: fh });
    g.shadowColor = n % 2 ? "#ffc857" : "#ff7aa2"; g.shadowBlur = 38; g.fillStyle = "#fff5e6";
    g.beginPath(); g.roundRect ? g.roundRect(40, 40, fw, fh, 18) : g.rect(40, 40, fw, fh); g.fill();
    g.shadowBlur = 0;
    if (img) g.drawImage(img, 56, 56, pw, ph);
    else {
      const f = g.createLinearGradient(56, 56, 56 + pw, 56 + ph); f.addColorStop(0, "#5b2a86"); f.addColorStop(1, "#e5295f");
      g.fillStyle = f; g.fillRect(56, 56, pw, ph);
      g.save(); g.translate(56 + pw / 2, 56 + ph / 2); g.fillStyle = "#ff7aa2"; heart(g, 84); g.fillStyle = "#fff6"; dot(g, -34, -34, 13); g.restore();
    }
    const middle = 56 + ph + 36;
    if (caption) {
      g.fillStyle = "#3a1440"; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "700 38px 'Dancing Script', cursive";
      g.fillText(caption, c.width / 2, middle, pw);
    } else { g.save(); g.translate(c.width / 2, middle); g.fillStyle = "#e5295f"; heart(g, 18); g.restore(); }
    return c;
  }
  async function prepare(photos) {
    try { await document.fonts.load("700 38px 'Dancing Script'"); } catch {}
    cards = await Promise.all(photos.map(async (entry, n) => {
      const { src, caption } = typeof entry === "string" ? { src: entry } : entry;
      const img = new Image();
      img.src = src;
      try { await img.decode(); return card(img, caption, n); } catch { return card(null, caption, n); }
    }));
  }

  // ---- First-person flight ----
  const GAP = 1000, FOCAL = 700;
  function fly(container) {
    const canvas = make(1, 1);
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
    container.prepend(canvas);
    const g = canvas.getContext("2d", { alpha: false });
    let finish, id, stopped = false;
    const done = new Promise(resolve => (finish = resolve));
    const stop = () => { if (stopped) return; stopped = true; cancelAnimationFrame(id); canvas.remove(); finish(); };
    const n = cards.length || 1, from = -1.2, to = n + .9, seconds = (to - from) * 1.7;
    const streaks = Array.from({ length: 130 }, () => ({ x: (Math.random() - .5) * 2400, y: (Math.random() - .5) * 2400, z: Math.random() * 2600 }));
    let elapsed = 0, last = performance.now();
    id = requestAnimationFrame(function frame(now) {
      elapsed += Math.min(.05, (now - last) / 1000); last = now;  // a hidden tab pauses the flight
      const [w, h] = fit(canvas, g);
      const eased = elapsed < 1 ? elapsed * elapsed / 2 : elapsed - .5;  // gentle take-off
      const u = from + clamp(eased / (seconds - .5)) * (to - from);
      // Slows beside each photo and never stops: speed follows a smooth wave
      const camZ = (u - .62 * Math.sin(2 * Math.PI * u) / (2 * Math.PI)) * GAP;
      const size = Math.min(w * .84 / 360, h * .66 / 480);
      const camX = Math.cos(Math.PI * u) * 90 * size, camY = Math.sin(u * 1.7) * 30 * size;
      const bank = -Math.sin(Math.PI * u) * .075;

      g.globalAlpha = 1;
      const sky = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * .75);
      sky.addColorStop(0, "#5b2a86"); sky.addColorStop(.6, "#2a1457"); sky.addColorStop(1, "#120a2e");
      g.fillStyle = sky; g.fillRect(0, 0, w, h);
      g.save(); g.translate(w / 2, h / 2); g.rotate(bank);

      g.strokeStyle = "#f4f7ff"; g.lineCap = "round";
      for (const s of streaks) {
        const depth = ((s.z - camZ) % 2600 + 2600) % 2600 + 80, near = FOCAL / depth, far = FOCAL / (depth + 90);
        g.globalAlpha = clamp((2600 - depth) / 1600) * .7; g.lineWidth = Math.min(3, near * 1.4);
        g.beginPath(); g.moveTo((s.x - camX) * near, (s.y - camY) * near); g.lineTo((s.x - camX) * far, (s.y - camY) * far); g.stroke();
      }

      // Arches of fairy lights, farthest first
      const first = Math.floor(camZ / 420) + 1;
      for (let k = first + 7; k >= first; k--) {
        const depth = k * 420 - camZ, s = FOCAL / depth;
        g.globalAlpha = clamp((2900 - depth) / 1200) * clamp((depth - 60) / 260);
        for (let i = 0; i < 24; i++) {
          const a = i / 24 * Math.PI * 2 + k * .35, r = 26 * size * s;
          g.drawImage(glow(COLORS[(((i + k) % 5) + 5) % 5]), (Math.cos(a) * 440 * size - camX) * s - r, (Math.sin(a) * 560 * size - camY) * s - r, r * 2, r * 2);
        }
      }

      // Heart at the end of the tunnel
      const heartDepth = n * GAP + FOCAL + 500 - camZ;
      if (heartDepth < 3000 && heartDepth > 20) {
        const s = FOCAL / heartDepth * size * (1 + Math.sin(elapsed * 7) * .04);
        g.globalAlpha = clamp((3000 - heartDepth) / 1400);
        g.drawImage(glow("#ff7aa2"), -camX * s - 420 * s, -camY * s - 420 * s, 840 * s, 840 * s);
        g.drawImage(sprite("heart", "#e5295f"), -camX * s - 190 * s, -camY * s - 190 * s, 380 * s, 380 * s);
      }

      for (let i = cards.length - 1; i >= 0; i--) {
        const depth = i * GAP + FOCAL - camZ;
        if (depth < 90 || depth > 3300) continue;
        const side = i % 2 ? -1 : 1, s = FOCAL / depth;
        g.globalAlpha = clamp((3300 - depth) / 1300) * clamp((depth - 180) / 330);
        g.save();
        g.translate((side * 105 * size - camX) * s, (Math.sin(i * 1.9) * 25 * size - camY) * s);
        g.rotate(side * .05);
        const c = cards[i], zoom = s * Math.min(w * .86 / c.frameW, h * .66 / c.frameH);
        g.scale(zoom, zoom);
        g.drawImage(c, -c.width / 2, -c.height / 2);
        g.restore();
      }
      g.restore();

      const flash = clamp((elapsed - (seconds - .6)) / .6);
      if (flash) { g.globalAlpha = flash; g.fillStyle = "#ffe6a3"; g.fillRect(0, 0, w, h); }
      if (elapsed >= seconds) return stop();
      id = requestAnimationFrame(frame);
    });
    return { done, stop };
  }

  window.FX = { calm, prepare, fly, burst, snow };
})();
