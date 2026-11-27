<script lang="ts">
  import { locale, translate } from "#lib/i18n.ts";
  const t = $derived.by(() => {
    const language = $locale;
    return (text: string) => translate(text, language);
  });
  import ParticleField from "#lib/ParticleField.svelte";
  import type { ParticleVariant } from "#lib/graphics/particle-scene.ts";
  let { kind, paused = false }: { kind: string; paused?: boolean } = $props();
  const artwork: Record<string, { variant: ParticleVariant; label: string }> = {
    fraud: { variant: "mobius", label: "EVOLVING DECISION BOUNDARIES" },
    cloud: { variant: "network", label: "SIGNAL / ANOMALY" },
    privacy: { variant: "filaments", label: "PROTECTED BY DESIGN" },
    grid: { variant: "wave", label: "WEATHER / DEMAND / FORECAST" },
    app: { variant: "filaments", label: "PLACES / PEOPLE / CONNECTIONS" },
    analysis: { variant: "network", label: "DEFINITIONS / DEPENDENCIES" },
    game: { variant: "knot", label: "LOGIC / SEARCH / DISCOVERY" },
    wellness: { variant: "wave", label: "DISCOVER / MOVE / CONNECT" },
  };
  const scene = $derived(artwork[kind] ?? artwork.privacy);
</script>

<div class="project-art {kind}" aria-hidden="true">
  <ParticleField variant={scene.variant} {paused} />
  <span class="art-label">
    {t(scene.label)}
  </span>
</div>
