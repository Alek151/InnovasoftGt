const siteHeader = document.querySelector("[data-site-header]");
const menuButton = document.querySelector("[data-menu-button]");
const navPanel = document.querySelector("[data-nav-panel]");
const navLinks = document.querySelectorAll("[data-nav-panel] a");
const languageButtons = document.querySelectorAll("[data-lang-option]");
const translatableNodes = document.querySelectorAll("[data-i18n]");
const translatableLabels = document.querySelectorAll("[data-i18n-aria-label]");
const revealTargets = document.querySelectorAll(
  ".section-heading, .intro-layout, .solution-grid article, .product-feature, .product-mini, .method-list li, .metrics-panel article, .tech-grid article, .operations-visual, .contact-panel"
);

const translations = {
  es: {
    pageTitle: "INNOVASOFT GT | Software empresarial a la medida en Guatemala",
    metaDescription: "INNOVASOFT GT dise\u00f1a, desarrolla e integra software empresarial a la medida: sistemas administrativos, financieros, recursos humanos, APIs, automatizaci\u00f3n, datos e integraciones SAP.",
    skip: "Saltar al contenido principal",
    menuLabel: "Abrir navegaci\u00f3n",
    languageLabel: "Seleccionar idioma",
    navSolutions: "Soluciones",
    navProducts: "Productos",
    navMethod: "M\u00e9todo",
    navExperience: "Experiencia",
    navTech: "Tecnolog\u00edas",
    navContact: "Contacto",
    navCta: "Cotizar proyecto",
    heroEyebrow: "Software empresarial desde Guatemala",
    heroPillTag: "Nuevo",
    heroPill: "WhatsApp Business con bots y API propia",
    heroTitlePre: "Software que",
    heroTitlePost: "tu operaci\u00f3n.",
    marqueeTitle: "Tecnolog\u00edas y plataformas con las que trabajamos",
    footerNav: "Empresa",
    footerProducts: "Productos",
    footerContact: "Contacto",
    footerQuote: "Cotizar un proyecto",
    footerRights: "Todos los derechos reservados.",
    backTop: "Volver arriba",
    heroLead: "Desarrollamos plataformas, integraciones y automatizaciones para empresas que necesitan operar con m\u00e1s control, menos trabajo manual y datos confiables.",
    heroPrimary: "Hablar de mi proyecto",
    heroSecondary: "Ver productos",
    proofFinance: "Finanzas",
    proofSap: "SAP + APIs",
    proofAutomation: "Automatizaci\u00f3n",
    proofWhatsapp: "WhatsApp Business",
    proofData: "Datos",
    opsLive: "En vivo",
    opsInput: "Procesos",
    opsInputText: "Reglas, permisos, solicitudes y estados.",
    opsIntegration: "Integraci\u00f3n",
    opsIntegrationText: "SAP, APIs, SOAP, REST y bases de datos.",
    opsAutomation: "Automatizaci\u00f3n",
    opsAutomationText: "Flujos que reducen tareas repetitivas.",
    opsDecision: "Decisi\u00f3n",
    opsDecisionText: "Reportes, indicadores y trazabilidad.",
    introEyebrow: "Para empresas que ya no pueden improvisar",
    introTitle: "Convertimos operaci\u00f3n real en sistemas claros, medibles y escalables.",
    introText: "Levantamos procesos, entendemos restricciones y construimos software que se adapta a la forma en que una empresa trabaja: usuarios, aprobaciones, integraciones, datos, seguridad y crecimiento por etapas.",
    solutionsEyebrow: "Soluciones",
    solutionsTitle: "Tecnolog\u00eda hecha para resolver operaci\u00f3n, no para decorar procesos.",
    solutionsText: "Cada proyecto puede iniciar con un m\u00f3dulo puntual o convertirse en una plataforma completa.",
    solutionCustomTitle: "Software a la medida",
    solutionCustomText: "Portales, sistemas internos y aplicaciones web con roles, permisos, flujos, validaciones y reportes propios del negocio.",
    solutionFinanceTitle: "Procesos financieros",
    solutionFinanceText: "Cr\u00e9dito, pagos, cartera, cobros, conciliaciones, controles operativos e indicadores para equipos financieros.",
    solutionHrTitle: "Recursos humanos",
    solutionHrText: "Solicitudes, aprobaciones, expedientes, gesti\u00f3n documental, trazabilidad e indicadores de procesos internos.",
    solutionIntegrationTitle: "Integraciones empresariales",
    solutionIntegrationText: "Conexi\u00f3n entre SAP, ERP, CRM, APIs, servicios SOAP/REST, bases de datos y plataformas existentes.",
    solutionChatTitle: "WhatsApp y chatbots",
    solutionChatText: "Atenci\u00f3n por WhatsApp Business con bots, asesores, plantillas y conexi\u00f3n directa a tu CRM.",
    solutionDataTitle: "Datos y dashboards",
    solutionDataText: "Estructuras de datos, reporter\u00eda, tableros ejecutivos y vistas operativas para tomar mejores decisiones.",
    productsEyebrow: "Productos propios",
    productsTitle: "Tambi\u00e9n construimos productos que puedes usar hoy.",
    productsText: "Plataformas desarrolladas por INNOVASOFT GT, listas para implementarse en tu empresa.",
    chatBadge: "WhatsApp Business Cloud API",
    chatTitle: "Plataforma Chat",
    chatText: "Tu WhatsApp de ventas conectado directo con Meta, sin intermediarios. Bandeja para asesores, bots que se dise\u00f1an arrastrando bloques y una API lista para tu CRM.",
    chatF1: "Bandeja compartida con asesores, roles y asignaci\u00f3n autom\u00e1tica",
    chatF2: "Dise\u00f1ador visual de flujos y simulador de conversaci\u00f3n",
    chatF3: "Plantillas de Meta, contactos, etiquetas y documentos",
    chatF4: "API REST documentada y avisos en tiempo real al CRM",
    chatCta: "Conocer la plataforma",
    chatPrice: "Implementaci\u00f3n USD 1,350 \u00b7 Plan desde USD 350/mes",
    chatPriceCta: "Ver precios",
    chatPriceLink: "Precios de Plataforma Chat",
    chatDocs: "Documentaci\u00f3n de la API",
    chatOnline: "en l\u00ednea",
    flowStart: "Inicio",
    flowButtons: "Botones",
    flowQuestion: "Pregunta",
    flowAgent: "Asesor",
    nexoBadge: "Comunicaci\u00f3n interna",
    nexoText: "El chat interno de tu empresa: canales, mensajes, archivos, tareas y avisos oficiales en un solo lugar, con tu logo y tus colores.",
    nexoF1: "Canales, mensajes directos, hilos y encuestas",
    nexoF2: "Avisos con confirmaci\u00f3n de lectura",
    nexoF3: "Tareas y documentos en cada canal",
    nexoF4: "Verificaci\u00f3n en dos pasos y archivos cifrados",
    nexoPrice: "USD 8 al mes por usuario activo \u00b7 Implementaci\u00f3n USD 1,000 \u00b7 Descuento para equipos grandes",
    nexoCta: "Conocer Nexo",
    nexoAsk: "Solicitar Nexo",
    formName: "Nombre",
    formCompany: "Empresa (opcional)",
    formEmail: "Correo",
    formPhone: "Tel\u00e9fono (opcional)",
    formInterest: "Me interesa",
    formCustom: "Software a la medida",
    formOther: "Otro",
    formMessage: "\u00bfQu\u00e9 necesitas?",
    formSend: "Enviar solicitud",
    formNote: "Usaremos tus datos solo para responder a esta solicitud.",
    methodEyebrow: "M\u00e9todo",
    methodTitle: "Primero entendemos el negocio. Luego escribimos c\u00f3digo.",
    methodText: "El software serio necesita claridad antes de construir: alcance, reglas, excepciones, datos, usuarios, seguridad y ruta de entrega.",
    methodDiscoverTitle: "Diagnosticar",
    methodDiscoverText: "Mapeamos procesos, fricciones, sistemas actuales y prioridades reales.",
    methodDesignTitle: "Dise\u00f1ar",
    methodDesignText: "Definimos arquitectura, flujos, datos, integraciones y experiencia de usuario.",
    methodBuildTitle: "Construir",
    methodBuildText: "Desarrollamos por hitos, validando funcionalidad, seguridad y facilidad de uso.",
    methodEvolveTitle: "Evolucionar",
    methodEvolveText: "Mejoramos el sistema seg\u00fan usuarios, volumen, reportes y nuevas reglas.",
    experienceEyebrow: "Experiencia",
    experienceTitle: "Capacidad t\u00e9cnica para operaciones con dependencias reales.",
    experienceText: "Trabajamos con sistemas administrativos, procesos financieros, recursos humanos, integraciones empresariales, APIs, automatizaci\u00f3n, reporter\u00eda y productos digitales que deben mantenerse despu\u00e9s del lanzamiento.",
    metricTrace: "Trazabilidad de extremo a extremo",
    metricIntegration: "Integraci\u00f3n con ecosistemas existentes",
    metricScale: "Evoluci\u00f3n por etapas sin rehacer todo",
    techEyebrow: "Tecnolog\u00edas",
    techTitle: "Elegimos tecnolog\u00eda por estabilidad, mantenimiento y contexto.",
    techData: "Datos",
    techDataText: "SQL Server, PostgreSQL, MySQL, reporter\u00eda",
    techCloudText: "Cloudflare, Azure, AWS, despliegues y monitoreo",
    techBiz: "Empresa",
    techBizText: "SAP, ERP, CRM, WhatsApp Business, flujos internos",
    techQuality: "Calidad",
    techQualityText: "Pruebas, documentaci\u00f3n, seguridad y versionado",
    initiativeEyebrow: "Innovaci\u00f3n propia",
    initiativeTitle: "N\u00f3mada",
    initiativeText: "N\u00f3mada es una iniciativa de INNOVASOFT GT para explorar nuevas formas de conectar turismo, tecnolog\u00eda, comunidad y experiencias digitales en Guatemala.",
    initiativeCta: "Conocer N\u00f3mada",
    contactEyebrow: "Contacto",
    contactTitle: "Cu\u00e9ntanos qu\u00e9 proceso necesitas ordenar o automatizar.",
    contactText: "Llena el formulario con una breve descripci\u00f3n del sistema, proceso, integraci\u00f3n o idea que quieres desarrollar. Podemos ayudarte a definir una ruta realista.",
    contactRole: "Desarrollo de software empresarial",
    footerText: "Software con prop\u00f3sito. Tecnolog\u00eda con direcci\u00f3n."
  },
  en: {
    pageTitle: "INNOVASOFT GT | Custom enterprise software in Guatemala",
    metaDescription: "INNOVASOFT GT designs, builds and integrates custom enterprise software: administrative systems, finance, HR, APIs, automation, data and SAP integrations.",
    skip: "Skip to main content",
    menuLabel: "Open navigation",
    languageLabel: "Select language",
    navSolutions: "Solutions",
    navProducts: "Products",
    navMethod: "Method",
    navExperience: "Experience",
    navTech: "Technologies",
    navContact: "Contact",
    navCta: "Quote a project",
    heroEyebrow: "Enterprise software from Guatemala",
    heroPillTag: "New",
    heroPill: "WhatsApp Business with bots and our own API",
    heroTitlePre: "Software that",
    heroTitlePost: "your operations.",
    marqueeTitle: "Technologies and platforms we work with",
    footerNav: "Company",
    footerProducts: "Products",
    footerContact: "Contact",
    footerQuote: "Quote a project",
    footerRights: "All rights reserved.",
    backTop: "Back to top",
    heroLead: "We build platforms, integrations and automations for companies that need more control, less manual work and reliable data.",
    heroPrimary: "Discuss my project",
    heroSecondary: "View products",
    proofFinance: "Finance",
    proofSap: "SAP + APIs",
    proofAutomation: "Automation",
    proofWhatsapp: "WhatsApp Business",
    proofData: "Data",
    opsLive: "Live",
    opsInput: "Processes",
    opsInputText: "Rules, permissions, requests and states.",
    opsIntegration: "Integration",
    opsIntegrationText: "SAP, APIs, SOAP, REST and databases.",
    opsAutomation: "Automation",
    opsAutomationText: "Flows that reduce repetitive tasks.",
    opsDecision: "Decision",
    opsDecisionText: "Reports, indicators and traceability.",
    introEyebrow: "For companies that can no longer improvise",
    introTitle: "We turn real operations into clear, measurable and scalable systems.",
    introText: "We map processes, understand constraints and build software that adapts to how a company works: users, approvals, integrations, data, security and staged growth.",
    solutionsEyebrow: "Solutions",
    solutionsTitle: "Technology built to solve operations, not decorate processes.",
    solutionsText: "Each project can start as a focused module or become a complete platform.",
    solutionCustomTitle: "Custom software",
    solutionCustomText: "Portals, internal systems and web apps with roles, permissions, workflows, validations and business-specific reports.",
    solutionFinanceTitle: "Financial processes",
    solutionFinanceText: "Credit, payments, portfolio, collections, reconciliations, operational controls and indicators for finance teams.",
    solutionHrTitle: "Human resources",
    solutionHrText: "Requests, approvals, records, document management, traceability and indicators for internal processes.",
    solutionIntegrationTitle: "Enterprise integrations",
    solutionIntegrationText: "Connectivity between SAP, ERP, CRM, APIs, SOAP/REST services, databases and existing platforms.",
    solutionChatTitle: "WhatsApp and chatbots",
    solutionChatText: "WhatsApp Business customer service with bots, agents, templates and a direct link to your CRM.",
    solutionDataTitle: "Data and dashboards",
    solutionDataText: "Data structures, reporting, executive dashboards and operational views for better decisions.",
    productsEyebrow: "Our products",
    productsTitle: "We also build products you can use today.",
    productsText: "Platforms built by INNOVASOFT GT, ready to be implemented in your company.",
    chatBadge: "WhatsApp Business Cloud API",
    chatTitle: "Plataforma Chat",
    chatText: "Your sales WhatsApp connected directly to Meta, with no middlemen. A shared inbox for agents, bots designed by dragging blocks and an API ready for your CRM.",
    chatF1: "Shared inbox with agents, roles and automatic assignment",
    chatF2: "Visual flow designer and conversation simulator",
    chatF3: "Meta templates, contacts, tags and documents",
    chatF4: "Documented REST API and real-time notifications to your CRM",
    chatCta: "Explore the platform",
    chatPrice: "Setup USD 1,350 \u00b7 Plans from USD 350/month",
    chatPriceCta: "See pricing",
    chatPriceLink: "Plataforma Chat pricing",
    chatDocs: "API documentation",
    chatOnline: "online",
    flowStart: "Start",
    flowButtons: "Buttons",
    flowQuestion: "Question",
    flowAgent: "Agent",
    nexoBadge: "Internal communication",
    nexoText: "Your company's internal chat: channels, messages, files, tasks and official announcements in one place, with your logo and colors.",
    nexoF1: "Channels, direct messages, threads and polls",
    nexoF2: "Announcements with read confirmation",
    nexoF3: "Tasks and documents in every channel",
    nexoF4: "Two-step verification and encrypted files",
    nexoPrice: "USD 8 per active user per month \u00b7 Setup USD 1,000 \u00b7 Discounts for large teams",
    nexoCta: "Explore Nexo",
    nexoAsk: "Request Nexo",
    formName: "Name",
    formCompany: "Company (optional)",
    formEmail: "Email",
    formPhone: "Phone (optional)",
    formInterest: "I'm interested in",
    formCustom: "Custom software",
    formOther: "Other",
    formMessage: "What do you need?",
    formSend: "Send request",
    formNote: "We will only use your details to reply to this request.",
    methodEyebrow: "Method",
    methodTitle: "We understand the business first. Then we write code.",
    methodText: "Serious software needs clarity before development: scope, rules, exceptions, data, users, security and delivery path.",
    methodDiscoverTitle: "Diagnose",
    methodDiscoverText: "We map processes, friction, current systems and real priorities.",
    methodDesignTitle: "Design",
    methodDesignText: "We define architecture, flows, data, integrations and user experience.",
    methodBuildTitle: "Build",
    methodBuildText: "We develop by milestones, validating functionality, security and usability.",
    methodEvolveTitle: "Evolve",
    methodEvolveText: "We improve the system according to users, volume, reports and new rules.",
    experienceEyebrow: "Experience",
    experienceTitle: "Technical capability for operations with real dependencies.",
    experienceText: "We work with administrative systems, financial processes, HR, enterprise integrations, APIs, automation, reporting and digital products that must remain maintainable after launch.",
    metricTrace: "End-to-end traceability",
    metricIntegration: "Integration with existing ecosystems",
    metricScale: "Staged evolution without rebuilding everything",
    techEyebrow: "Technologies",
    techTitle: "We choose technology for stability, maintenance and context.",
    techData: "Data",
    techDataText: "SQL Server, PostgreSQL, MySQL, reporting",
    techCloudText: "Cloudflare, Azure, AWS, deployments and monitoring",
    techBiz: "Business",
    techBizText: "SAP, ERP, CRM, WhatsApp Business, internal workflows",
    techQuality: "Quality",
    techQualityText: "Testing, documentation, security and versioning",
    initiativeEyebrow: "Internal innovation",
    initiativeTitle: "Nomada",
    initiativeText: "Nomada is an INNOVASOFT GT initiative exploring new ways to connect tourism, technology, community and digital experiences in Guatemala.",
    initiativeCta: "Explore Nomada",
    contactEyebrow: "Contact",
    contactTitle: "Tell us which process you need to organize or automate.",
    contactText: "Fill in the form with a short description of the system, process, integration or idea you want to build. We can help define a realistic path.",
    contactRole: "Enterprise software development",
    footerText: "Software with purpose. Technology with direction."
  }
};

