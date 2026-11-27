<script lang="ts">
  import { locale, translate } from "#lib/i18n.ts";
  const t = $derived.by(() => {
    const language = $locale;
    return (text: string) => translate(text, language);
  });
  import { onMount, tick } from "svelte";
  import RotatingRole from "#lib/RotatingRole.svelte";
  import ProjectArt from "#lib/ProjectArt.svelte";
  import SignalText from "#lib/SignalText.svelte";
  import ParticleField from "#lib/ParticleField.svelte";
  import ScrollFlow from "#lib/ScrollFlow.svelte";
  import MathematicalField from "#lib/MathematicalField.svelte";
  import {
    profile,
    projects,
    skillGroups,
    interests,
    type Project,
  } from "#lib/content.ts";

  let menuOpen = $state(false);
  let paused = $state(false);
  $effect(() => {
    document.documentElement.classList.toggle("motion-paused", paused);
    return () => document.documentElement.classList.remove("motion-paused");
  });
  let activeSkill = $state("All");
  let selectedProject = $state<Project | null>(null);
  let modal: HTMLDialogElement;
  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout>;
  const visibleSkills = $derived(
    activeSkill === "All"
      ? [...new Set(skillGroups.slice(1).flatMap((group) => group.skills))]
      : (skillGroups.find((group) => group.name === activeSkill)?.skills ?? []),
  );

  onMount(() => {
    try {
      if (localStorage.getItem("bianca-language") === "es") locale.set("es");
    } catch {
      /* Language switching remains available without storage. */
    }
    const unsubscribe = locale.subscribe((language) => {
      document.documentElement.lang = language;
      try {
        localStorage.setItem("bianca-language", language);
      } catch {}
    });
    return () => {
      clearTimeout(copyTimer);
      unsubscribe();
    };
  });

  function reveal(node: HTMLElement) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("revealed");
          observer.unobserve(node);
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(node);
    return {
      destroy() {
        observer.disconnect();
      },
    };
  }

  async function openProject(project: Project) {
    selectedProject = project;
    await tick();
    modal.showModal();
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      copied = true;
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copied = false;
      }, 2500);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }
</script>

<svelte:head>
  <title>{t("Bianca Zullo — Developer, Machine Learning & Data Science")}</title
  >
  <meta
    name="description"
    content={t(
      "Bianca Zullo builds software grounded in mathematics, algorithmic efficiency, machine learning, and data engineering. Explore projects, experience, and ways to connect.",
    )}
  />
  <meta
    property="og:title"
    content={t("Bianca Zullo — Software, Mathematics & AI")}
  />
  <meta
    property="og:description"
    content={t(
      "Software development, machine learning, and data engineering through a mathematical lens. Projects and experience by Bianca Zullo.",
    )}
  />
  <meta property="og:type" content="website" />
</svelte:head>

<a href="#main" class="skip-link">{t("Skip to content")}</a>

