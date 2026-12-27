export type Language = "es" | "en";

type LocalizedText = Record<Language, string>;
export type ImageSource = string | LocalizedText;

export function imageForLanguage(source: ImageSource, language: Language): string {
  return typeof source === "string" ? source : source[language];
}

export function wikiLolScreenshots(name: string): LocalizedText {
  const folder = `${import.meta.env.BASE_URL}assets/images/wikilol`;
  return { en: `${folder}/${name}-en.jpg`, es: `${folder}/${name}-es.jpg` };
}

export function pokeShopScreenshots(name: "catalog" | "team" | "pc" | "battle"): LocalizedText {
  const folder = `${import.meta.env.BASE_URL}assets/images/pokeshop`;
  return { en: `${folder}/${name}-en.jpg`, es: `${folder}/${name}-es.jpg` };
}

export function huellasScreenshots(name: string, extension = "jpg"): LocalizedText {
  const folder = `${import.meta.env.BASE_URL}assets/images/huellas`;
  return { en: `${folder}/${name}-en.${extension}`, es: `${folder}/${name}-es.${extension}` };
}

const travelImageRoot = `${import.meta.env.BASE_URL}assets/images/`;
export const travelScreenshots = {
  cover: { es: `${travelImageRoot}blog-de-viajes-preview.jpg`, en: `${travelImageRoot}blog-de-viajes-preview-en.jpg` },
  destinations: { es: `${travelImageRoot}blog-de-viajes/destinations.png`, en: `${travelImageRoot}blog-de-viajes/destinations-en.png` },
  guide: { es: `${travelImageRoot}blog-de-viajes/destination-preview.png`, en: `${travelImageRoot}blog-de-viajes/destination-preview-en.png` },
  journal: { es: `${travelImageRoot}blog-de-viajes/journal.png`, en: `${travelImageRoot}blog-de-viajes/journal-en.png` },
} satisfies Record<string, LocalizedText>;

export type CaseStudyStep = {
  id: string;
  label: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
  evidence: LocalizedText;
  evidenceUrl?: string;
  media?: {
    src: ImageSource;
    width: number;
    height: number;
    alt: LocalizedText;
    caption: LocalizedText;
  };
};

export type CaseStudy = {
  slug: string;
  index: string;
  name: string;
  descriptor: LocalizedText;
  summary: LocalizedText;
  image: ImageSource;
  imageAlt: LocalizedText;
  demoUrl?: string;
  videoUrl?: string;
  contribution?: LocalizedText;
  repositoryUrl: string;
  stack: string[];
  traceLabels: Record<Language, readonly string[]>;
  steps: CaseStudyStep[];
};

