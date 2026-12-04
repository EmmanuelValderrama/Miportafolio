/* =========================================================
   PORTFOLIO — lógica principal
   - Cambio de idioma ES/EN (persistente)
   - Menú móvil accesible
   - Animaciones al hacer scroll
   - Navegación activa según la sección visible
   ========================================================= */

const translations = {
  es: {
    "meta.title": "Emmanuel Valderrama — Desarrollador Full-Stack",
    "meta.description": "Portfolio de Emmanuel Valderrama, desarrollador full-stack. Proyectos, certificados de Platzi y contacto.",

    "site.name": "Emmanuel Valderrama",
    "site.logo": "Emmanuel",

    "nav.aria": "Navegación principal",
    "nav.skip": "Saltar al contenido",
    "nav.about": "Sobre mí",
    "nav.projects": "Proyectos",
    "nav.routes": "Rutas",
    "nav.certs": "Certificados",
    "nav.contact": "Contacto",
    "nav.menu": "Menú",
    "nav.close": "Cerrar",

    "lang.aria": "Selector de idioma",

    "theme.toggle": "Cambiar tema",
    "theme.toLight": "Cambiar a tema claro",
    "theme.toDark": "Cambiar a tema oscuro",

    "hero.kicker": "Hola, soy",
    "hero.role1": "Desarrollador",
    "hero.role2": "Full-Stack",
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
    "projects.intro": "Una selección de lo que estoy construyendo. Cada proyecto es una excusa para aprender algo nuevo y dejarlo funcionando en producción.",
    "projects.status": "Próximamente",
    "projects.p1name": "Tu primer proyecto",
    "projects.p1desc": "Una app que resuelve un problema real. Aquí contaré el reto, las decisiones técnicas y lo que aprendí construyéndola.",
    "projects.p2name": "Tu segundo proyecto",
    "projects.p2desc": "Un proyecto para poner a prueba el stack completo: interfaz, lógica, datos y despliegue. Muy pronto.",
    "projects.p3name": "Tu próximo reto",
    "projects.p3desc": "El siguiente experimento ya está en el horno. Este espacio está reservado para el próximo reto.",
    "projects.soon": "En construcción",
    "projects.note": "Más proyectos en camino.",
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

    "contact.kicker": "¿Trabajamos juntos?",
    "contact.title": "Hablemos",
    "contact.desc": "Tengo disponibilidad para prácticas, roles junior y proyectos freelance. Si tienes una idea o una vacante, mi bandeja de entrada está abierta.",
    "contact.emailLabel": "Escríbeme",
    "contact.socialsTitle": "Encuéntrame en",
    "socials.aria": "Redes sociales",

    "footer.rights": "Todos los derechos reservados.",
    "footer.built": "Hecho a mano con HTML, CSS y JavaScript.",
    "footer.top": "Volver arriba",

    "a11y.langChanged": "Idioma cambiado a español.",
    "a11y.themeDark": "Tema oscuro activado.",
    "a11y.themeLight": "Tema claro activado."
  },

  en: {
    "meta.title": "Emmanuel Valderrama — Full-Stack Developer",
    "meta.description": "Portfolio of Emmanuel Valderrama, full-stack developer. Projects, Platzi certificates, and contact.",

    "site.name": "Emmanuel Valderrama",
    "site.logo": "Emmanuel",

    "nav.aria": "Main navigation",
    "nav.skip": "Skip to content",
    "nav.about": "About me",
    "nav.projects": "Projects",
    "nav.routes": "Learning paths",
    "nav.certs": "Certificates",
    "nav.contact": "Contact",
    "nav.menu": "Menu",
    "nav.close": "Close",

    "lang.aria": "Language selector",

    "theme.toggle": "Toggle theme",
    "theme.toLight": "Switch to light theme",
    "theme.toDark": "Switch to dark theme",

    "hero.kicker": "Hi, I'm",
    "hero.role1": "Developer",
    "hero.role2": "Full-Stack",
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
    "projects.intro": "A selection of what I'm building. Every project is an excuse to learn something new and ship it to production.",
    "projects.status": "Coming soon",
    "projects.p1name": "Your first project",
    "projects.p1desc": "An app that solves a real problem. Here I'll share the challenge, the technical decisions, and what I learned building it.",
    "projects.p2name": "Your second project",
    "projects.p2desc": "A project to put the full stack to the test: interface, logic, data, and deployment. Coming soon.",
    "projects.p3name": "Your next challenge",
    "projects.p3desc": "The next experiment is already cooking. This space is reserved for the next challenge.",
    "projects.soon": "In progress",
    "projects.note": "More projects on the way.",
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

    "contact.kicker": "Let's work together?",
    "contact.title": "Let's talk",
    "contact.desc": "I'm available for internships, junior roles, and freelance projects. If you have an idea or an opening, my inbox is open.",
    "contact.emailLabel": "Write to me",
    "contact.socialsTitle": "Find me on",
    "socials.aria": "Social links",

    "footer.rights": "All rights reserved.",
    "footer.built": "Handcrafted with HTML, CSS & JavaScript.",
    "footer.top": "Back to top",

    "a11y.langChanged": "Language changed to English.",
    "a11y.themeDark": "Dark theme enabled.",
    "a11y.themeLight": "Light theme enabled."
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
    themeColorMeta.setAttribute("content", nextTheme === "dark" ? "#131515" : "#d9ff3d");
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

function setLanguage(lang, announce = false) {
  const dictionary = translations[lang] || translations.es;

  root.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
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

  if (ogTitle) ogTitle.setAttribute("content", dictionary["meta.title"]);
  if (ogDescription) ogDescription.setAttribute("content", dictionary["meta.description"]);
  if (ogLocale) ogLocale.setAttribute("content", lang === "es" ? "es_ES" : "en_US");

  langButtons.forEach((button) => {
    const isActive = button.dataset.lang === lang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  storeLanguage(lang);

  if (announce && langStatus) {
    langStatus.textContent = dictionary["a11y.langChanged"];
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

function closeMenu() {
  if (!siteNav || !menuToggle) return;
  siteNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  const desktopQuery = window.matchMedia("(min-width: 821px)");
  const handleDesktopChange = (event) => {
    if (event.matches) closeMenu();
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

/* ---------- Enlaces de ejemplo ---------- */

document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

/* ---------- Año del footer ---------- */

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