let currentLanguage = "es";

const rotatorWords = {
  es: ["ordena", "conecta", "automatiza", "impulsa"],
  en: ["organizes", "connects", "automates", "drives"]
};
const rotator = document.querySelector("[data-rotator]");
const rotatorWord = document.querySelector("[data-rotator-word]");
let rotatorIndex = 0;
let rotatorTimer = null;

function startRotator() {
  if (!rotator || !rotatorWord) return;
  clearInterval(rotatorTimer);
  rotatorIndex = 0;
  rotatorWord.textContent = rotatorWords[currentLanguage][0];
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  rotatorTimer = setInterval(() => {
    rotator.classList.add("is-out");
    setTimeout(() => {
      const words = rotatorWords[currentLanguage];
      rotatorIndex = (rotatorIndex + 1) % words.length;
      rotatorWord.textContent = words[rotatorIndex];
      rotator.classList.remove("is-out");
    }, 350);
  }, 2600);
}

const demoScripts = {
  es: [
    ["out", "Hola, quiero informaci\u00f3n de apartamentos"],
    ["typing"],
    ["in", "\u00a1Hola! \ud83d\udc4b Gracias por escribirnos. \u00bfEn qu\u00e9 te ayudamos?"],
    ["opts", ["Informaci\u00f3n", "Agendar visita", "Hablar con asesor"], 1],
    ["out", "Agendar visita"],
    ["typing"],
    ["in", "\u00bfQu\u00e9 d\u00eda y hora te queda bien? \ud83d\udcc5"],
    ["out", "El s\u00e1bado a las 10 am"],
    ["typing"],
    ["in", "\u00a1Listo! \u2705 Un asesor confirmar\u00e1 tu visita."],
    ["sys", "\ud83d\udc64 Chat asignado a Ana"]
  ],
  en: [
    ["out", "Hi, I'd like information about apartments"],
    ["typing"],
    ["in", "Hi! \ud83d\udc4b Thanks for reaching out. How can we help?"],
    ["opts", ["Information", "Book a visit", "Talk to an agent"], 1],
    ["out", "Book a visit"],
    ["typing"],
    ["in", "Which day and time works for you? \ud83d\udcc5"],
    ["out", "Saturday at 10 am"],
    ["typing"],
    ["in", "Done! \u2705 An agent will confirm your visit."],
    ["sys", "\ud83d\udc64 Chat assigned to Ana"]
  ]
};

