/* =========================================================
   PORTFOLIO — lógica principal
   - Cambio de idioma ES/EN (persistente)
   - Menú móvil accesible
   - Animaciones al hacer scroll
   - Navegación activa según la sección visible
   ========================================================= */

const translations = {
  es: {
    "meta.title": "Emmanuel Valderrama — Desarrollador Web Junior",
    "meta.description": "Portafolio de Emmanuel Valderrama, desarrollador web junior. Proyectos reales en GitHub, certificados de Platzi y contacto.",

    "site.name": "Emmanuel Valderrama",
    "site.logo": "Emmanuel",

    "nav.aria": "Navegación principal",
    "nav.skip": "Saltar al contenido",
    "nav.about": "Sobre mí",
    "nav.projects": "Proyectos",
    "nav.routes": "Rutas",
    "nav.certs": "Certificados",
    "nav.contact": "Contacto",
    "nav.github": "GitHub",
    "nav.menu": "Menú",
    "nav.close": "Cerrar",

    "lang.aria": "Selector de idioma",

    "theme.toggle": "Cambiar tema",
    "theme.toLight": "Cambiar a tema claro",
    "theme.toDark": "Cambiar a tema oscuro",

    "hero.kicker": "Hola, soy",
    "hero.role1": "Desarrollador",
    "hero.desc": "Construyo productos web de principio a fin: interfaces claras, código mantenible y detalles que se sienten bien. Actualmente busco mi primera oportunidad como desarrollador.",
    "hero.ctaProjects": "Ver proyectos",
    "hero.ctaContact": "Hablemos",
    "hero.location": "Remoto · Worldwide",
    "hero.available": "Disponible para proyectos",
    "terminal.status": "open to work",

    "about.title": "Sobre mí",
    "about.intro": "Un poco sobre quién soy, qué hago y hacia dónde voy.",
    "about.lead": "Nunca dejo de aprender y me adapto fácilmente.",
    "about.p1": "Soy un desarrollador siempre en formación. Empecé con Python y vibe coding, y desde entonces no he parado. Me gusta convertir ideas en productos reales y aprender construyendo.",
    "about.p2": "Actualmente complemento mi formación con los cursos de Platzi y proyectos personales. Busco un equipo donde pueda aportar, crecer y seguir escribiendo código con propósito.",
    "about.factsTitle": "En números",
    "about.fact1": "Certificados Platzi",
    "about.fact2": "Proyectos publicados",
    "about.fact3": "Cafés por semana",
    "about.fact4": "Ganas de aprender",

    "projects.title": "Proyectos",
    "projects.intro": "Proyectos reales que estoy construyendo y publicando en GitHub para resolver problemas concretos y seguir aprendiendo.",
    "projects.statusLive": "En vivo",
    "projects.statusRepo": "Publicado",
    "projects.statusWip": "En progreso",
    "projects.p1name": "Mi Benchmark de IA",
    "projects.p1desc": "Benchmark personal de modelos de IA con ranking con incertidumbre, gráfico coste/puntuación, comparador y metodología reproducible.",
    "projects.p2name": "Mi Comparador con OmniRouter",
    "projects.p2desc": "Aplicación web en desarrollo para comparar modelos de lenguaje y probar flujos de enrutamiento desde un mismo lugar.",
    "projects.p3name": "Mi Analizador de Ajedrez",
    "projects.p3desc": "Herramienta en TypeScript para analizar rivales y patrones de juego en ajedrez. Repositorio público activo en GitHub.",
    "projects.demo": "Ver demo",
    "projects.code": "Ver código",
    "projects.repo": "Ver repositorio",
    "projects.note": "Más proyectos y experimentos en mi perfil.",
    "projects.github": "Ver mi GitHub",

    "routes.title": "Rutas completadas",
    "routes.intro": "Mi progreso en las rutas de aprendizaje de Platzi.",
    "routes.countLabel": "Rutas completadas",
    "routes.empty": "Todavía no hay rutas completadas publicadas en mi perfil de Platzi.",
    "routes.completed": "Ya hay rutas completadas en mi perfil de Platzi.",
    "routes.profile": "Ver mi perfil de Platzi",

    "certs.title": "Certificados",
    "certs.intro": "Aprendizaje continuo, respaldado por certificados. Todos emitidos por Platzi.",
    "certs.approved": "Aprobado en",
    "certs.view": "Ver certificado",
    "certs.all": "¿Quieres verlos todos?",
    "certs.profile": "Visita mi perfil de Platzi",
    "certs.rankTop": "Mostrando los {shown} más técnicos y exigentes de {total}",
    "certs.rankAll": "Mostrando los {total} certificados ordenados por exigencia técnica",
    "certs.showMore": "Ver {count} más",
    "certs.showMoreSingle": "Ver 1 más",
    "certs.showLess": "Ver menos (solo top {limit})",

    "contact.kicker": "¿Trabajamos juntos?",
    "contact.title": "Hablemos",
    "contact.desc": "Tengo disponibilidad para prácticas, roles junior y proyectos freelance. Si tienes una idea o una vacante, mi bandeja de entrada está abierta.",
    "contact.emailLabel": "Escríbeme",
    "contact.emailReveal": "Ver correo electrónico",
    "contact.emailAction": "Abrir correo ↗",
    "contact.socialsTitle": "Encuéntrame en",
    "socials.aria": "Redes sociales",

    "footer.rights": "Todos los derechos reservados.",
    "footer.built": "Hecho a mano con HTML, CSS y JavaScript.",
    "footer.top": "Volver arriba",

    "a11y.langChanged": "Idioma cambiado a español.",
    "a11y.themeDark": "Tema oscuro activado.",
    "a11y.themeLight": "Tema claro activado.",

    "github.title": "GitHub en vivo",
    "github.intro": "Gráficas de actividad pública y distribución de repositorios de @EmmanuelValderrama en tiempo real.",
    "github.tabsAria": "Vistas de GitHub",
    "github.tabActivity": "Actividad reciente",
    "github.tabRepos": "Repositorios",
    "github.refresh": "Actualizar",
    "github.refreshing": "Actualizando...",
    "github.loading": "Cargando gráficas de GitHub...",
    "github.cacheNote": "Datos públicos de GitHub en caché (10 min).",
    "github.profileLink": "Abrir perfil en GitHub",
    "github.emptyEvents": "No hay actividad pública reciente para graficar en este momento.",
    "github.emptyRepos": "No hay repositorios públicos para graficar en este momento.",
    "github.errorMsg": "No se pudo conectar con la API pública de GitHub en este momento. Puedes reintentar o abrir el perfil directamente.",
    "github.rateLimitMsg": "GitHub alcanzó el límite temporal de peticiones públicas (60 req/h). Espera unos minutos o abre el perfil directamente.",
    "github.offlineMsg": "Sin conexión o tiempo de espera agotado al consultar GitHub. Verifica tu red o reintenta.",
    "github.retry": "Reintentar",
    "github.reposCount": "repos públicos",
    "github.eventsCount": "eventos recientes",
    "github.updatedLabel": "Actualizado",
    "github.staleLabel": "Mostrando caché previa (API temporalmente limitada)",
    "github.kpiEvents": "Eventos recientes",
    "github.kpiCommits": "Commits (Push)",
    "github.kpiActiveRepos": "Repos activos",
    "github.kpiActiveDays": "Días activos",
    "github.kpiTotalRepos": "Repos públicos",
    "github.kpiLanguages": "Lenguajes",
    "github.kpiStars": "Estrellas",
    "github.kpiCodeSize": "Tamaño total",
    "github.chartDailyTitle": "Actividad diaria (últimos 21 días)",
    "github.chartDailySub": "Eventos públicos registrados por día. Pasa el cursor o selecciona una barra.",
    "github.chartTypesTitle": "Tipos de actividad",
    "github.chartTypesSub": "Distribución proporcional de tus eventos recientes.",
    "github.chartActiveReposTitle": "Repositorios más activos",
    "github.chartActiveReposSub": "Cantidad de eventos recientes por repositorio.",
    "github.chartLangsTitle": "Lenguajes en repositorios",
    "github.chartLangsSub": "Distribución según el lenguaje principal de cada repo.",
    "github.chartSizeTitle": "Peso por repositorio",
    "github.chartSizeSub": "Top repositorios por tamaño de código en GitHub (KB).",
    "github.eventsUnit": "eventos",
    "github.eventUnit": "evento",
    "github.reposUnit": "repos",
    "github.repoUnit": "repo",
    "github.centerEvents": "Eventos",
    "github.centerRepos": "Repos",
    "github.otherLang": "Docs / Config",
    "github.catPush": "Commits (Push)",
    "github.catCreate": "Creación / Ramas",
    "github.catCollab": "PRs e Issues",
    "github.catSocial": "Estrellas / Forks / Otros",
    "github.peakPrefix": "Pico:"
  },

  en: {
    "meta.title": "Emmanuel Valderrama — Junior Web Developer",
    "meta.description": "Portfolio of Emmanuel Valderrama, junior web developer. Real GitHub projects, Platzi certificates, and contact.",

    "site.name": "Emmanuel Valderrama",
    "site.logo": "Emmanuel",

    "nav.aria": "Main navigation",
    "nav.skip": "Skip to content",
    "nav.about": "About me",
    "nav.projects": "Projects",
    "nav.routes": "Learning paths",
    "nav.certs": "Certificates",
    "nav.contact": "Contact",
    "nav.github": "GitHub",
    "nav.menu": "Menu",
    "nav.close": "Close",

    "lang.aria": "Language selector",

    "theme.toggle": "Toggle theme",
    "theme.toLight": "Switch to light theme",
    "theme.toDark": "Switch to dark theme",

    "hero.kicker": "Hi, I'm",
    "hero.role1": "Developer",
    "hero.desc": "I build web products from start to finish: clear interfaces, maintainable code, and details that feel right. I'm currently looking for my first opportunity as a developer.",
    "hero.ctaProjects": "View projects",
    "hero.ctaContact": "Let's talk",
    "hero.location": "Remote · Worldwide",
    "hero.available": "Open to projects",
    "terminal.status": "open to work",

    "about.title": "About me",
    "about.intro": "A little about who I am, what I do, and where I'm headed.",
    "about.lead": "I never stop learning, and I adapt quickly.",
    "about.p1": "I'm a developer who is always learning. I started with Python and vibe coding, and I haven't stopped since. I love turning ideas into real products and learning by building.",
    "about.p2": "I'm currently complementing my training with Platzi courses and personal projects. I'm looking for a team where I can contribute, grow, and keep writing code with purpose.",
    "about.factsTitle": "By the numbers",
    "about.fact1": "Platzi certificates",
    "about.fact2": "Published projects",
    "about.fact3": "Coffees per week",
    "about.fact4": "Willingness to learn",

    "projects.title": "Projects",
    "projects.intro": "Real projects I'm building and publishing on GitHub to solve concrete problems and keep learning.",
    "projects.statusLive": "Live",
    "projects.statusRepo": "Published",
    "projects.statusWip": "In progress",
    "projects.p1name": "My AI Benchmark",
    "projects.p1desc": "Personal AI model benchmark featuring uncertainty rankings, a cost-vs-score chart, model comparator, and reproducible methodology.",
    "projects.p2name": "My OmniRouter Comparator",
    "projects.p2desc": "Web app in development to compare language models and test routing workflows from a single place.",
    "projects.p3name": "My Chess Analyzer",
    "projects.p3desc": "TypeScript tool to analyze chess opponents and playing patterns. Active public repository on GitHub.",
    "projects.demo": "Live demo",
    "projects.code": "View code",
    "projects.repo": "View repository",
    "projects.note": "More projects and experiments on my profile.",
    "projects.github": "See my GitHub",

    "routes.title": "Completed learning paths",
    "routes.intro": "My progress through Platzi learning paths.",
    "routes.countLabel": "Completed paths",
    "routes.empty": "No completed learning paths are published on my Platzi profile yet.",
    "routes.completed": "Completed learning paths are now published on my Platzi profile.",
    "routes.profile": "Visit my Platzi profile",

    "certs.title": "Certificates",
    "certs.intro": "Continuous learning, backed by certificates. All issued by Platzi.",
    "certs.approved": "Passed in",
    "certs.view": "View certificate",
    "certs.all": "Want to see them all?",
    "certs.profile": "Visit my Platzi profile",
    "certs.rankTop": "Showing the {shown} most technical & challenging of {total}",
    "certs.rankAll": "Showing all {total} certificates ranked by technical depth",
    "certs.showMore": "Show {count} more",
    "certs.showMoreSingle": "Show 1 more",
    "certs.showLess": "Show less (top {limit} only)",

    "contact.kicker": "Let's work together?",
    "contact.title": "Let's talk",
    "contact.desc": "I'm available for internships, junior roles, and freelance projects. If you have an idea or an opening, my inbox is open.",
    "contact.emailLabel": "Write to me",
    "contact.emailReveal": "Reveal email",
    "contact.emailAction": "Open email ↗",
    "contact.socialsTitle": "Find me on",
    "socials.aria": "Social links",

    "footer.rights": "All rights reserved.",
    "footer.built": "Handcrafted with HTML, CSS & JavaScript.",
    "footer.top": "Back to top",

    "a11y.langChanged": "Language changed to English.",
    "a11y.themeDark": "Dark theme enabled.",
    "a11y.themeLight": "Light theme enabled.",

    "github.title": "Live GitHub",
    "github.intro": "Real-time charts of public activity and repository breakdown for @EmmanuelValderrama.",
    "github.tabsAria": "GitHub views",
    "github.tabActivity": "Recent activity",
    "github.tabRepos": "Repositories",
    "github.refresh": "Refresh",
    "github.refreshing": "Refreshing...",
    "github.loading": "Loading GitHub charts...",
    "github.cacheNote": "Public GitHub data cached (10 min).",
    "github.profileLink": "Open GitHub profile",
    "github.emptyEvents": "No recent public activity to chart right now.",
    "github.emptyRepos": "No public repositories to chart right now.",
    "github.errorMsg": "Could not reach the public GitHub API right now. You can retry or open the profile directly.",
    "github.rateLimitMsg": "GitHub reached the public API rate limit (60 req/h). Please wait a few minutes or open the profile directly.",
    "github.offlineMsg": "Offline or request timed out while reaching GitHub. Check your connection or retry.",
    "github.retry": "Retry",
    "github.reposCount": "public repos",
    "github.eventsCount": "recent events",
    "github.updatedLabel": "Updated",
    "github.staleLabel": "Showing cached snapshot (API temporarily rate-limited)",
    "github.kpiEvents": "Recent events",
    "github.kpiCommits": "Commits (Push)",
    "github.kpiActiveRepos": "Active repos",
    "github.kpiActiveDays": "Active days",
    "github.kpiTotalRepos": "Public repos",
    "github.kpiLanguages": "Languages",
    "github.kpiStars": "Stars",
    "github.kpiCodeSize": "Total size",
    "github.chartDailyTitle": "Daily activity (last 21 days)",
    "github.chartDailySub": "Public events logged per day. Hover or select any bar.",
    "github.chartTypesTitle": "Activity breakdown",
    "github.chartTypesSub": "Proportional split across your recent events.",
    "github.chartActiveReposTitle": "Most active repositories",
    "github.chartActiveReposSub": "Recent event volume by repository.",
    "github.chartLangsTitle": "Languages across repos",
    "github.chartLangsSub": "Breakdown by primary language of each repository.",
    "github.chartSizeTitle": "Repository code size",
    "github.chartSizeSub": "Top repositories ranked by GitHub size (KB).",
    "github.eventsUnit": "events",
    "github.eventUnit": "event",
    "github.reposUnit": "repos",
    "github.repoUnit": "repo",
    "github.centerEvents": "Events",
    "github.centerRepos": "Repos",
    "github.otherLang": "Docs / Config",
    "github.catPush": "Commits (Push)",
    "github.catCreate": "Create / Branches",
    "github.catCollab": "PRs & Issues",
    "github.catSocial": "Stars / Forks / Other",
    "github.peakPrefix": "Peak:"
  }
};

