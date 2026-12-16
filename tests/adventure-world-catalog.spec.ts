import { expect, test } from "@playwright/test";
import { ADVENTURE_WORLD_CATALOG, getAdventureWorld } from "../src/features/adventure/worldCatalog";

test.describe("8-bit real-world adventure catalogue", () => {
  test("contains the 40 unusual settings plus the starting supermarket", () => {
    expect(ADVENTURE_WORLD_CATALOG).toHaveLength(41);
    const ids = ADVENTURE_WORLD_CATALOG.map((item) => item.id);
    expect(new Set(ids).size).toBe(41);
  });

  test("every setting has a practical objective, skills and pixel-art identity", () => {
    for (const item of ADVENTURE_WORLD_CATALOG) {
      expect(item.title.length).toBeGreaterThan(3);
      expect(item.premise.length).toBeGreaterThan(20);
      expect(item.objective.length).toBeGreaterThan(15);
      expect(item.skills.length).toBeGreaterThan(0);
      expect(item.difficulty).toBeGreaterThanOrEqual(1);
      expect(item.difficulty).toBeLessThanOrEqual(5);
      expect(item.pixelArt).toBe(true);
    }
  });

  test("keeps the supermarket as the first world and supports id lookup", () => {
    expect(ADVENTURE_WORLD_CATALOG[0].id).toBe("supermercato");
    expect(getAdventureWorld("supermercato")?.title).toBe("Supermercato");
    expect(getAdventureWorld("missing-world")).toBeUndefined();
  });

  test("includes all 25 user-proposed unusual settings", () => {
    const ids = ADVENTURE_WORLD_CATALOG.map((item) => item.id);
    expect(ids).toEqual(expect.arrayContaining([
      "fabbrica-occhi-vetro", "museo-cere-ferragosto", "magazzino-manichini",
      "ufficio-oggetti-smarriti-aeroporto", "showroom-idromassaggio",
      "fabbrica-omini-gonfiabili", "deposito-giudiziario-auto", "laboratorio-tassidermia",
      "convegno-ventriloqui", "fabbrica-cuscini-materassi", "archivio-motorizzazione",
      "traslochi-castelli-infestati", "negozio-ortopedico-protesi", "fabbrica-statuine-gnomi",
      "magazzino-scenografie-tv", "centro-cani-tartufi", "fabbrica-fuochi-artificio",
      "negozio-parrucche", "deposito-giostre", "clinica-bambole-antiche",
      "fabbrica-sirene-megafoni", "negozio-arredo-sacro", "allevamento-lumache-lombrichi",
      "centro-collaudo-materassi", "fabbrica-dentiere"
    ]));
  });
});