let demoRun = 0;

function startDemoChat() {
  const runId = ++demoRun;
  const chat = document.querySelector("[data-demo-chat]");
  if (!chat || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (chat) {
      chat.innerHTML = "";
      demoScripts[currentLanguage].filter((step) => step[0] === "in" || step[0] === "out").slice(0, 4)
        .forEach((step) => addBubble(chat, "msg " + step[0], step[1]));
    }
    return;
  }
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const run = async () => {
    while (runId === demoRun) {
      chat.innerHTML = "";
      for (const step of demoScripts[currentLanguage]) {
        if (runId !== demoRun) return;
        if (step[0] === "typing") {
          const typing = addBubble(chat, "typing", "");
          typing.innerHTML = "<i></i><i></i><i></i>";
          await wait(900);
          typing.remove();
        } else if (step[0] === "opts") {
          const opts = addBubble(chat, "msg-opts", "");
          step[1].forEach((label) => { const s = document.createElement("span"); s.textContent = label; opts.appendChild(s); });
          await wait(900);
          opts.children[step[2]].classList.add("pick");
          await wait(500);
        } else {
          addBubble(chat, step[0] === "sys" ? "msg-sys" : "msg " + step[0], step[1]);
          await wait(step[0] === "out" ? 1100 : 1300);
        }
      }
      await wait(3500);
    }
  };
  run();
}