export const wikiLolCaseStudy: CaseStudy = {
  slug: "wikilol",
  index: "01",
  name: "wikiLoL",
  descriptor: {
    es: "League of Legends · Proyecto personal",
    en: "League of Legends · Personal project",
  },
  summary: {
    es: "Hice wikiLoL para que puedas consultar y comparar jugadores de League of Legends por Riot ID y región. El servidor consulta las APIs de Riot y reúne la clasificación, las maestrías y el historial de partidas en un perfil con un contrato que comparten React y Express.",
    en: "I built wikiLoL so you can look up and compare League of Legends players by Riot ID and region. The server calls Riot’s APIs and brings rank, champion masteries, and match history into one profile using a contract shared by React and Express.",
  },
  image: wikiLolScreenshots("06-player-profile"),
  imageAlt: {
    es: "Perfil de ejemplo de Alpha en EUW con su rango e historial de partidas",
    en: "Alpha’s sample EUW profile with rank and match history",
  },
  demoUrl: "https://wiki-lol-k.vercel.app/",
  repositoryUrl: "https://github.com/kevin0018/wikiLoL",
  stack: ["React 19", "Express 5", "TypeScript", "Zod", "TanStack Query"],
  traceLabels: {
    es: ["Interfaz", "Contrato", "Aplicación", "Infraestructura"],
    en: ["Interface", "Contract", "Application", "Infrastructure"],
  },
  steps: [
    {
      id: "product",
      label: {es: "Problema", en: "Problem"},
      title: {
        es: "Una búsqueda que habla el idioma del jugador",
        en: "A search flow that speaks the player's language",
      },
      body: {
        es: "El producto parte del Riot ID y la región que el usuario ya conoce. Desde ahí compone nivel, rangos y maestrías en una sola lectura, con estados de carga, vacío y error diseñados para cada caso.",
        en: "The product starts with the Riot ID and region users already know. It then composes level, ranks, and masteries into one readable view, with purposeful loading, empty, and error states.",
      },
      evidence: {
        es: "Interfaz bilingüe con preferencia persistida y URLs compartibles.",
        en: "Bilingual UI with a persisted preference and shareable URLs.",
      },
      media: {
        src: wikiLolScreenshots("01-search"),
        width: 1440,
        height: 1516,
        alt: {
          es: "Portada de wikiLoL con el formulario de búsqueda por Riot ID y región",
          en: "wikiLoL home page with the Riot ID and region search form",
        },
        caption: {
          es: "Buscar · Riot ID y región",
          en: "Search · Riot ID and region",
        },
      },
    },
    {
      id: "contracts",
      label: {es: "Contrato", en: "Contract"},
      title: {
        es: "Frontend y backend comparten una frontera verificable",
        en: "Frontend and backend share a verifiable boundary",
      },
      body: {
        es: "Un paquete propio de contratos Zod define la API pública para ambos lados. El cliente recibe modelos del producto; las respuestas internas de Riot y Data Dragon permanecen encapsuladas.",
        en: "A dedicated Zod contracts package defines the public API for both sides. The client receives product models while internal Riot and Data Dragon responses remain encapsulated.",
      },
      evidence: {
        es: "@wikilol/contracts · DTOs y esquemas compartidos.",
        en: "@wikilol/contracts · shared DTOs and schemas.",
      },
      media: {
        src: wikiLolScreenshots("02-champion-archive"),
        width: 1440,
        height: 1288,
        alt: {
          es: "Archivo de campeones de wikiLoL con búsqueda, filtros por rol y fichas resumidas",
          en: "wikiLoL champion archive with search, role filters, and summary dossiers",
        },
        caption: {
          es: "Archivo · modelos de campeón normalizados",
          en: "Archive · normalized champion models",
        },
      },
    },
    {
      id: "application",
      label: {es: "Aplicación", en: "Application"},
      title: {
        es: "Casos de uso pequeños en lugar de rutas inteligentes",
        en: "Small use cases instead of intelligent routes",
      },
      body: {
        es: "Las rutas validan y despachan consultas. Cada operación vive en un Query y Handler con dependencias inyectadas desde una única raíz de composición, manteniendo el flujo fácil de probar y sustituir.",
        en: "Routes validate and dispatch queries. Each operation lives in a Query and Handler with dependencies injected from one composition root, keeping the flow easy to test and replace.",
      },
      evidence: {
        es: "CQRS pragmático · value objects para región y cola.",
        en: "Pragmatic CQRS · value objects for region and queue.",
      },
      media: {
        src: wikiLolScreenshots("03-champion-detail"),
        width: 1440,
        height: 840,
        alt: {
          es: "Panorámica de Ekko con su biografía y sus aspectos",
          en: "Ekko’s panoramic gallery with his biography and skins",
        },
        caption: {
          es: "Ficha · lore, roles y galería",
          en: "Dossier · lore, roles, and gallery",
        },
      },
    },
    {
      id: "infrastructure",
      label: {es: "Infraestructura", en: "Infrastructure"},
      title: {
        es: "Riot queda detrás de una capa estable",
        en: "Riot stays behind a stable layer",
      },
      body: {
        es: "Repositorios adaptan Riot y Data Dragon, validan cada respuesta y traducen errores de forma consistente. Versiones, Riot IDs resueltos y recursos visuales se cachean detrás de URLs propias.",
        en: "Repositories adapt Riot and Data Dragon, validate every response, and translate errors consistently. Versions, resolved Riot IDs, and visual assets are cached behind owned URLs.",
      },
      evidence: {
        es: "Express BFF · proxy de recursos · caché de versión.",
        en: "Express BFF · asset proxy · version cache.",
      },
      media: {
        src: wikiLolScreenshots("04-player-compare"),
        width: 1440,
        height: 1200,
        alt: {
          es: "Comparación de las últimas 20 partidas de Alpha en EUW y Bravo en KR",
          en: "Last 20 matches for Alpha on EUW and Bravo on KR",
        },
        caption: {
          es: "Comparar · dos perfiles en una URL",
          en: "Compare · two profiles in one URL",
        },
      },
    },
  ],
};