const root = document.documentElement;
const langButtons = document.querySelectorAll("[data-lang]");
const langStatus = document.getElementById("lang-status");
const themeToggle = document.querySelector(".theme-toggle");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');
const THEME_KEY = "portfolio-theme";

function getStoredLanguage() {
  try {
    const stored = localStorage.getItem("portfolio-lang");
    return stored === "es" || stored === "en" ? stored : null;
  } catch (error) {
    return null;
  }
}

function storeLanguage(lang) {
  try {
    localStorage.setItem("portfolio-lang", lang);
  } catch (error) {
    /* localStorage puede estar bloqueado; el sitio sigue funcionando. */
  }
}

function getStoredTheme() {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  } catch (error) {
    return null;
  }
}

function storeTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    /* localStorage puede estar bloqueado; el tema sigue funcionando. */
  }
}

function updateThemeToggle(theme) {
  if (!themeToggle) return;

  const dictionary = translations[root.lang] || translations.es;
  const label = dictionary[theme === "dark" ? "theme.toLight" : "theme.toDark"];

  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
}

function applyTheme(theme, announce = false) {
  const nextTheme = theme === "light" ? "light" : "dark";

  root.dataset.theme = nextTheme;
  storeTheme(nextTheme);
  updateThemeToggle(nextTheme);

  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", nextTheme === "dark" ? "#10131a" : "#f7f5ef");
  }

  if (announce && langStatus) {
    const dictionary = translations[root.lang] || translations.es;
    langStatus.textContent =
      dictionary[nextTheme === "dark" ? "a11y.themeDark" : "a11y.themeLight"];
  }
}

const CERT_MONTHS = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
};

function localizeCertificateDates(lang) {
  const months = CERT_MONTHS[lang] || CERT_MONTHS.es;

  document.querySelectorAll("[data-cert-date]").forEach((element) => {
    const isoDate = element.getAttribute("datetime") || "";
    const [year, month] = isoDate.split("-");
    const monthName = months[Number(month) - 1];

    if (year && monthName) {
      element.textContent = `${monthName} ${year}`;
    }
  });
}

