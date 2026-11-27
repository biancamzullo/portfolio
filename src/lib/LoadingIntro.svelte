<script lang="ts">
  import { onMount } from "svelte";
  import { locale, translate } from "#lib/i18n.ts";

  let {
    onreveal,
    oncomplete,
  }: { onreveal: () => void; oncomplete: () => void } = $props();
  let progress = $state(0);
  let exiting = $state(false);
  const count = $derived(Math.floor(progress).toString().padStart(2, "0"));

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
      progress = Math.min(ready ? 100 : 92, 100 * (1 - (1 - elapsed) ** 2));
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

<div class="loading-intro" class:exiting role="status">
  <span class="sr-only">{translate("Loading portfolio", $locale)}</span>
  <div class="loading-dial" aria-hidden="true">
    <svg viewBox="0 0 200 200" fill="none">
      <circle class="loading-track" cx="100" cy="100" r="86" />
      <circle
        class="loading-progress"
        cx="100"
        cy="100"
        r="86"
        pathLength="100"
        stroke-dasharray="100"
        stroke-dashoffset={100 - progress}
        transform="rotate(-90 100 100)"
      />
    </svg>
    <span class="loading-count">/{count}</span>
  </div>
</div>

<style>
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
    width: clamp(170px, 18vw, 230px);
    aspect-ratio: 1;
    display: grid;
    place-items: center;
  }
  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  circle {
    stroke: currentColor;
    stroke-width: 0.7;
  }
  .loading-track {
    opacity: 0.1;
  }
  .loading-progress {
    stroke-linecap: round;
    filter: drop-shadow(0 0 3px rgba(190, 225, 250, 0.55));
  }
  .loading-count {
    font: 400 clamp(26px, 2.8vw, 36px)/1 var(--mono);
    font-variant-numeric: tabular-nums;
    letter-spacing: -0.065em;
    text-shadow: var(--glow);
  }
  @media (prefers-reduced-motion: reduce) {
    .loading-intro {
      transition: none;
    }
  }
</style>