export const travelBlogCaseStudy: CaseStudy = {
  slug: "blog-de-viajes",
  index: "02",
  name: "Blog de Viajes",
  descriptor: {
    es: "Experiencia editorial · Planificador local",
    en: "Editorial experience · Local-first planner",
  },
  summary: {
    es: "Un blog estático convertido en producto: 18 destinos filtrables, guías tipadas y un itinerario persistente y compartible que no necesita cuenta ni backend.",
    en: "A static blog turned into a product: 18 filterable destinations, typed guides, and a persistent, shareable itinerary with no account or backend required.",
  },
  image: travelScreenshots.cover,
  imageAlt: {
    es: "Portada actual de Blog de Viajes con Barcelona como destino destacado",
    en: "Current Blog de Viajes home page with Barcelona as the featured destination",
  },
  demoUrl: "https://kevin0018.github.io/Blog-de-Viajes/",
  repositoryUrl: "https://github.com/kevin0018/Blog-de-Viajes",
  stack: ["Nuxt 3", "Vue 3", "TypeScript", "Tailwind 4", "Playwright"],
  traceLabels: {
    es: ["Descubrir", "Contenido", "Itinerario", "Entrega"],
    en: ["Discover", "Content", "Itinerary", "Delivery"],
  },
  steps: [
    {
      id: "discovery",
      label: {es: "Descubrir", en: "Discover"},
      title: {
        es: "La inspiración empieza con restricciones reales",
        en: "Inspiration starts with real constraints",
      },
      body: {
        es: "18 destinos pueden filtrarse por duración, temporada, presupuesto y estilo de viaje. La exploración conduce a guías de ciudad completas en lugar de terminar en una cuadrícula de fotografías.",
        en: "18 destinations can be filtered by duration, season, budget, and travel style. Exploration leads into complete city guides instead of ending at a grid of photographs.",
      },
      evidence: {
        es: "Filtros combinables · rutas dinámicas · estados vacíos propios.",
        en: "Composable filters · dynamic routes · purposeful empty states.",
      },
      media: {
        src: travelScreenshots.cover,
        width: 1440,
        height: 900,
        alt: {
          es: "Portada de Blog de Viajes con una fotografía aérea de Barcelona y accesos para comenzar a planificar",
          en: "Blog de Viajes home page with Barcelona as the featured destination and actions to start planning",
        },
        caption: {
          es: "Portada · descubrir y comenzar una ruta",
          en: "Home · discover and start a route",
        },
      },
    },
    {
      id: "content",
      label: {es: "Contenido", en: "Content"},
      title: {
        es: "Una sola fuente tipada alimenta toda la experiencia",
        en: "One typed source powers the whole experience",
      },
      body: {
        es: "Artículos y destinos viven en módulos TypeScript compartidos. Listados, detalles, filtros, metadatos, sitemap y rutas generadas derivan de esos datos sin duplicar el contenido entre capas.",
        en: "Articles and destinations live in shared TypeScript modules. Listings, details, filters, metadata, sitemap entries, and generated routes all derive from that data without duplication.",
      },
      evidence: {
        es: "Tipos públicos · canonical · JSON-LD · sitemap sincronizado.",
        en: "Public types · canonical URLs · JSON-LD · synchronized sitemap.",
      },
      media: {
        src: travelScreenshots.destinations,
        width: 1574,
        height: 1262,
        alt: {
          es: "Catálogo de 18 destinos con filtros de duración, temporada, presupuesto y estilo",
          en: "Catalogue of 18 destinations with duration, season, budget, and travel-style filters",
        },
        caption: {
          es: "Destinos · filtros sobre contenido tipado",
          en: "Destinations · filters over typed content",
        },
      },
    },
    {
      id: "itinerary",
      label: {es: "Estado", en: "State"},
      title: {
        es: "El itinerario viaja en la URL",
        en: "The itinerary travels in the URL",
      },
      body: {
        es: "El usuario crea rutas de 1, 3 o 5 días, reordena paradas y recupera su trabajo desde localStorage versionado. Al abrir un enlace compartido, la URL tiene prioridad y las ediciones posteriores sincronizan ambas representaciones.",
        en: "Users build 1, 3, or 5-day routes, reorder stops, and restore their work from versioned localStorage. A shared URL takes precedence, then later edits synchronize both representations.",
      },
      evidence: {
        es: "Utilidades puras separadas de Vue y del almacenamiento del navegador.",
        en: "Pure utilities kept separate from Vue and browser storage.",
      },
      media: {
        src: travelScreenshots.guide,
        width: 1576,
        height: 1248,
        alt: {
          es: "Guía de Londres con la estancia recomendada, la mejor época y el acceso al planificador",
          en: "London guide with the suggested stay, best season and a link to the itinerary planner",
        },
        caption: {
          es: "Guía de Londres · preparar el itinerario",
          en: "London guide · plan an itinerary",
        },
      },
    },
    {
      id: "delivery",
      label: {es: "Entrega", en: "Delivery"},
      title: {
        es: "Todo se genera antes de que llegue el visitante",
        en: "Everything is generated before the visitor arrives",
      },
      body: {
        es: "Nuxt genera el sitio completo para GitHub Pages. La canalización produce imágenes AVIF responsivas con fallback WebP, mientras CI valida lint, tipos, unidades, componentes y cinco recorridos de navegador.",
        en: "Nuxt generates the complete site for GitHub Pages. The pipeline produces responsive AVIF images with WebP fallbacks while CI validates lint, types, units, components, and five browser journeys.",
      },
      evidence: {
        es: "Generación estática · Sharp · Vitest · Playwright · GitHub Actions.",
        en: "Static generation · Sharp · Vitest · Playwright · GitHub Actions.",
      },
      media: {
        src: travelScreenshots.journal,
        width: 1589,
        height: 1258,
        alt: {
          es: "Portada del blog con el paseo por los torii de Kioto como lectura destacada",
          en: "Journal with the walk through Kyoto’s torii gates as the featured story",
        },
        caption: {
          es: "Revista · contenido prerenderizado",
          en: "Journal · prerendered content",
        },
      },
    },
  ],
};

