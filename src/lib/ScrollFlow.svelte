<script lang="ts">
  import { onMount } from "svelte";
  import { createScrollFlow } from "#lib/graphics/scroll-flow.ts";
  let { paused = false }: { paused?: boolean } = $props();
  let canvas = $state<HTMLCanvasElement>();
  let scene = $state<ReturnType<typeof createScrollFlow>>();
  onMount(() => {
    if (!canvas) return;
    scene = createScrollFlow(canvas, () => paused);
    return () => scene?.destroy();
  });
  $effect(() => {
    void paused;
    scene?.redraw();
  });
</script>

<div class="scroll-flow" aria-hidden="true">
  <canvas bind:this={canvas} data-scroll-flow="organic-transitions"></canvas>
</div>
