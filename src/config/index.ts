import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Turhan Kenan — Data Science & Industrie 4.0",
  author: "Turhan Kenan",
  description:
    "Portfolio de Turhan Kenan, alternant Data Science & Industrie 4.0 chez Safran Seats à Issoudun et étudiant en 5e année à Supinfo.",
  lang: "fr",
  siteLogo: "/kenanpp.jpeg",
  navLinks: [
    { text: "Expérience", href: "#experience" },
    { text: "Projets", href: "#projects" },
    { text: "À propos", href: "#about" },
  ],
  socialLinks: [
    // TODO : ajouter le lien LinkedIn, par exemple :
    // { text: "LinkedIn", href: "https://www.linkedin.com/in/<ton-profil>" },
    { text: "Github", href: "https://github.com/kenanTurhan" },
  ],
  socialImage: "/kenanpp.jpeg",
  // TODO : remplacer par l'URL réelle une fois le site déployé
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Turhan Kenan",
    specialty: "Data Science & Industrie 4.0",
    summary:
      "Je suis Turhan Kenan, alternant Data Science & Industrie 4.0 au sein du banc d'essai de Safran Seats à Issoudun, et étudiant en 5e année à Supinfo. Vous retrouverez sur ce portfolio mes différentes expériences ainsi que mes projets personnels.",
    email: "turhankenanpro@gmail.com",
  },
  experience: [
    {
      company: "Safran Seats",
      position: "Alternant Data Science & Industrie 4.0",
      startDate: "Octobre 2024",
      endDate: "Présent (fin en octobre 2027)",
      summary: [
        "Création d'un jumeau numérique du banc dynamique, permettant de simuler la décélération d'un siège d'avion en fonction de paramètres comme les caractéristiques du siège, la vitesse ou les barres de décélération.",
        "Développement et mise en production d'une application métier permettant aux opérateurs réalisant des essais quasi-statiques et cycliques de générer leurs rapports en 30 minutes à 2 heures, contre 5 heures auparavant. Cela permet au banc d'essai d'économiser 22,5 K€ par an en temps opérateur.",
        "Mise en place d'un outil Python permettant la visualisation simultanée de toutes les vidéos d'un essai dynamique sur un seul écran, synchronisées sur un curseur unique, pour une meilleure post-analyse par les ingénieurs essais. Cela fait gagner 1 h 30 de post-analyse par essai, soit 15 K€ par an.",
      ],
    },
    {
      company: "Stock2Com",
      position: "Stagiaire développeur Ruby",
      startDate: "Mars 2024",
      endDate: "Juillet 2024",
      summary: [
        "Optimisation des solutions logicielles existantes à partir des retours utilisateurs.",
        "Conception et développement d'applications répondant à un cahier des charges.",
      ],
    },
    {
      company: "Invacare",
      position: "Stagiaire gestionnaire ERP",
      // TODO : vérifier les dates (celles d'origine venaient du template)
      startDate: "Juin 2015",
      endDate: "Octobre 2016",
      // TODO : préciser tes missions réelles
      summary: [
        "Gestion et mise à jour des données dans l'ERP de l'entreprise.",
        "Suivi des flux et accompagnement des utilisateurs dans l'utilisation de l'outil.",
      ],
    },
  ],
  projects: [
    {
      name: "Pipeline de streaming Mastodon",
      summary:
        "Pipeline temps réel qui collecte les publications Mastodon #AI, les transporte via Kafka, les nettoie et les agrège avec Spark Structured Streaming, les stocke dans PostgreSQL et entraîne un modèle d'analyse de sentiment avec Spark MLlib.",
      linkSource: "https://github.com/kenanTurhan/data_streaming",
      tags: ["Kafka", "Spark Streaming", "Spark MLlib", "PostgreSQL", "Docker", "Jupyter"],
    },
    {
      name: "Pipeline ETL Dagster — Open-Meteo",
      summary:
        "Pipeline ETL orchestré par Dagster : extraction quotidienne des données météo Open-Meteo, stockage brut et transformation dans PostgreSQL, planification, partitions rejouables, monitoring des échecs, tests et tableau de bord Streamlit.",
      linkSource: "https://github.com/kenanTurhan/4DATA",
      tags: ["Dagster", "Python", "PostgreSQL", "Streamlit", "Docker", "Pytest"],
    },
    {
      name: "API de bibliothèque en ligne",
      summary:
        "API REST de gestion d'une bibliothèque : utilisateurs, livres, emprunts et retours, avec authentification, migrations de base de données et documentation Swagger.",
      linkSource: "https://github.com/kenanTurhan/5BDDD",
      tags: ["FastAPI", "Oracle", "SQLAlchemy", "Alembic", "Pydantic"],
    },
    {
      name: "7Manager",
      summary:
        "Back-end d'une application de gestion d'équipe de foot à 7 : inscription et connexion des joueurs, gestion des postes, le tout exposé via une API FastAPI branchée sur Supabase.",
      linkSource: "https://github.com/kenanTurhan/7Manager",
      linkPreview: "https://7manager.kenanturhan.fr",
      tags: ["FastAPI", "Supabase", "PostgreSQL", "Pydantic"],
    },
    {
      name: "Freetube",
      // TODO : préciser ce que fait l'application
      summary:
        "Application web full-stack avec un back-end NestJS et un front-end React : authentification JWT et Google, gestion des utilisateurs, base PostgreSQL conteneurisée et API documentée avec Swagger.",
      linkSource: "https://github.com/kenanTurhan/freetube_v2",
      tags: ["NestJS", "React", "TypeScript", "PostgreSQL", "TypeORM", "Docker"],
    },
    {
      name: "SUPFile",
      summary:
        "Un service d'hébergement de fichiers en ligne, sécurisé et rapide.",
      linkSource: "https://github.com/tomlahaye/4PROJ-SUPFile.git",
      image: "/supfile.png",
    },
    {
      name: "Football Data",
      summary:
        "Une application web qui permet de consulter des données liées au football et de les comparer entre elles.",
      linkSource: "https://github.com/kenanTurhan/footballData.git",
      // Pour afficher une capture : ajouter public/football-data.png puis image: "/football-data.png"
      tags: ["TypeScript", "Web", "Data"],
    },
  ],
  about: {
    description: `
      Je m'appelle Turhan Kenan. Je suis alternant Data Science & Industrie 4.0 chez Safran Seats à Issoudun, où je travaille sur le banc d'essai : jumeau numérique, applications métier et outils d'analyse qui font gagner du temps aux équipes.

      En parallèle, je suis en 4e année à Supinfo. J'aime construire des projets complets, de la collecte de données (scraping, API) jusqu'à l'application web ou au tableau de bord, en passant par le back-end et le déploiement avec Docker.
    `,
    image: "/kenanpp.jpeg",
  },
};
