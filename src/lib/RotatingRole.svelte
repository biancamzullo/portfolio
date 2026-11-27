<script lang="ts">
  import { locale } from "#lib/i18n.ts";
  import { onMount } from "svelte";
  import SignalText from "#lib/SignalText.svelte";
  let { paused = false }: { paused?: boolean } = $props();
  let element: HTMLSpanElement;
  let index = $state(0);
  const roles = $derived(
    $locale === "es"
      ? [
          ["Desarrolladora", "Full-Stack"],
          ["Aprendizaje", "automático e IA"],
          ["Ciencia de datos", "e ingeniería"],
          ["Ciberseguridad"],
        ]
      : [
          ["Full-Stack", "Developer"],
          ["Machine Learning", "& AI"],
          ["Data Science", "& Engineering"],
          ["Cybersecurity"],
        ],
  );
  onMount(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(element);
    const timer = setInterval(() => {
      if (!paused && !motion.matches && visible && !document.hidden)
        index = (index + 1) % roles.length;
    }, 5000);
    return () => {
      clearInterval(timer);
      observer.disconnect();
    };
  });
</script>

<span class="rotating-role" bind:this={element} aria-hidden="true">
  {#key `${$locale}-${index}`}
    {#each roles[index] as line}
      <span class="title-line"><SignalText text={line} glow /></span>
    {/each}
  {/key}
</span>
