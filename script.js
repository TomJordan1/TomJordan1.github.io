(() => {
  const T = {
    es: {
      wip: "En construcción",
      role: "Full-Stack Developer & AI Builder · UNI, Lima",
      bio_html:
        'Construyo aplicaciones web, herramientas con IA aplicada y software nativo. Este portafolio está en construcción; el sitio anterior sigue disponible en la <a href="https://github.com/TomJordan1/TomJordan1.github.io/tree/cachimbo" target="_blank" rel="noopener noreferrer">rama cachimbo</a>.',
      projects_heading: "Proyectos",
      p1: "App de escritorio portable para Windows que limpia silencios y tomas falsas en grabaciones de voz con IA local.",
      p2: "Bot de Telegram que extrae datos de recibos con modelos visuales, registra en SharePoint Excel y genera PDFs locales.",
      p3: "Fondo animado nativo para Windows que renderiza un agujero negro en ASCII monocromático a 12 FPS (~3.87 MB RAM).",
      p4: "Plataforma web colaborativa para FIIS-UNI con arquitectura modular y decisiones documentadas (ADRs).",
      p5: "Prototipo web para validación rápida de flujos de producto."
    },
    en: {
      wip: "Under construction",
      role: "Full-Stack Developer & AI Builder · UNI, Lima",
      bio_html:
        'I build web apps, applied AI tools, and native software. This portfolio is under construction; the previous site is archived in the <a href="https://github.com/TomJordan1/TomJordan1.github.io/tree/cachimbo" target="_blank" rel="noopener noreferrer">cachimbo branch</a>.',
      projects_heading: "Projects",
      p1: "Portable Windows desktop app that removes silences and false takes from voice recordings using local AI.",
      p2: "Telegram bot that parses receipts with vision models, logs entries to SharePoint Excel, and generates local PDFs.",
      p3: "Native Windows animated wallpaper rendering a monochrome ASCII black hole at 12 FPS (~3.87 MB RAM).",
      p4: "Collaborative web platform for FIIS-UNI with a modular architecture and Architecture Decision Records (ADRs).",
      p5: "Web prototype for rapid product workflow validation."
    }
  };

  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const langBtn = document.getElementById("lang-toggle");
  const bioEl = document.querySelector(".bio");

  let theme = localStorage.getItem("tj-theme");
  if (theme !== "light" && theme !== "dark") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  root.dataset.theme = theme;

  let lang = localStorage.getItem("tj-lang");
  if (lang !== "es" && lang !== "en") {
    lang = navigator.language?.toLowerCase().startsWith("en") ? "en" : "es";
  }

  function renderLang(next) {
    lang = next;
    root.lang = lang;
    localStorage.setItem("tj-lang", lang);
    const dict = T[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    if (bioEl) bioEl.innerHTML = dict.bio_html;
    if (langBtn) langBtn.textContent = lang === "es" ? "EN" : "ES";
  }

  renderLang(lang);

  themeBtn?.addEventListener("click", () => {
    theme = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = theme;
    localStorage.setItem("tj-theme", theme);
  });

  langBtn?.addEventListener("click", () => {
    renderLang(lang === "es" ? "en" : "es");
  });
})();
