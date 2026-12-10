export const translations = {
  fr: {
    nav: {
      home: 'Accueil',
      skills: 'Compétences',
      projects: 'Projets',
      cv: 'CV',
      contact: 'Contact'
    },

    a11y: {
      skipToContent: 'Aller au contenu principal',
      logoHomeLabel: "Ian Bin Syahrul Azlan - Retour à l'accueil",
      primaryNav: 'Navigation principale',
      mobileNav: 'Navigation mobile',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      footerNav: 'Liens de pied de page',
      filterProjectsLabel: 'Filtrer les projets par compétence',
      cvVersionLabel: 'Version du CV',
      portraitAltPrefix: 'Portrait de',
      projectImageAltPrefix: 'Illustration du projet',
      screenshotAltPrefix: 'Capture',
      screenshotAltConnector: 'du projet'
    },

    analytics: {
      regionLabel: "Consentement aux statistiques d'audience",
      title: 'Aider à améliorer ce portfolio ?',
      copy: "J'utilise des statistiques respectueuses de la vie privée pour comprendre quelles sections sont utiles. Aucun suivi ne se charge sans votre accord.",
      decline: 'Refuser',
      accept: 'Accepter'
    },

    hero: {
      badge: "Recherche stage de fin d'études (12 à 16 semaines) dès le 1ᵉʳ mars 2027",
      name: 'Ian Bin Syahrul Azlan',
      title: "Développeur d'applications | Conception, développement et validation",
      tagline:
        "Étudiant en 3ᵉ année d'informatique à l'IUT Paul Sabatier (Toulouse), après un stage de 12 semaines au CNRS (CBI - ISFinder). Je conçois, modernise et sécurise des applications web et logicielles fiables.",
      projectsBtn: 'Découvrir mes projets',
      cvBtn: 'Consulter mon CV',
      contactBtn: 'Me contacter',
      location: 'Toulouse, France',
      stackLabel: 'Technologies principales'
    },

    skills: {
      title: 'Compétences',
      subtitle:
        "Présentation de mes trois compétences clés en développement applicatif, optimisation et travail en équipe technique, construites de la 1ʳᵉ à la 3ᵉ année jusqu'à la mise en production au CNRS.",
      progressionLabel: 'Progression (1ʳᵉ → 3ᵉ année)',
      knowHowLabel: 'Savoir-faire techniques et méthodologiques',
      relatedProjectsLabel: 'Projets illustrant cette compétence',
      viewProjectHint: 'Voir la fiche projet',
      beyondCurriculum: {
        title: 'Compétences hors programme',
        todoPlaceholder: 'TODO : ajouter vos compétences hors programme ici.',
        // TODO: renseigner la liste de vos compétences personnelles / autodidactes
        items: []
      },
      items: [
        {
          id: 1,
          shortLabel: "Réalisation d'applications",
          name: "Conception, évolution et mise en production d'applications multisupports",
          progression:
            "En 1ʳᵉ année, j'ai conçu mes premières applications Java structurées en UML. En 2ᵉ année, j'ai développé une application complète en équipe avec une base relationnelle (SQL et SQLite) et une interface graphique. En 3ᵉ année, j'ai franchi le cap de la maintenance évolutive et de la mise en production au CNRS (migration PHP 8.5, outils d'administration) ainsi que d'une architecture web moderne React/FastAPI/Firebase.",
          knowHow: [
            "Conception logicielle et modélisation d'architecture (UML/Modelio, séparation logique métier / interface, principes orientés objet).",
            "Développement web et logiciel multisupport (Java, PHP 8.5, Python, React, FastAPI, Tailwind CSS, Firebase, SQL et SQLite).",
            "Maintenance évolutive, rétro-ingénierie de code existant, tests et mise en production sur environnements Linux/Apache2/Docker."
          ]
        },
        {
          id: 2,
          shortLabel: 'Optimisation & sécurité',
          name: "Audit, analyse de performance et sécurisation logicielle",
          progression:
            "Je suis passé de la structuration de requêtes et de modèles de données en 1ʳᵉ et 2ᵉ années (SQL et SQLite, bases relationnelles) à l'audit critique d'une plateforme scientifique en production en 3ᵉ année : isolation d'un risque majeur d'architecture (écritures externes en base interne), refonte du CAPTCHA, modernisation du module BLAST et optimisation des échanges API.",
          knowHow: [
            "Audit d'applications existantes, détection et isolation de risques critiques d'architecture et de sécurité.",
            "Conception et optimisation de bases de données relationnelles et NoSQL (SQL et SQLite, MariaDB, Firestore).",
            "Refonte de modules sensibles (CAPTCHA, recherche scientifique BLAST), débogage approfondi et fiabilisation des performances."
          ]
        },
        {
          id: 3,
          shortLabel: 'Collaboration & pilotage IT',
          name: "Coordination technique, veille technologique et travail en équipe IT",
          progression:
            "Initié au versionnement Git et au travail de groupe en 1ʳᵉ année, j'ai pratiqué la méthode agile Scrum sur un projet complet en 2ᵉ année, avant d'intervenir en 3ᵉ année au sein d'une équipe de recherche du CNRS : recueil des besoins métier, livraison de quatre outils d'administration et documentation pour la maintenance.",
          knowHow: [
            "Travail collaboratif en méthode agile Scrum (sprints, suivi de tâches, gestion de versions Git/GitHub).",
            "Compréhension des enjeux métier et livraison d'outils d'administration adaptés aux utilisateurs finaux.",
            "Veille technologique active (cloud AWS, IA générative, sécurité web) et communication fluide en environnement international (français B2, anglais C2)."
          ]
        }
      ]
    },

    projects: {
      title: 'Projets & expériences',
      subtitle:
        "Chaque réalisation présente le contexte client, le besoin, la solution technique mise en œuvre et les résultats obtenus, avec un lien direct vers les compétences mobilisées.",
      viewDetails: 'Voir la fiche complète',
      liveDemo: 'Démo en ligne',
      source: 'Code source',
      sourceUnavailable: 'Dépôt privé',
      noDemo: 'Hors ligne',
      competenciesLabel: 'Compétences mobilisées',
      filterAll: 'Tous les projets',
      otherGithubTitle: 'Autres dépôts publics sur GitHub',
      otherGithubSubtitle:
        'Sélection complémentaire de réalisations open source disponibles directement sur mon profil GitHub.',
      viewAllGithub: 'Voir tous mes dépôts sur GitHub',
      labels: {
        clientContext: 'Contexte / Client',
        need: 'Besoin',
        solution: 'Solution technique',
        results: 'Résultats',
        techStack: 'Technologies utilisées',
        competencies: 'Compétences mobilisées',
        scrumProof: 'Preuve Scrum',
        scrumProofTodo: 'TODO : ajouter une image de preuve Scrum ici.'
      },
      itemsById: {
        1: {
          title: 'Stage Développeur Web | CNRS - CBI (ISFinder)',
          category: 'Stage professionnel',
          summary:
            "Migration d'ISFinder/ISadmin vers PHP 8.5 en production, isolation d'un risque critique d'architecture, refonte CAPTCHA/BLAST et création de 4 outils d'administration.",
          clientContext:
            "Stage de 12 semaines (avril - juin 2026) au Centre de Biologie Intégrative (CNRS - CBI, Toulouse) sur la plateforme scientifique de référence ISFinder et son interface d'administration ISadmin, utilisées en production par des chercheurs internationaux.",
          need:
            "Moderniser une plateforme PHP historique vers PHP 8.5 sans interrompre le service, corriger les failles architecturales et outiller les administrateurs pour la gestion quotidienne des données scientifiques.",
          solution:
            "Migration progressive du code PHP legacy vers PHP 8.5 ; audit ayant permis d'identifier et d'isoler un risque critique d'architecture (écritures externes en base interne) ; reconstruction complète du CAPTCHA ; modernisation du module de recherche BLAST ; développement de 4 outils d'administration (export CSV, gestion des références, détection de fiches incomplètes).",
          results:
            "Plateforme de recherche sécurisée et compatible PHP 8.5 en production, suppression d'un vecteur de risque critique sur la base interne et gain de temps significatif pour l'équipe d'administration grâce aux 4 nouveaux outils."
        },
        2: {
          title: 'Rantau - Plateforme de ressources étudiantes',
          category: 'Projet personnel (en cours)',
          summary:
            "Plateforme web de partage de ressources administratives et d'événements étudiants construite avec React, Tailwind CSS, FastAPI et Firebase.",
          clientContext:
            "Projet personnel en développement continu, destiné aux étudiants internationaux et malaisiens en France cherchant un point d'accès unique aux démarches administratives et à la vie associative.",
          need:
            "Centraliser des informations administratives fiables, gérer les comptes utilisateurs de manière sécurisée et permettre la publication et la consultation rapide d'événements étudiants.",
          solution:
            "Architecture découplée combinant un front-end responsive en React et Tailwind CSS, une API back-end en FastAPI (Python) et Firebase pour l'authentification et la gestion structurée des données.",
          results:
            "Socle applicatif fonctionnel (authentification, gestion des données et partage de ressources) disponible sur GitHub et en évolution régulière avec de nouvelles fonctionnalités communautaires."
        },
        3: {
          title: 'Se Garer Sur Toulouse',
          category: 'Projet en équipe',
          summary:
            "Application Java de gestion du stationnement toulousain avec base de données relationnelle SQL et SQLite, interface Eclipse/WindowBuilder et pilotage en Scrum.",
          clientContext:
            "Projet informatique mené en équipe sur le thème de la gestion du stationnement urbain à Toulouse, organisé selon la méthodologie agile Scrum.",
          need:
            "Offrir une application desktop fiable permettant de gérer les zones de stationnement, les utilisateurs et les données tarifaires sur une base relationnelle cohérente.",
          solution:
            "Conception et implémentation d'une base de données relationnelle en SQL et SQLite, développement d'une interface graphique Java avec Eclipse (WindowBuilder) et coordination des sprints en équipe Scrum via Git.",
          results:
            "Application complète et fonctionnelle livrée en équipe, validant l'intégration Java avec SQL et SQLite et la conduite de projet agile."
        },
        4: {
          title: 'Application de gestion des ventes (produits agricoles)',
          category: 'Projet académique',
          summary:
            "Modélisation UML sous Modelio et développement en Java de la logique métier et de l'interface utilisateur pour la gestion des stocks et des ventes.",
          clientContext:
            "Projet académique de développement logiciel visant à concevoir une application de vente et de suivi de stock pour des produits agricoles à partir d'un cahier des charges.",
          need:
            "Disposer d'un outil desktop clair pour consulter le catalogue, gérer les commandes et suivre l'état des stocks sans erreur de saisie.",
          solution:
            "Modélisation complète de l'architecture logicielle en diagrammes UML sous Modelio, puis implémentation en Java de la logique métier et de l'interface graphique (IHM).",
          results:
            "Application Java opérationnelle répondant au cahier des charges, avec une séparation claire entre modélisation, logique métier et interface utilisateur."
        }
      }
    },

    cv: {
      title: 'Curriculum Vitae',
      subtitle:
        "Consultez directement mon CV intégré ci-dessous ou téléchargez la version PDF en français ou en anglais.",
      frenchTab: 'Aperçu CV français (PDF)',
      englishTab: 'Aperçu CV anglais (PDF)',
      downloadFr: 'Télécharger mon CV en français (PDF)',
      downloadEn: 'Télécharger mon CV en anglais (PDF)',
      openNewTab: 'Ouvrir dans un nouvel onglet',
      fallbackText:
        "Votre navigateur ne permet pas l'affichage intégré du PDF. Utilisez les boutons ci-contre pour télécharger ou ouvrir le document.",
      videoTitle: 'Présentation vidéo (CV vidéo)',
      videoSubtitle:
        'Découvrez mon parcours, mes projets et ma recherche de stage au format vidéo.',
      watchOnYoutube: 'Ouvrir sur YouTube',
      highlightsTitle: 'En bref',
      highlights: [
        { label: 'Formation', value: "3ᵉ année d'informatique, IUT Paul Sabatier (Toulouse)" },
        { label: 'Expérience récente', value: 'Stage développeur web de 12 semaines au CNRS - CBI (ISFinder)' },
        { label: 'Disponibilité', value: "Stage de fin d'études (12 à 16 semaines) à partir du 1ᵉʳ mars 2027" },
        { label: 'Langues', value: 'Malais (natif), anglais (C2, bilingue), français (B2)' },
        { label: 'Coordonnées', value: 'Toulouse, France · +33 7 44 43 99 59' }
      ]
    },

    contact: {
      title: 'Contact',
      subtitle:
        "Vous recrutez un stagiaire développeur pour mars 2027 ou souhaitez échanger sur mes projets ? Envoyez-moi un message ci-dessous ou contactez-moi directement.",
      requiredNote: "Les champs marqués d'un astérisque (*) sont obligatoires.",
      name: 'Nom complet',
      emailAddress: 'Adresse e-mail',
      message: 'Message',
      namePlaceholder: 'Ex. : Marie Dupont',
      emailPlaceholder: 'Ex. : marie.dupont@entreprise.fr',
      messagePlaceholder: "Précisez votre besoin, l'offre de stage ou votre question...",
      sendBtn: 'Envoyer le message',
      sendingBtn: 'Envoi en cours...',
      socialTitle: 'Coordonnées & liens directs',
      directEmailLabel: 'Ou contactez-moi directement :',
      errors: {
        summary: 'Veuillez corriger les champs indiqués ci-dessous (votre saisie a été conservée) :',
        nameRequired: 'Veuillez indiquer votre nom complet (au moins 2 caractères).',
        emailRequired: 'Veuillez renseigner une adresse e-mail.',
        emailInvalid: "Le format de l'adresse e-mail semble invalide (ex. : nom@domaine.fr).",
        messageRequired: 'Veuillez rédiger un message (au moins 10 caractères).'
      },
      toastTitle: 'Message envoyé',
      toastDescription: 'Merci pour votre message. Je vous répondrai dans les plus brefs délais.',
      toastFailedTitle: "Échec de l'envoi",
      toastFailedDescription:
        "Une erreur technique est survenue. Votre saisie est conservée : vous pouvez réessayer ou m'écrire par e-mail.",
      toastConfigMissing:
        "Le service d'envoi n'est pas configuré sur cet environnement. Votre saisie est conservée : utilisez mon e-mail ou mon numéro ci-dessous pour me joindre directement."
    },

    footer: {
      craftedBy: 'Conçu et développé par',
      by: 'Ian Bin Syahrul Azlan',
      copyright: '© 2026 Ian Bin Syahrul Azlan. Tous droits réservés.',
      githubLabel: 'Profil GitHub',
      legalLabel: 'Mentions légales'
    },

    legal: {
      title: 'Mentions légales',
      backHome: "Retour à l'accueil",
      sections: [
        {
          heading: '1. Éditeur du site',
          body: "Ce site portfolio est édité à titre personnel par Ian Bin Syahrul Azlan, étudiant en informatique résidant à Toulouse, France. Contact : ianhafiz9999@gmail.com | +33 7 44 43 99 59."
        },
        {
          heading: '2. Hébergement',
          body: "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (https://vercel.com)."
        },
        {
          heading: '3. Propriété intellectuelle',
          body: "L'ensemble des textes, captures d'écran de projets et éléments graphiques présentés sur ce site sont la propriété de leur auteur ou utilisés à des fins de présentation de réalisations personnelles, académiques et professionnelles. Toute reproduction non autorisée est interdite."
        },
        {
          heading: '4. Données personnelles et formulaire de contact',
          body: "Les informations saisies dans le formulaire de contact (nom, adresse e-mail, message) sont utilisées uniquement pour répondre à votre demande. Elles ne sont ni cédées ni vendues à des tiers. Conformément au RGPD, vous pouvez demander la suppression de vos échanges en écrivant à ianhafiz9999@gmail.com."
        }
      ]
    },

    notFound: {
      code: '404',
      title: 'Page introuvable',
      description:
        "La page que vous recherchez n'existe pas ou a été déplacée. Vous pouvez revenir à l'accueil ou accéder directement à mes projets.",
      backHome: "Retour à l'accueil",
      viewProjects: 'Voir mes projets'
    }
  },

  en: {
    nav: {
      home: 'Home',
      skills: 'Skills',
      projects: 'Projects',
      cv: 'CV',
      contact: 'Contact'
    },

    a11y: {
      skipToContent: 'Skip to main content',
      logoHomeLabel: 'Ian Bin Syahrul Azlan - Back to home',
      primaryNav: 'Primary navigation',
      mobileNav: 'Mobile navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      footerNav: 'Footer links',
      filterProjectsLabel: 'Filter projects by skill',
      cvVersionLabel: 'CV version',
      portraitAltPrefix: 'Portrait of',
      projectImageAltPrefix: 'Preview of project',
      screenshotAltPrefix: 'Screenshot',
      screenshotAltConnector: 'of project'
    },

    analytics: {
      regionLabel: 'Analytics consent',
      title: 'Help improve this portfolio?',
      copy: 'I use privacy-friendly analytics to understand which sections are useful. No tracking loads unless you accept.',
      decline: 'Decline',
      accept: 'Accept'
    },

    hero: {
      badge: 'Seeking a Final-Year Internship (12 to 16 weeks) starting March 1, 2027',
      name: 'Ian Bin Syahrul Azlan',
      title: 'Application Developer | Design, Development & Validation',
      tagline:
        '3rd-year Computer Science student at IUT Paul Sabatier (Toulouse), following a 12-week web development internship at CNRS (CBI - ISFinder). I build, modernize, and secure reliable web and software applications.',
      projectsBtn: 'Explore Projects',
      cvBtn: 'View My CV',
      contactBtn: 'Contact Me',
      location: 'Toulouse, France',
      stackLabel: 'Core Technologies'
    },

    skills: {
      title: 'Skills',
      subtitle:
        'Overview of my three core professional skills in application development, software optimization, and IT teamwork, built from Year 1 through production delivery at CNRS.',
      progressionLabel: 'Progression (Year 1 → Year 3)',
      knowHowLabel: 'Technical & Methodological Know-How',
      relatedProjectsLabel: 'Projects illustrating this skill',
      viewProjectHint: 'Open project details',
      beyondCurriculum: {
        title: 'Skills beyond the curriculum',
        todoPlaceholder: 'TODO: add your skills beyond the curriculum here.',
        // TODO: populate this list with your own personal / self-taught skills
        items: []
      },
      items: [
        {
          id: 1,
          shortLabel: 'Application Development',
          name: 'Design, Evolution, and Production Deployment of Multi-Platform Applications',
          progression:
            'In Year 1, I modeled and built my first Java applications with UML. In Year 2, I delivered a full team application with a SQL and SQLite relational database and Java GUI. In Year 3, I moved to production maintenance and modernization at CNRS (PHP 8.5 migration, admin tools) alongside a modern React/FastAPI/Firebase web platform.',
          knowHow: [
            'Software design and architecture modeling (UML/Modelio, business logic / UI separation, object-oriented principles).',
            'Multi-platform web and software development (Java, PHP 8.5, Python, React, FastAPI, Tailwind CSS, Firebase, SQL and SQLite).',
            'Evolutionary maintenance, legacy code reverse-engineering, testing, and deployment on Linux/Apache2/Docker.'
          ]
        },
        {
          id: 2,
          shortLabel: 'Optimization & Security',
          name: 'Auditing, Performance Analysis, and Software Security',
          progression:
            'Progressed from relational database design (SQL and SQLite) in Years 1 and 2 to auditing a live production research platform in Year 3: isolating a critical architectural risk (external writes to the internal database), rebuilding the CAPTCHA, modernizing the BLAST search module, and optimizing API data flows.',
          knowHow: [
            'Auditing existing applications to identify and isolate critical architectural and security risks.',
            'Designing and optimizing relational and NoSQL databases (SQL and SQLite, MariaDB, Firestore).',
            'Rebuilding critical modules (CAPTCHA, BLAST search), deep debugging, and performance hardening.'
          ]
        },
        {
          id: 3,
          shortLabel: 'IT Team Collaboration',
          name: 'Technical Coordination, Technology Watch, and IT Team Collaboration',
          progression:
            'Started with Git version control and group work in Year 1, practiced Agile Scrum on a full team application in Year 2, and joined a CNRS research team in Year 3 to gather domain requirements, deliver four administration tools, and document production changes.',
          knowHow: [
            'Agile Scrum teamwork (sprints, backlog tracking, Git/GitHub workflows).',
            'Translating user needs into practical administration tools for technical and non-technical stakeholders.',
            'Active technology watch (AWS Cloud, generative AI, web security) and fluent communication (French B2, English C2).'
          ]
        }
      ]
    },

    projects: {
      title: 'Projects & Experience',
      subtitle:
        'Each project details the client context, need, technical solution, and results, directly linked to the skills applied.',
      viewDetails: 'View Full Details',
      liveDemo: 'Live Demo',
      source: 'Source Code',
      sourceUnavailable: 'Private Repo',
      noDemo: 'Offline',
      competenciesLabel: 'Skills applied',
      filterAll: 'All projects',
      otherGithubTitle: 'Other Public GitHub Repositories',
      otherGithubSubtitle:
        'Additional open-source projects and technical exercises available directly on my GitHub profile.',
      viewAllGithub: 'View all repositories on GitHub',
      labels: {
        clientContext: 'Context / Client',
        need: 'Need',
        solution: 'Technical Solution',
        results: 'Results',
        techStack: 'Tech Stack',
        competencies: 'Skills Applied',
        scrumProof: 'Scrum proof',
        scrumProofTodo: 'TODO: add a Scrum proof image here.'
      },
      itemsById: {
        1: {
          title: 'Web Developer Intern | CNRS - CBI (ISFinder)',
          category: 'Professional Internship',
          summary:
            'Migrated ISFinder/ISadmin from legacy PHP to PHP 8.5 in production, isolated a critical architectural risk, rebuilt CAPTCHA/BLAST, and created 4 admin tools.',
          clientContext:
            '12-week internship (April - June 2026) at CNRS - CBI (Toulouse) on the ISFinder scientific research platform and its ISadmin back-office used in production by researchers worldwide.',
          need:
            'Upgrade a legacy PHP codebase to PHP 8.5 without service disruption, resolve architectural vulnerabilities, and equip administrators with reliable data-management utilities.',
          solution:
            'Progressive migration to PHP 8.5; architectural audit identifying and isolating a critical risk (external writes to the internal database); full CAPTCHA rebuild; modernization of the BLAST search module; development of 4 administration tools (CSV export, reference management, incomplete-record detection).',
          results:
            'Delivered a secured, PHP 8.5-ready research platform in production, eliminated a critical internal-database risk, and streamlined daily administration with 4 new dedicated tools.'
        },
        2: {
          title: 'Rantau - Student Resource Platform',
          category: 'Personal Project (In Progress)',
          summary:
            'Web platform for sharing administrative guides and student events built with React, Tailwind CSS, FastAPI, and Firebase.',
          clientContext:
            'Ongoing personal project designed for international and Malaysian students in France needing a single hub for administrative procedures and community events.',
          need:
            'Centralize reliable administrative guides, secure user accounts, and make student events easy to publish and browse.',
          solution:
            'Decoupled web architecture combining a responsive React + Tailwind CSS front-end, a FastAPI (Python) back-end, and Firebase for authentication and structured data management.',
          results:
            'Working application foundation (authentication, data management, resource sharing) available on GitHub and continuously expanded.'
        },
        3: {
          title: 'Se Garer Sur Toulouse',
          category: 'Team Project',
          summary:
            'Java urban parking management application with a SQL and SQLite relational database, Eclipse/WindowBuilder GUI, and Scrum teamwork.',
          clientContext:
            'Team software project built around urban parking management in Toulouse using the Agile Scrum methodology.',
          need:
            'Deliver a reliable desktop application managing parking zones, users, and tariffs backed by a consistent relational database.',
          solution:
            'Designed and implemented a SQL and SQLite relational database, built the Java graphical interface with Eclipse (WindowBuilder), and coordinated sprints in a Scrum team via Git.',
          results:
            'Complete working desktop application delivered on schedule, demonstrating Java integration with SQL and SQLite and Agile collaboration.'
        },
        4: {
          title: 'Sales Management Application (Agricultural Products)',
          category: 'Academic Project',
          summary:
            'UML architecture modeling in Modelio and Java implementation of business logic and user interface for inventory and sales management.',
          clientContext:
            'Academic software engineering project building an inventory and sales management desktop tool for agricultural products from a specification.',
          need:
            'Provide a clear desktop interface for browsing products, managing orders, and tracking stock accurately.',
          solution:
            'Modeled the full system architecture with UML diagrams in Modelio, then implemented the business logic and graphical user interface in Java.',
          results:
            'Operational Java application fulfilling all specification requirements with clean separation between design, logic, and UI.'
        }
      }
    },

    cv: {
      title: 'Curriculum Vitae',
      subtitle:
        'Preview my CV directly below or download the PDF version in French or English.',
      frenchTab: 'French CV Preview (PDF)',
      englishTab: 'English Resume Preview (PDF)',
      downloadFr: 'Download French CV (PDF)',
      downloadEn: 'Download English Resume (PDF)',
      openNewTab: 'Open in new tab',
      fallbackText:
        'Your browser cannot display embedded PDFs. Use the download buttons to save or open the file.',
      videoTitle: 'Video Presentation (Video CV)',
      videoSubtitle:
        'A short video introduction covering my background, projects, and internship goals.',
      watchOnYoutube: 'Watch on YouTube',
      highlightsTitle: 'At a Glance',
      highlights: [
        { label: 'Education', value: '3rd-year Computer Science, IUT Paul Sabatier (Toulouse)' },
        { label: 'Recent Experience', value: '12-week Web Developer Internship at CNRS - CBI (ISFinder)' },
        { label: 'Availability', value: 'Final-year internship (12 to 16 weeks) starting March 1, 2027' },
        { label: 'Languages', value: 'Malay (Native), English (C2, Bilingual), French (B2)' },
        { label: 'Contact', value: 'Toulouse, France · +33 7 44 43 99 59' }
      ]
    },

    contact: {
      title: 'Contact',
      subtitle:
        'Looking for a developer intern starting March 2027 or want to discuss my projects? Use the form below or contact me directly.',
      requiredNote: 'Fields marked with an asterisk (*) are required.',
      name: 'Full Name',
      emailAddress: 'Email Address',
      message: 'Message',
      namePlaceholder: 'e.g., Claire Martin',
      emailPlaceholder: 'e.g., claire.martin@company.com',
      messagePlaceholder: 'Tell me about the internship opportunity or your question...',
      sendBtn: 'Send Message',
      sendingBtn: 'Sending...',
      socialTitle: 'Direct Contact & Links',
      directEmailLabel: 'Or reach out directly:',
      errors: {
        summary: 'Please fix the fields below (your input has been preserved):',
        nameRequired: 'Please enter your full name (at least 2 characters).',
        emailRequired: 'Please enter an email address.',
        emailInvalid: 'Please enter a valid email address (e.g., name@domain.com).',
        messageRequired: 'Please enter a message (at least 10 characters).'
      },
      toastTitle: 'Message Sent',
      toastDescription: 'Thank you for reaching out. I will get back to you shortly.',
      toastFailedTitle: 'Sending Failed',
      toastFailedDescription:
        'A technical error occurred. Your input is preserved: you can retry or email me directly.',
      toastConfigMissing:
        'The email service is not configured in this environment. Your input is preserved: use my email or phone number below to contact me directly.'
    },

    footer: {
      craftedBy: 'Designed & developed by',
      by: 'Ian Bin Syahrul Azlan',
      copyright: '© 2026 Ian Bin Syahrul Azlan. All rights reserved.',
      githubLabel: 'GitHub Profile',
      legalLabel: 'Legal Notice'
    },

    legal: {
      title: 'Legal Notice',
      backHome: 'Back to Home',
      sections: [
        {
          heading: '1. Publisher',
          body: 'This portfolio website is published by Ian Bin Syahrul Azlan, a Computer Science student based in Toulouse, France. Contact: ianhafiz9999@gmail.com | +33 7 44 43 99 59.'
        },
        {
          heading: '2. Hosting',
          body: 'This website is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA (https://vercel.com).'
        },
        {
          heading: '3. Intellectual Property',
          body: 'All texts, project screenshots, and graphic assets presented on this website belong to their author or are used solely to showcase personal, academic, and professional projects.'
        },
        {
          heading: '4. Personal Data & Contact Form',
          body: 'Information submitted via the contact form (name, email, message) is used solely to reply to your inquiry and is never sold or shared with third parties. You may request the deletion of your messages at any time by contacting ianhafiz9999@gmail.com.'
        }
      ]
    },

    notFound: {
      code: '404',
      title: 'Page Not Found',
      description:
        'The page you are looking for does not exist or has been moved. Return to the home page or browse my projects directly.',
      backHome: 'Back to Home',
      viewProjects: 'View Projects'
    }
  }
};
