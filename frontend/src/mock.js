export const profileData = {
  name: "Ian Bin Syahrul Azlan",
  title: "Développeur d'applications — Conception, développement et validation",
  tagline: "Étudiant en 3ᵉ année d'informatique à l'IUT Paul Sabatier (Toulouse), après un stage de 12 semaines au CNRS. À la recherche d'un stage de fin d'études de 12 à 16 semaines à partir du 1er mars 2027.",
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
    title: "Stage Développeur Web — CNRS - CBI (ISFinder)",
    image: "/img/apache.webp",
    screenshots: ["/img/apache.webp"],
    technologies: ["PHP 8.5", "Migration Legacy", "BLAST", "CAPTCHA", "Linux", "SQL"],
    demo: null,
    source: null,
    category: "Stage professionnel",
    year: "2026",
    duration: "12 semaines (Avril – Juin 2026)",
    competencies: [1, 2, 3]
  },
  {
    id: 2,
    title: "Rantau — Plateforme de ressources étudiantes",
    image: "/img/malaysian-hub.webp",
    screenshots: ["/img/malaysian-hub.webp"],
    technologies: ["React", "Tailwind CSS", "FastAPI", "Firebase", "Authentification"],
    demo: null,
    source: "https://github.com/ianniboss/malaysian-students-resource-hub",
    category: "Projet personnel (en cours)",
    year: "2025 – Présent",
    duration: "En cours",
    competencies: [1, 2]
  },
  {
    id: 3,
    title: "Se Garer Sur Toulouse",
    image: "/img/parking.webp",
    screenshots: ["/img/parking.webp"],
    technologies: ["Java", "Eclipse / WindowBuilder", "PL/SQL", "SCRUM", "Git"],
    demo: null,
    source: "https://github.com/ianniboss/se-garer-sur-toulouse",
    category: "Projet en équipe",
    year: "2025",
    duration: "Projet d'équipe",
    competencies: [1, 2, 3]
  },
  {
    id: 4,
    title: "Application de gestion des ventes — Produits agricoles",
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

export const socialLinks = [
  { name: "GitHub", icon: "github", url: "https://github.com/ianniboss" },
  { name: "LinkedIn", icon: "linkedin", url: "https://linkedin.com/in/ian-hafiz-syahrul-azlan" },
  { name: "E-mail", icon: "mail", url: "mailto:ianhafiz9999@gmail.com" },
  { name: "+33 7 44 43 99 59", icon: "phone", url: "tel:+33744439959" }
];