let githubSectionReady = false;
let platziSectionReady = false;

function setLanguage(lang, announce = false) {
  const dictionary = translations[lang] || translations.es;

  root.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const emailParent = element.closest("[data-email-link]");
    if (emailParent?.dataset.emailRevealed === "true") return;

    const key = element.dataset.i18n;
    if (dictionary[key] !== undefined) {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (dictionary[key] !== undefined) {
      element.setAttribute("aria-label", dictionary[key]);
    }
  });

  const routesStatus = document.getElementById("routes-status");
  const routesCount = document.getElementById("platzi-routes-count");
  const learningPathsCount = Number.parseInt(routesCount?.textContent || "0", 10);

  if (routesStatus) {
    routesStatus.textContent =
      learningPathsCount > 0
        ? dictionary["routes.completed"]
        : dictionary["routes.empty"];
  }

  localizeCertificateDates(lang);
  updateThemeToggle(root.dataset.theme || "dark");

  document.title = dictionary["meta.title"];

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", dictionary["meta.description"]);
  }

  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');
  const ogLocale = document.querySelector('meta[property="og:locale"]');
  const ogLocaleAlt = document.querySelector('meta[property="og:locale:alternate"]');
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');

  if (ogTitle) ogTitle.setAttribute("content", dictionary["meta.title"]);
  if (ogDescription) ogDescription.setAttribute("content", dictionary["meta.description"]);
  if (ogLocale) ogLocale.setAttribute("content", lang === "es" ? "es_CO" : "en_US");
  if (ogLocaleAlt) ogLocaleAlt.setAttribute("content", lang === "es" ? "en_US" : "es_CO");
  if (twitterTitle) twitterTitle.setAttribute("content", dictionary["meta.title"]);
  if (twitterDescription) twitterDescription.setAttribute("content", dictionary["meta.description"]);

  langButtons.forEach((button) => {
    const isActive = button.dataset.lang === lang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  storeLanguage(lang);

  if (announce && langStatus) {
    langStatus.textContent = dictionary["a11y.langChanged"];
  }

  if (githubSectionReady) {
    renderGithubContent();
  }

  if (platziSectionReady && platziState.payload) {
    renderPlatziData(platziState.payload);
  }
}

const browserLanguage = (navigator.language || "es").toLowerCase();
const initialLanguage = getStoredLanguage() || (browserLanguage.startsWith("en") ? "en" : "es");

setLanguage(initialLanguage);
applyTheme(getStoredTheme() || "dark");

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang, true);
  });
});

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, true);
  });
}

/* ---------- Menú móvil ---------- */

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.getElementById("site-nav");
const desktopQuery = window.matchMedia("(min-width: 821px)");

function syncNavInert(isOpen) {
  if (!siteNav) return;
  siteNav.inert = !desktopQuery.matches && !isOpen;
}

function closeMenu(options = {}) {
  const { returnFocus = false } = options;
  if (!siteNav || !menuToggle) return;

  const wasOpen = siteNav.classList.contains("is-open");
  siteNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
  syncNavInert(false);

  if (returnFocus && wasOpen) {
    menuToggle.focus();
  }
}

if (menuToggle && siteNav) {
  syncNavInert(false);

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
    syncNavInert(isOpen);

    if (isOpen) {
      const firstNavLink = siteNav.querySelector("a:not([hidden])");
      if (firstNavLink) firstNavLink.focus();
    } else {
      menuToggle.focus();
    }
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu({ returnFocus: false }));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
      closeMenu({ returnFocus: true });
    }
  });

  const handleDesktopChange = (event) => {
    if (event.matches) {
      closeMenu({ returnFocus: false });
      siteNav.inert = false;
    } else {
      syncNavInert(siteNav.classList.contains("is-open"));
    }
  };

  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener("change", handleDesktopChange);
  } else {
    desktopQuery.addListener(handleDesktopChange);
  }
}

/* ---------- Animaciones al hacer scroll ---------- */

const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

/* ---------- Navegación activa según la sección visible ---------- */

const navLinks = document.querySelectorAll('.site-nav a[href^="#"]');
const sections = document.querySelectorAll("main section[id]");

function clearActiveLinks() {
  navLinks.forEach((link) => {
    link.classList.remove("is-active");
    link.removeAttribute("aria-current");
  });
}

if ("IntersectionObserver" in window && sections.length > 0) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const id = entry.target.id;
        let matched = false;

        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("is-active", isActive);

          if (isActive) {
            link.setAttribute("aria-current", "location");
            matched = true;
          } else {
            link.removeAttribute("aria-current");
          }
        });

        if (!matched) clearActiveLinks();
      });
    },
    { rootMargin: "-40% 0px -52% 0px", threshold: 0 }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

/* ---------- Correo ensamblado bajo demanda (anti-scraping) ---------- */

function decodeEmailAddress(link) {
  try {
    const user = atob(link.dataset.u || "");
    const domain = atob(link.dataset.d || "");
    if (!user || !domain || !domain.includes(".")) return null;
    return `${user}@${domain}`;
  } catch {
    return null;
  }
}

document.querySelectorAll("[data-email-link]").forEach((link) => {
  link.addEventListener("click", () => {
    const email = decodeEmailAddress(link);
    if (!email) return;

    link.href = `mailto:${email}`;
    link.dataset.emailRevealed = "true";

    const textEl = link.querySelector("[data-email-text]");
    if (textEl) {
      textEl.textContent = link.id === "social-email-link" ? `${email} ↗` : email;
    }
  });
});

/* ---------- Contadores de hechos (ocultar valores en 0) ---------- */

function syncProjectsFactCounter() {
  const factProjectsItem = document.getElementById("fact-projects-item");
  const projectsCountEl = document.getElementById("projects-count");
  const visibleProjects = document.querySelectorAll(".projects-grid .project-card:not([hidden])").length;

  if (projectsCountEl) {
    projectsCountEl.textContent = String(visibleProjects).padStart(2, "0");
  }
  if (factProjectsItem) {
    factProjectsItem.hidden = visibleProjects === 0;
  }
}

syncProjectsFactCounter();

/* ---------- Año del footer ---------- */

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* ---------- Peticiones con timeout ---------- */

async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    window.clearTimeout(timerId);
  }
}

/* ---------- Actividad en vivo de GitHub ---------- */

const GITHUB_USERNAME = "EmmanuelValderrama";
const GITHUB_CACHE_KEY = "portfolio-github-cache-v2";
const GITHUB_CACHE_TTL_MS = 10 * 60 * 1000;
const SVG_NS = "http://www.w3.org/2000/svg";

const githubTabButtons = document.querySelectorAll("[data-github-tab]");
const githubActivityPanel = document.getElementById("github-panel-activity");
const githubReposPanel = document.getElementById("github-panel-repos");
const githubActivityCharts = document.getElementById("github-activity-charts");
const githubReposCharts = document.getElementById("github-repos-charts");
const githubStatsEl = document.getElementById("github-stats");
const githubRefreshBtn = document.getElementById("github-refresh");
const githubUpdatedNote = document.getElementById("github-updated-note");

let githubState = {
  data: null,
  errorType: null,
  loading: false,
  stale: false,
};

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, value]) => {
    el.setAttribute(key, String(value));
  });
  return el;
}

function toneClassForColor(colorVar) {
  switch (colorVar) {
    case "var(--acid)":
      return "tone-acid";
    case "var(--platzi)":
      return "tone-platzi";
    case "var(--hot)":
      return "tone-hot";
    case "var(--muted)":
      return "tone-muted";
    default:
      return "tone-blue";
  }
}

function createHorizontalBarTrack(percent, toneClass) {
  const track = document.createElement("div");
  track.className = "github-hbar-track";

  const safePct = Math.max(4, Math.min(100, Number(percent) || 0));
  const barSvg = createSvgEl("svg", {
    class: "github-hbar-svg",
    viewBox: "0 0 100 12",
    preserveAspectRatio: "none",
    "aria-hidden": "true",
  });

  barSvg.appendChild(
    createSvgEl("rect", {
      x: "0",
      y: "0",
      width: String(safePct),
      height: "12",
      class: toneClass,
    })
  );

  track.appendChild(barSvg);
  return track;
}

function sanitizeGithubUrl(rawUrl) {
  if (typeof rawUrl !== "string") return `https://github.com/${GITHUB_USERNAME}`;
  try {
    const parsed = new URL(rawUrl);
    if (
      parsed.protocol === "https:" &&
      (parsed.hostname === "github.com" || parsed.hostname.endsWith(".github.com"))
    ) {
      return parsed.toString();
    }
  } catch {
    /* URL inválida: se usa el perfil por defecto */
  }
  return `https://github.com/${GITHUB_USERNAME}`;
}

function isValidGithubPayload(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;
  if (typeof data.username !== "string") return false;
  if (!data.profile || typeof data.profile !== "object" || Array.isArray(data.profile)) return false;
  if (!Array.isArray(data.events) || !Array.isArray(data.repos)) return false;

  const eventsOk = data.events.every(
    (event) =>
      event &&
      typeof event === "object" &&
      typeof event.type === "string" &&
      typeof event.repoName === "string"
  );
  const reposOk = data.repos.every(
    (repo) => repo && typeof repo === "object" && typeof repo.name === "string"
  );

  return eventsOk && reposOk;
}