export const huellasCaseStudy: CaseStudy = {
  slug: "huellas",
  index: "03",
  name: "Huellas",
  descriptor: {es: "Cuidado de mascotas · Proyecto en equipo", en: "Pet care · Team project"},
  summary: {
    es: "Tinta presenta la cartilla ilustrada de Huellas. Cada mascota tiene su propio historial de salud y, desde la agenda, puedes consultar las próximas citas y los avisos que genera el plan preventivo.",
    en: "Tinta introduces Huellas’s illustrated health book. Each pet has its own health history, and the agenda shows upcoming appointments and reminders from the preventive plan.",
  },
  contribution: {
    es: "Proyecto de Kevin Hernández, Adriana Elias, Aroa Granja y Fernanda Montalvan. Mi aportación: arquitectura, pruebas y backend, además de la modernización posterior. Diseño y branding originales: Aroa Granja.",
    en: "A project by Kevin Hernández, Adriana Elias, Aroa Granja, and Fernanda Montalvan. My contribution: architecture, testing, and backend, plus subsequent modernization. Original design and branding: Aroa Granja.",
  },
  image: huellasScreenshots("health-book", "png"),
  imageAlt: {es: "Cartilla de salud de Huellas con datos ficticios de demostración", en: "Huellas health book with fictional demonstration data"},
  demoUrl: "https://huellas-frontend.vercel.app/",
  videoUrl: `${import.meta.env.BASE_URL}assets/videos/huellas/huellas-tour.mp4`,
  repositoryUrl: "https://github.com/kevin0018/Huellas",
  stack: ["React 19", "TypeScript", "Express", "Prisma", "MySQL", "Redis", "Playwright"],
  traceLabels: {es: ["Historial", "Prevención", "Privacidad"], en: ["Records", "Prevention", "Privacy"]},
  steps: [
    {
      id: "health-book",
      label: {es: "Historial", en: "Records"},
      title: {es: "Una historia de cuidados que se puede consultar", en: "A care history you can actually follow"},
      body: {
        es: "Cada mascota reúne eventos de salud, alergias, medicación y citas en un perfil persistente. La cartilla admite documentos privados y un resumen exportable en HTML para llevar la información fuera de la aplicación.",
        en: "Each pet brings health events, allergies, medication, and appointments together in a persistent profile. The health book supports private documents and an exportable HTML summary to take the information beyond the app.",
      },
      evidence: {es: "React · servicios de aplicación · Prisma y MySQL · interfaz ES / EN / CA.", en: "React · application services · Prisma and MySQL · ES / EN / CA interface."},
    },
    {
      id: "preventive-plan",
      label: {es: "Prevención", en: "Prevention"},
      title: {es: "El siguiente cuidado nace del historial", en: "The next care action starts with the history"},
      body: {
        es: "El plan calcula fechas y estados a partir de los cuidados registrados, la edad, la recurrencia y las ventanas configuradas. Así, el historial y lo pendiente comparten una misma lógica en lugar de mantener estados editables que pueden contradecirse.",
        en: "The plan derives dates and statuses from recorded care, age, recurrence, and configured windows. History and upcoming care share the same logic instead of relying on editable statuses that can contradict each other.",
      },
      evidence: {es: "Reglas de negocio aisladas · monolito modular · pruebas de recorridos principales.", en: "Isolated business rules · modular monolith · core user journey tests."},
    },
    {
      id: "selective-sharing",
      label: {es: "Privacidad", en: "Privacy"},
      title: {es: "Compartir una parte, durante un tiempo", en: "Share a selection, for a limited time"},
      body: {
        es: "El propietario elige secciones y fechas del resumen y genera un enlace con caducidad que puede revocar. Los adjuntos permanecen privados; la autorización también se comprueba en el servidor para el chat autenticado.",
        en: "Owners choose summary sections and date ranges, then create an expiring link they can revoke. Attachments remain private; authorization is also checked on the server for authenticated chat.",
      },
      evidence: {es: "Controles de acceso · enlaces revocables · Socket.IO autenticado.", en: "Access controls · revocable links · authenticated Socket.IO."},
    },
  ],
};