<header class="site-header">
  <a class="brand" href="#top" aria-label={t("Bianca Zullo, back to top")}>
    <span class="code-logo"><SignalText text="</bianca>" glow /></span>
  </a>
  <nav class:open={menuOpen} aria-label={t("Main navigation")}>
    <a
      href="#contact"
      class="nav-contact"
      aria-label={t("/contact")}
      onclick={() => (menuOpen = false)}
    >
      <SignalText text={t("/contact")} glow /><span
        class="tiny-plus"
        aria-hidden="true"
      >
        +
      </span>
    </a>
    {#each ["About", "Stack", "Projects", "Education", "Experience"] as section}
      <a
        href="#{section.toLowerCase()}"
        aria-label={t(`/${section.toLowerCase()}`)}
        onclick={() => (menuOpen = false)}
      >
        <SignalText text={t(`/${section.toLowerCase()}`)} glow />
      </a>
    {/each}
  </nav>
  <div class="header-controls">
    <a
      class="mobile-contact"
      href="#contact"
      aria-label={t("/contact")}
      onclick={() => (menuOpen = false)}
    >
      <SignalText text={t("/contact")} glow />
    </a>
    <button
      class="menu-button icon-button"
      onclick={() => (menuOpen = !menuOpen)}
      aria-label={menuOpen ? t("Close menu") : t("Open menu")}
      aria-expanded={menuOpen}
    >
      <span class:cross={menuOpen}></span><span class:cross={menuOpen}></span>
    </button>
  </div>
</header>
<div class="language-row section-wrap">
  <button
    class="language-button"
    onclick={() => locale.set($locale === "en" ? "es" : "en")}
    lang={$locale === "en" ? "es" : "en"}
    aria-label={$locale === "en"
      ? "Traducir todo el sitio al español"
      : "Translate the entire site to English"}
  >
    [{$locale === "en" ? "traducir al español" : "translate to English"}]
  </button>
</div>

<main id="main" class:motion-paused={paused}>
  <section class="hero section-wrap" id="top" aria-labelledby="hero-title">
    <div class="hero-art"><ParticleField {paused} variant="knot" /></div>
    <div class="hero-copy">
      <p class="eyebrow intro-meta">
        <span class="small-cross" aria-hidden="true">+</span>
        {t("Hi, I’m Bianca")}
      </p>
      <h1
        id="hero-title"
        class="role-title"
        aria-label={t(
          "Full-Stack Developer · Machine Learning & AI · Data Science & Engineering · Cybersecurity",
        )}
      >
        <RotatingRole {paused} />
      </h1>
      <p class="hero-description">
        {t(
          "I build software with mathematical rigor—from algorithm design and time complexity to the way systems scale—turning complex problems into meaningful, real-world solutions.",
        )}
      </p>
      <div class="hero-actions">
        <a class="button button-solid" href="#contact">
          <SignalText text={t("/get in touch")} glow />
          <span class="button-dot" aria-hidden="true"></span>
        </a>
      </div>
    </div>
    <div class="hero-bottom">
      <span class="location">
        <span class="location-dot" aria-hidden="true"></span> Caracas, Venezuela
        <span class="location-extra">
          <span class="separator">/</span>
          {t("Thinking globally")}
        </span>
      </span>
      <a class="scroll-cue" href="#about">
        {t("Scroll to discover")}
        <span class="scroll-line" aria-hidden="true"></span>
      </a>
      <button
        class="motion-button"
        onclick={() => (paused = !paused)}
        aria-pressed={paused}
        aria-label={paused ? t("Play animations") : t("Pause animations")}
      >
        <span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span>
        {t("Motion")}
        {paused ? t("off") : t("on")}
      </button>
    </div>
  </section>

  <section
    id="about"
    class="about section-wrap section-block"
    aria-labelledby="about-title"
  >
    <div class="section-heading" use:reveal>
      <p class="section-path"><SignalText text={t("/about")} glow /></p>
      <span class="divider-line" aria-hidden="true"></span><span
        class="section-caption"
      >
        {t("A little about me")}
      </span>
      <span class="section-marker" aria-hidden="true">+</span>
    </div>
    <div class="about-grid" use:reveal>
      <div class="about-lead">
        <h2 id="about-title">
          <SignalText text={t("A mathematical mind.")} glow /><br /><span
            class="secondary-text"
          >
            <SignalText text={t("An engineering mindset.")} glow />
          </span>
        </h2>
        <div class="about-art">
          <ParticleField variant="wave" {paused} fitSection />
        </div>
      </div>
      <div class="about-text">
        <p>
          {t(
            "I’m a pure mathematics and production engineering student with a solid foundation in algorithms, data structures, and mathematical reasoning.",
          )}
        </p>
        <p>
          {t(
            "I bring that foundation to software development, machine learning, and data engineering. I like understanding why an approach works, how it scales, and how to turn it into something useful.",
          )}
        </p>
        <div class="about-details">
          <div>
            <span class="detail-label">{t("Based in")}</span><span>
              Caracas, Venezuela
            </span>
          </div>
          <div>
            <span class="detail-label">{t("Languages")}</span><span>
              {t("Spanish · English (both native)")}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section
    id="interests"
    class="interests section-wrap section-block"
    aria-labelledby="interests-title"
  >
    <div class="section-heading" use:reveal>
      <h2 id="interests-title" class="section-path">
        <SignalText text={t("/interests")} glow />
      </h2>
      <span class="divider-line" aria-hidden="true"></span>
      <span class="section-caption">{t("What keeps me curious")}</span>
      <span class="section-marker" aria-hidden="true">+</span>
    </div>
    <ul class="interest-list" use:reveal>
      {#each interests as interest}<li>{t(interest)}</li>{/each}
    </ul>
    <a
      class="button resume-button"
      href={profile.resume}
      target="_blank"
      rel="noreferrer"
    >
      <SignalText text={t("View full résumé")} glow />
      <span aria-hidden="true">+</span>
    </a>
  </section>

  <div class="section-wrap math-interlude"><MathematicalField {paused} /></div>

  <section
    id="stack"
    class="stack section-wrap section-block"
    aria-labelledby="stack-title"
  >
    <div class="section-heading" use:reveal>
      <p class="section-path"><SignalText text={t("/stack")} glow /></p>
      <span class="divider-line" aria-hidden="true"></span><span
        class="section-caption"
      >
        {t("Tools of the trade")}
      </span>
      <span class="section-marker" aria-hidden="true">+</span>
    </div>
    <div class="section-intro" use:reveal>
      <h2 id="stack-title">
        <SignalText text={t("The right tools.")} glow /><br /><SignalText
          text={t("A thoughtful approach.")}
          glow
        />
      </h2>
      <p>
        {t("The technologies I reach for most often—each chosen with purpose.")}
      </p>
    </div>
    <div class="stack-art" aria-hidden="true">
      <ParticleField variant="binary" {paused} />
    </div>
    <div class="skill-filters" aria-label={t("Filter technical skills")}>
      {#each skillGroups as group}<button
          class:active={activeSkill === group.name}
          aria-pressed={activeSkill === group.name}
          onclick={() => (activeSkill = group.name)}
        >
          {t(group.name)}
        </button>{/each}
    </div>
    <div class="skill-list" aria-live="polite" aria-atomic="true">
      {#each visibleSkills as skill}<span class="skill-item">
          <span class="skill-symbol" aria-hidden="true">
            {skill === "Python"
              ? "Py"
              : skill === "TypeScript"
                ? "Ts"
                : skill === "SQL"
                  ? "⊞"
                  : skill === "R"
                    ? "R"
                    : skill === "AWS"
                      ? "aws"
                      : "+"}
          </span>{t(skill)}
        </span>{/each}
    </div>
  </section>

  <section
    id="projects"
    class="work section-wrap section-block"
    aria-labelledby="projects-title"
  >
    <div class="section-heading" use:reveal>
      <p class="section-path"><SignalText text={t("/projects")} glow /></p>
      <span class="divider-line" aria-hidden="true"></span>
      <span class="section-caption">{t("Ideas into systems")}</span>
      <span class="section-marker" aria-hidden="true">+</span>
    </div>
    <div class="section-intro" use:reveal>
      <h2 id="projects-title">
        <SignalText text={t("Built on curiosity.")} glow /><br /><SignalText
          text={t("Backed by mathematics.")}
          glow
        />
      </h2>
      <p>
        {t(
          "From software and interactive tools to machine learning and data pipelines.",
        )}
      </p>
    </div>
    <div class="project-grid">
      {#each projects as project}
        <article class="project" use:reveal>
          <button
            class="project-image-button"
            onclick={() => openProject(project)}
            aria-label={`${t("View project:")} ${project.title}`}
            aria-haspopup="dialog"
          >
            <ProjectArt kind={project.visual} {paused} />
            <span class="project-open">
              {t("Explore project")} <span aria-hidden="true">+</span>
            </span>
          </button>
          <p class="project-category">{t(project.category)}</p>
          <h3 translate="no">
            <button onclick={() => openProject(project)} aria-haspopup="dialog">
              {project.title}
            </button>
          </h3>
          <p class="project-description">{t(project.description)}</p>
          <div class="project-tags">
            {#each project.tags as tag}<span>{tag}</span>{/each}
          </div>
          <a
            class="button project-source"
            href={project.github ?? project.website}
            target="_blank"
            rel="noreferrer"
            aria-label={project.github
              ? `${t("Source code")}: ${project.title}`
              : `${t("Visit website")}: ${project.title}`}
          >
            {project.github ? t("Source code") : t("Visit website")}
            <span aria-hidden="true">{project.github ? "</>" : "+"}</span>
          </a>
        </article>
      {/each}
    </div>
  </section>

  <section
    id="education"
    class="education section-wrap section-block"
    aria-labelledby="education-title"
  >
    <div class="section-heading" use:reveal>
      <h2 id="education-title" class="section-path">
        <SignalText text={t("/education")} glow />
      </h2>
      <span class="divider-line" aria-hidden="true"></span>
      <span class="section-caption">{t("Learning across disciplines")}</span>
      <span class="section-marker" aria-hidden="true">+</span>
    </div>
    <div class="education-grid" use:reveal>
      <div>
        <span class="detail-label">{t("Degree")}</span>
        <h3>{t("Metropolitan University")}</h3>
        <p>{t("Industrial Mathematics & Production Engineering")}</p>
        <span class="entry-date">{t("2022 — Present · UNIMET")}</span>
      </div>
      <div>
        <span class="detail-label">{t("Digital certificates")}</span>
        <h3>{t("Artificial Intelligence")}</h3>
        <p>{t("Introduction to Artificial Intelligence")}</p>
        <span class="entry-date">2025 · IBM SkillsBuild</span>
      </div>
    </div>
    <div class="education-minors" use:reveal>
      <span class="detail-label">{t("Minor certificates")}</span>
      <h3>
        {t("Connecting Disciplines:")}
        <span class="secondary-text">{t("Minor in")}</span>
      </h3>
      <ul class="interest-list minor-list">
        {#each [t("Software Development"), t("Data Protection"), t("Operations Research"), t("Data Science"), t("Blockchain and Distributed Systems"), t("Industrial Plants"), t("Supply Chain Management and Maintenance")] as minor}
          <li>{minor}</li>
        {/each}
      </ul>
      <span class="entry-date">{t("2025 — Present · UNIMET")}</span>
    </div>
  </section>

  <section
    id="experience"
    class="experience section-wrap section-block"
    aria-labelledby="experience-title"
  >
    <div class="section-heading" use:reveal>
      <p class="section-path"><SignalText text={t("/experience")} glow /></p>
      <span class="divider-line" aria-hidden="true"></span><span
        class="section-caption"
      >
        {t("Professional experience")}
      </span>
      <span class="section-marker" aria-hidden="true">+</span>
    </div>
    <div class="experience-grid">
      <div class="experience-lead" use:reveal>
        <h2 id="experience-title">
          <SignalText text={t("Theory meets")} glow /><br /><SignalText
            text={t("the real world.")}
            glow
          />
        </h2>
        <p>
          {t(
            "From building a product end to end to turning data into better decisions.",
          )}
        </p>
        <a
          class="text-link"
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
        >
          {t("The full story, in my résumé")} <span aria-hidden="true">+</span>
        </a>
      </div>
      <div class="experience-art" aria-hidden="true">
        <ParticleField variant="neural" {paused} />
      </div>
      <div class="timeline">
        <article class="timeline-entry" use:reveal>
          <p class="entry-date">{t("Independent contractor")}</p>
          <h3>{t("Sole Developer")}</h3>
          <p class="company">
            <a href="https://vamo.com.ve" target="_blank" rel="noreferrer">
              VAMO
            </a>
          </p>
          <p>
            {t(
              "Sole full-stack developer building VAMO, a fitness and wellness app currently in development for Venezuela. Taking the product from concept to a working web and iOS application using SvelteKit, TypeScript, Python/FastAPI, PostgreSQL, and Capacitor. Built booking, membership, payment review, and real-time messaging systems, plus AI integrations for activity discovery and personalized wellness support. Designed tools for users, providers, and administrators, solving challenges around scheduling conflicts, shared reservations, and access control.",
            )}
          </p>
        </article>
        <article class="timeline-entry" use:reveal>
          <p class="entry-date">{t("Jun 2023 — Apr 2026")}</p>
          <h3>{t("Head of Data Science")}</h3>
          <p class="company">Representaciones Salcos</p>
          <p>
            {t(
              "Executed a commercial data migration preserving 99.99% of records. Used statistical validation and predictive import trends to improve reporting and align merchandise with demand.",
            )}
          </p>
          <span class="entry-outcome">
            {t("15% increase in overall sales revenue")}
          </span>
        </article>
        <article class="timeline-entry" use:reveal>
          <p class="entry-date">{t("Jan 2023 — Jun 2023")}</p>
          <h3>{t("Data Science Trainee")}</h3>
          <p class="company">Cervecería Regional</p>
          <p>
            {t(
              "Analyzed market prices and nationwide logistics, modeling distribution routes to support data-informed business decisions and more efficient supply chains.",
            )}
          </p>
          <span class="entry-outcome">
            {t("12% reduction in delivery transit times")}
          </span>
        </article>
      </div>
    </div>
  </section>

  <section
    id="contact"
    class="contact section-wrap section-block"
    aria-labelledby="contact-title"
  >
    <div class="section-heading" use:reveal>
      <p class="section-path"><SignalText text={t("/contact")} glow /></p>
      <span class="divider-line" aria-hidden="true"></span><span
        class="section-caption"
      >
        {t("Let’s connect")}
      </span>
      <span class="section-marker" aria-hidden="true">+</span>
    </div>
    <div class="contact-content" use:reveal>
      <h2 id="contact-title">
        <SignalText text={t("Let’s work")} glow /><br /><SignalText
          text={t("together.")}
          glow
        />
      </h2>
      <div class="contact-aside">
        <p>
          {t(
            "Have a challenging problem, an interesting opportunity, or a question about my work? I’d love to hear from you.",
          )}
        </p>
        <a class="button button-solid" href={`mailto:${profile.email}`}>
          <SignalText text={t("/get in touch")} glow />
          <span class="button-dot" aria-hidden="true"></span>
        </a>
      </div>
    </div>
    <div class="contact-art"><ParticleField variant="network" {paused} /></div>
    <div class="contact-links">
      <div class="email-contact">
        <a class="contact-detail" href={`mailto:${profile.email}`}>
          <span class="detail-label">{t("Email")}</span><span>
            {profile.email}
          </span>
        </a>
        <button
          class="copy-button"
          onclick={copyEmail}
          aria-label={t("Copy email address")}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.4"
            aria-hidden="true"
          >
            <rect x="8" y="8" width="12" height="12" rx="2" /><path
              d="M16 8V4H4v12h4"
            />
          </svg>
          <span aria-live="polite">{copied ? t("Copied") : t("Copy")}</span>
        </button>
      </div>
      <a
        class="contact-detail"
        href={profile.whatsapp}
        target="_blank"
        rel="noreferrer"
      >
        <span class="detail-label">WhatsApp</span><span>{profile.phone}</span>
      </a>
      <div class="contact-socials">
        <a
          class="social-link"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub 1 — biancamzullo"
        >
          GitHub 1
        </a>
        <a
          class="social-link"
          href={profile.githubSecondary}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub 2 — biancazullo"
        >
          GitHub 2
        </a>
        <a
          class="social-link"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </section>
</main>

<ScrollFlow {paused} />

<footer class="footer section-wrap">
  <p class="footer-credit">
    {t("Made with")}
    <svg
      class="heart-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.4"
      role="img"
      aria-label={t("love")}
    >
      <path
        d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"
      />
    </svg>
    {t("and")}
    <span class="redbull-icon" role="img" aria-label={t("Drink can")}></span>
    {t("by Bianca")}
  </p>
  <div class="footer-links">
    <a href={profile.github} target="_blank" rel="noreferrer">GitHub 1</a><span
      aria-hidden="true"
    >
      ·
    </span>
    <a href={profile.githubSecondary} target="_blank" rel="noreferrer">
      GitHub 2
    </a><span aria-hidden="true">·</span>
    <a href="#top">{t("Scroll to top")}</a>
  </div>
  <p class="footer-copyright">
    © {new Date().getFullYear()} · {t("All rights reserved")}
  </p>
</footer>

<dialog
  bind:this={modal}
  class="project-dialog"
  onclose={() => (selectedProject = null)}
  aria-labelledby="dialog-title"
>
  {#if selectedProject}
    <div class="dialog-top">
      <p class="eyebrow">{t("Project notes")}</p>
      <button
        class="icon-button dialog-close"
        onclick={() => modal.close()}
        aria-label={t("Close project details")}
      >
        ×
      </button>
    </div>
    <p class="project-category">{t(selectedProject.category)}</p>
    <h2 id="dialog-title" translate="no">{selectedProject.title}</h2>
    <p class="dialog-description">{t(selectedProject.description)}</p>
    <ProjectArt kind={selectedProject.visual} {paused} />
    <h3>{t("The approach")}</h3>
    <p>{t(selectedProject.approach)}</p>
    <h3>
      {selectedProject.website ? t("Current progress") : t("The outcome")}
    </h3>
    <p>{t(selectedProject.result)}</p>
    <div class="project-tags">
      {#each selectedProject.tags as tag}<span>{tag}</span>{/each}
    </div>
    <a
      class="button button-solid"
      href={selectedProject.github ?? selectedProject.website}
      target="_blank"
      rel="noreferrer"
    >
      {selectedProject.github ? t("Explore the source code") : t("Visit VAMO")}
      <span class="button-dot" aria-hidden="true"></span>
    </a>
  {/if}
</dialog>