function sanitizeGithubPayload(data) {
  return {
    username: GITHUB_USERNAME,
    profile: {
      url: sanitizeGithubUrl(data.profile?.url),
      publicRepos: Number.isFinite(Number(data.profile?.publicRepos))
        ? Math.max(0, Number(data.profile.publicRepos))
        : 0,
      followers: Number.isFinite(Number(data.profile?.followers))
        ? Math.max(0, Number(data.profile.followers))
        : 0,
    },
    events: data.events.slice(0, 100).map((event) => ({
      id: String(event.id || ""),
      type: String(event.type || "Event"),
      repoName: String(event.repoName || GITHUB_USERNAME),
      repoUrl: sanitizeGithubUrl(event.repoUrl),
      createdAt: String(event.createdAt || ""),
      commitCount: Number.isFinite(Number(event.commitCount)) ? Math.max(0, Number(event.commitCount)) : 0,
    })),
    repos: data.repos.slice(0, 30).map((repo) => ({
      id: Number.isFinite(Number(repo.id)) ? Number(repo.id) : 0,
      name: String(repo.name || ""),
      fullName: String(repo.fullName || ""),
      description: typeof repo.description === "string" ? repo.description : "",
      url: sanitizeGithubUrl(repo.url),
      language: typeof repo.language === "string" ? repo.language : "",
      size: Number.isFinite(Number(repo.size)) ? Math.max(0, Number(repo.size)) : 0,
      stars: Number.isFinite(Number(repo.stars)) ? Math.max(0, Number(repo.stars)) : 0,
      forks: Number.isFinite(Number(repo.forks)) ? Math.max(0, Number(repo.forks)) : 0,
      updatedAt: String(repo.updatedAt || ""),
    })),
    fetchedAt: typeof data.fetchedAt === "string" ? data.fetchedAt : new Date().toISOString(),
    stale: Boolean(data.stale),
  };
}

function getStoredGithubCache() {
  try {
    const raw = localStorage.getItem(GITHUB_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed) ||
      typeof parsed.savedAt !== "number" ||
      !Number.isFinite(parsed.savedAt) ||
      !isValidGithubPayload(parsed.data)
    ) {
      localStorage.removeItem(GITHUB_CACHE_KEY);
      return null;
    }
    return {
      savedAt: parsed.savedAt,
      data: sanitizeGithubPayload(parsed.data),
    };
  } catch {
    try {
      localStorage.removeItem(GITHUB_CACHE_KEY);
    } catch {
      /* Ignora errores de almacenamiento bloqueado. */
    }
    return null;
  }
}

function storeGithubCache(data) {
  try {
    localStorage.setItem(
      GITHUB_CACHE_KEY,
      JSON.stringify({
        savedAt: Date.now(),
        data,
      })
    );
  } catch {
    /* localStorage puede estar bloqueado; el sitio sigue funcionando. */
  }
}

function formatRelativeTime(isoDate, lang) {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";

  const diffSeconds = Math.round((date.getTime() - Date.now()) / 1000);
  const absSeconds = Math.abs(diffSeconds);

  if ("RelativeTimeFormat" in Intl) {
    const rtf = new Intl.RelativeTimeFormat(lang === "en" ? "en" : "es", { numeric: "auto" });
    if (absSeconds < 60) return rtf.format(diffSeconds, "second");
    const diffMinutes = Math.round(diffSeconds / 60);
    if (Math.abs(diffMinutes) < 60) return rtf.format(diffMinutes, "minute");
    const diffHours = Math.round(diffMinutes / 60);
    if (Math.abs(diffHours) < 24) return rtf.format(diffHours, "hour");
    const diffDays = Math.round(diffHours / 24);
    if (Math.abs(diffDays) < 30) return rtf.format(diffDays, "day");
    const diffMonths = Math.round(diffDays / 30);
    if (Math.abs(diffMonths) < 12) return rtf.format(diffMonths, "month");
    return rtf.format(Math.round(diffDays / 365), "year");
  }

  return date.toLocaleDateString(lang === "en" ? "en-US" : "es-CO");
}

function formatShortDay(dateObj, lang) {
  return dateObj.toLocaleDateString(lang === "en" ? "en-US" : "es-CO", {
    month: "short",
    day: "numeric",
  });
}

function formatCodeSize(kbTotal) {
  if (kbTotal >= 1024) {
    return `${(kbTotal / 1024).toFixed(1)} MB`;
  }
  return `${kbTotal} KB`;
}

function normalizeClientGithubPayload(profileRaw, eventsRaw, reposRaw) {
  const events = Array.isArray(eventsRaw)
    ? eventsRaw.slice(0, 100).map((event) => {
        const repoName = event?.repo?.name || GITHUB_USERNAME;
        const payload = event?.payload || {};
        const commits = Array.isArray(payload.commits) ? payload.commits : [];

        return {
          id: String(event?.id || ""),
          type: String(event?.type || "Event"),
          repoName,
          repoUrl: sanitizeGithubUrl(`https://github.com/${repoName}`),
          createdAt: String(event?.created_at || ""),
          commitCount: typeof payload.size === "number" ? payload.size : commits.length,
        };
      })
    : [];

  const repos = Array.isArray(reposRaw)
    ? reposRaw.slice(0, 30).map((repo) => ({
        id: Number(repo?.id || 0),
        name: String(repo?.name || ""),
        fullName: String(repo?.full_name || ""),
        description: typeof repo?.description === "string" ? repo.description : "",
        url: sanitizeGithubUrl(repo?.html_url),
        language: typeof repo?.language === "string" ? repo.language : "",
        size: Number(repo?.size || 0),
        stars: Number(repo?.stargazers_count || 0),
        forks: Number(repo?.forks_count || 0),
        updatedAt: String(repo?.updated_at || repo?.pushed_at || ""),
      }))
    : [];

  return {
    username: GITHUB_USERNAME,
    profile: {
      url: sanitizeGithubUrl(profileRaw?.html_url),
      publicRepos: Number(profileRaw?.public_repos || 0),
      followers: Number(profileRaw?.followers || 0),
    },
    events,
    repos,
    fetchedAt: new Date().toISOString(),
  };
}

function createGithubFallbackNode(dictionary, errorType) {
  const wrapper = document.createElement("div");
  wrapper.className = "github-state";

  const msg = document.createElement("p");
  msg.className = "github-state-msg";
  if (errorType === "rate_limit") {
    msg.textContent = dictionary["github.rateLimitMsg"];
  } else if (errorType === "offline") {
    msg.textContent = dictionary["github.offlineMsg"];
  } else {
    msg.textContent = dictionary["github.errorMsg"];
  }

  const actions = document.createElement("div");
  actions.className = "github-state-actions";

  const retryBtn = document.createElement("button");
  retryBtn.type = "button";
  retryBtn.className = "github-refresh";
  retryBtn.textContent = dictionary["github.retry"];
  retryBtn.addEventListener("click", () => loadGithubActivity(true));

  const profileLink = document.createElement("a");
  profileLink.className = "github-repo-link";
  profileLink.href = `https://github.com/${GITHUB_USERNAME}`;
  profileLink.target = "_blank";
  profileLink.rel = "noopener noreferrer";
  profileLink.textContent = `${dictionary["github.profileLink"]} ↗`;

  actions.append(retryBtn, profileLink);
  wrapper.append(msg, actions);
  return wrapper;
}

function createKpiRow(items) {
  const row = document.createElement("div");
  row.className = "github-kpi-row";

  items.forEach((item) => {
    const box = document.createElement("div");
    box.className = "github-kpi";

    const val = document.createElement("span");
    val.className = "github-kpi-value";
    val.textContent = String(item.value);

    const label = document.createElement("span");
    label.className = "github-kpi-label";
    label.textContent = item.label;

    box.append(val, label);
    row.appendChild(box);
  });

  return row;
}

function createChartCard(title, subtitle, initialReadout = "", wide = false) {
  const card = document.createElement("article");
  card.className = wide ? "github-chart-card github-chart-card--wide" : "github-chart-card";

  const head = document.createElement("div");
  head.className = "github-chart-head";

  const titles = document.createElement("div");
  const h3 = document.createElement("h3");
  h3.className = "github-chart-title";
  h3.textContent = title;

  const p = document.createElement("p");
  p.className = "github-chart-subtitle";
  p.textContent = subtitle;
  titles.append(h3, p);
  head.appendChild(titles);

  let readoutEl = null;
  if (initialReadout !== null) {
    readoutEl = document.createElement("span");
    readoutEl.className = "github-chart-readout";
    readoutEl.textContent = initialReadout;
    head.appendChild(readoutEl);
  }

  card.appendChild(head);
  return { card, readoutEl };
}

