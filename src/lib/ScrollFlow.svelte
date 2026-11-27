<script lang="ts">
  import { getContext, untrack } from "svelte";
  import {
    LOADING_CONTEXT,
    type IsIntroLoading,
  } from "#lib/loading-context.ts";
  const isIntroLoading =
    getContext<IsIntroLoading>(LOADING_CONTEXT) ?? (() => false);
  import { createScrollFlow } from "#lib/graphics/scroll-flow.ts";
  let { paused = false }: { paused?: boolean } = $props();
  let canvas = $state<HTMLCanvasElement>();
  let scene = $state<ReturnType<typeof createScrollFlow>>();
  $effect(() => {
    if (!canvas || isIntroLoading()) return;
    const target = canvas;
    const instance = untrack(() => createScrollFlow(target, () => paused));
    scene = instance;
    return () => instance?.destroy();
  });
  $effect(() => {
    void paused;
    scene?.redraw();
  });
</script>

<div class="scroll-flow" aria-hidden="true">
  <canvas bind:this={canvas} data-scroll-flow="organic-transitions"></canvas>
</div>
