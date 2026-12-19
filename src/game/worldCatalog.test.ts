import { describe, expect, it } from "vitest";
import { WORLD_CATALOG, WORLD_STEPS, worldRoomUrl } from "./worldCatalog";
describe("world artwork catalogue", () => {
  it("uses five connected rooms per world across six educational stops", () => {
    expect(WORLD_STEPS.map(step => step.roomIndex)).toEqual([0, 0, 1, 2, 3, 4]);
    expect(WORLD_CATALOG).toHaveLength(8);
    expect(new Set(WORLD_CATALOG.map(world => world.id)).size).toBe(WORLD_CATALOG.length);
    for (const world of WORLD_CATALOG) {
      expect(world.rooms).toHaveLength(5);
      expect(new Set(world.rooms.map(room => room.file)).size).toBe(5);
      expect(worldRoomUrl(world, 4, "/CODE-QUEST/")).toContain("/CODE-QUEST/assets/worlds/" + world.id + "/");
      expect(worldRoomUrl(world, 5, "/")).toBeNull();
    }
  });
});
