/**
 * Water finds its level.
 * A row of channels, each holding its own height of water, joined at the base.
 * Open the gates and they settle to one line. Reach in and they move, then settle again.
 */
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export interface Levels {
  /** Push the water in every channel, as when something is set down in it. */
  disturb(strength?: number): void;
}

export function levels(root: HTMLElement): Levels {
  const canvas = root.querySelector('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const css = getComputedStyle(root);
  const water = css.getPropertyValue('--water').trim() || '#71bfea';
  const line = css.getPropertyValue('--channel-line').trim() || '#e3f2fb';
  const rest = Number(root.dataset.level ?? 0.5);
  const start = (root.dataset.start ?? '').split(',').filter(Boolean).map(Number);

  let n = 0;
  let h: number[] = [];
  let v: number[] = [];
  let held = -1;
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let visible = true;

  const count = () => Math.max(1, Number(getComputedStyle(root).getPropertyValue('--channels')) || 12);

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const w = width / n;
    ctx.fillStyle = water;
    for (let i = 0; i < n; i++) {
      const top = Math.round(height * (1 - Math.min(1.02, Math.max(0, h[i]))));
      const x = Math.round(i * w);
      ctx.fillRect(x, top, Math.round((i + 1) * w) - x, height - top);
    }
    ctx.fillStyle = line;
    for (let i = 1; i < n; i++) ctx.fillRect(Math.round(i * w), 0, 1, height);
  }

  function step(dt: number) {
    let mean = 0;
    for (const x of h) mean += x / n;
    let energy = 0;
    const a = h.map((x, i) => {
      const left = h[Math.max(0, i - 1)];
      const right = h[Math.min(n - 1, i + 1)];
      let f = 16 * (rest - x) + 26 * (left + right - 2 * x) - 4.2 * v[i] - 10 * (mean - rest);
      if (i === held) f += 42 * (Math.min(0.94, rest + 0.34) - x);
      return f;
    });
    for (let i = 0; i < n; i++) {
      v[i] += a[i] * dt;
      h[i] += v[i] * dt;
      energy += Math.abs(v[i]) + (i === held ? 0 : Math.abs(a[i]) * 0.02);
    }
    return energy;
  }

  function tick(now: number) {
    const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
    last = now;
    let energy = 0;
    for (let k = 0; k < 2; k++) energy = step(dt / 2);
    draw();
    frame = visible && energy > 0.004 ? requestAnimationFrame(tick) : 0;
  }

  function wake() {
    if (frame || reduced.matches || !visible) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function resize() {
    const box = root.getBoundingClientRect();
    const dpr = Math.min(2, devicePixelRatio || 1);
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const next = count();
    if (next !== n) {
      const first = n === 0 && start.length > 0 && !reduced.matches;
      n = next;
      h = Array.from({ length: n }, (_, i) => (first ? start[i % start.length] : rest));
      v = Array(n).fill(0);
    }
    draw();
  }

  resize();
  root.classList.add('is-live');
  new ResizeObserver(resize).observe(root);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) wake();
  }).observe(root);
  if (start.length) setTimeout(wake, 350);

  const host = root.parentElement!;
  let lastX = 0;
  let lastY = 0;
  host.addEventListener('pointermove', (e) => {
    if (reduced.matches || e.pointerType === 'touch') return;
    const box = root.getBoundingClientRect();
    const i = Math.floor(((e.clientX - box.left) / box.width) * n);
    const speed = Math.min(40, Math.hypot(e.clientX - lastX, e.clientY - lastY));
    lastX = e.clientX;
    lastY = e.clientY;
    if (i < 0 || i >= n || held >= 0) return;
    v[i] -= speed * 0.006;
    wake();
  });
  host.querySelectorAll<HTMLElement>('[data-channel]').forEach((el) => {
    const hold = () => {
      const box = root.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      held = Math.floor(((r.left + r.width / 2 - box.left) / box.width) * n);
      wake();
    };
    const release = () => {
      held = -1;
      wake();
    };
    el.addEventListener('pointerenter', hold);
    el.addEventListener('pointerleave', release);
    el.addEventListener('focus', hold);
    el.addEventListener('blur', release);
  });

  return {
    disturb(strength = 1) {
      if (reduced.matches) return;
      const mid = (n - 1) / 2;
      for (let i = 0; i < n; i++) v[i] += strength * (Math.abs(i - mid) < 1 ? -1.6 : 0.7);
      wake();
    },
  };
}
