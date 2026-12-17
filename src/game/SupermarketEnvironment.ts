import Phaser from "phaser";

export const SUPERMARKET_WORLD = {
  width: 1440,
  height: 540,
  floorTop: 454
} as const;

/**
 * Builds the supermarket as independent depth layers.
 * All geometry is aligned to an 8px pixel grid; the player is never baked
 * into the environment artwork.
 */
export function createSupermarketEnvironment(scene: Phaser.Scene): void {
  const { width, height, floorTop } = SUPERMARKET_WORLD;

  // Layer 1 — rear wall and ceiling.
  const wall = scene.add.graphics().setDepth(-100);
  wall.fillStyle(0x263b50, 1).fillRect(0, 0, width, height);
  wall.fillStyle(0x172b43, 1).fillRect(0, 0, width, 64);
  wall.fillStyle(0x3c5365, 1).fillRect(0, 64, width, 8);
  wall.fillStyle(0x344c61, 1).fillRect(0, 72, width, floorTop - 72);
  for (let x = 0; x < width; x += 96) {
    wall.fillStyle(0x40596b, 0.35).fillRect(x, 78, 4, floorTop - 86);
    wall.fillStyle(0x1d344b, 0.45).fillRect(x + 48, 80, 2, floorTop - 90);
  }
  // Ceiling lamps and beams.
  for (let x = 64; x < width; x += 192) {
    wall.fillStyle(0x182b40, 1).fillRect(x, 18, 88, 10);
    wall.fillStyle(0xffe6a3, 1).fillRect(x + 12, 28, 64, 5);
    wall.fillStyle(0xfff4cf, 0.35).fillRect(x + 18, 33, 52, 3);
  }

  // Layer 2 — distant shop details and signs.
  const signage = scene.add.graphics().setDepth(-80);
  signage.fillStyle(0x087bfa, 1).fillRect(72, 88, 260, 34);
  signage.fillStyle(0x00e5f5, 1).fillRect(72, 88, 260, 5);
  signage.fillStyle(0x101a35, 1).fillRect(80, 96, 244, 20);
  scene.add.text(202, 106, "SUPERMERCATO CODE QUEST", {
    fontFamily: "monospace", fontSize: "13px", color: "#ffffff",
    fontStyle: "bold"
  }).setOrigin(0.5).setDepth(-79);

  // Layer 3 — independent shelving units and products.
  const shelves = scene.add.graphics().setDepth(10);
  const productColors = [
    0xd94f45, 0xf0b83d, 0x4ca66b, 0x438bd1,
    0x9a67c7, 0xe58c45, 0xd6d5bd, 0x66b7ae
  ];
  const shelfUnits = [
    { x: 48, y: 170, w: 230, h: 205 },
    { x: 352, y: 158, w: 250, h: 217 },
    { x: 690, y: 170, w: 230, h: 205 },
    { x: 1010, y: 158, w: 250, h: 217 }
  ];

  shelfUnits.forEach((unit, unitIndex) => {
    // Shadow, uprights and top fascia.
    shelves.fillStyle(0x101a28, 0.55).fillRect(unit.x + 8, unit.y + 10, unit.w, unit.h);
    shelves.fillStyle(0x6f4935, 1).fillRect(unit.x, unit.y, unit.w, unit.h);
    shelves.fillStyle(0xc18a52, 1).fillRect(unit.x + 7, unit.y + 7, unit.w - 14, unit.h - 14);
    shelves.fillStyle(0x493a36, 1).fillRect(unit.x + 12, unit.y + 12, unit.w - 24, unit.h - 24);
    shelves.fillStyle(0x00e5f5, 1).fillRect(unit.x, unit.y, unit.w, 7);
    shelves.fillStyle(0x263b70, 1).fillRect(unit.x + 8, unit.y + 10, unit.w - 16, 20);
    shelves.fillStyle(0xffffff, 1).fillRect(unit.x + 18, unit.y + 16, unit.w - 36, 3);

    for (let row = 0; row < 3; row += 1) {
      const rowY = unit.y + 54 + row * 48;
      shelves.fillStyle(0xb77b45, 1).fillRect(unit.x + 12, rowY + 31, unit.w - 24, 8);
      shelves.fillStyle(0xf0c27b, 1).fillRect(unit.x + 12, rowY + 31, unit.w - 24, 3);
      for (let col = 0; col < 7; col += 1) {
        const productX = unit.x + 20 + col * ((unit.w - 52) / 7);
        const color = productColors[(col + row * 3 + unitIndex) % productColors.length];
        const productW = 17 + ((col + row) % 3) * 3;
        const productH = 19 + ((col + unitIndex) % 2) * 7;
        shelves.fillStyle(0x171b26, 0.5).fillRect(productX + 2, rowY + 31 - productH + 3, productW, productH);
        shelves.fillStyle(color, 1).fillRect(productX, rowY + 31 - productH, productW, productH);
        shelves.fillStyle(0xffffff, 0.65).fillRect(productX + 3, rowY + 34 - productH, 4, Math.max(5, productH - 8));
        shelves.fillStyle(0x101a35, 0.55).fillRect(productX, rowY + 25 - productH, productW, 3);
      }
    }
    // End-cap highlights give the shelves a side-on 16-bit depth.
    shelves.fillStyle(0xe0aa68, 1).fillRect(unit.x + unit.w - 8, unit.y + 8, 6, unit.h - 16);
    shelves.fillStyle(0x352c2c, 1).fillRect(unit.x + 2, unit.y + unit.h - 8, unit.w - 4, 8);
  });

  // Produce baskets near the second teaching stop.
  const produce = scene.add.graphics().setDepth(25);
  for (let basket = 0; basket < 3; basket += 1) {
    const x = 408 + basket * 58;
    produce.fillStyle(0x75472f, 1).fillRect(x, 390, 48, 28);
    produce.fillStyle(0xc58b4d, 1).fillRect(x + 3, 387, 42, 6);
    for (let item = 0; item < 5; item += 1) {
      const color = [0xd84b3e, 0x6ba64b, 0xe6b83d, 0x8dbd4f, 0xd77a38][(item + basket) % 5];
      produce.fillStyle(color, 1).fillRect(x + 5 + item * 8, 376 + (item % 2) * 5, 7, 13);
      produce.fillStyle(0xf5d58b, 0.8).fillRect(x + 7 + item * 8, 378 + (item % 2) * 5, 2, 4);
    }
  }

  // Price terminal and manager counter are separate foreground props.
  const stations = scene.add.graphics().setDepth(35);
  // Price terminal.
  stations.fillStyle(0x263b70, 1).fillRect(790, 360, 76, 82);
  stations.fillStyle(0x00e5f5, 1).fillRect(798, 368, 60, 34);
  stations.fillStyle(0x101a35, 1).fillRect(804, 374, 48, 22);
  stations.fillStyle(0x087bfa, 1).fillRect(814, 410, 28, 7);
  stations.fillStyle(0x7a5137, 1).fillRect(780, 438, 96, 12);
  // Manager counter.
  stations.fillStyle(0x694331, 1).fillRect(1164, 388, 164, 58);
  stations.fillStyle(0xd49a5b, 1).fillRect(1156, 382, 180, 12);
  stations.fillStyle(0x00e5f5, 1).fillRect(1164, 382, 164, 4);
  stations.fillStyle(0x263b70, 1).fillRect(1190, 400, 48, 28);
  stations.fillStyle(0xf0c27b, 1).fillRect(1198, 406, 32, 4);

  // Layer 4 — continuous tiled floor, kept separate from the rear environment.
  const floor = scene.add.graphics().setDepth(50);
  floor.fillStyle(0x6a5548, 1).fillRect(0, floorTop, width, height - floorTop);
  floor.fillStyle(0x8a705a, 1).fillRect(0, floorTop, width, 8);
  floor.fillStyle(0x4d423d, 1).fillRect(0, floorTop + 8, width, 4);
  for (let x = 0; x < width; x += 64) {
    floor.fillStyle(x % 128 === 0 ? 0x806854 : 0x755f50, 1)
      .fillRect(x, floorTop + 12, 62, height - floorTop - 12);
    floor.fillStyle(0x594b43, 1).fillRect(x + 62, floorTop + 12, 2, height - floorTop - 12);
  }
  for (let y = floorTop + 12; y < height; y += 32) {
    floor.fillStyle(0x594b43, 0.75).fillRect(0, y, width, 2);
    floor.fillStyle(0xa48669, 0.35).fillRect(0, y + 2, width, 2);
  }

  // Layer 5 — foreground floor details, never merged with the player sprite.
  const foreground = scene.add.graphics().setDepth(65);
  for (let x = 160; x < width; x += 320) {
    foreground.fillStyle(0x3e332f, 0.45).fillRect(x, floorTop + 18, 84, 5);
    foreground.fillStyle(0xc4a17a, 0.25).fillRect(x + 8, floorTop + 24, 68, 3);
  }

  // Distinct area labels sit above the walkable strip.
  const areaLabels = [
    { x: 164, label: "INGRESSO", color: "#00e5f5" },
    { x: 478, label: "ORTOFRUTTA", color: "#9bd66c" },
    { x: 830, label: "TERMINALE PREZZI", color: "#7fc8ff" },
    { x: 1244, label: "UFFICIO DIRETTORE", color: "#e7a5ff" }
  ];
  areaLabels.forEach((item) => {
    scene.add.text(item.x, 138, item.label, {
      fontFamily: "monospace", fontSize: "12px", color: item.color,
      backgroundColor: "#101a35", padding: { x: 7, y: 5 }, fontStyle: "bold"
    }).setOrigin(0.5).setDepth(40);
  });
}
