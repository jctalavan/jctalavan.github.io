(function () {
    var translations = {
        es: {
            'page.title': 'John Talavan — Desarrollador Full-stack',
            'page.lang': 'es',
            'page.description': 'John Talavan — Desarrollador Full-stack con enfoque en .NET. Portfolio personal con proyectos, habilidades y experiencia.',

            'aria.nav': 'Navegación principal',
            'aria.hero': 'Introducción',
            'aria.burger': 'Alternar menú de navegación',

            'nav.about': 'Sobre mí',
            'nav.skills': 'Habilidades',
            'nav.projects': 'Proyectos',
            'nav.interests': 'Intereses',
            'nav.contact': 'Contacto',

            'hero.greeting': '¡Hola, mundo!',
            'hero.title': 'Desarrollador Full-stack &mdash; <strong>.NET &amp; React Specialist</strong>',
            'hero.description': '14+ años construyendo aplicaciones robustas y escalables en toda la pila. Combino arquitectura limpia con diseño front-end moderno para crear software duradero.',
            'hero.cta.primary': 'Ver mi trabajo',
            'hero.cta.outline': 'Contáctame',
            'hero.scroll': 'desplázate para explorar',

            'about.label': '01 / Sobre mí',
            'about.title': 'Un poco sobre <span>mí</span>',
            'about.p1': 'Soy un <strong>desarrollador de software full-stack</strong> afincado en España con más de 14 años de experiencia profesional. Mi especialidad principal es el ecosistema <strong>Microsoft .NET</strong>, donde he diseñado y entregado soluciones empresariales para clientes de múltiples sectores.',
            'about.p2': 'En el front-end trabajo con <strong>React</strong> y CSS moderno para crear interfaces que se sienten rápidas e intuitivas. Me preocupo profundamente por el código limpio, los principios SOLID y el tipo de arquitectura que sigue siendo mantenible años después de la entrega.',
            'about.p3': 'Cuando no estoy programando me encontrarás en el campo de fútbol, recorriendo rutas en bici o viendo baloncesto. Creo que mantenerse activo mantiene la mente ágil y creativa.',
            'about.highlight1': 'Años de experiencia profesional',
            'about.highlight2': 'Proyectos entregados',
            'about.highlight3': 'Tecnología principal',

            'skills.label': '02 / Habilidades',
            'skills.title': 'Stack <span>Tecnológico</span>',
            'skills.backend': 'Back-end',
            'skills.frontend': 'Front-end',
            'skills.devops': 'DevOps &amp; Herramientas',
            'skills.practices': 'Prácticas',

            'projects.label': '03 / Proyectos',
            'projects.title': 'Trabajo <span>Seleccionado</span>',
            'projects.p1.aria': 'Ver proyecto en GitHub',
            'projects.p1.title': 'Portfolio Personal',
            'projects.p1.desc': 'Este mismo sitio — un portfolio limpio con tema Tokyo Night Dark construido con HTML semántico y CSS puro. Diseñado para ser rápido, accesible y sin dependencias.',
            'projects.p2.aria': 'Ver proyecto en GitHub',
            'projects.p2.title': 'Plataforma API Empresarial',
            'projects.p2.desc': 'Una API REST multi-tenant construida con ASP.NET Core, siguiendo principios de Arquitectura Limpia. Incluye autenticación JWT, limitación de tasa y documentación OpenAPI automatizada.',
            'projects.p3.aria': 'Ver proyecto en GitHub',
            'projects.p3.title': 'Dashboard React',
            'projects.p3.desc': 'Un panel de análisis en tiempo real con datos en vivo mediante SignalR, gráficos interactivos y un diseño responsive que funciona perfectamente desde móvil hasta pantallas ultra-anchas.',

            'interests.label': '04 / Intereses',
            'interests.title': 'Más allá del <span>Código</span>',
            'interests.football.name': 'Fútbol',
            'interests.football.desc': 'Jugar y seguir el bello juego',
            'interests.basketball.name': 'Baloncesto',
            'interests.basketball.desc': 'Fan y jugador ocasional en la pista',
            'interests.cycling.name': 'Ciclismo',
            'interests.cycling.desc': 'Rutas de carretera y senderos de montaña',
            'interests.learning.name': 'Aprendizaje',
            'interests.learning.desc': 'Mejora continua en tecnología y más',
            'interests.gaming.name': 'Gaming',
            'interests.gaming.desc': 'Juegos de estrategia e indie',

            'contact.label': '05 / Contacto',
            'contact.title': '<span>Conectemos</span>',
            'contact.p1': 'Siempre estoy abierto a conversaciones interesantes, oportunidades de colaboración o simplemente saludar. No dudes en contactarme por cualquiera de los canales de abajo.',
            'contact.p2': 'Tanto si tienes un proyecto en mente, quieres hablar de arquitectura de software o simplemente charlar de tecnología — mi bandeja de entrada está abierta.',

            'footer.copy': '&copy; 2024 John Talavan &mdash; Construido con <span>♥</span> y código vanilla',

            'lang.btn.es': 'Cambiar a español',
            'lang.btn.en': 'Cambiar a inglés'
        },
        en: {
            'page.title': 'John Talavan — Full-stack Developer',
            'page.lang': 'en',
            'page.description': 'John Talavan — Full-stack Developer with .NET Focus. Personal portfolio showcasing projects, skills, and experience.',

            'aria.nav': 'Main navigation',
            'aria.hero': 'Introduction',
            'aria.burger': 'Toggle navigation menu',

            'nav.about': 'About',
            'nav.skills': 'Skills',
            'nav.projects': 'Projects',
            'nav.interests': 'Interests',
            'nav.contact': 'Contact',

            'hero.greeting': 'Hello, world!',
            'hero.title': 'Full-stack Developer &mdash; <strong>.NET &amp; React Specialist</strong>',
            'hero.description': '14+ years building robust, scalable applications across the full stack. I blend clean architecture with modern front-end craft to ship software that lasts.',
            'hero.cta.primary': 'View My Work',
            'hero.cta.outline': 'Get in Touch',
            'hero.scroll': 'scroll to explore',

            'about.label': '01 / About',
            'about.title': 'A bit about <span>me</span>',
            'about.p1': 'I\'m a <strong>full-stack software developer</strong> based in Spain with over 14 years of professional experience. My core expertise lies in the <strong>Microsoft .NET ecosystem</strong>, where I have designed and delivered enterprise-grade solutions for clients across multiple sectors.',
            'about.p2': 'On the front end I work with <strong>React</strong> and modern CSS to create interfaces that feel fast and intuitive. I care deeply about clean code, SOLID principles, and the kind of architecture that is still maintainable years after delivery.',
            'about.p3': 'When I\'m not coding you\'ll find me on the football pitch, chasing cycling routes, or watching basketball. I believe staying active keeps the mind sharp and creative.',
            'about.highlight1': 'Years of professional experience',
            'about.highlight2': 'Projects delivered',
            'about.highlight3': 'Primary technology focus',

            'skills.label': '02 / Skills',
            'skills.title': 'Tech <span>Stack</span>',
            'skills.backend': 'Back-end',
            'skills.frontend': 'Front-end',
            'skills.devops': 'DevOps &amp; Tools',
            'skills.practices': 'Practices',

            'projects.label': '03 / Projects',
            'projects.title': 'Selected <span>Work</span>',
            'projects.p1.aria': 'View project on GitHub',
            'projects.p1.title': 'Personal Portfolio',
            'projects.p1.desc': 'This very site — a clean, Tokyo Night Dark themed portfolio built with semantic HTML and vanilla CSS. Designed to be fast, accessible, and zero-dependency.',
            'projects.p2.aria': 'View project on GitHub',
            'projects.p2.title': 'Enterprise API Platform',
            'projects.p2.desc': 'A multi-tenant REST API built with ASP.NET Core, following Clean Architecture principles. Includes JWT authentication, rate limiting, and automated OpenAPI documentation.',
            'projects.p3.aria': 'View project on GitHub',
            'projects.p3.title': 'React Dashboard',
            'projects.p3.desc': 'A real-time analytics dashboard with live data via SignalR, interactive charts, and a responsive layout that works seamlessly from mobile to ultra-wide screens.',

            'interests.label': '04 / Interests',
            'interests.title': 'Beyond the <span>Code</span>',
            'interests.football.name': 'Football',
            'interests.football.desc': 'Playing and following the beautiful game',
            'interests.basketball.name': 'Basketball',
            'interests.basketball.desc': 'Fan and occasional court player',
            'interests.cycling.name': 'Cycling',
            'interests.cycling.desc': 'Road routes and mountain trails',
            'interests.learning.name': 'Learning',
            'interests.learning.desc': 'Continuous self-improvement in tech and beyond',
            'interests.gaming.name': 'Gaming',
            'interests.gaming.desc': 'Strategy &amp; indie titles',

            'contact.label': '05 / Contact',
            'contact.title': 'Let\'s <span>Connect</span>',
            'contact.p1': 'I\'m always open to interesting conversations, collaboration opportunities, or just saying hello. Feel free to reach out via any of the channels below.',
            'contact.p2': 'Whether you have a project in mind, want to discuss software architecture, or just want to talk tech — my inbox is open.',

            'footer.copy': '&copy; 2024 John Talavan &mdash; Built with <span>♥</span> and vanilla code',

            'lang.btn.es': 'Switch to Spanish',
            'lang.btn.en': 'Switch to English'
        }
    };

    function applyTranslations(lang) {
        var t = translations[lang];
        if (!t) return;

        document.documentElement.lang = t['page.lang'];
        document.title = t['page.title'];

        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', t['page.description']);

        var nav = document.querySelector('nav.navbar');
        if (nav) nav.setAttribute('aria-label', t['aria.nav']);

        var burger = document.getElementById('navbar-burger');
        if (burger) burger.setAttribute('aria-label', t['aria.burger']);

        var heroSection = document.getElementById('hero');
        if (heroSection) heroSection.setAttribute('aria-label', t['aria.hero']);

        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-html');
            if (t[key] !== undefined) {
                el.innerHTML = t[key];
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-aria');
            if (t[key] !== undefined) {
                el.setAttribute('aria-label', t[key]);
            }
        });

        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            btn.classList.toggle('lang-btn--active', btn.getAttribute('data-lang') === lang);
        });
    }

    function setLanguage(lang) {
        localStorage.setItem('lang', lang);
        applyTranslations(lang);
    }

    var savedLang = localStorage.getItem('lang') || 'es';
    applyTranslations(savedLang);

    document.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            setLanguage(btn.getAttribute('data-lang'));
        });
    });
}());
