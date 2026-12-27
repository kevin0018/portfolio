import { huellasScreenshots, pokeShopScreenshots, wikiLolCaseStudy, wikiLolScreenshots, type ImageSource, type Language } from "./caseStudies";

type ProjectScene = {
  description: Record<Language, string>;
  images?: readonly [ImageSource, ImageSource];
};

export const projectScenes: Record<string, ProjectScene> = {
  huellas: {
    description: {
      es: "Una cartilla ilustrada por mascota, con historial, citas y un plan preventivo que se actualiza con cada cuidado registrado.",
      en: "An illustrated health book for each pet, with records, appointments and a preventive plan that updates with every recorded care event.",
    },
    images: [huellasScreenshots("home"), huellasScreenshots("care-agenda")],
  },
  pokeshop: {
    description: {
      es: "Explora el Atlas Pokémon, forma tu equipo en el Centro Pokémon y reta a los líderes de Kanto en combates por turnos.",
      en: "Explore the Pokémon Atlas, build your team at the Pokémon Center and challenge Kanto’s Gym Leaders in turn-based battles.",
    },
    images: [pokeShopScreenshots("catalog"), pokeShopScreenshots("battle")],
  },
  wikilol: {
    description: {
      es: "Busca por Riot ID para consultar rangos, maestrías y partidas recientes. Compara dos jugadores, incluso si juegan en regiones distintas.",
      en: "Look up a Riot ID to see ranks, champion masteries and recent matches. Compare two players, even across regions.",
    },
    images: [wikiLolCaseStudy.image, wikiLolScreenshots("04-player-compare")],
  },
  "blog-de-viajes": {
    description: {
      es: "Destinos, guías e itinerarios que puedes guardar y compartir.",
      en: "Destinations, guides and itineraries you can save and share.",
    },
  },
};
