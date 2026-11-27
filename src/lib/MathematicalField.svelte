<script lang="ts">
  import { locale, translate } from "#lib/i18n.ts";
  const t = $derived.by(() => {
    const language = $locale;
    return (text: string) => translate(text, language);
  });
  import { getContext, onMount, untrack } from "svelte";
  import { scheduleSceneStartup } from "#lib/graphics/scene-startup.ts";
  import { canvasRatio } from "#lib/graphics/render-budget.ts";
  import {
    LOADING_CONTEXT,
    type IsIntroLoading,
  } from "#lib/loading-context.ts";
  const isIntroLoading =
    getContext<IsIntroLoading>(LOADING_CONTEXT) ?? (() => false);
  import { mathematics } from "#lib/mathematics.ts";
  let { paused = false }: { paused?: boolean } = $props();
  let canvas: HTMLCanvasElement;
  let redraw = $state<(() => void) | undefined>();
  let nearViewport = $state(false);
  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          nearViewport = true;
          observer.disconnect();
        }
      },
      { rootMargin: "160px" },
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  });
  $effect(() => {
    if (isIntroLoading() || !nearViewport) return;
    let destroy: (() => void) | undefined;
    const cancel = scheduleSceneStartup(() => {
      destroy = untrack(mountScene);
    });
    return () => {
      cancel();
      destroy?.();
    };
  });
  function mountScene() {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let width = 1,
      height = 1,
      frame = 0,
      last = 0,
      lastDraw = 0,
      time = 0,
      visible = false;

    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const symbols = Array.from({ length: 24 }, (_, i) => ({
      formula: mathematics[i % mathematics.length],
      x: ((i * 0.6180339) % 1) - 0.5,
      y: ((i * 0.4142135) % 1) - 0.5,
      z: i / 24,
    }));
    const dust = Array.from({ length: 90 }, (_, i) => ({
      x: (i * 0.6180339) % 1,
      y: (i * 0.41421356) % 1,
      depth: (i * 0.73205) % 1,
    }));
    const wrap = (n: number, size: number) => ((n % size) + size) % size;
    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const box = canvas.getBoundingClientRect();
      const progress = motion.matches
        ? 0.5
        : Math.max(
            0,
            Math.min(1, (innerHeight - box.top) / (innerHeight + box.height)),
          );
      const color = "202,225,250";
      // A restrained perspective grid supplies depth without an additional particle simulation.
      ctx.strokeStyle = `rgba(${color},.09)`;
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 12; i++) {
        const y = height * 0.62 + i * i * height * 0.003;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(width * 0.5 + (i - 5.5) * width * 0.025, height * 0.6);
        ctx.lineTo((i - 2) * width * 0.14, height);
        ctx.stroke();
      }
      // Small drifting lights use the same horizontal parallax as the equation planes.
      for (let i = 0; i < dust.length; i++) {
        const p = dust[i];
        const x =
          wrap(
            p.x * (width + 20) -
              time * (4 + p.depth * 13) -
              (progress - 0.5) * width * 0.2,
            width + 20,
          ) - 10;
        const y = p.y * (height - 42) + Math.sin(time * 0.11 + i) * 3;
        ctx.fillStyle = `rgba(${color},${0.07 + p.depth * 0.32})`;
        ctx.shadowColor = `rgba(${color},.3)`;
        ctx.shadowBlur = i % 13 === 0 ? 6 : 0;
        ctx.beginPath();
        ctx.arc(
          x,
          y,
          0.3 + p.depth * (i % 13 === 0 ? 1.8 : 0.65),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      const planes = symbols
        .map((s) => ({
          ...s,
          depth: Math.max(
            0.035,
            Math.min(
              0.965,
              s.z +
                (progress - 0.5) * 0.12 +
                Math.sin(time * 0.035 + s.z) * 0.025,
            ),
          ),
        }))
        .sort((a, b) => a.depth - b.depth);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const s of planes) {
        const scale = 0.5 + s.depth * 0.8;
        const span = width + 600 * scale;
        const x =
          wrap(
            (s.x + 0.5) * span -
              time * (8 + s.depth * 19) -
              (progress - 0.5) * width * 0.32,
            span,
          ) -
          300 * scale;
        const y =
          height * 0.46 +
          s.y * height * 1.6 * scale +
          (progress - 0.5) * height * 0.18;
        const alpha =
          (0.035 + Math.pow(s.depth, 3) * 0.24) *
          Math.min(1, s.depth * 10, (1 - s.depth) * 10);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(s.x * 0.12 + (progress - 0.5) * 0.035);
        const size = width < 500 ? Math.max(14, 16 * scale) : 15 * scale;
        ctx.font = `${size}px "Fira Code",monospace`;
        ctx.shadowColor = `rgba(${color},.3)`;
        ctx.shadowBlur = s.depth > 0.72 ? 5 : 0;
        ctx.fillStyle = `rgba(${color},${alpha})`;
        ctx.fillText(s.formula.expression, 0, 0);
        ctx.shadowBlur = 0;
        ctx.font = `${Math.max(width < 500 ? 12 : 8, size * 0.5)}px "Fira Code",monospace`;
        ctx.fillStyle = `rgba(${color},${alpha * 0.8})`;
        ctx.fillText(t(s.formula.condition), 0, size * 1.25);
        ctx.restore();
      }
      // Glitch the rendering in horizontal slices, preserving the verified notation.
      const featured = [mathematics[0], mathematics[8], mathematics[9]];
      const formulaInterval = 12;
      const focus =
        featured[Math.floor(time / formulaInterval) % featured.length];
      const elapsed = time % formulaInterval;
      const still = motion.matches || paused;
      const arrival = Math.max(0, 1 - elapsed / 0.65);
      const departure = Math.max(0, (elapsed - (formulaInterval - 0.3)) / 0.3);
      const glitch = still ? 0 : Math.max(arrival, departure) ** 1.5;
      const fade = still
        ? 1
        : Math.min(1, 0.5 + elapsed * 2, 0.5 + (formulaInterval - elapsed) * 2);
      let fontSize = width < 500 ? 20 : 25;
      ctx.font = `${fontSize}px "Fira Code",monospace`;
      const maxShift = Math.max(
        0,
        (width - ctx.measureText(focus.expression).width) / 2 - 22,
      );
      const foregroundX =
        width * 0.5 +
        Math.sin(time * 0.12 + (progress - 0.5) * 0.8) *
          Math.min(width * 0.12, maxShift);
      fontSize *= Math.min(
        1,
        (width - 24) / ctx.measureText(focus.expression).width,
      );
      ctx.font = `${fontSize}px "Fira Code",monospace`;
      ctx.shadowColor = `rgba(${color},.3)`;
      ctx.shadowBlur = 8;
      ctx.fillStyle = `rgba(${color},${0.88 * fade})`;
      const foregroundY = height * (width < 500 ? 0.35 : 0.43);
      if (glitch > 0.01) {
        const bandHeight = (fontSize * 1.8) / 6;
        const tick = Math.floor(time * 24);
        for (let band = 0; band < 6; band++) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(
            0,
            foregroundY - fontSize * 0.9 + band * bandHeight,
            width,
            bandHeight,
          );
          ctx.clip();
          const offset =
            Math.sin(tick * 2.7 + band * 4.3) * glitch * (width < 500 ? 6 : 13);
          ctx.fillText(focus.expression, foregroundX + offset, foregroundY);
          ctx.restore();
        }
      } else {
        ctx.fillText(focus.expression, foregroundX, foregroundY);
      }
      ctx.shadowBlur = 0;
      ctx.font = `${width < 500 ? 14 : 12}px "Fira Code",monospace`;
      ctx.fillStyle = `rgba(210,228,247,${0.85 * fade})`;
      const availableWidth = Math.max(
        1,
        width - 40 - 2 * Math.abs(foregroundX - width * 0.5),
      );
      const words = t(focus.condition).split(" ");
      let line = "";
      let lineY = foregroundY + 34;
      for (const word of words) {
        const candidate = line ? `${line} ${word}` : word;
        if (line && ctx.measureText(candidate).width > availableWidth) {
          ctx.fillText(line, foregroundX, lineY);
          lineY += width < 500 ? 21 : 18;
          line = word;
        } else line = candidate;
      }
      if (line) ctx.fillText(line, foregroundX, lineY);
    }
    redraw = draw;
    function animate(now: number) {
      const elapsed = last ? Math.min((now - last) / 1000, 0.06) : 0;
      if (visible && !document.hidden && !paused && !motion.matches)
        time += elapsed;
      if (
        visible &&
        !document.hidden &&
        !paused &&
        !motion.matches &&
        now - lastDraw > 1000 / 24
      ) {
        draw();
        lastDraw = now;
      }
      last = now;
      frame = requestAnimationFrame(animate);
    }
    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const ratio = canvasRatio(
        width,
        height,
        devicePixelRatio,
        innerWidth <= 760,
      );
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) draw();
    });

    const scroll = () => {
      if (visible && (paused || motion.matches)) draw();
    };
    resize.observe(canvas);
    intersection.observe(canvas);

    motion.addEventListener("change", draw);
    window.addEventListener("scroll", scroll, { passive: true });
    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();

      motion.removeEventListener("change", draw);
      window.removeEventListener("scroll", scroll);
    };
  }
  $effect(() => {
    void paused;
    void $locale;
    redraw?.();
  });
</script>

<div
  class="mathematical-field"
  role="img"
  aria-label={t(
    "Sideways-moving equation planes from linear algebra, discrete mathematics, number theory, abstract algebra, category theory, and quantum computing",
  )}
>
  <canvas bind:this={canvas} aria-hidden="true"></canvas>
</div>
