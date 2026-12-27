import { travelScreenshots, huellasScreenshots, wikiLolScreenshots, type ImageSource, type Language } from "./caseStudies";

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
      description: { es: "El perfil de ejemplo de Alpha reúne sus últimas partidas, sus campeones más jugados y sus resultados por rol.", en: "Alpha’s sample profile shows recent matches, most-played champions and results by role." },
      alt: { es: "Perfil de Alpha en EUW con rango Platino III e historial de partidas", en: "Alpha’s Platinum III profile and match history on EUW" },
      image: wikiLolScreenshots("06-player-profile"),
    },
    {
      title: { es: "Buscar jugadores", en: "Find players" },
      description: { es: "Introduce un Riot ID y una región para consultar el perfil, los rangos y las maestrías de un jugador.", en: "Enter a Riot ID and region to look up a player’s profile, ranks, and champion masteries." },
      alt: { es: "Búsqueda por Riot ID y clasificación de ejemplo de EUW", en: "Riot ID search and sample EUW leaderboard" },
      image: wikiLolScreenshots("01-search"),
    },
    {
      title: { es: "Comparar perfiles", en: "Compare profiles" },
      description: { es: "Compara las últimas 20 partidas de dos jugadores ficticios de regiones distintas.", en: "Compare the last 20 matches of two fictional players from different regions." },
      alt: { es: "Rendimiento de Alpha en EUW y Bravo en KR", en: "Performance comparison of Alpha on EUW and Bravo on KR" },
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
      description: { es: "La ficha de Ekko combina su biografía con una galería panorámica de aspectos.", en: "Ekko’s page pairs his biography with a panoramic skin gallery." },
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
    {title: {es: "Encontrar destino", en: "Find a destination"}, description: {es: "Combina duración, temporada, presupuesto y estilo para explorar 18 destinos y elegir por dónde empezar.", en: "Combine duration, season, budget, and travel style to explore 18 destinations and decide where to start."}, alt: {es: "Explorador de destinos con filtros", en: "Destination explorer with filters"}, image: travelScreenshots.destinations},
    {title: {es: "Preparar el viaje", en: "Prepare your trip"}, description: {es: "Consulta la duración recomendada y la mejor temporada antes de crear una ruta de uno, tres o cinco días. El itinerario se guarda en el navegador y se puede compartir.", en: "Check the recommended stay and best season before building a one, three, or five-day route. Your itinerary stays in the browser and can be shared."}, alt: {es: "Guía de Londres con acceso al planificador", en: "London city guide with an itinerary planner link"}, image: travelScreenshots.guide},
    {title: {es: "Leer las guías", en: "Read the guides"}, description: {es: "Artículos de planificación y presupuesto acompañan los destinos para pasar de la inspiración a un viaje preparado.", en: "Planning and budget articles accompany the destinations to help turn inspiration into a prepared trip."}, alt: {es: "Revista de viajes con artículos y guías", en: "Travel journal with articles and guides"}, image: travelScreenshots.journal},
  ],
  huellas: [
    {
      title: { es: "Agenda de cuidados", en: "Care agenda" },
      description: { es: "Reúne las mascotas, los avisos activos y los siguientes cuidados. Desde aquí puedes consultar las citas y abrir cada perfil.", en: "Pets, active reminders, and upcoming care come together in one view. Open appointments or each pet’s profile from here." },
      alt: { es: "Mis cartillas de Juan con los avisos activos y las fichas de sus mascotas", en: "Juan’s health books showing active reminders and his pets’ profiles" },
      image: huellasScreenshots("care-agenda"),
    },
    {
      title: { es: "Cartilla y documentos", en: "Records and documents" },
      description: { es: "Consulta el historial, adjunta documentos privados y elige qué incluir en un resumen descargable o en un enlace temporal.", en: "Read the history, attach private documents, and choose what goes in a downloadable summary or a temporary link." },
      alt: { es: "Historial de Rocky y opciones para descargar o compartir el resumen", en: "Rocky’s health history and options to download or share the summary" },
      image: huellasScreenshots("health-record"),
    },
    {
      title: { es: "Plan preventivo", en: "Preventive plan" },
      description: { es: "Distingue lo vencido, lo próximo y lo que está al día. Cada cuidado registrado actualiza el plan.", en: "See what is overdue, upcoming, or up to date. Each recorded care event updates the plan." },
      alt: { es: "Plan preventivo de Rocky con filtros por estado", en: "Rocky’s preventive plan with status filters" },
      image: huellasScreenshots("preventive-plan"),
    },
    {
      title: { es: "Citas", en: "Appointments" },
      description: { es: "Consulta las visitas programadas para cada mascota y conserva el historial de citas.", en: "Check upcoming visits for each pet and keep a record of past appointments." },
      alt: { es: "Citas programadas para las mascotas de Juan", en: "Scheduled appointments for Juan’s pets" },
      image: huellasScreenshots("appointments"),
    },
    {
      title: { es: "Portada", en: "Home" },
      description: { es: "Tinta presenta la cartilla digital y sus funciones antes de crear una cuenta.", en: "Tinta introduces the digital health book and its features before you create an account." },
      alt: { es: "Portada de Huellas con Tinta y la cartilla ilustrada", en: "Huellas home page with Tinta and the illustrated health book" },
      image: huellasScreenshots("home"),
    },
    {
      title: { es: "Inicio de sesión", en: "Sign-in" },
      description: { es: "Las tres mascotas reaccionan al pasar del correo a la contraseña y al mostrarla.", en: "The three pets react when you switch from email to password and when you reveal the password." },
      alt: { es: "Formulario de inicio de sesión junto a tres mascotas ilustradas", en: "Sign-in form beside three illustrated pets" },
      image: huellasScreenshots("login"),
    },
    {
      title: { es: "Registro", en: "Registration" },
      description: { es: "El formulario permite crear una cuenta como titular de mascotas o como voluntario.", en: "The registration form lets you create a pet owner or volunteer account." },
      alt: { es: "Formulario de registro con selección de tipo de cuenta y las tres mascotas", en: "Registration form with account type selection and the three pets" },
      image: huellasScreenshots("register"),
    },
    {
      title: { es: "Recorrido con Juan", en: "Walkthrough with Juan" },
      description: { es: "Recorre la interfaz actual: las mascotas del login, la agenda de Juan, la cartilla de Rocky, el plan preventivo y las citas.", en: "Explore the current interface: the sign-in pets, Juan’s agenda, Rocky’s health book, the preventive plan, and appointments." },
      alt: { es: "Vídeo de la interfaz actual de Huellas con la cuenta de pruebas de Juan", en: "Video of the current Huellas interface using Juan’s demo account" },
      image: `${import.meta.env.BASE_URL}assets/videos/huellas/huellas-tour.png`,
      video: `${import.meta.env.BASE_URL}assets/videos/huellas/huellas-tour.mp4`,
    },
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
