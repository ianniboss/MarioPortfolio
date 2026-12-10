export const profileData = {
  name: "Ian Bin Syahrul Azlan",
  title: "Développeur d'applications | Conception, développement et validation",
  tagline: "Étudiant en 3ᵉ année d'informatique à l'IUT Paul Sabatier (Toulouse), après un stage de 12 semaines au CNRS. À la recherche d'un stage de fin d'études de 12 à 16 semaines à partir du 1ᵉʳ mars 2027.",
  avatar: "/img/profile.webp",
  email: "ianhafiz9999@gmail.com",
  phone: "+33 7 44 43 99 59",
  phoneHref: "tel:+33744439959",
  location: "Toulouse, France",
  nationality: "Malaisien",
  github: "https://github.com/ianniboss",
  linkedin: "https://linkedin.com/in/ian-hafiz-syahrul-azlan"
};

// Les 3 compétences métier de 3ᵉ année (Réaliser, Optimiser, Collaborer)
export const skillsData = [
  {
    id: 1,
    slug: "realiser-applications",
    icon: "layers",
    color: "#ef4444"
  },
  {
    id: 2,
    slug: "optimiser-logiciels",
    icon: "gauge",
    color: "#38bdf8"
  },
  {
    id: 3,
    slug: "collaborer-equipe-it",
    icon: "users",
    color: "#22c55e"
  }
];

export const projectsData = [
  {
    id: 1,
    title: "Stage Développeur Web | CNRS - CBI (ISFinder)",
    image: "/img/apache.webp",
    screenshots: ["/img/apache.webp"],
    technologies: ["PHP 8.5", "Migration Legacy", "BLAST", "CAPTCHA", "Linux", "SQL"],
    demo: "https://www-is.biotoul.fr",
    source: null,
    category: "Stage professionnel",
    year: "2026",
    duration: "12 semaines (avril - juin 2026)",
    competencies: [1, 2, 3]
  },
  {
    id: 2,
    title: "Rantau - Plateforme de ressources étudiantes",
    image: "/img/malaysian-hub.webp",
    screenshots: ["/img/malaysian-hub.webp"],
    technologies: ["React", "Tailwind CSS", "FastAPI", "Firebase", "Leaflet"],
    demo: null,
    source: "https://github.com/ianniboss/rantau",
    category: "Projet personnel (en cours)",
    year: "2025 - présent",
    duration: "En cours",
    competencies: [1, 2]
  },
  {
    id: 3,
    title: "Se Garer Sur Toulouse",
    image: "/img/parking.webp",
    screenshots: ["/img/parking.webp"],
    technologies: ["Java", "Eclipse / WindowBuilder", "SQL / SQLite", "Scrum", "Git"],
    demo: null,
    source: "https://github.com/ianniboss/se-garer-sur-toulouse",
    category: "Projet en équipe",
    year: "2025",
    duration: "Projet d'équipe",
    competencies: [1, 2, 3],
    hasScrumProofSlot: true,
    // TODO: replace null with your Scrum proof image path in public/img/
    scrumProofImage: null
  },
  {
    id: 4,
    title: "Application de gestion des ventes (produits agricoles)",
    image: "/img/tomato.webp",
    screenshots: [
      "/img/tomato.webp",
      "/img/tomato-1.webp",
      "/img/tomato-2.webp",
      "/img/tomato-3.webp",
      "/img/tomato-4.webp",
      "/img/tomato-5.webp",
      "/img/tomato-6.webp",
      "/img/tomato-7.webp",
      "/img/tomato-8.webp"
    ],
    technologies: ["Java", "UML (Modelio)", "IHM Swing", "Logique métier", "Git"],
    demo: null,
    source: "https://github.com/ianniboss/S201_TOMATES",
    category: "Projet académique",
    year: "2025",
    duration: "Projet académique",
    competencies: [1, 3]
  }
];

// Autres dépôts publics vérifiés sur GitHub (github.com/ianniboss)
export const otherGithubProjects = [
  {
    id: "football-team-manager",
    nameFr: "Football Team Manager",
    nameEn: "Football Team Manager",
    descFr: "Application web PHP/MySQL en architecture MVC pour gérer joueurs, matchs et sécurité applicative.",
    descEn: "PHP/MySQL MVC web app for managing players, matches, and web application security.",
    tech: ["PHP", "MySQL", "MVC"],
    source: "https://github.com/ianniboss/football-team-manager",
    demo: "https://ftm.wuaze.com"
  },
  {
    id: "trilingue-translator",
    nameFr: "Traducteur trilingue",
    nameEn: "Trilingual Translator",
    descFr: "Outil de traduction simultanée en malais, anglais et français déployé sur GitHub Pages.",
    descEn: "Simultaneous Malay, English, and French translation tool deployed on GitHub Pages.",
    tech: ["React", "API IA", "Tailwind CSS"],
    source: "https://github.com/ianniboss/trilingue-translator",
    demo: "https://ianniboss.github.io/trilingue-translator/"
  },
  {
    id: "projet-r4A10",
    nameFr: "Application de messagerie instantanée",
    nameEn: "Instant Messaging Web App",
    descFr: "Application web de messagerie instantanée développée en JavaScript et technologies web modernes.",
    descEn: "Instant messaging web application built with modern web technologies.",
    tech: ["JavaScript", "Web", "Temps réel"],
    source: "https://github.com/ianniboss/projet-r4A10",
    demo: null
  },
  {
    id: "mini-projet-c",
    nameFr: "Outil de chiffrement en C",
    nameEn: "C Encryption CLI Tool",
    descFr: "Programme en ligne de commande en C (chiffrements César et Vigenère) avec Makefile.",
    descEn: "Command-line encryption utility in C (Caesar and Vigenère ciphers) with Makefile.",
    tech: ["C", "CLI", "Makefile"],
    source: "https://github.com/ianniboss/MiniProjetC_BINSYAHRULAZLAN_HILAIRE",
    demo: null
  },
  {
    id: "bmi-calculator",
    nameFr: "Calculateur d'IMC (mobile)",
    nameEn: "BMI Calculator (Mobile)",
    descFr: "Application mobile multiplateforme de calcul d'IMC développée avec Flutter.",
    descEn: "Cross-platform mobile BMI calculator built with Flutter.",
    tech: ["Flutter", "Dart", "Mobile"],
    source: "https://github.com/ianniboss/bmi_calculator",
    demo: null
  }
];

export const socialLinks = [
  { name: "GitHub", icon: "github", url: "https://github.com/ianniboss" },
  { name: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/ian-hafiz-syahrul-azlan" },
  { name: "E-mail", icon: "mail", url: "mailto:ianhafiz9999@gmail.com" },
  { name: "+33 7 44 43 99 59", icon: "phone", url: "tel:+33744439959" }
];
