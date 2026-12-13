import { expect, test } from "@playwright/test";
import { WORLD_CATALOG } from "../src/features/catalog/worlds";

test.describe("Academy world catalog", () => {
  test("provides unique stable ids and display metadata", () => {
    const ids = WORLD_CATALOG.map((world) => world.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const world of WORLD_CATALOG) {
      expect(world.logo).toMatch(/^\/[a-z0-9-]+\.svg$/);
      expect(world.title.length).toBeGreaterThan(0);
      expect(world.detail.length).toBeGreaterThan(0);
      expect(world.status.length).toBeGreaterThan(0);
    }
  });

  test("keeps Python as the only currently active Academy world", () => {
    expect(WORLD_CATALOG.filter((world) => world.active).map((world) => world.id)).toEqual(["python"]);
    expect(WORLD_CATALOG.map((world) => world.id)).toEqual(["python", "sql", "data-analytics"]);
  });
});
