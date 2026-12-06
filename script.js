(() => {
  const TRANSLATIONS = {
    es: {
      skip: "Saltar al contenido principal",
      banner_text:
        "Sitio en construcción — Migrado desde el archivo anterior; añadiendo casos de estudio y demos progresivamente.",
      banner_archive: "Ver rama anterior ↗",
      nav_projects: "Proyectos",
      nav_about: "Sobre mí",
      nav_contact: "Contacto",
      hero_wip: "Portafolio en construcción · v0.1",
      hero_location: "Lima, Perú · UNI",
      hero_role: "Full-Stack Developer & AI Builder",
      hero_lead:
        "Construyo aplicaciones web, automatizaciones con inteligencia artificial y herramientas de escritorio rápidas y útiles. Actualmente estoy renovando este espacio para documentar mis proyectos y experimentos.",
      cta_projects: "Explorar proyectos",
      cta_contact: "Contacto",
      card_status_label: "ESTADO ACTUAL",
      status_focus_k: "Enfoque",
      status_focus_v: "Full-Stack Web & IA Aplicada",
      status_site_k: "Portafolio",
      status_site_v: "En construcción activa",
      status_uni_k: "Estudios",
      projects_kicker: "01 / TRABAJO SELECCIONADO",
      projects_title: "Proyectos",
      projects_subtitle:
        "Una selección inicial de herramientas, bots y sistemas reales en los que he trabajado. Más detalles en camino.",
      p1_cat: "IA Local & Desktop",
      p1_badge: "App Portable",
      p1_desc:
        "Aplicación de escritorio minimalista para Windows que limpia grabaciones de voz eliminando silencios y tomas falsas automáticamente usando Whisper en local.",
      p2_cat: "Automatización & VLM",
      p2_title: "Chatbot de Tesorería",
      p2_desc:
        "Bot de Telegram que procesa fotos de recibos con modelos visuales (Groq / DeepSeek), registra movimientos en Excel vía Microsoft Graph y genera comprobantes PDF locales.",
      p3_cat: "Sistemas & Gráficos",
      p3_desc:
        "Fondo animado nativo para Windows 10/11 en C y Direct3D 11 + HLSL que renderiza un agujero negro en ASCII monocromático a 12 FPS con consumo mínimo (~3.87 MB RAM).",
      p4_cat: "Full-Stack & Arquitectura",
      p4_desc:
        "Plataforma web colaborativa para la FIIS-UNI diseñada bajo una arquitectura de monolito modular, reglas de negocio documentadas y decisiones arquitectónicas (ADRs).",
      p5_cat: "Frontend & Prototipo",
      p5_desc:
        "Prototipo de aplicación web moderna construida con React y Vite orientada a validar flujos rápidos de producto.",
      p6_cat: "Próximamente",
      p6_badge: "En progreso",
      p6_title: "Hackathones & Casos de Estudio",
      p6_desc:
        "Estoy recopilando demos interactivos, capturas y aprendizajes de hackathones y nuevos proyectos web para publicarlos aquí pronto.",
      p6_tag1: "En construcción",
      about_kicker: "02 / PERFIL",
      about_title: "Sobre mí",
      about_p1:
        "Soy Tom Jordan Pérez López, estudiante en la Universidad Nacional de Ingeniería (UNI) en Lima, Perú. Me interesa el punto donde el desarrollo web full-stack se encuentra con la inteligencia artificial aplicada y el software eficiente.",
      about_p2:
        "Disfruto pasar de una idea o problema cotidiano a una herramienta funcional —ya sea un bot conectado a APIs empresariales, una app local con modelos de voz o un renderizado nativo en C y shaders.",
      stack_title: "Stack & Herramientas",
      stack_web: "Web & Frontend",
      stack_ai: "Backend & IA",
      stack_sys: "Sistemas & Flujo",
      contact_kicker: "03 / CONTACTO",
      contact_title: "¿Conversamos?",
      contact_desc:
        "Abierto a colaborar en proyectos, hackathones y oportunidades en desarrollo full-stack o inteligencia artificial.",
      copy_email: "Copiar correo",
      copied_email: "¡Copiado!",
      footer_copy: "© 2026 Tom Jordan Pérez López · Sitio en construcción",
      footer_archive: "Archivo anterior (rama cachimbo) ↗"
    },
    en: {
      skip: "Skip to main content",
      banner_text:
        "Site under construction — Migrated from the previous archive; adding case studies and live demos progressively.",
      banner_archive: "View previous branch ↗",
      nav_projects: "Projects",
      nav_about: "About",
      nav_contact: "Contact",
      hero_wip: "Portfolio under construction · v0.1",
      hero_location: "Lima, Peru · UNI",
      hero_role: "Full-Stack Developer & AI Builder",
      hero_lead:
        "I build web applications, applied AI automations, and fast, practical desktop tools. I am currently rebuilding this space to document my projects and experiments.",
      cta_projects: "Explore projects",
      cta_contact: "Contact",
      card_status_label: "CURRENT STATUS",
      status_focus_k: "Focus",
      status_focus_v: "Full-Stack Web & Applied AI",
      status_site_k: "Portfolio",
      status_site_v: "Actively under construction",
      status_uni_k: "Education",
      projects_kicker: "01 / SELECTED WORK",
      projects_title: "Projects",
      projects_subtitle:
        "An initial selection of tools, bots, and real systems I have worked on. More case studies coming soon.",
      p1_cat: "Local AI & Desktop",
      p1_badge: "Portable App",
      p1_desc:
        "Minimalist Windows desktop app that cleans voice recordings by removing silences and false takes automatically using local Whisper inference.",
      p2_cat: "Automation & VLM",
      p2_title: "Treasury Chatbot",
      p2_desc:
        "Telegram bot that parses receipt photos with Vision-Language Models (Groq / DeepSeek), logs entries into SharePoint Excel via Microsoft Graph, and generates local PDF receipts.",
      p3_cat: "Systems & Graphics",
      p3_desc:
        "Native Windows 10/11 animated wallpaper in C and Direct3D 11 + HLSL rendering a monochrome ASCII black hole at 12 FPS with minimal footprint (~3.87 MB RAM).",
      p4_cat: "Full-Stack & Architecture",
      p4_desc:
        "Collaborative web platform for FIIS-UNI designed with a modular monolith architecture, documented business rules, and Architecture Decision Records (ADRs).",
      p5_cat: "Frontend & Prototype",
      p5_desc:
        "Modern web application prototype built with React and Vite to validate rapid product workflows.",
      p6_cat: "Coming soon",
      p6_badge: "In progress",
      p6_title: "Hackathons & Case Studies",
      p6_desc:
        "I am putting together interactive demos, screenshots, and write-ups from hackathons and upcoming web projects to publish here soon.",
      p6_tag1: "Under construction",
      about_kicker: "02 / PROFILE",
      about_title: "About",
      about_p1:
        "I'm Tom Jordan Pérez López, a student at Universidad Nacional de Ingeniería (UNI) in Lima, Peru. I care about the intersection of full-stack web engineering, applied AI, and efficient software.",
      about_p2:
        "I enjoy turning everyday problems into working tools — whether that's a bot integrated with enterprise APIs, a local speech-processing desktop app, or native C and shader rendering.",
      stack_title: "Stack & Tools",
      stack_web: "Web & Frontend",
      stack_ai: "Backend & AI",
      stack_sys: "Systems & Workflow",
      contact_kicker: "03 / CONTACT",
      contact_title: "Let's talk",
      contact_desc:
        "Open to collaborating on projects, hackathons, and opportunities in full-stack development or applied AI.",
      copy_email: "Copy email",
      copied_email: "Copied!",
      footer_copy: "© 2026 Tom Jordan Pérez López · Site under construction",
      footer_archive: "Previous archive (cachimbo branch) ↗"
    }
  };

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const langButtons = document.querySelectorAll(".lang-btn");
  const copyBtn = document.getElementById("copy-email");

  function getInitialTheme() {
    const saved = localStorage.getItem("tj-theme");
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("tj-theme", theme);
  }

  function getInitialLang() {
    const saved = localStorage.getItem("tj-lang");
    if (saved === "es" || saved === "en") return saved;
    return navigator.language && navigator.language.toLowerCase().startsWith("en") ? "en" : "es";
  }

  function applyLang(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
    root.setAttribute("lang", lang);
    localStorage.setItem("tj-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  applyTheme(getInitialTheme());
  applyLang(getInitialLang());

  themeToggle?.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    applyTheme(current === "dark" ? "light" : "dark");
  });

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang) applyLang(lang);
    });
  });

  copyBtn?.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-email") || "";
    const lang = root.getAttribute("lang") === "en" ? "en" : "es";
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = TRANSLATIONS[lang].copied_email;
      setTimeout(() => {
        const currentLang = root.getAttribute("lang") === "en" ? "en" : "es";
        copyBtn.textContent = TRANSLATIONS[currentLang].copy_email;
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
})();