function addBubble(chat, className, text) {
  const el = document.createElement("div");
  el.className = className;
  el.textContent = text;
  chat.appendChild(el);
  while (chat.scrollHeight > chat.clientHeight + 4 && chat.children.length > 1) {
    chat.firstElementChild.remove();
  }
  return el;
}

function setMenu(open) {
  menuButton?.setAttribute("aria-expanded", String(open));
  navPanel?.classList.toggle("is-open", open);
  document.body.classList.toggle("menu-open", open);
}

function syncHeader() {
  siteHeader?.classList.toggle("is-scrolled", window.scrollY > 18);
}

function applyLanguage(language) {
  const dictionary = translations[language] ?? translations.es;

  document.documentElement.lang = language === "en" ? "en" : "es-GT";
  document.title = dictionary.pageTitle;
  document.querySelector('meta[name="description"]')?.setAttribute("content", dictionary.metaDescription);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", dictionary.metaDescription);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", dictionary.metaDescription);

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (key && dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });

  translatableLabels.forEach((node) => {
    const key = node.dataset.i18nAriaLabel;
    if (key && dictionary[key]) {
      node.setAttribute("aria-label", dictionary[key]);
    }
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.langOption === language));
  });

  currentLanguage = language;

  try {
    localStorage.setItem("innovasoftgt-language", language);
  } catch {
    // The site remains usable when browser storage is unavailable.
  }
}