function buildDailyColumnChart(events, lang, dictionary) {
  const countsByDay = new Map();
  let latestTimestamp = 0;

  events.forEach((event) => {
    const dt = new Date(event.createdAt);
    if (Number.isNaN(dt.getTime())) return;
    const ts = dt.getTime();
    if (ts > latestTimestamp) latestTimestamp = ts;
    const key = dt.toISOString().slice(0, 10);
    countsByDay.set(key, (countsByDay.get(key) || 0) + 1);
  });

  const now = Date.now();
  const anchorTime =
    latestTimestamp > 0 && now - latestTimestamp > 20 * 24 * 60 * 60 * 1000
      ? latestTimestamp
      : now;

  const days = [];
  const totalDays = 21;
  for (let i = totalDays - 1; i >= 0; i--) {
    const dayDate = new Date(anchorTime - i * 24 * 60 * 60 * 1000);
    const key = dayDate.toISOString().slice(0, 10);
    const count = countsByDay.get(key) || 0;
    days.push({
      key,
      label: formatShortDay(dayDate, lang),
      count,
    });
  }

  let peakDay = days[0];
  days.forEach((d) => {
    if (d.count > peakDay.count) peakDay = d;
  });

  const maxCount = Math.max(peakDay.count, 1);
  const unitWord = (n) => (n === 1 ? dictionary["github.eventUnit"] : dictionary["github.eventsUnit"]);
  const defaultReadout = `${dictionary["github.peakPrefix"]} ${peakDay.label} · ${peakDay.count} ${unitWord(peakDay.count)}`;

  const { card, readoutEl } = createChartCard(
    dictionary["github.chartDailyTitle"],
    dictionary["github.chartDailySub"],
    defaultReadout,
    true
  );

  const svgWrap = document.createElement("div");
  svgWrap.className = "github-svg-wrap";

  const width = 760;
  const height = 220;
  const padLeft = 34;
  const padRight = 14;
  const padTop = 24;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const svg = createSvgEl("svg", {
    class: "github-bar-svg",
    viewBox: `0 0 ${width} ${height}`,
    role: "img",
    "aria-label": dictionary["github.chartDailyTitle"],
  });

  const gridSteps = [0, Math.ceil(maxCount / 2), maxCount];
  const seenTicks = new Set();
  gridSteps.forEach((val) => {
    if (seenTicks.has(val)) return;
    seenTicks.add(val);
    const y = padTop + plotH - (val / maxCount) * plotH;

    svg.appendChild(
      createSvgEl("line", {
        class: val === 0 ? "github-axis-line" : "github-grid-line",
        x1: padLeft,
        y1: y,
        x2: width - padRight,
        y2: y,
      })
    );

    const tickText = createSvgEl("text", {
      class: "github-axis-text",
      x: padLeft - 8,
      y: y + 4,
      "text-anchor": "end",
    });
    tickText.textContent = String(val);
    svg.appendChild(tickText);
  });

  const stepW = plotW / days.length;
  const barW = Math.max(14, Math.min(24, stepW - 8));
  const barGroups = [];

  days.forEach((day, idx) => {
    const x = padLeft + idx * stepW + (stepW - barW) / 2;
    const barH = day.count > 0 ? Math.max(8, (day.count / maxCount) * plotH) : 4;
    const y = padTop + plotH - barH;

    const group = createSvgEl("g", {
      class: day.key === peakDay.key && day.count > 0 ? "github-bar-group is-selected" : "github-bar-group",
      tabindex: "0",
      role: "button",
      "aria-label": `${day.label}: ${day.count} ${unitWord(day.count)}`,
    });

    const rect = createSvgEl("rect", {
      class: day.count > 0 ? "github-bar-rect" : "github-bar-rect github-bar-rect--empty",
      x,
      y,
      width: barW,
      height: barH,
    });
    group.appendChild(rect);

    if (day.count > 0) {
      const valText = createSvgEl("text", {
        class: "github-bar-val",
        x: x + barW / 2,
        y: y - 6,
        "text-anchor": "middle",
      });
      valText.textContent = String(day.count);
      group.appendChild(valText);
    }

    if (idx === 0 || idx === 7 || idx === 14 || idx === days.length - 1) {
      const axisLabel = createSvgEl("text", {
        class: "github-axis-text",
        x: x + barW / 2,
        y: padTop + plotH + 20,
        "text-anchor": idx === 0 ? "start" : idx === days.length - 1 ? "end" : "middle",
      });
      axisLabel.textContent = day.label;
      group.appendChild(axisLabel);
    }

    const selectDay = () => {
      barGroups.forEach((g) => g.classList.remove("is-selected"));
      group.classList.add("is-selected");
      if (readoutEl) {
        readoutEl.textContent = `${day.label} · ${day.count} ${unitWord(day.count)}`;
      }
    };

    group.addEventListener("mouseenter", selectDay);
    group.addEventListener("focus", selectDay);
    group.addEventListener("click", selectDay);

    barGroups.push(group);
    svg.appendChild(group);
  });

  svgWrap.appendChild(svg);
  card.appendChild(svgWrap);
  return card;
}

function buildDonutChartCard({ title, subtitle, centerValue, centerLabel, segments, unitSingular, unitPlural }) {
  const total = segments.reduce((sum, seg) => sum + seg.value, 0) || 1;
  const topSeg = segments[0];
  const initialReadout = topSeg
    ? `${topSeg.label} · ${Math.round((topSeg.value / total) * 100)}%`
    : "";

  const { card, readoutEl } = createChartCard(title, subtitle, initialReadout, false);

  const layout = document.createElement("div");
  layout.className = "github-donut-layout";

  const svg = createSvgEl("svg", {
    class: "github-donut-svg",
    viewBox: "0 0 180 180",
    role: "img",
    "aria-label": title,
  });

  const cx = 90;
  const cy = 90;
  const radius = 64;
  const circumference = 2 * Math.PI * radius;

  svg.appendChild(createSvgEl("circle", { class: "github-donut-bg", cx, cy, r: radius }));

  let offset = 0;
  segments.forEach((seg) => {
    const ratio = seg.value / total;
    const dash = ratio * circumference;
    const circle = createSvgEl("circle", {
      class: "github-donut-seg",
      cx,
      cy,
      r: radius,
      stroke: seg.color,
      "stroke-dasharray": `${dash} ${circumference}`,
      "stroke-dashoffset": String(-offset),
      transform: `rotate(-90 ${cx} ${cy})`,
    });

    circle.addEventListener("mouseenter", () => {
      if (readoutEl) {
        const pct = Math.round((seg.value / total) * 100);
        const unit = seg.value === 1 ? unitSingular : unitPlural;
        readoutEl.textContent = `${seg.label} · ${seg.value} ${unit} (${pct}%)`;
      }
    });

    svg.appendChild(circle);
    offset += dash;
  });

  const centerNum = createSvgEl("text", {
    class: "github-donut-center-num",
    x: cx,
    y: cy + 4,
    "text-anchor": "middle",
  });
  centerNum.textContent = String(centerValue);

  const centerSub = createSvgEl("text", {
    class: "github-donut-center-label",
    x: cx,
    y: cy + 20,
    "text-anchor": "middle",
  });
  centerSub.textContent = centerLabel;

  svg.append(centerNum, centerSub);

  const legend = document.createElement("div");
  legend.className = "github-hbar-list";

  segments.forEach((seg) => {
    const pct = Math.round((seg.value / total) * 100);
    const item = document.createElement("div");
    item.className = "github-hbar-item";

    const top = document.createElement("div");
    top.className = "github-hbar-top";

    const label = document.createElement("span");
    label.className = "github-hbar-label";

    const swatch = document.createElement("span");
    swatch.className = `github-swatch ${toneClassForColor(seg.color)}`;

    const text = document.createElement("span");
    text.textContent = seg.label;
    label.append(swatch, text);

    const val = document.createElement("span");
    val.className = "github-hbar-val";
    val.textContent = `${seg.value} (${pct}%)`;

    top.append(label, val);

    const track = createHorizontalBarTrack(pct, toneClassForColor(seg.color));

    item.append(top, track);
    legend.appendChild(item);
  });

  layout.append(svg, legend);
  card.appendChild(layout);
  return card;
}

