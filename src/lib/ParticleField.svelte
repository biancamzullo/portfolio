<script lang="ts">
  import { getContext, onMount, untrack } from "svelte";
  import { scheduleSceneStartup } from "#lib/graphics/scene-startup.ts";
  import {
    LOADING_CONTEXT,
    type IsIntroLoading,
  } from "#lib/loading-context.ts";
  const isIntroLoading =
    getContext<IsIntroLoading>(LOADING_CONTEXT) ?? (() => false);
  import {
    createParticleScene,
    type ParticleVariant,
  } from "#lib/graphics/particle-scene.ts";
  let {
    paused = false,
    variant = "knot",
    fitSection = false,
  }: {
    paused?: boolean;
    variant?: ParticleVariant;
    fitSection?: boolean;
  } = $props();
  let canvas = $state<HTMLCanvasElement>();
  let unavailable = $state(false);
  let scene = $state<ReturnType<typeof createParticleScene>>();
  let nearViewport = $state(false);
  onMount(() => {
    if (!canvas) return;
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
    if (!canvas || isIntroLoading() || !nearViewport) return;
    const target = canvas;
    let instance: ReturnType<typeof createParticleScene>;
    const cancel = scheduleSceneStartup(() => {
      instance = untrack(() =>
        createParticleScene(
          target,
          () => variant,
          () => paused,
        ),
      );
      scene = instance;
      unavailable = !instance;
    });
    return () => {
      cancel();
      instance?.destroy();
    };
  });
  $effect(() => {
    void variant;
    void paused;
    scene?.redraw();
  });
</script>

{#if unavailable}
  <svg
    class="particle-fallback"
    viewBox="0 0 600 400"
    fill="none"
    aria-hidden="true"
  >
    {#each Array.from({ length: 55 }) as _, i}
      <ellipse
        cx="300"
        cy="200"
        rx={110 + i * 1.5}
        ry={25 + i * 1.2}
        transform={`rotate(${i * 3} 300 200)`}
      />
    {/each}
  </svg>
{:else}
  <canvas
    bind:this={canvas}
    aria-hidden="true"
    data-particle-variant={variant}
    data-fill-section={fitSection || undefined}
  ></canvas>
{/if}

<style>
  canvas,
  svg {
    width: 100%;
    height: 100%;
    display: block;
  }
  .particle-fallback {
    stroke: currentColor;
    stroke-width: 0.55;
    opacity: 0.55;
  }
</style>
