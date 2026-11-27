import { wikiLolScreenshots, type ImageSource, type Language } from "./caseStudies";

type GalleryView = {
  title: Record<Language, string>;
  description: Record<Language, string>;
  alt: Record<Language, string>;
  image: ImageSource;
  video?: string;
};
const asset = (path: string) => `${import.meta.env.BASE_URL}assets/images/${path}`;

export const projectGallery: Record<string, GalleryView[]> = {
  wikilol: [
    {
      title: { es: "Perfil e historial", en: "Profile and match history" },
      description: { es: "El perfil de Kaori muestra su rango, sus campeones más jugados y las partidas recientes con objetos y multibajas.", en: "Kaori’s profile shows their rank, most-played champions, and recent matches with items and multikills." },
      alt: { es: "Perfil Challenger de Kaori e historial de partidas", en: "Kaori’s Challenger profile and match history" },
      image: wikiLolScreenshots("06-player-profile"),
    },
    {
      title: { es: "Buscar jugadores", en: "Find players" },
      description: { es: "Introduce un Riot ID y una región para consultar el perfil, los rangos y las maestrías de un jugador.", en: "Enter a Riot ID and region to look up a player’s profile, ranks, and champion masteries." },
      alt: { es: "Búsqueda de jugadores en wikiLoL", en: "wikiLoL player search" },
      image: wikiLolScreenshots("01-search"),
    },
    {
      title: { es: "Comparar perfiles", en: "Compare profiles" },
      description: { es: "Compara el rango, el rendimiento y las maestrías de Faker y Chovy en el servidor coreano.", en: "Compare Faker and Chovy’s ranks, performance, and champion masteries on the Korean server." },
      alt: { es: "Comparativa de Faker y Chovy en el servidor coreano", en: "Faker and Chovy compared on the Korean server" },
      image: wikiLolScreenshots("04-player-compare"),
    },
    {
      title: { es: "Campeones actuales", en: "Current champions" },
      description: { es: "Explora el plantel de la temporada actual y filtra por nombre o rol.", en: "Explore the current season’s roster and filter by name or role." },
      alt: { es: "Catálogo de campeones actuales con filtros por rol", en: "Current champion roster with role filters" },
      image: wikiLolScreenshots("02-champion-archive"),
    },
    {
      title: { es: "Ficha de campeón", en: "Champion dossier" },
      description: { es: "La ficha de Ekko reúne su historia, sus roles y una galería de aspectos.", en: "Ekko’s dossier brings together his lore, roles, and skin gallery." },
      alt: { es: "Ficha y galería de aspectos de Ekko", en: "Ekko’s champion dossier and skin gallery" },
      image: wikiLolScreenshots("03-champion-detail"),
    },
    {
      title: { es: "LoL Classic", en: "LoL Classic" },
      description: { es: "Consulta el plantel de LoL Classic y abre las fichas de sus variantes de campeones.", en: "Browse the LoL Classic roster and open the champion variant dossiers." },
      alt: { es: "Catálogo de campeones de LoL Classic", en: "LoL Classic champion roster" },
      image: wikiLolScreenshots("05-classic-archive"),
    },
    {
      title: { es: "Historia de Ahri", en: "Ahri’s story" },
      description: { es: "Para LoL Classic añadí un libro ilustrado con páginas animadas, donde se pueden leer historias originales como la de Ahri.", en: "For LoL Classic, I added an illustrated book with animated page turns to read original champion stories like Ahri’s." },
      alt: { es: "Libro de LoL Classic abierto en el capítulo de Ahri", en: "LoL Classic lore book open to Ahri’s chapter" },
      image: wikiLolScreenshots("07-classic-lore"),
    },
  ],
  "blog-de-viajes": [
    {title: {es: "Encontrar destino", en: "Find a destination"}, description: {es: "Combina duración, temporada, presupuesto y estilo para explorar seis destinos y elegir por dónde empezar.", en: "Combine duration, season, budget, and travel style to explore six destinations and decide where to start."}, alt: {es: "Explorador de destinos con filtros", en: "Destination explorer with filters"}, image: asset("blog-de-viajes/destinations.png")},
    {title: {es: "Preparar el viaje", en: "Prepare your trip"}, description: {es: "Consulta la duración recomendada y la mejor temporada antes de crear una ruta de uno, tres o cinco días. El itinerario se guarda en el navegador y se puede compartir.", en: "Check the recommended stay and best season before building a one, three, or five-day route. Your itinerary stays in the browser and can be shared."}, alt: {es: "Vista rápida de Londres antes de planificar", en: "London quick view before planning"}, image: asset("blog-de-viajes/destination-preview.png")},
    {title: {es: "Leer las guías", en: "Read the guides"}, description: {es: "Artículos de planificación y presupuesto acompañan los destinos para pasar de la inspiración a un viaje preparado.", en: "Planning and budget articles accompany the destinations to help turn inspiration into a prepared trip."}, alt: {es: "Revista de viajes con artículos y guías", en: "Travel journal with articles and guides"}, image: asset("blog-de-viajes/journal.png")},
  ],
  huellas: [
    {title: {es: "Agenda de cuidados", en: "Care agenda"}, description: {es: "Reúne las mascotas, los avisos activos y los siguientes cuidados en una sola vista. Desde aquí puedes consultar las citas y abrir cada perfil.", en: "Pets, active reminders, and upcoming care come together in one view. Open appointments or each pet’s profile from here."}, alt: {es: "Agenda de Huellas extraída del vídeo, minuto 1:52", en: "Huellas care agenda from the tour at 1:52"}, image: asset("huellas/care-agenda.jpg")},
    {title: {es: "Cartilla y documentos", en: "Records and documents"}, description: {es: "Consulta el historial, adjunta documentos privados y elige qué información incluir en un resumen descargable o en un enlace temporal.", en: "Read the history, attach private documents, and choose which information to include in a downloadable summary or temporary link."}, alt: {es: "Historial y opciones de resumen de Huellas, minuto 1:18", en: "Huellas history and summary options from the tour at 1:18"}, image: asset("huellas/health-record.jpg")},
    {title: {es: "Plan preventivo", en: "Preventive plan"}, description: {es: "Distingue lo vencido, lo próximo y lo que está al día. Registrar un cuidado actualiza el plan y permite consultar cómo se calcula cada fecha.", en: "See what is overdue, upcoming, or up to date. Recording care updates the plan, and each date’s calculation can be inspected."}, alt: {es: "Plan preventivo de Rocky en Huellas, minuto 1:34", en: "Rocky’s preventive plan in Huellas from the tour at 1:34"}, image: asset("huellas/preventive-plan.jpg")},
  ],
  pokeshop: [
    {
      title: {"es": "La Poké Ball", "en": "The Poké Ball"},
      description: {"es": "Charizard sale de la Poké Ball y aparece su oferta.", "en": "Charizard emerges from the Poké Ball as its offer appears."},
      alt: {"es": "La Poké Ball", "en": "The Poké Ball"},
      image: `${import.meta.env.BASE_URL}assets/videos/pokeshop/01-inicio.jpg`,
      video: `${import.meta.env.BASE_URL}assets/videos/pokeshop/01-inicio.mp4`,
    },
    {
      title: { es: "Guía de campo", en: "Field guide" },
      description: { es: "Bosque, Costa y Cueva filtran la guía por hábitat. La búsqueda por nombre o número se combina con el hábitat seleccionado.", en: "Forest, Coast and Cave filter the guide by habitat. Search by name or Pokédex number within the selected habitat." },
      alt: { es: "Guía de campo con tres hábitats ilustrados y tarjetas con medidas y precios.", en: "Field guide with three illustrated habitats and Pokémon cards showing measurements and prices." },
      image: { es: asset("pokeshop/catalog.png"), en: asset("pokeshop/catalog-en.jpg") },
    },
    {
      title: { es: "Ficha Pokémon", en: "Pokémon profile" },
      description: { es: "La ficha de Charizard reúne su familia evolutiva, habilidades y recomendaciones.", en: "Charizard’s profile brings together its evolution family, abilities and related Pokémon." },
      alt: { es: "Ficha de Charizard con las evoluciones a la izquierda y los Pokémon recomendados a la derecha.", en: "Charizard’s profile with its evolution family on the left and related Pokémon on the right." },
      image: { es: asset("pokeshop/detail-es.jpg"), en: asset("pokeshop/detail-en.jpg") },
    },
    {
      title: { es: "Carrito", en: "Shopping cart" },
      description: { es: "Charizard y Bulbasaur esperan en la tienda de Ciudad Verde mientras se revisan los artículos y el total del pedido.", en: "Charizard and Bulbasaur wait in the Viridian City shop while the shopper reviews the items and order total." },
      alt: { es: "Carrito de PokéShop con el mapa de la tienda, dos Pokémon y el resumen de compra.", en: "PokéShop cart with the shop map, two Pokémon and the order summary." },
      image: { es: asset("pokeshop/cart.png"), en: asset("pokeshop/cart-en.jpg") },
    },
    {
      title: {"es": "Centro Pokémon", "en": "Pokémon Center"},
      description: {"es": "El entrenador cruza la puerta al iniciar sesión.", "en": "The trainer steps through the door after signing in."},
      alt: {"es": "Centro Pokémon", "en": "Pokémon Center"},
      image: `${import.meta.env.BASE_URL}assets/videos/pokeshop/02-centro.jpg`,
      video: `${import.meta.env.BASE_URL}assets/videos/pokeshop/02-centro.mp4`,
    },
    {
      title: {"es": "Caja del PC", "en": "PC storage"},
      description: {"es": "El entrenador camina hasta el PC y abre su caja.", "en": "The trainer walks to the PC and opens Pokémon storage."},
      alt: {"es": "Caja del PC", "en": "PC storage"},
      image: `${import.meta.env.BASE_URL}assets/videos/pokeshop/03-pc.jpg`,
      video: `${import.meta.env.BASE_URL}assets/videos/pokeshop/03-pc.mp4`,
    },
    {
      title: {"es": "Combate de gimnasio", "en": "Gym battle"},
      description: {"es": "De la entrada al gimnasio al primer Látigo Cepa.", "en": "From the gym entrance to the first Vine Whip."},
      alt: {"es": "Combate de gimnasio", "en": "Gym battle"},
      image: `${import.meta.env.BASE_URL}assets/videos/pokeshop/04-combate.jpg`,
      video: `${import.meta.env.BASE_URL}assets/videos/pokeshop/04-combate.mp4`,
    },
  ],
};