export const pokeShopCaseStudy: CaseStudy = {
  slug: "pokeshop",
  index: "04",
  name: "PokéShop",
  descriptor: {es: "Teletienda Pokémon · Aventura en Kanto", en: "Pokémon shopping channel · Kanto adventure"},
  summary: {
    es: "Charizard abre la teletienda y el atlas permite buscar por nombre o número y recorrer las familias evolutivas. En el modo aventura, con acceso por invitación, compras con créditos ficticios, preparas tu equipo en el PC y retas a seis líderes de Kanto.",
    en: "Charizard opens the shopping channel, and the atlas lets you search by name or number and explore evolution families. In the invite-only adventure mode, you spend fictional credits, build your team at the PC and challenge six Gym Leaders across Kanto.",
  },
  contribution: {
    es: "Demo educativa independiente, sin pagos ni pedidos reales. Los nombres y las ilustraciones de Pokémon pertenecen a sus titulares; el catálogo utiliza datos de PokéAPI. Sin afiliación oficial.",
    en: "Independent educational demo, without payments or real orders. Pokémon names and artwork belong to their rights holders; the catalog uses data from PokéAPI. No official affiliation.",
  },
  image: { es: `${import.meta.env.BASE_URL}assets/images/pokeshop/home.png`, en: `${import.meta.env.BASE_URL}assets/images/pokeshop/home-en.jpg` },
  imageAlt: {es: "Charizard en antena con su precio en PokéShop", en: "Charizard on air with its price on PokéShop"},
  demoUrl: "https://pokeshop-app.duckdns.org",
  repositoryUrl: "https://github.com/kevin0018/PokeShop",
  stack: ["Vue 3", "TypeScript", "FastAPI", "PostgreSQL", "Pinia", "Docker"],
  traceLabels: {es: ["Catálogo", "Carrito", "Combate"], en: ["Catalog", "Cart", "Battle"]},
  steps: [
    {
      id: "catalog-import",
      label: {es: "Datos", en: "Data"},
      title: {es: "El catálogo no depende de una petición a PokéAPI", en: "The catalog does not depend on a PokéAPI request"},
      body: {es: "La tienda consulta PostgreSQL. Un importador reanudable incorpora los datos de PokéAPI con concurrencia limitada, reintentos y guardado por producto. Las sincronizaciones conservan precios y stock existentes.", en: "The shop queries PostgreSQL. A resumable importer brings in PokéAPI data with bounded concurrency, retries, and per-product commits. Synchronization preserves existing prices and stock."},
      evidence: {es: "FastAPI · SQLAlchemy · importación idempotente", en: "FastAPI · SQLAlchemy · idempotent imports"},
    },
    {
      id: "persistent-cart",
      label: {es: "Estado", en: "State"},
      title: {es: "Dos intentos, una sola compra", en: "Two attempts, one purchase"},
      body: {
        es: "El jugador gasta 690 de sus 1.000 créditos ficticios. El servidor procesa la compra, pero el navegador pierde la respuesta. Cuando el jugador recarga la página y vuelve a confirmar, el carrito reutiliza el identificador de la compra. El servidor la reconoce y el saldo se mantiene en 310 créditos.",
        en: "The player spends 690 of their 1,000 in-game credits. The server processes the purchase, but the browser never receives the response. When the player reloads the page and tries again, the cart reuses the same purchase ID. The server recognizes it and the balance stays at 310 credits.",
      },
      evidence: {es: "Ver la prueba de reintento en Playwright", en: "View the Playwright retry test"},
      evidenceUrl: "https://github.com/kevin0018/PokeShop/blob/671297f0c346925a0cc3a5b56a5553c750d43c16/frontend/e2e/adventure.spec.ts#L105-L132",
    },
    {
      id: "battle-events",
      label: {es: "Combate", en: "Battle"},
      title: {es: "Primero golpean las lianas, luego bajan los PS", en: "The vines strike before the HP bar drops"},
      body: {es: "FastAPI resuelve cada turno y devuelve los ataques, el daño y los relevos en orden. Vue reproduce esa secuencia con sprites: Látigo Cepa alcanza al rival antes de que baje su barra de PS, y al cambiar de Pokémon el primero vuelve a su bola antes de que salga el siguiente.", en: "FastAPI resolves each turn and returns attacks, damage, and switches in order. Vue plays those events with sprites: Vine Whip lands before the opponent’s HP bar drops, and a recalled Pokémon returns to its ball before its replacement appears."},
      evidence: {es: "35 movimientos · combates por turnos · animación 2D", en: "35 moves · turn-based battles · 2D animation"},
    },
  ],
};

export const featuredCaseStudies = [wikiLolCaseStudy, travelBlogCaseStudy, huellasCaseStudy, pokeShopCaseStudy];
