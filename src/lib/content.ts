import { asset } from "$app/paths";

export const profile = {
  name: "Bianca Zullo",
  email: "biancazullo46@gmail.com",
  github: "https://github.com/biancamzullo",
  githubSecondary: "https://github.com/biancazullo",
  linkedin: "https://www.linkedin.com/in/bianca-marina-zullo/",
  whatsapp: "https://wa.me/584145597777",
  phone: "+58 414 559 7777",
  resume: asset("Bianca-Zullo-CV.pdf"),
};

// Project names are proper names and remain unchanged in every language.
export type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  visual: string;
  approach: string;
  result: string;
} & ({ github: string; website?: never } | { website: string; github?: never });

// Public repository contents reviewed on 2026-11-27. README-only repositories
// plus the card deck and Diamond ETL Copilot are excluded at Bianca's request. The empty portfolio
// remote is omitted until its implementation is published.
export const projects: Project[] = [
  {
    title: "VAMO",
    category: "Fitness & wellness · In development",
    description:
      "A fitness and wellness app for Venezuela, bringing activity discovery, bookings, and memberships into one place. Currently in development.",
    tags: ["SvelteKit", "TypeScript", "FastAPI", "PostgreSQL", "Capacitor"],
    website: "https://vamo.com.ve",
    visual: "wellness",
    approach:
      "Bringing the web and iOS experience together so people can discover activities, book sessions, and manage memberships, while providers manage their offerings.",
    result:
      "Currently in development for Venezuela, with a working web and iOS application.",
  },
  {
    title: "Red Team Fraud Bypass",
    category: "Adversarial machine learning",
    description:
      "An evolutionary attack-and-defense experiment that probes a fraud detection ensemble with genetic algorithms, then feeds discovered examples back into adversarial retraining.",
    tags: ["Python", "XGBoost", "LightGBM"],
    github: "https://github.com/biancamzullo/red-team-fraud-bypass",
    visual: "fraud",
    approach:
      "Combined XGBoost and LightGBM in a soft-voting ensemble, then used black-box perturbations and genetic search to find transactions that cross its decision boundary. Adaptive mutation expands the search when fitness stagnates.",
    result:
      "The repository follows the experiment from baseline detection through adversarial discovery and retraining, showing how generated examples can inform the next defensive model.",
  },
  {
    title: "Cloud Honeypot Threat Hunting",
    category: "Deep learning · Security",
    description:
      "A deep autoencoder that learns normal cloud activity from BETH kernel logs and flags anomalies through reconstruction error, evaluated against an Isolation Forest baseline.",
    tags: ["Python", "PyTorch", "Autoencoders"],
    github: "https://github.com/biancamzullo/cloud-honeypot-threat-hunting",
    visual: "cloud",
    approach:
      "Trained an autoencoder on benign BETH cloud activity and scored unseen events by reconstruction error. A threshold based on the training-error distribution is compared with an Isolation Forest baseline.",
    result:
      "The project includes preprocessing, model training, and ROC comparisons to study the trade-off between catching malicious activity and generating false alarms.",
  },
  {
    title: "Secure Financial-Health Pipeline",
    category: "Data engineering · Analytics",
    description:
      "A pipeline combining synthetic banking and healthcare records, SHA-256 identifier hashing, a DuckDB warehouse, fraud classification, and Bayesian analysis in R.",
    tags: ["Python", "DuckDB", "R"],
    github: "https://github.com/biancamzullo/secure-finhealth-data-pipeline",
    visual: "privacy",
    approach:
      "Ingested and merged synthetic financial and healthcare datasets, hashed identifiers with SHA-256, and queried the records in DuckDB. Classification experiments address class imbalance, with complementary Bayesian analysis in R.",
    result:
      "A connected workflow for ingestion, analytical storage, and model evaluation across financial and healthcare data, with reproducible Python and R components.",
  },
  {
    title: "Grid Smart Pipeline",
    category: "Forecasting · Data engineering",
    description:
      "An electricity-demand forecasting pipeline joining ERCOT grid and weather data in DuckDB, with timezone alignment, heating and cooling features, and Bayesian Ridge predictions.",
    tags: ["Python", "DuckDB", "Scikit-learn"],
    github: "https://github.com/biancamzullo/grid-smart-pipeline",
    visual: "grid",
    approach:
      "Aligned electricity-demand and weather timestamps, built an analytical table in DuckDB, and engineered heating and cooling degree-day features. A Bayesian Ridge model uses a chronological train/test split and returns uncertainty estimates for forecasts.",
    result:
      "The repository connects data extraction, transformations, model training, and next-day forecasting in an executable pipeline, with saved forecast plots and model artifacts.",
  },
  {
    title: "AlojaGo",
    category: "Application development",
    description:
      "A Flutter accommodation app with traveler, operator, and admin dashboards, searchable listings, and Firestore-backed reservations that update in real time.",
    tags: ["Flutter", "Dart", "Firebase"],
    github: "https://github.com/biancazullo/AlojaGo",
    visual: "app",
    approach:
      "Separated Flutter screens, domain models, repositories, and Firebase services. Traveler screens filter listings and track reservations through Firestore streams, while operator and admin dashboards support the other application roles.",
    result:
      "An accommodation-booking application with listing discovery and reservation management across traveler, operator, and administrator flows.",
  },
  {
    title: "Analysis DAG Visualizer",
    category: "Web development · Mathematics",
    description:
      "An interactive map of definitions and theorems from Rudin’s real analysis, using a directed graph to explore mathematical dependencies with KaTeX-rendered explanations.",
    tags: ["React", "React Flow", "KaTeX"],
    github: "https://github.com/biancazullo/Analysis-DAG-Visualizer",
    visual: "analysis",
    approach:
      "Organized real-analysis definitions and theorems as nodes and dependency edges, rendered with React Flow. Selecting a node opens its explanation, with mathematical notation typeset using KaTeX.",
    result:
      "A navigable study tool for tracing how foundational concepts connect to later results in Rudin’s Principles of Mathematical Analysis.",
  },
  {
    title: "Buscaminas",
    category: "Application development · Games",
    description:
      "A Flutter Minesweeper game with safe first reveals, flood-fill logic, difficulty levels, local high scores, themes, and offline PWA support. Built with Corina Vera.",
    tags: ["Flutter", "Dart", "PWA"],
    github: "https://github.com/biancazullo/Buscaminas",
    visual: "game",
    approach:
      "Kept board rules in a dedicated Minesweeper engine, separate from Flutter views and state management. The engine supports safe first reveals, adjacency counts, flood fill, flags, and win/loss states; local storage preserves scores and preferences.",
    result:
      "A playable Minesweeper app with three difficulty levels, high scores, configurable themes, offline PWA support, and tests for game logic and application flows. Built with Corina Vera.",
  },
];

export const interests = [
  "Software development",
  "Web technologies",
  "AI & automation",
  "Cybersecurity",
  "Blockchain",
  "Machine learning",
  "Quantum computing",
  "Problem-solving",
];

export const skillGroups = [
  { name: "All", skills: [] },
  {
    name: "Frontend",
    skills: [
      "SvelteKit",
      "Svelte",
      "TypeScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Swift",
    ],
  },
  { name: "Backend", skills: ["Python", "Go", "Rust", "R"] },
  { name: "Databases", skills: ["SQL", "MySQL", "DuckDB"] },
  { name: "DevOps", skills: ["AWS", "GitHub", "Cloudflare", "DigitalOcean"] },
  {
    name: "Machine learning",
    skills: [
      "PyTorch",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "Adversarial ML",
      "Deep learning",
    ],
  },
  {
    name: "Data engineering",
    skills: ["Apache Spark", "PySpark", "Kafka", "Airflow", "Pandas", "NumPy"],
  },
];
