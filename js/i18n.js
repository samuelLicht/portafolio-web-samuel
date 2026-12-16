/* Idiomas del portafolio: inglés por defecto y español con el botón EN/ES.
   El HTML viene en inglés; este archivo guarda los textos de ambos idiomas.
   Se carga como script normal antes de main.js para traducir antes de animar. */
(function () {
  var root = document.documentElement;
  var KEY = "sl-lang";
  // clave: [inglés, español]
  var T = {
    "meta.title": ["Samuel Licht | Portfolio", "Samuel Licht | Portafolio"],
    "meta.desc": ["Portfolio of Samuel Licht, Systems Engineering student at Universidad Santo Tomás (Tunja, Colombia) focused on full stack development, artificial intelligence and desktop applications.", "Portafolio de Samuel Licht, estudiante de Ingeniería de Sistemas en la Universidad Santo Tomás (Tunja) enfocado en desarrollo Full Stack, inteligencia artificial y aplicaciones de escritorio."],
    "meta.og": ["Full stack development, artificial intelligence and desktop applications.", "Desarrollo Full Stack, inteligencia artificial y aplicaciones de escritorio."],
    "loader": ["Loading portfolio", "Cargando portafolio"],
    "nav.brand": ["Samuel Licht, go to the top", "Samuel Licht, ir al inicio"],
    "nav.open": ["Open menu", "Abrir menú"],
    "nav.close": ["Close menu", "Cerrar menú"],
    "nav.label": ["Main", "Principal"],
    "nav.what": ["What I do", "Qué hago"],
    "nav.process": ["Process", "Proceso"],
    "projects.title": ["Projects", "Proyectos"],
    "about.title": ["About me", "Sobre mí"],
    "nav.aws": ["AWS Training", "Formación AWS"],
    "nav.contact": ["Contact", "Contacto"],
    "lang.toEs": ["Ver el portafolio en español", "Ver el portafolio en español"],
    "lang.toEn": ["View the portfolio in English", "View the portfolio in English"],
    "hero.status": ["Open to work", "Disponible para trabajar"],
    "hero.h1": ["Samuel Licht's portfolio", "Portafolio de Samuel Licht"],
    "hero.word": ["PORTFOLIO", "PORTAFOLIO"],
    "hero.sub1": ["Full stack development", "Desarrollo Full Stack"],
    "hero.sub3": ["Desktop apps", "Apps de escritorio"],
    "hero.alt": ["Portrait of Samuel Licht wearing round glasses and a black turtleneck", "Retrato de Samuel Licht con gafas redondas y cuello alto negro"],
    "hero.badge": ["CODE · DATA · AI · BACKEND · DESKTOP · WEB · ", "CÓDIGO · DATOS · IA · BACKEND · WEB · "],
    "hero.role": ["Full Stack Developer", "Desarrollador Full Stack"],
    "hero.lead": ["Systems Engineering student focused on full stack development, artificial intelligence and desktop applications. I build solutions that combine local processing, backend architectures, interactive visualization and automation.", "Estudiante de Ingeniería de Sistemas enfocado en el desarrollo Full Stack, inteligencia artificial y aplicaciones de escritorio. Construyo soluciones que integran procesamiento local, arquitecturas backend, visualización interactiva y automatización."],
    "hero.scroll": ["Go to the next section", "Bajar a la siguiente sección"],
    "webdev": ["Web development", "Desarrollo web"],
    "svc.web": ["Interfaces with React, TypeScript and JavaScript: responsive design, interactive 3D visualization with three.js and a good user experience.", "Interfaces con React, TypeScript y JavaScript: diseño responsive, visualización interactiva en 3D con three.js y buena experiencia de usuario."],
    "svc.back": ["REST APIs with Java and Spring Boot, Node.js with Express and Python with FastAPI. Authentication with JWT and OAuth2, Spring Security and SQL and NoSQL databases.", "APIs REST con Java y Spring Boot, Node.js con Express y Python con FastAPI. Autenticación con JWT y OAuth2, Spring Security y bases de datos SQL y NoSQL."],
    "svc.deskT": ["Desktop apps", "Apps de escritorio"],
    "svc.desk": ["Windows apps built with Tauri and Rust, a React interface and local processing, without depending on the cloud.", "Aplicaciones para Windows con Tauri y Rust, interfaz en React y procesamiento local, sin depender de la nube."],
    "svc.aiT": ["AI &amp; data", "IA y datos"],
    "svc.ai": ["RAG chatbots with FAISS, assistants with language and voice models that run locally, and Python to analyze data and automate tasks.", "Chatbots con arquitectura RAG y FAISS, asistentes con modelos de lenguaje y de voz que corren en local, y Python para analizar datos y automatizar tareas."],
    "process.s4p": ["I write automated tests, check endpoints with Postman and fix bugs before publishing.", "Escribo pruebas automáticas, reviso endpoints con Postman y corrijo errores antes de publicar."],
    "process.s5p": ["I publish on Vercel, Render or GitHub Pages, or build the app installer, and keep iterating.", "Publico en Vercel, Render o GitHub Pages, o genero el instalador de la app, y sigo iterando."],
    "about.statement": ["I like creating <em>working projects</em>, improving interfaces, learning new technologies and building applications that solve real problems.", "Me gusta crear <em>proyectos funcionales</em>, mejorar interfaces, aprender nuevas tecnologías y construir aplicaciones que resuelvan problemas reales."],
    "about.body": ["This portfolio is where I document my progress as a developer, from web interfaces to REST APIs, full stack systems, desktop applications and artificial intelligence.", "Este portafolio es el espacio donde voy documentando mi progreso como desarrollador, desde interfaces web hasta APIs REST, sistemas full stack, aplicaciones de escritorio e inteligencia artificial."],
    "about.learningVal": ["Rust, Tauri, local AI models and Flutter", "Rust, Tauri, modelos de IA locales y Flutter"],
    "stack.filter": ["Filter technologies", "Filtrar tecnologías"],
    "stack.desktop": ["Desktop", "Escritorio"],
    "stack.ai": ["AI", "IA"],
    "contact.lead": ["Have an idea, a job opportunity or a project in mind? You can follow my progress on GitHub or download my CV.", "¿Tienes una idea, una oportunidad laboral o un proyecto en mente? Puedes ver mis avances en GitHub o descargar mi hoja de vida."],
    "contact.github": ["Go to GitHub", "Ir a GitHub"],
    "footer.brand": ["Samuel Licht, back to the top", "Samuel Licht, volver al inicio"],
    "footer.top": ["Back to top ↑", "Volver arriba ↑"],
    "skip": ["Skip to content", "Saltar al contenido"],
    "hero.top": ["Samuel Licht — Portfolio", "Samuel Licht — Portafolio"],
    "hero.tags": ["Software <em>/</em> Web <em>/</em> Data", "Software <em>/</em> Web <em>/</em> Datos"],
    "hero.quote": ["Without challenge there is no growth. I build my future with my own hands.", "Sin desafío no hay crecimiento. El futuro lo construyo con mis propias manos."],
    "hero.statAws": ["AWS courses completed", "Cursos AWS completados"],
    "hero.statAreas": ["Areas of study", "Áreas de estudio"],
    "hero.statTools": ["Tools in my stack", "Herramientas en mi stack"],
    "cv": ["Download CV", "Descargar CV"],
    "ai": ["Artificial intelligence", "Inteligencia artificial"],
    "what.title": ["What I do", "Qué hago"],
    "what.lead": ["The areas where I'm growing as a developer and Systems Engineering student.", "Las áreas en las que estoy creciendo como desarrollador y estudiante de Ingeniería de Sistemas."],
    "process.title": ["My process", "Mi proceso"],
    "process.lead": ["How I take an idea from the problem to something deployed and working.", "Cómo llevo una idea desde el problema hasta algo desplegado y funcionando."],
    "process.s1": ["Understand", "Entender"],
    "process.s1p": ["What problem needs solving, for whom and with what requirements.", "Qué problema hay que resolver, para quién y con qué requisitos."],
    "process.s2": ["Design", "Diseñar"],
    "process.s2p": ["I model the data and define the architecture and the interface before writing code.", "Modelo los datos, defino la arquitectura y la interfaz antes de escribir código."],
    "process.s3": ["Build", "Construir"],
    "process.s3p": ["I build it piece by piece with Git, moving forward in small increments.", "Desarrollo por partes con Git, avanzando en entregas pequeñas."],
    "process.s4": ["Test", "Probar"],
    "process.s5": ["Deploy", "Desplegar"],
    "projects.lead": ["Projects I built from start to finish. The code for each one is open on GitHub.", "Proyectos que construí de principio a fin. El código de cada uno está abierto en GitHub."],
    "nova.kind": ["Desktop app · Local AI", "App de escritorio · IA local"],
    "nova.pitch": ["Personal assistant for Windows 11 that works by voice and by text, with all the AI running on the PC itself.", "Asistente personal para Windows 11 que funciona por voz y por texto, con toda la IA corriendo en el propio PC."],
    "nova.p1": ["It wakes up when you say “Activación Nova”, understands you with Whisper and answers in a natural voice. It handles your schedule, reminders and Google Calendar, remembers what you tell it with meaning-based search, creates routines, reads the screen, summarizes PDFs and documents, types dictation into any app and controls windows, volume, brightness and Spotify.", "Se despierta al decir «Activación Nova», entiende con Whisper y responde con voz natural. Maneja agenda, recordatorios y Google Calendar, recuerda lo que le cuentas con búsqueda por significado, crea rutinas, mira la pantalla, resume PDF y documentos, dicta en cualquier app y controla ventanas, volumen, brillo y Spotify."],
    "nova.p2": ["Every action goes through validated tools, and the risky ones ask for permission. No cloud and no subscriptions: the language model, speech recognition and speech synthesis are local and free, and a gaming mode frees up the GPU while you play.", "Cada acción pasa por herramientas validadas y las riesgosas piden permiso. Sin nube ni suscripciones: el modelo de lenguaje, el reconocimiento y la síntesis de voz son locales y gratuitos, y un modo juego libera la GPU cuando juegas."],
    "atlas.kind": ["Web app · Full stack", "App web · Full stack"],
    "atlas.pitch": ["Travel planner that starts with a 3D planet and zooms down to the street map.", "Planificador de viajes que empieza con un planeta 3D y baja hasta el mapa de la calle."],
    "atlas.p": ["Build day-by-day itineraries with routes between stops, AI suggestions that only use real places, Google sign-in and trips you can share. Deployed on free plans.", "Arma itinerarios por días con rutas entre paradas, sugerencias con IA que solo usan lugares reales, inicio de sesión con Google y viajes para compartir. Desplegado en planes gratuitos."],
    "fret.kind": ["Desktop app", "App de escritorio"],
    "fret.pitch": ["My lab for learning electric guitar, all in one app.", "Mi laboratorio para aprender guitarra eléctrica, todo en una sola app."],
    "fret.p": ["Tabs with MIDI playback, a metronome, a microphone tuner, amp presets, a practice routine, a 3D visualizer that reacts to sound and an English module. It runs locally, with no accounts or servers.", "Tablaturas con reproducción MIDI, metrónomo, afinador por micrófono, presets de amplificador, rutina de práctica, visualizador 3D que reacciona al sonido y un módulo de inglés. Funciona local, sin cuentas ni servidores."],
    "rag.title": ["RAG Chatbot", "Chatbot RAG"],
    "rag.pitch": ["Chatbot that answers only with what its documents say.", "Chatbot que responde solo con lo que dicen sus documentos."],
    "rag.p": ["RAG architecture for Latinoamérica Comparte: semantic search with FAISS and multilingual embeddings, result reranking, generation with Qwen and a check that drops any sentence the sources don't back up. It started as a team project at university.", "Arquitectura RAG para Latinoamérica Comparte: búsqueda semántica con FAISS y embeddings multilingües, reordenamiento de resultados, generación con Qwen y una verificación que descarta frases sin respaldo en las fuentes. Empezó como proyecto de equipo en la universidad."],
    "about.p1": ["Working projects", "Proyectos funcionales"],
    "about.p2": ["Polished interfaces", "Interfaces cuidadas"],
    "about.p3": ["Constant learning", "Aprendizaje constante"],
    "about.p4": ["Real problems", "Problemas reales"],
    "about.edu": ["Education", "Formación"],
    "about.eduVal": ["Systems Engineering · Universidad Santo Tomás", "Ingeniería de Sistemas · Universidad Santo Tomás"],
    "about.learning": ["Learning now", "Aprendiendo ahora"],
    "about.langs": ["Languages", "Idiomas"],
    "about.langsVal": ["Native Spanish · Technical English", "Español nativo · Inglés técnico"],
    "aws.title": ["AWS Training", "Formación en AWS"],
    "aws.lead": ["Five courses completed on the AWS training platform between May and October 2026: cloud, data analytics and compute.", "Cinco cursos completados en la plataforma de formación de AWS, de mayo a octubre de 2026: nube, análisis de datos y cómputo."],
    "aws.d1": ["May 27, 2026", "27 may 2026"],
    "aws.d2": ["Jun 4, 2026", "4 jun 2026"],
    "aws.d3": ["Oct 8, 2026", "8 oct 2026"],
    "aws.d4": ["Oct 6, 2026", "6 oct 2026"],
    "aws.c1": ["AWS cloud fundamentals: core services, security, architecture, pricing and support.", "Fundamentos de la nube AWS: servicios principales, seguridad, arquitectura, precios y soporte."],
    "aws.t2": ["Fundamentals of Analytics on AWS – Part 1", "Fundamentals of Analytics on AWS – Parte 1"],
    "aws.c2": ["The 5 Vs of big data and the AWS services that handle them: S3, Redshift, Glue, Kinesis, Athena and more.", "Las 5 V de los macrodatos y los servicios de AWS que las resuelven: S3, Redshift, Glue, Kinesis, Athena y más."],
    "aws.t3": ["Fundamentals of Analytics on AWS – Part 2", "Fundamentals of Analytics on AWS – Parte 2"],
    "aws.c3": ["Data architectures on AWS: data lakes, data warehouses and modern data architecture.", "Arquitecturas de datos en AWS: lagos de datos, almacenes de datos y arquitectura moderna de datos."],
    "aws.c4": ["Getting started with AWS Glue: Data Catalog, crawlers and ETL jobs.", "Primeros pasos con AWS Glue: catálogo de datos, rastreadores y trabajos ETL."],
    "aws.c5": ["AWS compute services: EC2 instances, containers and serverless functions with Lambda.", "Los servicios de cómputo de AWS: instancias EC2, contenedores y funciones sin servidor con Lambda."],
    "aws.tag": ["Course completed", "Curso completado"],
    "stack.title": ["Tools", "Herramientas"],
    "stack.lead": ["Languages, frameworks and tools I work with.", "Lenguajes, frameworks y herramientas con las que trabajo."],
    "stack.all": ["All", "Todo"],
    "stack.db": ["Databases", "Bases de datos"],
    "contact.title": ["Let's build something together", "Construyamos algo juntos"],
    "contact.qr": ["Scan and connect", "Escanea y conecta"],
    "contact.l1": ["Learning.", "Aprendiendo."],
    "contact.l2": ["Building.", "Construyendo."],
    "contact.l3": ["Creating.", "Creando."],
    "projects.more": ["See more on my GitHub <span aria-hidden=\"true\">↗</span>", "Ver más en mi GitHub <span aria-hidden=\"true\">↗</span>"],
    "aws.view": ["View completion record <span aria-hidden=\"true\">↗</span>", "Ver constancia <span aria-hidden=\"true\">↗</span>"],
    "repo": ["Repository <span aria-hidden=\"true\">↗</span>", "Repositorio <span aria-hidden=\"true\">↗</span>"],
    "demo": ["View demo <span aria-hidden=\"true\">↗</span>", "Ver demo <span aria-hidden=\"true\">↗</span>"],
    "contactme": ["Contact me <span aria-hidden=\"true\">→</span>", "Contáctame <span aria-hidden=\"true\">→</span>"],
  };

  var lang = root.lang === "es" ? "es" : "en";
  var t = function (key, l) {
    var row = T[key];
    return row ? row[(l || lang) === "es" ? 1 : 0] : "";
  };

  var setMeta = function (sel, value) {
    var m = document.querySelector(sel);
    if (m) m.setAttribute("content", value);
  };

  function apply(l) {
    lang = l === "es" ? "es" : "en";
    root.lang = lang;
    document.title = t("meta.title");
    setMeta('meta[name="description"]', t("meta.desc"));
    setMeta('meta[property="og:title"]', t("meta.title"));
    setMeta('meta[property="og:description"]', t("meta.og"));
    setMeta('meta[property="og:locale"]', lang === "es" ? "es_CO" : "en_US");
    setMeta('meta[property="og:locale:alternate"]', lang === "es" ? "en_US" : "es_CO");

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (!v) return;
      if (v.indexOf("<") > -1 || v.indexOf("&") > -1) el.innerHTML = v;
      else el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        var v = t(p[1]);
        if (v) el.setAttribute(p[0], v);
      });
    });

    document.querySelectorAll("[data-lang-switch]").forEach(function (btn) {
      var next = lang === "es" ? "en" : "es";
      btn.setAttribute("lang", next);
      btn.setAttribute("aria-label", t(next === "es" ? "lang.toEs" : "lang.toEn"));
    });
  }

  function set(l) {
    if ((l === "es" ? "es" : "en") === lang) return;
    apply(l);
    try { localStorage.setItem(KEY, lang); } catch (e) { /* sin almacenamiento */ }
    document.dispatchEvent(new CustomEvent("sl:lang", { detail: { lang: lang } }));
  }

  apply(lang);
  root.classList.remove("i18n-wait");

  document.querySelectorAll("[data-lang-switch]").forEach(function (btn) {
    btn.addEventListener("click", function () { set(lang === "es" ? "en" : "es"); });
  });

  window.slI18n = { t: function (key) { return t(key); }, set: set, get lang() { return lang; } };
})();
