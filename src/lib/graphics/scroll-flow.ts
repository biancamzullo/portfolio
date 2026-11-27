import { getParticlePorts } from "./particle-scene.ts";
import { canvasRatio } from "./render-budget.ts";
type Point = { x: number; y: number };
type Zone = { left: number; right: number; top: number; bottom: number };
const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const smooth = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};
const cubic = (a: number, b: number, c: number, d: number, t: number) => {
  const s = 1 - t;
  return s * s * s * a + 3 * s * s * t * b + 3 * s * t * t * c + t * t * t * d;
};

/** Temporary particle advection and gentle camera movement, driven by native scrolling. */
export function createScrollFlow(
  canvas: HTMLCanvasElement,
  isPaused: () => boolean,
) {
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;
  const selectors = [
    ".hero-art canvas",
    ".about-art canvas",
    ".project-grid canvas",
    ".experience-art canvas",
    ".stack-art canvas",
    ".contact-art canvas",
  ];
  // Follow document order as sections are rearranged.
  const nodes = Array.from(
    document.querySelectorAll<HTMLCanvasElement>(selectors.join(",")),
  );
  const art = Array.from(
    document.querySelectorAll<HTMLElement>(
      ".hero-art,.about-art,.experience-art,.contact-art",
    ),
  );
  const sections = Array.from(
    document.querySelectorAll<HTMLElement>("main section"),
  );
  const obstacles = Array.from(
    document.querySelectorAll<HTMLElement>(
      "main h1,main h2,main h3,main p,main .interest-list,main .skill-list,main .skill-filters,main .hero-actions,main .contact-links,.site-header,.footer",
    ),
  );
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const seeds = Array.from({ length: 1150 }, (_, i) => {
    const hash = Math.sin(i * 127.1 + 17.7) * 43758.5453;
    const r = hash - Math.floor(hash);
    return {
      u: r,
      v: Math.sin(i * 31.7),
      w: Math.cos(i * 13.1),
      size: 0.3 + ((i * 0.618) % 1) * 0.6,
    };
  });
  let width = 1,
    height = 1,
    frame = 0,
    last = 0,
    lastDraw = 0,
    time = 0,
    energy = 0,
    velocity = 0;
  let lastScroll = scrollY,
    scrollDistance = 0,
    dirty = true;

  let zones: Zone[] = [];
  const camera = new Map<HTMLElement, number>();
  const intro = new Map<HTMLElement, number>();

  function layout() {
    zones = obstacles
      .map((el) => el.getBoundingClientRect())
      .filter((r) => r.bottom > 0 && r.top < height)
      .map((r) => ({
        left: r.left - 12,
        right: r.right + 12,
        top: r.top - 10,
        bottom: r.bottom + 10,
      }));
  }
  function cameras() {
    const still = motion.matches || isPaused();
    for (const element of art) {
      const box = element.getBoundingClientRect();
      const target = still
        ? 0
        : clamp((height * 0.5 - (box.top + box.height * 0.5)) / height, -1, 1);
      const previous = camera.get(element) ?? target;
      const next = still ? 0 : previous + (target - previous) * 0.085;
      if (camera.has(element) && Math.abs(next - previous) < 0.0008) continue;
      camera.set(element, next);
      element.style.setProperty(
        "--scene-drift",
        `${next * (width <= 760 ? 13 : 27)}px`,
      );
      element.style.setProperty(
        "--scene-scale",
        String(1.015 + Math.abs(next) * 0.035),
      );
      element.style.setProperty("--scene-turn", `${next * 1.7}deg`);
    }
    for (const section of sections) {
      const box = section.getBoundingClientRect();
      const progress = still
        ? 0
        : clamp((height * 0.5 - box.top) / height, -1, 1);
      if (
        intro.has(section) &&
        Math.abs(progress - intro.get(section)!) < 0.001
      )
        continue;
      intro.set(section, progress);
      section.style.setProperty("--intro-drift", `${progress * -9}px`);
    }
  }
  function point(
    element: HTMLCanvasElement,
    side: "top" | "bottom" | "left" | "right",
  ): Point {
    const rect = element.getBoundingClientRect();
    const port = getParticlePorts(element)?.[side] ?? { x: 0.5, y: 0.5 };
    return {
      x: rect.left + port.x * rect.width,
      y: rect.top + port.y * rect.height,
    };
  }
  function clearOfType(x: number, y: number) {
    for (const z of zones) {
      if (x > z.left && x < z.right && y > z.top && y < z.bottom) return false;
    }
    return true;
  }
  function draw() {
    if (!ctx) return;
    cameras();
    ctx.clearRect(0, 0, width, height);
    if (motion.matches || isPaused() || energy < 0.012) {
      dirty = false;
      return;
    }
    layout();
    const color = "184,217,246";
    ctx.globalCompositeOperation = "lighter";
    const compact = width <= 760;
    for (let edge = 0; edge < nodes.length - 1; edge++) {
      const source = nodes[edge],
        target = nodes[edge + 1];
      if (!source || !target) continue;
      const horizontal =
        !compact &&
        source.closest(".project-grid") !== null &&
        target.closest(".project-grid") !== null &&
        Math.abs(
          source.getBoundingClientRect().top -
            target.getBoundingClientRect().top,
        ) < 40;
      const a = point(source, horizontal ? "right" : "bottom"),
        b = point(target, horizontal ? "left" : "top");
      if (Math.max(a.y, b.y) < -120 || Math.min(a.y, b.y) > height + 120)
        continue;
      const mid = (a.y + b.y) * 0.5;
      const visibility = clamp(
        1 - Math.abs(mid - height * 0.52) / (height * 0.95),
      );
      if (visibility < 0.03) continue;
      const distance = Math.max(120, Math.hypot(b.x - a.x, b.y - a.y));
      const direction = edge % 2 ? 1 : -1;
      const bend = Math.min(width * 0.19, distance * 0.22) * direction;
      const c1 = {
        x: a.x + (b.x - a.x) * 0.17 + bend,
        y: a.y + (b.y - a.y) * 0.4,
      };
      const c2 = {
        x: b.x - (b.x - a.x) * 0.12 - bend * 0.75,
        y: b.y - (b.y - a.y) * 0.3,
      };
      const population = horizontal ? 210 : compact ? 410 : 750;
      for (let i = 0; i < population; i++) {
        const seed = seeds[i];
        const u =
          (((seed.u +
            (scrollDistance / distance) * 0.36 +
            time * 0.012 +
            edge * 0.173) %
            1) +
            1) %
          1;
        const shape = Math.sin(u * Math.PI);
        const spread =
          (compact ? 11 : 30) *
          Math.pow(shape, 1.5) *
          (1 + Math.min(0.8, Math.abs(velocity) / 35));
        const flutter =
          Math.sin(u * 8.5 + seed.v * 2 + time * 0.32) *
          Math.cos(u * 4.7 + seed.w);
        const x =
          cubic(a.x, c1.x, c2.x, b.x, u) +
          seed.v * spread +
          flutter * spread * 0.42;
        const y = cubic(a.y, c1.y, c2.y, b.y, u) + seed.w * spread * 0.45;
        if (x < 0 || x > width || y < 0 || y > height || !clearOfType(x, y))
          continue;
        const edgeFade = smooth(u * 8) * smooth((1 - u) * 8);
        const opacity =
          energy *
          visibility *
          edgeFade *
          (0.1 + 0.37 * (1 - Math.abs(seed.v)));
        ctx.fillStyle = `rgba(${color},${opacity})`;
        ctx.beginPath();
        ctx.arc(x, y, seed.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalCompositeOperation = "source-over";
    dirty = false;
  }
  function animate(now: number) {
    const delta = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    if (!document.hidden && now - lastDraw >= 1000 / 30) {
      if (!isPaused() && !motion.matches) {
        const wasActive = energy >= 0.012;
        time += delta;
        energy *= 0.953;
        velocity *= 0.9;
        if (dirty || wasActive || energy >= 0.012) draw();
      } else if (dirty) draw();
      lastDraw = now;
    }
    frame = requestAnimationFrame(animate);
  }
  const onScroll = () => {
    const change = scrollY - lastScroll;
    lastScroll = scrollY;
    scrollDistance += change;
    velocity = velocity * 0.5 + change * 0.5;
    if (Math.abs(change) > 0.25)
      energy = clamp(energy + Math.abs(change) * 0.012, 0.12, 0.85);
    dirty = true;
  };
  const resize = new ResizeObserver(([entry]) => {
    width = entry.contentRect.width;
    height = entry.contentRect.height;
    const ratio = canvasRatio(width, height, devicePixelRatio, width <= 760);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    camera.clear();
    dirty = true;
    draw();
  });

  const onMotion = () => {
    dirty = true;
    draw();
  };
  resize.observe(canvas);

  window.addEventListener("scroll", onScroll, { passive: true });
  motion.addEventListener("change", onMotion);
  frame = requestAnimationFrame(animate);
  return {
    redraw: draw,
    destroy() {
      cancelAnimationFrame(frame);
      resize.disconnect();

      window.removeEventListener("scroll", onScroll);
      motion.removeEventListener("change", onMotion);
      art.forEach((el) => {
        el.style.removeProperty("--scene-drift");
        el.style.removeProperty("--scene-scale");
        el.style.removeProperty("--scene-turn");
      });
      sections.forEach((el) => el.style.removeProperty("--intro-drift"));
    },
  };
}
