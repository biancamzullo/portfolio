<script lang="ts">
  import { getContext, onMount, untrack } from "svelte";
  import {
    LOADING_CONTEXT,
    type IsIntroLoading,
  } from "#lib/loading-context.ts";
  const isIntroLoading =
    getContext<IsIntroLoading>(LOADING_CONTEXT) ?? (() => false);
  let { text, glow = false }: { text: string; glow?: boolean } = $props();
  let element: HTMLSpanElement;
  let display = $state<string | null>(null);
  let ready = $state(false);
  let visible = $state(false);
  let settled = $state(false);
  let entered = $state(false);
  let startAnimation = $state<() => void>();
  $effect(() => {
    const start = startAnimation;
    if (entered && !isIntroLoading()) untrack(() => start?.());
  });
  $effect(() => {
    // A language change must update the settled visual text as well as its label.
    const current = text;
    if (ready) display = current;
  });
  onMount(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    const alphabet = "01/<>_+*{}";
    const settle = () => {
      clearInterval(timer);
      display = text;
      visible = true;
      settled = true;
    };
    const animate = () => {
      if (motion.matches || element.closest(".motion-paused")) {
        settle();
        return;
      }
      clearInterval(timer);
      visible = true;
      settled = false;
      const start = performance.now();
      timer = setInterval(() => {
        const elapsed = performance.now() - start;
        if (
          elapsed >= 690 ||
          document.hidden ||
          element.closest(".motion-paused")
        ) {
          settle();
          return;
        }
        const resolved = (elapsed / 630) * (text.length + 5) - 3;
        display = [...text]
          .map((letter, i) =>
            letter === " "
              ? " "
              : i < resolved
                ? letter
                : alphabet[Math.floor(Math.random() * alphabet.length)],
          )
          .join("");
      }, 30);
    };
    startAnimation = animate;
    ready = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entered = true;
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
  class:is-settled={settled}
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
