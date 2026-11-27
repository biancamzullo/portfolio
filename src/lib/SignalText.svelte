<script lang="ts">
  import { onMount } from "svelte";
  let { text, glow = false }: { text: string; glow?: boolean } = $props();
  let element: HTMLSpanElement;
  let display = $state<string | null>(null);
  let ready = $state(false);
  let visible = $state(false);
  $effect(() => {
    // A language change must update the settled visual text as well as its label.
    const current = text;
    if (ready) display = current;
  });
  onMount(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    let started = false;
    const alphabet = "01/<>_+*{}";
    const settle = () => {
      clearInterval(timer);
      display = text;
      visible = true;
    };
    const animate = () => {
      if (motion.matches || element.closest(".motion-paused")) {
        settle();
        return;
      }
      clearInterval(timer);
      visible = true;
      let frame = 0;
      timer = setInterval(() => {
        if (element.closest(".motion-paused")) {
          settle();
          return;
        }
        frame++;
        const resolved = (frame / 21) * (text.length + 5) - 3;
        display = [...text]
          .map((letter, i) =>
            letter === " "
              ? " "
              : i < resolved
                ? letter
                : alphabet[Math.floor(Math.random() * alphabet.length)],
          )
          .join("");
        if (frame >= 23) settle();
      }, 30);
    };
    ready = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          animate();
          observer.unobserve(element);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(element);
    const target = element.closest("a,button");
    target?.addEventListener("pointerenter", animate);
    target?.addEventListener("focus", animate);
    motion.addEventListener("change", settle);
    return () => {
      observer.disconnect();
      clearInterval(timer);
      target?.removeEventListener("pointerenter", animate);
      target?.removeEventListener("focus", animate);
      motion.removeEventListener("change", settle);
    };
  });
</script>

<span
  bind:this={element}
  class="signal-text"
  class:signal-glow={glow}
  class:is-visible={visible}
  data-ready={ready}
>
  <span class="sr-only">{text}</span><span
    aria-hidden="true"
    class="signal-visual"
  >
    {#each [...text] as character, i}<span
        class="signal-letter"
        style={`--char-delay:${i * 24}ms`}
      >
        {character === " " ? "\u00A0" : (display ?? text)[i]}
      </span>{/each}
  </span>
</span>