menuButton?.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.langOption === "en" ? "en" : "es");
    startRotator();
    startDemoChat();
    setMenu(false);
  });
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    revealObserver.observe(target);
  });
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

let savedLanguage = "es";
try {
  savedLanguage = localStorage.getItem("innovasoftgt-language") || "es";
} catch {
  savedLanguage = "es";
}

applyLanguage(savedLanguage === "en" ? "en" : "es");
startRotator();
startDemoChat();

// Año actual en el pie
document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });

// Barra de progreso, botón "volver arriba" y línea de tiempo del método
const progressBar = document.querySelector("[data-scroll-progress]");
const backTop = document.querySelector("[data-back-top]");
const methodList = document.querySelector(".method-list");
let scrollTicking = false;
function onScrollEffects() {
  scrollTicking = false;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
  progressBar?.style.setProperty("--progress", ratio.toFixed(4));
  backTop?.classList.toggle("is-visible", window.scrollY > 700);
  if (methodList) {
    const r = methodList.getBoundingClientRect();
    const seen = (window.innerHeight * 0.7 - r.top) / r.height;
    methodList.style.setProperty("--method-progress", Math.max(0, Math.min(1, seen)).toFixed(3));
  }
}
window.addEventListener("scroll", () => {
  if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScrollEffects); }
}, { passive: true });
onScrollEffects();

// Luz que sigue al cursor en las tarjetas
document.querySelectorAll(".solution-grid article, .tech-grid article").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (event.clientX - r.left) + "px");
    card.style.setProperty("--my", (event.clientY - r.top) + "px");
  });
});
