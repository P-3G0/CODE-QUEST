import { describe, expect, it } from "vitest";
import { getRoomTravel, SUPERMARKET_LAYOUT, SUPERMARKET_ROUTE, SUPERMARKET_SPRITES, SUPERMARKET_WORLD } from "./SupermarketEnvironment";

describe("connected supermarket rooms", () => {
  it("uses six independent steps across five departments", () => {
    expect(SUPERMARKET_ROUTE.map((room) => room.label)).toEqual([
      "Briefing", "Lezione", "Verifica", "Laboratorio", "Scrittura codice", "Mini-Boss"
    ]);
    expect(new Set(SUPERMARKET_ROUTE.map((room) => room.plannedFile)).size).toBe(5);
    expect(SUPERMARKET_ROUTE.every(room => room.backgroundFile === room.plannedFile)).toBe(true);
  });
  it("uses the detailed independent sprite atlases", () => {
    expect(SUPERMARKET_SPRITES.nerd.file).toBe("nerd/nerd_sprite_atlas_v3.png");
    expect(SUPERMARKET_SPRITES.nerd.frameSize).toBe(320);
    expect(SUPERMARKET_SPRITES.director.frameSize).toBe(320);
    expect(SUPERMARKET_SPRITES.director.baseline).toBe(312);
    expect(SUPERMARKET_SPRITES.customer.file).toBe("customer/lucia_sprite_atlas.png");
    expect(SUPERMARKET_SPRITES.customer.baseline).toBe(312);
  });
  it("walks beyond the outgoing edge and enters from the opposite edge", () => {
    const forward = getRoomTravel(1);
    const reverse = getRoomTravel(-1);
    expect(forward.exit).toBeGreaterThan(SUPERMARKET_WORLD.width);
    expect(forward.entry).toBeLessThan(0);
    expect(reverse.exit).toBe(forward.entry);
    expect(reverse.entry).toBe(forward.exit);
    expect(forward.anchor).toBe(SUPERMARKET_WORLD.width * SUPERMARKET_LAYOUT.playerX);
    expect(forward.exitDuration + forward.entryDuration).toBeGreaterThan(1800);
  });
  it("reserves the left foreground for the Nerd and the right for the encounter", () => {
    expect(SUPERMARKET_LAYOUT.playerX).toBeLessThan(0.5);
    expect(SUPERMARKET_LAYOUT.targetX).toBeGreaterThan(0.5);
    expect(SUPERMARKET_LAYOUT.playerHeight).toBeGreaterThan(0.25);
    expect(SUPERMARKET_WORLD.width / SUPERMARKET_WORLD.height).toBe(16 / 9);
  });
});
