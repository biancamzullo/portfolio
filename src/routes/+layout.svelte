<script lang="ts">
  import { onMount, setContext } from "svelte";
  import {
    LOADING_CONTEXT,
    type IsIntroLoading,
  } from "#lib/loading-context.ts";
  import LoadingIntro from "#lib/LoadingIntro.svelte";
  import siteFont from "#lib/assets/fonts/FiraCode-Dotted-Variable.ttf?url";
  import "../app.css";
  import "../atmosphere.css";
  let { children } = $props();
  let loading = $state(true);
  let revealed = $state(false);
  let mounted = $state(false);
  setContext<IsIntroLoading>(LOADING_CONTEXT, () => loading);
  onMount(() => {
    mounted = true;
  });
</script>

<svelte:head>
  <link
    rel="preload"
    href={siteFont}
    as="font"
    type="font/ttf"
    crossorigin="anonymous"
  />
</svelte:head>

{#if loading}
  <LoadingIntro
    onreveal={() => (revealed = true)}
    oncomplete={() => (loading = false)}
  />
{/if}
<div
  class="portfolio-shell"
  class:is-pending={!revealed}
  inert={mounted && loading}
  aria-busy={mounted && loading}
>
  {@render children()}
</div>

<style>
  :global(html.intro-loading) {
    overflow: hidden;
  }
  .portfolio-shell {
    opacity: 1;
    transition: opacity 420ms ease;
  }
  .portfolio-shell.is-pending {
    opacity: 0;
    visibility: hidden;
  }
  .portfolio-shell.is-pending :global(.signal-letter) {
    animation-play-state: paused;
  }
  @media (prefers-reduced-motion: reduce) {
    .portfolio-shell {
      transition: none;
    }
  }
</style>