function buildHorizontalBarCard({ title, subtitle, readout, rows }) {
  const { card } = createChartCard(title, subtitle, readout, false);
  const list = document.createElement("div");
  list.className = "github-hbar-list";

  rows.forEach((row) => {
    const item = document.createElement("div");
    item.className = "github-hbar-item";

    const top = document.createElement("div");
    top.className = "github-hbar-top";

    const labelWrap = document.createElement("span");
    labelWrap.className = "github-hbar-label";

    if (row.color) {
      const swatch = document.createElement("span");
      swatch.className = `github-swatch ${toneClassForColor(row.color)}`;
      labelWrap.appendChild(swatch);
    }

    if (row.url) {
      const link = document.createElement("a");
      link.href = sanitizeGithubUrl(row.url);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${row.label} ↗`;
      labelWrap.appendChild(link);
    } else {
      const span = document.createElement("span");
      span.textContent = row.label;
      labelWrap.appendChild(span);
    }

    const val = document.createElement("span");
    val.className = "github-hbar-val";
    val.textContent = row.valueLabel;

    top.append(labelWrap, val);

    const track = createHorizontalBarTrack(
      row.percent,
      toneClassForColor(row.color || "var(--blue)")
    );

    item.append(top, track);
    list.appendChild(item);
  });

  card.appendChild(list);
  return card;
}

function renderGithubContent() {
  if (!githubActivityCharts || !githubReposCharts) return;

  const lang = root.lang === "en" ? "en" : "es";
  const dictionary = translations[lang] || translations.es;

  if (githubRefreshBtn) {
    githubRefreshBtn.disabled = githubState.loading;
    githubRefreshBtn.textContent = githubState.loading
      ? dictionary["github.refreshing"]
      : dictionary["github.refresh"];
  }

  if (githubState.loading && !githubState.data) {
    githubActivityCharts.replaceChildren();
    githubReposCharts.replaceChildren();

    const loadingA = document.createElement("p");
    loadingA.className = "github-state";
    loadingA.textContent = dictionary["github.loading"];

    const loadingB = document.createElement("p");
    loadingB.className = "github-state";
    loadingB.textContent = dictionary["github.loading"];

    githubActivityCharts.appendChild(loadingA);
    githubReposCharts.appendChild(loadingB);
    return;
  }

  if (githubState.errorType && !githubState.data) {
    githubActivityCharts.replaceChildren(
      createGithubFallbackNode(dictionary, githubState.errorType)
    );
    githubReposCharts.replaceChildren(
      createGithubFallbackNode(dictionary, githubState.errorType)
    );
    if (githubStatsEl) githubStatsEl.textContent = "";
    return;
  }

  const data = githubState.data;
  if (!data) return;

  const events = Array.isArray(data.events) ? data.events : [];
  const repos = Array.isArray(data.repos) ? data.repos : [];

  if (githubStatsEl) {
    const repoTotal = data.profile?.publicRepos ?? repos.length;
    githubStatsEl.textContent = `${repoTotal} ${dictionary["github.reposCount"]} · ${events.length} ${dictionary["github.eventsCount"]}`;
  }

  if (githubUpdatedNote) {
    if (githubState.stale) {
      githubUpdatedNote.textContent = dictionary["github.staleLabel"];
    } else if (data.fetchedAt) {
      const timeLabel = formatRelativeTime(data.fetchedAt, lang);
      githubUpdatedNote.textContent = timeLabel
        ? `${dictionary["github.updatedLabel"]} ${timeLabel} · ${dictionary["github.cacheNote"]}`
        : dictionary["github.cacheNote"];
    } else {
      githubUpdatedNote.textContent = dictionary["github.cacheNote"];
    }
  }

  /* ----- Panel 1: Gráficas de actividad reciente ----- */
  githubActivityCharts.replaceChildren();
  if (events.length === 0) {
    const empty = document.createElement("p");
    empty.className = "github-state";
    empty.textContent = dictionary["github.emptyEvents"];
    githubActivityCharts.appendChild(empty);
  } else {
    let pushCommitsTotal = 0;
    const activeRepoMap = new Map();
    const activeDaysSet = new Set();
    const catCounts = { push: 0, create: 0, collab: 0, social: 0 };

    events.forEach((event) => {
      if (event.createdAt) {
        activeDaysSet.add(event.createdAt.slice(0, 10));
      }
      const repoKey = event.repoName || GITHUB_USERNAME;
      const existingRepo = activeRepoMap.get(repoKey) || {
        name: repoKey.replace(`${GITHUB_USERNAME}/`, "") || repoKey,
        url: event.repoUrl,
        count: 0,
      };
      existingRepo.count += 1;
      activeRepoMap.set(repoKey, existingRepo);

      if (event.type === "PushEvent") {
        catCounts.push += 1;
        pushCommitsTotal += Math.max(1, event.commitCount || 1);
      } else if (event.type === "CreateEvent" || event.type === "DeleteEvent" || event.type === "PublicEvent") {
        catCounts.create += 1;
      } else if (
        event.type === "PullRequestEvent" ||
        event.type === "IssuesEvent" ||
        event.type === "IssueCommentEvent"
      ) {
        catCounts.collab += 1;
      } else {
        catCounts.social += 1;
      }
    });

    githubActivityCharts.appendChild(
      createKpiRow([
        { value: events.length, label: dictionary["github.kpiEvents"] },
        { value: pushCommitsTotal, label: dictionary["github.kpiCommits"] },
        { value: activeRepoMap.size, label: dictionary["github.kpiActiveRepos"] },
        { value: activeDaysSet.size, label: dictionary["github.kpiActiveDays"] },
      ])
    );

    githubActivityCharts.appendChild(buildDailyColumnChart(events, lang, dictionary));

    const categorySegments = [
      { label: dictionary["github.catPush"], value: catCounts.push, color: "var(--acid)" },
      { label: dictionary["github.catCreate"], value: catCounts.create, color: "var(--platzi)" },
      { label: dictionary["github.catCollab"], value: catCounts.collab, color: "var(--blue)" },
      { label: dictionary["github.catSocial"], value: catCounts.social, color: "var(--hot)" },
    ]
      .filter((s) => s.value > 0)
      .sort((a, b) => b.value - a.value);

    githubActivityCharts.appendChild(
      buildDonutChartCard({
        title: dictionary["github.chartTypesTitle"],
        subtitle: dictionary["github.chartTypesSub"],
        centerValue: events.length,
        centerLabel: dictionary["github.centerEvents"],
        segments: categorySegments,
        unitSingular: dictionary["github.eventUnit"],
        unitPlural: dictionary["github.eventsUnit"],
      })
    );

    const topRepos = Array.from(activeRepoMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
    const maxRepoEvents = topRepos[0]?.count || 1;
    const palette = ["var(--acid)", "var(--blue)", "var(--platzi)", "var(--hot)", "var(--blue)", "var(--platzi)"];

    githubActivityCharts.appendChild(
      buildHorizontalBarCard({
        title: dictionary["github.chartActiveReposTitle"],
        subtitle: dictionary["github.chartActiveReposSub"],
        readout: `Top ${topRepos.length}`,
        rows: topRepos.map((repo, idx) => ({
          label: repo.name,
          url: repo.url,
          color: palette[idx % palette.length],
          percent: Math.round((repo.count / maxRepoEvents) * 100),
          valueLabel: `${repo.count} ${repo.count === 1 ? dictionary["github.eventUnit"] : dictionary["github.eventsUnit"]}`,
        })),
      })
    );
  }

  /* ----- Panel 2: Gráficas de repositorios ----- */
  githubReposCharts.replaceChildren();
  if (repos.length === 0) {
    const empty = document.createElement("p");
    empty.className = "github-state";
    empty.textContent = dictionary["github.emptyRepos"];
    githubReposCharts.appendChild(empty);
  } else {
    const langMap = new Map();
    let totalStars = 0;
    let totalSizeKb = 0;

    repos.forEach((repo) => {
      const langKey = repo.language || dictionary["github.otherLang"];
      langMap.set(langKey, (langMap.get(langKey) || 0) + 1);
      totalStars += Number(repo.stars || 0);
      totalSizeKb += Number(repo.size || 0);
    });

    const langColors = ["var(--blue)", "var(--acid)", "var(--hot)", "var(--platzi)", "var(--muted)"];
    const langSegments = Array.from(langMap.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([label, value], idx) => ({
        label,
        value,
        color: langColors[idx % langColors.length],
      }));

    githubReposCharts.appendChild(
      createKpiRow([
        { value: data.profile?.publicRepos ?? repos.length, label: dictionary["github.kpiTotalRepos"] },
        { value: langMap.size, label: dictionary["github.kpiLanguages"] },
        { value: totalStars, label: dictionary["github.kpiStars"] },
        { value: formatCodeSize(totalSizeKb), label: dictionary["github.kpiCodeSize"] },
      ])
    );

    githubReposCharts.appendChild(
      buildDonutChartCard({
        title: dictionary["github.chartLangsTitle"],
        subtitle: dictionary["github.chartLangsSub"],
        centerValue: repos.length,
        centerLabel: dictionary["github.centerRepos"],
        segments: langSegments,
        unitSingular: dictionary["github.repoUnit"],
        unitPlural: dictionary["github.reposUnit"],
      })
    );

    const sizedRepos = [...repos]
      .sort((a, b) => (b.size || 0) - (a.size || 0))
      .slice(0, 6);
    const maxSqrtSize = Math.sqrt(Math.max(sizedRepos[0]?.size || 1, 1));
    const langColorLookup = new Map(langSegments.map((seg) => [seg.label, seg.color]));

    githubReposCharts.appendChild(
      buildHorizontalBarCard({
        title: dictionary["github.chartSizeTitle"],
        subtitle: dictionary["github.chartSizeSub"],
        readout: formatCodeSize(totalSizeKb),
        rows: sizedRepos.map((repo) => {
          const langName = repo.language || dictionary["github.otherLang"];
          const pct = Math.round((Math.sqrt(Math.max(repo.size, 1)) / maxSqrtSize) * 100);
          return {
            label: repo.name,
            url: repo.url,
            color: langColorLookup.get(langName) || "var(--blue)",
            percent: pct,
            valueLabel: `${repo.size} KB${repo.stars > 0 ? ` · ★ ${repo.stars}` : ""}`,
          };
        }),
      })
    );
  }
}

async function fetchGithubDirect() {
  const base = `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}`;
  const headers = { Accept: "application/vnd.github+json" };

  const [profileRes, eventsRes, reposRes] = await Promise.all([
    fetchWithTimeout(base, { headers }, 8000),
    fetchWithTimeout(`${base}/events/public?per_page=100`, { headers }, 8000),
    fetchWithTimeout(`${base}/repos?sort=updated&per_page=30`, { headers }, 8000),
  ]);

  const responses = [profileRes, eventsRes, reposRes];
  const failed = responses.find((res) => !res.ok);
  if (failed) {
    const isRateLimited = failed.status === 403 || failed.status === 429;
    const apiErr = new Error(isRateLimited ? "GitHub rate limit" : "GitHub public API error");
    apiErr.status = failed.status;
    apiErr.code = isRateLimited ? "rate_limit" : "http_error";
    throw apiErr;
  }

  const [profileRaw, eventsRaw, reposRaw] = await Promise.all([
    profileRes.json(),
    eventsRes.json(),
    reposRes.json(),
  ]);

  return normalizeClientGithubPayload(profileRaw, eventsRaw, reposRaw);
}

function classifyGithubError(error) {
  if (error?.code === "rate_limit" || error?.status === 403 || error?.status === 429) {
    return "rate_limit";
  }
  if (!navigator.onLine || error?.name === "AbortError" || error instanceof TypeError) {
    return "offline";
  }
  return "generic";
}

async function loadGithubActivity(forceRefresh = false) {
  const cached = getStoredGithubCache();
  const isFresh =
    cached && typeof cached.savedAt === "number" && Date.now() - cached.savedAt < GITHUB_CACHE_TTL_MS;

  if (!forceRefresh && isFresh) {
    githubState = {
      data: cached.data,
      errorType: null,
      loading: false,
      stale: false,
    };
    renderGithubContent();
    return;
  }

  githubState = {
    ...githubState,
    loading: true,
    errorType: null,
  };
  renderGithubContent();

  try {
    let payload = null;
    try {
      const apiRes = await fetchWithTimeout(
        forceRefresh ? "/api/github?refresh=1" : "/api/github",
        { headers: { Accept: "application/json" } },
        8000
      );
      if (apiRes.ok) {
        const candidate = await apiRes.json();
        if (isValidGithubPayload(candidate)) {
          payload = sanitizeGithubPayload(candidate);
        }
      }
    } catch {
      /* Si no existe backend (ej. GitHub Pages), consulta directamente la API pública. */
    }

    if (!payload) {
      payload = await fetchGithubDirect();
    }

    storeGithubCache(payload);
    githubState = {
      data: payload,
      errorType: null,
      loading: false,
      stale: Boolean(payload.stale),
    };
  } catch (error) {
    if (cached?.data) {
      githubState = {
        data: cached.data,
        errorType: null,
        loading: false,
        stale: true,
      };
    } else {
      githubState = {
        data: null,
        errorType: classifyGithubError(error),
        loading: false,
        stale: false,
      };
    }
  }

  renderGithubContent();
}

function activateGithubTab(tabName) {
  const showActivity = tabName !== "repos";

  githubTabButtons.forEach((button) => {
    const isActive = button.dataset.githubTab === (showActivity ? "activity" : "repos");
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  if (githubActivityPanel) githubActivityPanel.hidden = !showActivity;
  if (githubReposPanel) githubReposPanel.hidden = showActivity;
}

if (githubTabButtons.length > 0) {
  githubTabButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      activateGithubTab(button.dataset.githubTab);
    });

    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const nextIndex =
        event.key === "ArrowRight"
          ? (index + 1) % githubTabButtons.length
          : (index - 1 + githubTabButtons.length) % githubTabButtons.length;
      const nextBtn = githubTabButtons[nextIndex];
      nextBtn.focus();
      activateGithubTab(nextBtn.dataset.githubTab);
    });
  });
}

if (githubRefreshBtn) {
  githubRefreshBtn.addEventListener("click", () => {
    loadGithubActivity(true);
  });
}

if (githubActivityCharts && githubReposCharts) {
  githubSectionReady = true;
  loadGithubActivity(false);
}

/* ---------- Certificados y rutas de Platzi en vivo ---------- */

const PLATZI_PROFILE_URL = "https://platzi.com/p/emanuelvalderrama234/";
const PLATZI_CACHE_KEY = "portfolio-platzi-cache-v1";
const PLATZI_CACHE_TTL_MS = 15 * 60 * 1000;
const CERT_INITIAL_LIMIT = 13;

let platziState = {
  payload: null,
  expanded: false,
};

const CERT_SCORE_RULES = [
  [/\b(arquitectura|architecture|algoritm\w*|estructuras? de datos|data structures?|patrones? de diseno|design patterns?|microservicios?|microservices?|sistemas? distribuidos?)\b/, 62],
  [/\b(backend|full[- ]?stack|devops|docker|kubernetes|aws|azure|gcp|cloud|ci\/cd|testing|pruebas unitarias|seguridad|ciberseguridad|cybersecurity|redes|linux)\b/, 56],
  [/\b(bases? de datos|database|sql|postgresql|mysql|mongodb|redis|graphql|fastapi|django|flask|node\.?js|express|next\.?js|react|typescript|rust|golang|java|c\+\+)\b/, 52],
  [/\b(machine learning|deep learning|redes neuronales|ciencia de datos|data science|forward deployed|nlp|agentes? de ia|rag)\b/, 52],
  [/\b(python|javascript|programacion|programming|desarrollo web|frontend|apis?|rest|ingenier[ia]+|engineer)\b/, 40],
  [/\b(git|github|terminal|linea de comandos|bash|shell)\b/, 36],
  [/\b(prompt engineering|antigravity|vibe coding|ai studio|llm|gemini)\b/, 34],
  [/\b(matematicas?|math|calculo|algebra|estadistica|probabilidad|logica)\b/, 28],
  [/\b(html|css|tailwind|sass|figma|ui|ux|diseno)\b/, 26],
  [/\b(inteligencia artificial)\b/, 14],
  [/\b(productividad|liderazgo|comunicacion|marketing|emprendimiento|excel)\b/, 10],
  [/\b(finanzas personales|finanzas)\b/, -2],
  [/\b(ingles|english)\b/, 6],
  [/\bc2\b/, 14],
  [/\bc1\b/, 12],
  [/\bb2\b/, 9],
  [/\bb1\b/, 6],
  [/\ba2\b/, 3],
  [/\ba1\b/, 1],
  [/\b(avanzad[oa]|advanced|profesional|professional|expert[oa]|master|escalable|produccion|complej[oa])\b/, 16],
  [/\b(intermedi[oa]|intermediate|practic[oa]|practical|aplicad[oa])\b/, 8],
  [/\b(basic[oa]|basic|principiante|desde cero|verbo to be|introduccion)\b/, -5],
];

function scorePlatziCertificate(cert) {
  let score = cert?.featured === true ? 1000 : 0;
  if (typeof cert?.priority === "number" && Number.isFinite(cert.priority)) {
    score += cert.priority;
  }

  const normalized = String(cert?.name || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  for (const [pattern, weight] of CERT_SCORE_RULES) {
    if (pattern.test(normalized)) {
      score += weight;
    }
  }

  return score;
}

function sortPlatziCertificates(certs) {
  return [...certs].sort((a, b) => {
    const scoreDiff = scorePlatziCertificate(b) - scorePlatziCertificate(a);
    if (scoreDiff !== 0) return scoreDiff;

    const dateA = String(a?.date || "");
    const dateB = String(b?.date || "");
    if (dateB !== dateA) return dateB.localeCompare(dateA);

    return String(a?.name || "").localeCompare(String(b?.name || ""));
  });
}

function sanitizePlatziUrl(rawUrl) {
  if (typeof rawUrl !== "string") return PLATZI_PROFILE_URL;
  try {
    const parsed = new URL(rawUrl);
    if (
      parsed.protocol === "https:" &&
      (parsed.hostname === "platzi.com" || parsed.hostname.endsWith(".platzi.com"))
    ) {
      return parsed.toString();
    }
  } catch {
    /* URL inválida: se usa el perfil por defecto */
  }
  return PLATZI_PROFILE_URL;
}

function isValidPlatziPayload(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return false;
  if (!Array.isArray(data.certificates) || data.certificates.length === 0) return false;
  return data.certificates.every(
    (cert) =>
      cert &&
      typeof cert === "object" &&
      typeof cert.name === "string" &&
      cert.name.trim().length > 0 &&
      typeof cert.date === "string" &&
      cert.date.trim().length > 0
  );
}

function getStoredPlatziCache() {
  try {
    const raw = localStorage.getItem(PLATZI_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed) ||
      typeof parsed.savedAt !== "number" ||
      !Number.isFinite(parsed.savedAt) ||
      !isValidPlatziPayload(parsed.data)
    ) {
      localStorage.removeItem(PLATZI_CACHE_KEY);
      return null;
    }
    return parsed;
  } catch {
    try {
      localStorage.removeItem(PLATZI_CACHE_KEY);
    } catch {
      /* Ignora errores de almacenamiento bloqueado. */
    }
    return null;
  }
}

function storePlatziCache(data) {
  try {
    localStorage.setItem(
      PLATZI_CACHE_KEY,
      JSON.stringify({
        savedAt: Date.now(),
        data,
      })
    );
  } catch {
    /* localStorage puede estar bloqueado; el sitio sigue funcionando. */
  }
}

function extractStaticPlatziFallback() {
  const certsGrid = document.getElementById("certs-grid");
  if (!certsGrid) return null;

  const cards = Array.from(certsGrid.querySelectorAll(".cert-card"));
  if (cards.length === 0) return null;

  const certificates = cards
    .map((card) => {
      const name = card.querySelector(".cert-title")?.textContent?.trim() || "";
      const date = card.querySelector("[data-cert-date]")?.getAttribute("datetime") || "";
      const year = card.querySelector(".cert-year")?.textContent?.trim() || date.slice(0, 4);
      const url = card.querySelector(".cert-link")?.getAttribute("href") || PLATZI_PROFILE_URL;
      return { name, url, date, year };
    })
    .filter((c) => c.name && c.date);

  const routesEl = document.getElementById("platzi-routes-count");
  const learningPathsCount = Number.parseInt(routesEl?.textContent || "0", 10) || 0;

  return {
    source: PLATZI_PROFILE_URL,
    count: certificates.length,
    learning_paths_count: learningPathsCount,
    certificates,
  };
}

function renderPlatziData(payload) {
  const rawCerts = Array.isArray(payload?.certificates) ? payload.certificates : [];
  if (rawCerts.length === 0) return;

  platziState.payload = payload;

  const sortedCerts = sortPlatziCertificates(rawCerts);
  const totalCount = sortedCerts.length;
  const hasOverflow = totalCount > CERT_INITIAL_LIMIT;
  const visibleCerts =
    hasOverflow && !platziState.expanded
      ? sortedCerts.slice(0, CERT_INITIAL_LIMIT)
      : sortedCerts;

  const lang = root.lang === "en" ? "en" : "es";
  const dictionary = translations[lang] || translations.es;

  const platziCountEl = document.getElementById("platzi-count");
  if (platziCountEl) {
    platziCountEl.textContent = String(totalCount).padStart(2, "0");
    if (platziCountEl.parentElement) {
      platziCountEl.parentElement.hidden = totalCount === 0;
    }
  }

  const parsedRoutes = Number(payload?.learning_paths_count);
  const learningPathsCount = Number.isFinite(parsedRoutes) ? Math.max(0, parsedRoutes) : 0;

  const routesSection = document.getElementById("rutas");
  const navRoutesLink = document.getElementById("nav-routes-link");
  if (routesSection) {
    routesSection.hidden = learningPathsCount === 0;
  }
  if (navRoutesLink) {
    navRoutesLink.hidden = learningPathsCount === 0;
  }

  const routesCountEl = document.getElementById("platzi-routes-count");
  if (routesCountEl) {
    routesCountEl.textContent = String(learningPathsCount).padStart(2, "0");
  }

  const routesStatusEl = document.getElementById("routes-status");
  if (routesStatusEl) {
    routesStatusEl.textContent =
      learningPathsCount > 0
        ? dictionary["routes.completed"]
        : dictionary["routes.empty"];
  }

  const rankNoteEl = document.getElementById("certs-rank-note");
  if (rankNoteEl) {
    rankNoteEl.hidden = false;
    rankNoteEl.classList.add("is-visible");
    if (hasOverflow && !platziState.expanded) {
      rankNoteEl.textContent = dictionary["certs.rankTop"]
        .replace("{shown}", String(visibleCerts.length))
        .replace("{total}", String(totalCount));
    } else {
      rankNoteEl.textContent = dictionary["certs.rankAll"].replace(
        "{total}",
        String(totalCount)
      );
    }
  }

  const certsActionsEl = document.getElementById("certs-actions");
  const certsToggleBtn = document.getElementById("certs-toggle");
  if (certsActionsEl && certsToggleBtn) {
    certsActionsEl.hidden = !hasOverflow;
    if (hasOverflow) {
      const remaining = totalCount - CERT_INITIAL_LIMIT;
      certsToggleBtn.setAttribute("aria-expanded", String(platziState.expanded));
      const labelEl = certsToggleBtn.querySelector(".certs-toggle-label");
      if (labelEl) {
        if (platziState.expanded) {
          labelEl.textContent = dictionary["certs.showLess"].replace(
            "{limit}",
            String(CERT_INITIAL_LIMIT)
          );
        } else if (remaining === 1) {
          labelEl.textContent = dictionary["certs.showMoreSingle"];
        } else {
          labelEl.textContent = dictionary["certs.showMore"].replace(
            "{count}",
            String(remaining)
          );
        }
      }
    }
  }

  const certsGrid = document.getElementById("certs-grid");
  if (!certsGrid) return;

  const fragment = document.createDocumentFragment();

  visibleCerts.forEach((cert, index) => {
    const name = String(cert?.name || "").trim();
    const date = String(cert?.date || "").trim();
    const year = String(cert?.year || date.slice(0, 4)).trim();
    if (!name || !date) return;

    const card = document.createElement("article");
    const delayStep = index % 3;
    card.className =
      delayStep > 0
        ? `cert-card reveal is-visible delay-${delayStep}`
        : "cert-card reveal is-visible";

    const head = document.createElement("div");
    head.className = "cert-head";

    const badge = document.createElement("span");
    badge.className = "cert-badge";
    badge.textContent = "Platzi";

    const yearEl = document.createElement("span");
    yearEl.className = "cert-year";
    yearEl.textContent = year;

    head.append(badge, yearEl);

    const title = document.createElement("h3");
    title.className = "cert-title";
    title.textContent = name;

    const meta = document.createElement("p");
    meta.className = "cert-meta";

    const approvedSpan = document.createElement("span");
    approvedSpan.setAttribute("data-i18n", "certs.approved");
    approvedSpan.textContent = dictionary["certs.approved"];

    const timeEl = document.createElement("time");
    timeEl.setAttribute("datetime", date);
    timeEl.setAttribute("data-cert-date", "");
    timeEl.textContent = date;

    meta.append(approvedSpan, " ", timeEl);

    const link = document.createElement("a");
    link.className = "cert-link";
    link.href = sanitizePlatziUrl(cert?.url);
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const linkLabel = document.createElement("span");
    linkLabel.setAttribute("data-i18n", "certs.view");
    linkLabel.textContent = dictionary["certs.view"];

    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    link.append(linkLabel, arrow);
    card.append(head, title, meta, link);
    fragment.appendChild(card);
  });

  if (fragment.childElementCount > 0) {
    certsGrid.replaceChildren(fragment);
    localizeCertificateDates(lang);
  }
}

async function loadPlatziCertificates() {
  const staticFallback = extractStaticPlatziFallback();
  const cached = getStoredPlatziCache();
  const isFresh =
    cached && typeof cached.savedAt === "number" && Date.now() - cached.savedAt < PLATZI_CACHE_TTL_MS;

  if (isFresh && isValidPlatziPayload(cached.data)) {
    renderPlatziData(cached.data);
    return;
  }

  let payload = null;

  try {
    const apiRes = await fetchWithTimeout(
      "/api/platzi",
      { headers: { Accept: "application/json" } },
      8000
    );
    if (apiRes.ok) {
      const candidate = await apiRes.json();
      if (isValidPlatziPayload(candidate)) {
        payload = candidate;
      }
    }
  } catch {
    /* Si no hay backend disponible, se intenta leer el JSON local de respaldo. */
  }

  if (!isValidPlatziPayload(payload)) {
    try {
      const localRes = await fetchWithTimeout(
        "data/certificates.json",
        { headers: { Accept: "application/json" } },
        8000
      );
      if (localRes.ok) {
        const candidate = await localRes.json();
        if (isValidPlatziPayload(candidate)) {
          payload = candidate;
        }
      }
    } catch {
      /* Se mantienen los certificados estáticos renderizados en el HTML. */
    }
  }

  if (isValidPlatziPayload(payload)) {
    if (!payload.fallback) {
      storePlatziCache(payload);
    }
    renderPlatziData(payload);
    return;
  }

  if (isValidPlatziPayload(cached?.data)) {
    renderPlatziData(cached.data);
    return;
  }

  if (staticFallback) {
    renderPlatziData(staticFallback);
  }
}

const certsToggleButton = document.getElementById("certs-toggle");
if (certsToggleButton) {
  certsToggleButton.addEventListener("click", () => {
    platziState.expanded = !platziState.expanded;
    if (platziState.payload) {
      renderPlatziData(platziState.payload);
    }
  });
}

if (document.getElementById("certs-grid")) {
  platziSectionReady = true;
  loadPlatziCertificates();
}

