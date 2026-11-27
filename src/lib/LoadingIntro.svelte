<script lang="ts">
  import { onMount } from "svelte";
  import { locale, translate } from "#lib/i18n.ts";
  import loaderFont from "#lib/assets/fonts/FiraCode-Loader.ttf?url";

  let {
    onreveal,
    oncomplete,
  }: { onreveal: () => void; oncomplete: () => void } = $props();
  let progress = $state(0);
  let exiting = $state(false);
  const count = $derived(Math.floor(progress).toString().padStart(2, "0"));
  const phase = $derived(Math.floor(progress / 4));
  const marks = Array.from({ length: 17 * 17 }, (_, index) => ({
    x: 10 + (index % 17) * 20,
    y: 10 + Math.floor(index / 17) * 20,
    shade: 0.3 + ((index * 37) % 17) / 70,
  }));

  onMount(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let alive = true;
    let finishing = false;
    let ready = false;
    let frame = 0;
    let completionTimer: ReturnType<typeof setTimeout>;
    let holdTimer: ReturnType<typeof setTimeout>;
    document.documentElement.classList.add("intro-loading");

    const finish = () => {
      if (!alive || finishing) return;
      finishing = true;
      cancelAnimationFrame(frame);
      progress = 100;
      exiting = true;
      onreveal();
      completionTimer = setTimeout(oncomplete, motion.matches ? 0 : 420);
    };

    // Font loading can never hold the portfolio behind the intro indefinitely.
    const fontDeadline = setTimeout(() => (ready = true), 1000);
    void document.fonts.ready.then(
      () => {
        if (alive) ready = true;
      },
      () => {
        if (alive) ready = true;
      },
    );
    const safetyDeadline = setTimeout(finish, 3200);
    const start = performance.now();
    const animate = (now: number) => {
      if (!alive || finishing) return;
      if (motion.matches) {
        if (ready) finish();
        else frame = requestAnimationFrame(animate);
        return;
      }
      const elapsed = Math.min(1, (now - start) / 1800);
      progress = Math.min(
        ready ? 100 : 92,
        100 * elapsed * elapsed * (3 - 2 * elapsed),
      );
      if (elapsed === 1 && ready) {
        holdTimer = setTimeout(finish, 140);
      } else frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      clearTimeout(fontDeadline);
      clearTimeout(safetyDeadline);
      clearTimeout(holdTimer);
      clearTimeout(completionTimer);
      document.documentElement.classList.remove("intro-loading");
    };
  });
</script>

<svelte:head>
  <link
    rel="preload"
    href={loaderFont}
    as="font"
    type="font/ttf"
    crossorigin="anonymous"
  />
</svelte:head>

<div class="loading-intro" class:exiting role="status">
  <span class="sr-only">{translate("Loading portfolio", $locale)}</span>
  <div class="loading-dial" aria-hidden="true">
    <svg class="loading-glyphs" viewBox="0 0 340 340">
      <defs>
        <!-- These shapes only clip the glyphs; no circle outline is drawn. -->
        <clipPath id="loader-disc">
          <circle cx="170" cy="170" r="164" />
        </clipPath>
        <clipPath id="loader-fill">
          <rect width="340" height={progress * 3.4} />
        </clipPath>
      </defs>
      <g clip-path="url(#loader-disc)">
        <g clip-path="url(#loader-fill)">
          {#each marks as mark, index}
            {@const digit = (index * 29 + phase * 11) % 53 < 4}
            <text
              x={mark.x}
              y={mark.y}
              opacity={digit ? 0.76 : mark.shade}
              text-anchor="middle"
              dominant-baseline="central"
            >
              {digit ? (index + phase) % 10 : "/"}
            </text>
          {/each}
        </g>
      </g>
    </svg>
    <span class="loading-count">/{count}</span>
  </div>
</div>

<style>
  @font-face {
    font-family: "Fira Code";
    src: url("./assets/fonts/FiraCode-Loader.ttf") format("truetype");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }
  .loading-intro {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: grid;
    place-items: center;
    background: var(--bg);
    color: var(--ink);
    opacity: 1;
    transition: opacity 420ms ease;
  }
  .loading-intro.exiting {
    opacity: 0;
  }
  .loading-dial {
    position: relative;
    width: clamp(220px, 25vw, 320px);
    aspect-ratio: 1;
    display: grid;
    place-items: center;
  }
  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .loading-glyphs {
    color: #c1dff0;
    font:
      400 20px/1 "Fira Code",
      monospace;
    font-variant-ligatures: none;
    filter: drop-shadow(0 0 1.5px rgba(190, 225, 250, 0.18));
  }
  text {
    fill: currentColor;
  }
  .loading-count {
    position: relative;
    padding: 0.08em 0.12em;
    background: var(--bg);
    font:
      400 clamp(26px, 2.8vw, 36px)/1 "Fira Code",
      monospace;
    font-variant-numeric: tabular-nums;
    font-variant-ligatures: none;
    letter-spacing: -0.04em;
    text-shadow: var(--glow);
  }
  @media (prefers-reduced-motion: reduce) {
    .loading-intro {
      transition: none;
    }
  }
</style>
