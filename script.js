
// ========================================
// TRADUÇÕES
// ========================================

const translations = {

    // PORTUGUÊS
    pt: {
        pageTitle: "Waldair Otto | Desenvolvedor Backend",
        metaDescription: "Waldair Otto, desenvolvedor backend em formação. PHP, MySQL, Python e ESP32.",

        menuLabel: "Abrir menu",
        languageLabel: "Selecionar idioma",

        navAbout: "Sobre",
        navProjects: "Projetos",
        navTechnologies: "Tecnologias",
        navContact: "Contato",

        roleDeveloper: "Desenvolvedor",
        roleBackend: "Backend",
        homeDescription: "Estudo desenvolvimento de sistemas e automação industrial. Gosto de construir coisas que funcionam, do código ao circuito.",
        viewProjects: "Ver projetos",
        talkToMe: "Falar comigo",

        aboutTitle: "Sobre mim",
        course1: "Técnico em Automação Industrial",
        course2: "Aprendizagem Industrial em Programador de Sistemas da Informação",
        course3: "Jovem Programador, Desenvolvimento Web",

        aboutDescription1: "Sou desenvolvedor de sistemas em formação e curso Técnico em Automação Industrial. Trabalho com desenvolvimento (PHP e Python), bancos de dados (MySQL), versionamento com Git e microcontroladores (ESP32).",
        aboutDescription2: "Tenho experiência prática em projetos que unem software e eletrônica para resolver problemas da indústria.",

        projectsTitle: "Projetos",
        taskImageAlt: "Tela do TaskManager",
        taskDescription: "Sistema web para gerenciamento e organização de tarefas, com login e arquitetura MVC própria em PHP.",
        githubLink: "Ver no GitHub",

        senaiImageAlt: "Tela do Mundo Senai",
        senaiDescription: "Aplicação web que monitora uma esteira de produtos com RFID, ligando o sistema à parte física da linha.",

        nextProject: "Próximo projeto",
        nextProjectDescription: "Em construção. Novos projetos aparecem aqui.",

        technologiesTitle: "Tecnologias",
        techPHP: "Back-end e sistemas web dinâmicos.",
        techMySQL: "Banco de dados relacional.",
        techPython: "Automação, aplicações e análise de dados.",
        techESP: "Microcontrolador para projetos de automação.",
        techHTML: "Estrutura e estilo das interfaces web.",
        techJS: "Interação e comportamento nas páginas.",
        techGit: "Controle de versão e colaboração.",

        contactTitle: "Fale comigo",
        footerRole: "Desenvolvedor Backend · Videira/SC"
    },


    // INGLÊS
    en: {
        pageTitle: "Waldair Otto | Backend Developer",
        metaDescription: "Waldair Otto, aspiring backend developer. PHP, MySQL, Python and ESP32.",

        menuLabel: "Open menu",
        languageLabel: "Select language",

        navAbout: "About",
        navProjects: "Projects",
        navTechnologies: "Technologies",
        navContact: "Contact",

        roleDeveloper: "Developer",
        roleBackend: "Backend",
        homeDescription: "I study systems development and industrial automation. I enjoy building things that work, from code to circuits.",
        viewProjects: "View projects",
        talkToMe: "Get in touch",

        aboutTitle: "About me",
        course1: "Technical Course in Industrial Automation",
        course2: "Industrial Training in Information Systems Programming",
        course3: "Young Programmer, Web Development",

        aboutDescription1: "I am an aspiring systems developer currently studying Industrial Automation. I work with software development (PHP and Python), databases (MySQL), version control with Git and microcontrollers (ESP32).",
        aboutDescription2: "I have practical experience in projects that combine software and electronics to solve industrial problems.",

        projectsTitle: "Projects",
        taskImageAlt: "TaskManager interface",
        taskDescription: "Web application for task management and organization, featuring authentication and a custom MVC architecture in PHP.",
        githubLink: "View on GitHub",

        senaiImageAlt: "Mundo Senai interface",
        senaiDescription: "Web application that monitors a product conveyor belt using RFID, connecting the software to the physical production line.",

        nextProject: "Next project",
        nextProjectDescription: "Under development. New projects will appear here.",

        technologiesTitle: "Technologies",
        techPHP: "Back-end development and dynamic web systems.",
        techMySQL: "Relational database management.",
        techPython: "Automation, applications and data analysis.",
        techESP: "Microcontroller for automation projects.",
        techHTML: "Structure and styling of web interfaces.",
        techJS: "Interaction and behavior on web pages.",
        techGit: "Version control and collaboration.",

        contactTitle: "Get in touch",
        footerRole: "Backend Developer · Videira/SC"
    },


    // ESPANHOL
    es: {
        pageTitle: "Waldair Otto | Desarrollador Backend",
        metaDescription: "Waldair Otto, desarrollador backend en formación. PHP, MySQL, Python y ESP32.",

        menuLabel: "Abrir menú",
        languageLabel: "Seleccionar idioma",

        navAbout: "Sobre mí",
        navProjects: "Proyectos",
        navTechnologies: "Tecnologías",
        navContact: "Contacto",

        roleDeveloper: "Desarrollador",
        roleBackend: "Backend",
        homeDescription: "Estudio desarrollo de sistemas y automatización industrial. Me gusta construir cosas que funcionan, desde el código hasta los circuitos.",
        viewProjects: "Ver proyectos",
        talkToMe: "Contáctame",

        aboutTitle: "Sobre mí",
        course1: "Técnico en Automatización Industrial",
        course2: "Formación Industrial en Programación de Sistemas de Información",
        course3: "Joven Programador, Desarrollo Web",

        aboutDescription1: "Soy desarrollador de sistemas en formación y estudio Técnico en Automatización Industrial. Trabajo con desarrollo de software (PHP y Python), bases de datos (MySQL), control de versiones con Git y microcontroladores (ESP32).",
        aboutDescription2: "Tengo experiencia práctica en proyectos que combinan software y electrónica para resolver problemas de la industria.",

        projectsTitle: "Proyectos",
        taskImageAlt: "Interfaz de TaskManager",
        taskDescription: "Sistema web para la gestión y organización de tareas, con inicio de sesión y arquitectura MVC propia en PHP.",
        githubLink: "Ver en GitHub",

        senaiImageAlt: "Interfaz de Mundo Senai",
        senaiDescription: "Aplicación web que monitorea una cinta transportadora de productos mediante RFID, conectando el sistema con la parte física de la línea.",

        nextProject: "Próximo proyecto",
        nextProjectDescription: "En desarrollo. Nuevos proyectos aparecerán aquí.",

        technologiesTitle: "Tecnologías",
        techPHP: "Desarrollo backend y sistemas web dinámicos.",
        techMySQL: "Base de datos relacional.",
        techPython: "Automatización, aplicaciones y análisis de datos.",
        techESP: "Microcontrolador para proyectos de automatización.",
        techHTML: "Estructura y estilo de interfaces web.",
        techJS: "Interacción y comportamiento en las páginas.",
        techGit: "Control de versiones y colaboración.",

        contactTitle: "Contáctame",
        footerRole: "Desarrollador Backend · Videira/SC"
    }
};


