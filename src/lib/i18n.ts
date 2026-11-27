import { writable } from "svelte/store";

export type Locale = "en" | "es";
export const locale = writable<Locale>("en");

// Hand-written translations preserve project facts and mathematical assumptions.
export const spanish: Record<string, string> = {
  "Loading portfolio": "Cargando portafolio",
  "Skip to content": "Saltar al contenido",
  "Bianca Zullo, back to top": "Bianca Zullo, volver al inicio",
  "Main navigation": "Navegación principal",
  "/contact": "/contacto",
  "/about": "/sobre_mí",
  "/stack": "/tecnologías",
  "/projects": "/proyectos",
  "/education": "/educación",
  "/experience": "/experiencia",
  "/interests": "/intereses",
  "Close menu": "Cerrar menú",
  "Open menu": "Abrir menú",
  "Hi, I’m Bianca": "Hola, soy Bianca",
  "Full-Stack Developer · Machine Learning & AI · Data Science & Engineering · Cybersecurity":
    "Desarrolladora Full-Stack · Aprendizaje automático e IA · Ciencia e ingeniería de datos · Ciberseguridad",
  "I build software with mathematical rigor—from algorithm design and time complexity to the way systems scale—turning complex problems into meaningful, real-world solutions.":
    "Desarrollo software con rigor matemático: desde el diseño de algoritmos y su complejidad temporal hasta la escalabilidad de los sistemas, transformando problemas complejos en soluciones útiles para el mundo real.",
  "/get in touch": "/hablemos",
  "Thinking globally": "Con una visión global",
  "Scroll to discover": "Desplázate para descubrir",
  "Play animations": "Reanudar animaciones",
  "Pause animations": "Pausar animaciones",
  Motion: "Animación",
  off: "desactivada",
  on: "activada",
  "A little about me": "Un poco sobre mí",
  "A mathematical mind.": "Una mente matemática.",
  "An engineering mindset.": "Una visión de ingeniería.",
  "I’m a pure mathematics and production engineering student with a solid foundation in algorithms, data structures, and mathematical reasoning.":
    "Soy estudiante de matemáticas puras e ingeniería de producción, con una sólida base en algoritmos, estructuras de datos y razonamiento matemático.",
  "I bring that foundation to software development, machine learning, and data engineering. I like understanding why an approach works, how it scales, and how to turn it into something useful.":
    "Aplico esa base al desarrollo de software, el aprendizaje automático y la ingeniería de datos. Me gusta entender por qué funciona una solución, cómo escala y cómo convertirla en algo útil.",
  "Based in": "Ubicación",
  Languages: "Idiomas",
  "Spanish · English (both native)": "Español · Inglés (ambos nativos)",
  "What keeps me curious": "Lo que despierta mi curiosidad",
  "Software development": "Desarrollo de software",
  "Web technologies": "Tecnologías web",
  "AI & automation": "IA y automatización",
  "Machine learning": "Aprendizaje automático",
  "Problem-solving": "Resolución de problemas",
  "View full résumé": "Ver currículum completo",
  "Tools of the trade": "Mis herramientas",
  "The right tools.": "Las herramientas adecuadas.",
  "A thoughtful approach.": "Un enfoque con propósito.",
  "The technologies I reach for most often—each chosen with purpose.":
    "Las tecnologías que uso con más frecuencia, cada una elegida con un propósito.",
  "Ideas into systems": "De ideas a sistemas",
  Cybersecurity: "Ciberseguridad",
  "Filter technical skills": "Filtrar habilidades técnicas",
  All: "Todas",
  Databases: "Bases de datos",
  "Data engineering": "Ingeniería de datos",
  "Adversarial ML": "Aprendizaje automático adversarial",
  "Deep learning": "Aprendizaje profundo",
  "Ideas, built": "Ideas hechas realidad",
  "Built on curiosity.": "Impulsado por la curiosidad.",
  "Backed by mathematics.": "Respaldado por las matemáticas.",
  "From software and interactive tools to machine learning and data pipelines.":
    "Desde software y herramientas interactivas hasta aprendizaje automático y flujos de datos.",
  "Explore project": "Explorar proyecto",
  "Source code": "Código fuente",
  "Visit website": "Visitar sitio web",
  "View project:": "Ver proyecto:",
  "Learning across disciplines": "Aprender entre disciplinas",
  Degree: "Carrera",
  "Metropolitan University": "Universidad Metropolitana",
  "Industrial Mathematics & Production Engineering":
    "Matemáticas Industriales e Ingeniería de Producción",
  "2022 — Present · UNIMET": "2022 — Actualidad · UNIMET",
  "Digital certificates": "Certificados digitales",
  "Artificial Intelligence": "Inteligencia Artificial",
  "Introduction to Artificial Intelligence":
    "Introducción a la Inteligencia Artificial",
  "Minor certificates": "Certificados de minor",
  "Connecting Disciplines:": "Conectando disciplinas:",
  "Minor in": "Minor en",
  "Software Development": "Desarrollo de Software",
  "Data Protection": "Protección de Datos",
  "Operations Research": "Investigación de Operaciones",
  "Data Science": "Ciencia de Datos",
  "Blockchain and Distributed Systems": "Blockchain y Sistemas Distribuidos",
  "Industrial Plants": "Plantas Industriales",
  "Supply Chain Management and Maintenance":
    "Gestión de la Cadena de Suministro y Mantenimiento",
  "2025 — Present · UNIMET": "2025 — Actualidad · UNIMET",
  "Professional experience": "Experiencia profesional",
  "Theory meets": "La teoría se une",
  "the real world.": "al mundo real.",
  "From building a product end to end to turning data into better decisions.":
    "Desde desarrollar un producto de principio a fin hasta convertir datos en mejores decisiones.",
  "The full story, in my résumé": "La historia completa, en mi currículum",
  "Independent contractor": "Contratista independiente",
  "Sole Developer": "Desarrolladora única",
  "Sole full-stack developer building VAMO, a fitness and wellness app currently in development for Venezuela. Taking the product from concept to a working web and iOS application using SvelteKit, TypeScript, Python/FastAPI, PostgreSQL, and Capacitor. Built booking, membership, payment review, and real-time messaging systems, plus AI integrations for activity discovery and personalized wellness support. Designed tools for users, providers, and administrators, solving challenges around scheduling conflicts, shared reservations, and access control.":
    "Única desarrolladora full-stack de VAMO, una aplicación de fitness y bienestar en desarrollo para Venezuela. Llevo el producto desde el concepto hasta una aplicación funcional para web e iOS con SvelteKit, TypeScript, Python/FastAPI, PostgreSQL y Capacitor. Desarrollé sistemas de reservas, membresías, revisión de pagos y mensajería en tiempo real, además de integraciones de IA para descubrir actividades y ofrecer apoyo personalizado de bienestar. Diseñé herramientas para usuarios, proveedores y administradores, resolviendo conflictos de horarios, reservas compartidas y control de acceso.",
  "Jun 2023 — Apr 2026": "Jun 2023 — Abr 2026",
  "Head of Data Science": "Directora de Ciencia de Datos",
  "Executed a commercial data migration preserving 99.99% of records. Used statistical validation and predictive import trends to improve reporting and align merchandise with demand.":
    "Realicé una migración de datos comerciales que preservó el 99,99 % de los registros. Utilicé validación estadística y tendencias predictivas de importación para mejorar los informes y alinear la mercancía con la demanda.",
  "15% increase in overall sales revenue":
    "15 % de aumento en los ingresos totales por ventas",
  "Jan 2023 — Jun 2023": "Ene 2023 — Jun 2023",
  "Data Science Trainee": "Pasante de Ciencia de Datos",
  "Analyzed market prices and nationwide logistics, modeling distribution routes to support data-informed business decisions and more efficient supply chains.":
    "Analicé precios de mercado y logística nacional, modelando rutas de distribución para apoyar decisiones empresariales basadas en datos y cadenas de suministro más eficientes.",
  "12% reduction in delivery transit times":
    "12 % de reducción en los tiempos de entrega",
  "Let’s connect": "Conversemos",
  "Let’s work": "Trabajemos",
  "together.": "juntos.",
  "Have a challenging problem, an interesting opportunity, or a question about my work? I’d love to hear from you.":
    "¿Tienes un problema desafiante, una oportunidad interesante o alguna pregunta sobre mi trabajo? Me encantará saber de ti.",
  Email: "Correo",
  "Copy email address": "Copiar dirección de correo",
  Copied: "Copiado",
  Copy: "Copiar",
  "Made with": "Hecho con",
  love: "amor",
  and: "y",
  "Drink can": "Lata de bebida",
  "by Bianca": "por Bianca",
  "Scroll to top": "Volver al inicio",
  "All rights reserved": "Todos los derechos reservados",
  "Project notes": "Notas del proyecto",
  "Close project details": "Cerrar detalles del proyecto",
  "The approach": "El enfoque",
  "Current progress": "Avance actual",
  "The outcome": "El resultado",
  "Explore the source code": "Explorar el código fuente",
  "Visit VAMO": "Visitar VAMO",
  "EVOLVING DECISION BOUNDARIES": "FRONTERAS DE DECISIÓN EN EVOLUCIÓN",
  "SIGNAL / ANOMALY": "SEÑAL / ANOMALÍA",
  "PROTECTED BY DESIGN": "PROTECCIÓN DESDE EL DISEÑO",
  "WEATHER / DEMAND / FORECAST": "CLIMA / DEMANDA / PRONÓSTICO",
  "PLACES / PEOPLE / CONNECTIONS": "LUGARES / PERSONAS / CONEXIONES",
  "DEFINITIONS / DEPENDENCIES": "DEFINICIONES / DEPENDENCIAS",
  "LOGIC / SEARCH / DISCOVERY": "LÓGICA / BÚSQUEDA / DESCUBRIMIENTO",
  "DISCOVER / MOVE / CONNECT": "DESCUBRIR / MOVERSE / CONECTAR",
  "Linear algebra": "Álgebra lineal",
  "Discrete mathematics": "Matemática discreta",
  "Number theory": "Teoría de números",
  "Abstract algebra": "Álgebra abstracta",
  "Category theory": "Teoría de categorías",
  "Quantum computing": "Computación cuántica",
  "Sideways-moving equation planes from linear algebra, discrete mathematics, number theory, abstract algebra, category theory, and quantum computing":
    "Planos de ecuaciones en movimiento lateral de álgebra lineal, matemática discreta, teoría de números, álgebra abstracta, teoría de categorías y computación cuántica",
  "T: V → W linear; V finite-dimensional":
    "T: V → W lineal; V de dimensión finita",
  "finite undirected simple graph (V, E)":
    "grafo simple no dirigido finito (V, E)",
  "n, k integers; 0 ≤ k ≤ n": "n, k enteros; 0 ≤ k ≤ n",
  "p prime; a ∈ ℤ; p does not divide a": "p primo; a ∈ ℤ; p no divide a a",
  "φ: G → H a group homomorphism": "φ: G → H un homomorfismo de grupos",
  "G a finite group; H a subgroup of G":
    "G un grupo finito; H un subgrupo de G",
  "F: C → D covariant; f: X → Y, g: Y → Z in C":
    "F: C → D covariante; f: X → Y, g: Y → Z en C",
  "f: A → B a morphism in a category": "f: A → B un morfismo en una categoría",
  "α, β ∈ ℂ; |α|² + |β|² = 1; computational basis":
    "α, β ∈ ℂ; |α|² + |β|² = 1; base computacional",
  "normalized two-qubit Bell state; computational basis":
    "estado de Bell de dos cúbits normalizado; base computacional",
  "Bianca Zullo — Developer, Machine Learning & Data Science":
    "Bianca Zullo — Desarrollo, aprendizaje automático y ciencia de datos",
  "Bianca Zullo — Software, Mathematics & AI":
    "Bianca Zullo — Software, matemáticas e IA",
  "Bianca Zullo builds software grounded in mathematics, algorithmic efficiency, machine learning, and data engineering. Explore projects, experience, and ways to connect.":
    "Bianca Zullo desarrolla software con una base en matemáticas, eficiencia algorítmica, aprendizaje automático e ingeniería de datos. Explora sus proyectos, experiencia y formas de contacto.",
  "Software development, machine learning, and data engineering through a mathematical lens. Projects and experience by Bianca Zullo.":
    "Desarrollo de software, aprendizaje automático e ingeniería de datos con una visión matemática. Proyectos y experiencia de Bianca Zullo.",
  "Fitness & wellness · In development": "Fitness y bienestar · En desarrollo",
  "A fitness and wellness app for Venezuela, bringing activity discovery, bookings, and memberships into one place. Currently in development.":
    "Una aplicación de fitness y bienestar para Venezuela que reúne actividades, reservas y membresías en un solo lugar. Actualmente en desarrollo.",
  "Bringing the web and iOS experience together so people can discover activities, book sessions, and manage memberships, while providers manage their offerings.":
    "Unifico la experiencia web e iOS para que las personas descubran actividades, reserven sesiones y gestionen sus membresías, mientras los proveedores administran sus servicios.",
  "Currently in development for Venezuela, with a working web and iOS application.":
    "Actualmente en desarrollo para Venezuela, con una aplicación funcional para web e iOS.",
  "Adversarial machine learning": "Aprendizaje automático adversarial",
  "An evolutionary attack-and-defense experiment that probes a fraud detection ensemble with genetic algorithms, then feeds discovered examples back into adversarial retraining.":
    "Un experimento evolutivo de ataque y defensa que pone a prueba un conjunto de modelos de detección de fraude mediante algoritmos genéticos y utiliza los casos descubiertos para su reentrenamiento adversarial.",
  "Combined XGBoost and LightGBM in a soft-voting ensemble, then used black-box perturbations and genetic search to find transactions that cross its decision boundary. Adaptive mutation expands the search when fitness stagnates.":
    "Combiné XGBoost y LightGBM en un conjunto de votación por probabilidades y utilicé perturbaciones de caja negra y búsqueda genética para encontrar transacciones que cruzaran su frontera de decisión. La mutación adaptativa amplía la búsqueda cuando la función de aptitud se estanca.",
  "The repository follows the experiment from baseline detection through adversarial discovery and retraining, showing how generated examples can inform the next defensive model.":
    "El repositorio recorre el experimento desde la detección inicial hasta el descubrimiento adversarial y el reentrenamiento, mostrando cómo los ejemplos generados pueden orientar el siguiente modelo defensivo.",
  "Deep learning · Security": "Aprendizaje profundo · Seguridad",
  "A deep autoencoder that learns normal cloud activity from BETH kernel logs and flags anomalies through reconstruction error, evaluated against an Isolation Forest baseline.":
    "Un autocodificador profundo que aprende la actividad normal en la nube a partir de registros del kernel de BETH y detecta anomalías mediante el error de reconstrucción, comparado con Isolation Forest.",
  "Trained an autoencoder on benign BETH cloud activity and scored unseen events by reconstruction error. A threshold based on the training-error distribution is compared with an Isolation Forest baseline.":
    "Entrené un autocodificador con actividad legítima de BETH y evalué eventos nuevos mediante su error de reconstrucción. Un umbral basado en la distribución del error de entrenamiento se compara con Isolation Forest como referencia.",
  "The project includes preprocessing, model training, and ROC comparisons to study the trade-off between catching malicious activity and generating false alarms.":
    "El proyecto incluye preprocesamiento, entrenamiento y comparaciones ROC para estudiar el equilibrio entre detectar actividad maliciosa y generar falsas alarmas.",
  "Data engineering · Analytics": "Ingeniería de datos · Analítica",
  "A pipeline combining synthetic banking and healthcare records, SHA-256 identifier hashing, a DuckDB warehouse, fraud classification, and Bayesian analysis in R.":
    "Un flujo de datos que combina registros sintéticos bancarios y sanitarios, identificadores con hash SHA-256, un almacén DuckDB, clasificación de fraude y análisis bayesiano en R.",
  "Ingested and merged synthetic financial and healthcare datasets, hashed identifiers with SHA-256, and queried the records in DuckDB. Classification experiments address class imbalance, with complementary Bayesian analysis in R.":
    "Integré conjuntos de datos financieros y sanitarios sintéticos, apliqué hash SHA-256 a los identificadores y consulté los registros en DuckDB. Los experimentos de clasificación abordan el desequilibrio de clases y se complementan con análisis bayesiano en R.",
  "A connected workflow for ingestion, analytical storage, and model evaluation across financial and healthcare data, with reproducible Python and R components.":
    "Un flujo integrado de ingesta, almacenamiento analítico y evaluación de modelos con datos financieros y sanitarios, mediante componentes reproducibles en Python y R.",
  "Forecasting · Data engineering": "Pronósticos · Ingeniería de datos",
  "An electricity-demand forecasting pipeline joining ERCOT grid and weather data in DuckDB, with timezone alignment, heating and cooling features, and Bayesian Ridge predictions.":
    "Un flujo de pronóstico de demanda eléctrica que integra datos de la red ERCOT y del clima en DuckDB, con alineación de zonas horarias, variables de calefacción y refrigeración y predicciones Bayesian Ridge.",
  "Aligned electricity-demand and weather timestamps, built an analytical table in DuckDB, and engineered heating and cooling degree-day features. A Bayesian Ridge model uses a chronological train/test split and returns uncertainty estimates for forecasts.":
    "Alineé las marcas de tiempo de demanda eléctrica y clima, construí una tabla analítica en DuckDB y generé variables de grados-día de calefacción y refrigeración. Un modelo Bayesian Ridge utiliza una separación cronológica de entrenamiento y prueba y estima la incertidumbre de los pronósticos.",
  "The repository connects data extraction, transformations, model training, and next-day forecasting in an executable pipeline, with saved forecast plots and model artifacts.":
    "El repositorio conecta extracción, transformación, entrenamiento y pronósticos para el día siguiente en un flujo ejecutable, con gráficas y artefactos del modelo guardados.",
  "Application development": "Desarrollo de aplicaciones",
  "A Flutter accommodation app with traveler, operator, and admin dashboards, searchable listings, and Firestore-backed reservations that update in real time.":
    "Una aplicación de alojamiento en Flutter con paneles para viajeros, operadores y administradores, búsqueda de alojamientos y reservas en Firestore que se actualizan en tiempo real.",
  "Separated Flutter screens, domain models, repositories, and Firebase services. Traveler screens filter listings and track reservations through Firestore streams, while operator and admin dashboards support the other application roles.":
    "Separé las pantallas de Flutter, los modelos de dominio, los repositorios y los servicios de Firebase. Las pantallas de viajeros filtran alojamientos y siguen las reservas mediante flujos de Firestore, mientras los paneles de operadores y administradores atienden los demás roles.",
  "An accommodation-booking application with listing discovery and reservation management across traveler, operator, and administrator flows.":
    "Una aplicación de reservas de alojamiento con búsqueda y gestión de reservas para viajeros, operadores y administradores.",
  "Web development · Mathematics": "Desarrollo web · Matemáticas",
  "An interactive map of definitions and theorems from Rudin’s real analysis, using a directed graph to explore mathematical dependencies with KaTeX-rendered explanations.":
    "Un mapa interactivo de definiciones y teoremas del análisis real de Rudin que utiliza un grafo dirigido para explorar dependencias matemáticas con explicaciones renderizadas en KaTeX.",
  "Organized real-analysis definitions and theorems as nodes and dependency edges, rendered with React Flow. Selecting a node opens its explanation, with mathematical notation typeset using KaTeX.":
    "Organicé las definiciones y los teoremas de análisis real como nodos y aristas de dependencia, representados con React Flow. Al seleccionar un nodo se abre su explicación, con notación matemática compuesta en KaTeX.",
  "A navigable study tool for tracing how foundational concepts connect to later results in Rudin’s Principles of Mathematical Analysis.":
    "Una herramienta de estudio navegable para explorar cómo se conectan los conceptos fundamentales con resultados posteriores de Principios de Análisis Matemático de Rudin.",
  "Application development · Games": "Desarrollo de aplicaciones · Juegos",
  "A Flutter Minesweeper game with safe first reveals, flood-fill logic, difficulty levels, local high scores, themes, and offline PWA support. Built with Corina Vera.":
    "Un Buscaminas en Flutter con primera jugada segura, apertura automática de casillas vacías, niveles de dificultad, récords locales, temas y soporte PWA sin conexión. Desarrollado con Corina Vera.",
  "Kept board rules in a dedicated Minesweeper engine, separate from Flutter views and state management. The engine supports safe first reveals, adjacency counts, flood fill, flags, and win/loss states; local storage preserves scores and preferences.":
    "Separé las reglas del tablero en un motor de Buscaminas independiente de las vistas y la gestión de estado de Flutter. El motor admite una primera jugada segura, conteo de minas adyacentes, apertura automática, banderas y estados de victoria o derrota; el almacenamiento local conserva récords y preferencias.",
  "A playable Minesweeper app with three difficulty levels, high scores, configurable themes, offline PWA support, and tests for game logic and application flows. Built with Corina Vera.":
    "Una aplicación de Buscaminas con tres niveles de dificultad, récords, temas configurables, soporte PWA sin conexión y pruebas para la lógica y los flujos de la aplicación. Desarrollado con Corina Vera.",
};

export function translate(text: string, language: Locale): string {
  return language === "es" ? (spanish[text] ?? text) : text;
}
