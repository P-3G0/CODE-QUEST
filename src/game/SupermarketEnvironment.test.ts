import { describe, expect, it } from "vitest";
import { SUPERMARKET_LAYOUT, SUPERMARKET_ROUTE, SUPERMARKET_SPRITES, SUPERMARKET_WORLD } from "./SupermarketEnvironment";

describe("connected supermarket rooms", () => {
  it("uses the five departments in the agreed order", () => {
    expect(SUPERMARKET_ROUTE.map((room) => room.label)).toEqual([
      "Ingresso", "Ortofrutta", "Scaffali", "Panetteria", "Cassa"
    ]);
    expect(new Set(SUPERMARKET_ROUTE.map((room) => room.plannedFile)).size).toBe(5);
    expect(SUPERMARKET_ROUTE.every(room => room.backgroundFile === room.plannedFile)).toBe(true);
  });
  it("uses the detailed independent sprite atlases", () => {
    expect(SUPERMARKET_SPRITES.nerd.file).toBe("nerd/nerd_sprite_atlas_v3.png");
    expect(SUPERMARKET_SPRITES.nerd.frameSize).toBe(320);
    expect(SUPERMARKET_SPRITES.director.frameSize).toBe(320);
    expect(SUPERMARKET_SPRITES.director.baseline).toBe(312);
  });
  it("reserves the left foreground for the Nerd and the right for the encounter", () => {
    expect(SUPERMARKET_LAYOUT.playerX).toBeLessThan(0.5);
    expect(SUPERMARKET_LAYOUT.targetX).toBeGreaterThan(0.5);
    expect(SUPERMARKET_LAYOUT.playerHeight).toBeGreaterThan(0.25);
    expect(SUPERMARKET_WORLD.width / SUPERMARKET_WORLD.height).toBe(16 / 9);
  });
});