// ========================================
// ELEMENTOS
// ========================================

const nav = document.getElementById("nav");
const btn = document.getElementById("btn-menu");
const languageSelect = document.getElementById("language");


// ========================================
// SISTEMA DE IDIOMAS
// ========================================

function changeLanguage(language) {

    // Verifica se o idioma existe
    if (!translations[language]) {
        language = "pt";
    }

    const dictionary = translations[language];

    // Atualiza o idioma do documento
    const htmlLanguages = {
        pt: "pt-BR",
        en: "en",
        es: "es"
    };

    document.documentElement.lang = htmlLanguages[language];

    // Traduz os textos
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (dictionary[key] !== undefined) {
            element.textContent = dictionary[key];
        }

    });

    // Traduz atributos HTML
    document.querySelectorAll("[data-i18n-alt], [data-i18n-aria-label]").forEach(element => {

        if (element.dataset.i18nAlt &&
            dictionary[element.dataset.i18nAlt] !== undefined) {

            element.setAttribute("alt", dictionary[element.dataset.i18nAlt]);
        }

        if (element.dataset.i18nAriaLabel &&
            dictionary[element.dataset.i18nAriaLabel] !== undefined) {

            element.setAttribute(
                "aria-label",
                dictionary[element.dataset.i18nAriaLabel]
            );
        }

    });

    // Traduz atributos específicos, como meta description
    document.querySelectorAll("[data-i18n-attr]").forEach(element => {

        const [attribute, key] = element.dataset.i18nAttr.split(":");

        if (dictionary[key] !== undefined) {
            element.setAttribute(attribute, dictionary[key]);
        }

    });

    // Atualiza a preferência do usuário
    localStorage.setItem("language", language);

    // Atualiza o seletor
    languageSelect.value = language;
}


// ========================================
// EVENTO DO SELETOR
// ========================================

languageSelect.addEventListener("change", () => {
    changeLanguage(languageSelect.value);
});


// ========================================
// RECUPERAR IDIOMA SALVO
// ========================================

const savedLanguage = localStorage.getItem("language") || "pt";

changeLanguage(savedLanguage);


// ========================================
// MENU MOBILE
// ========================================

function setMenu(open) {

    nav.classList.toggle("open", open);

    btn.setAttribute("aria-expanded", String(open));

    btn.querySelector("i").className = open
        ? "fa fa-times"
        : "fa fa-bars";

}

btn.addEventListener("click", () => {

    setMenu(!nav.classList.contains("open"));

});

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => setMenu(false));

});
