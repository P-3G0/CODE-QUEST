import Phaser from "phaser";
import { SUPERMARKET_WORLD } from "./SupermarketEnvironment";
import { getSupermarketLevel } from "./supermarketProgress";

const ASSET_BASE = import.meta.env.BASE_URL;
const NERD_ATLAS = `${ASSET_BASE}assets/characters/nerd/nerd_sprite_atlas.png`;
const SUPERMARKET_BACKGROUND = `${ASSET_BASE}assets/worlds/supermarket/supermarket_gameplay.jpg`;
type RouteStop = {
  id: string;
  x: number;
  y: number;
  label: string;
  title: string;
  message: string;
};

// Fixed teaching route: the character moves between authored learning stations.
export const SUPERMARKET_ROUTE: RouteStop[] = [
  {
    id: "entrance",
    x: 0.12,
    y: 0.76,
    label: "INGRESSO",
    title: "Livello 1 — Ingresso: briefing e laboratorio",
    message: "Dopo il briefing, imparerai a usare le variabili Python con una spiegazione e un laboratorio guidato."
  },
  {
    id: "produce",
    x: 0.30,
    y: 0.76,
    label: "ORTOFRUTTA",
    title: "Livello 2 — Ortofrutta: verifica",
    message: "Affronterai 10 esercizi per verificare la lezione e il laboratorio. Servono almeno 9 risposte corrette per proseguire."
  },
  {
    id: "shelves",
    x: 0.48,
    y: 0.76,
    label: "SCAFFALI",
    title: "Livello 3 — Scaffali: metodo di lavoro",
    message: "Imparerai a leggere un problema, individuare i dati e pianificare il programma prima di scrivere il codice."
  },
  {
    id: "bakery",
    x: 0.66,
    y: 0.76,
    label: "PANETTERIA",
    title: "Livello 4 — Panetteria: codice autonomo",
    message: "Scriverai da zero un programma Python in un editor vuoto e ne verificherai il risultato."
  },
  {
    id: "manager",
    x: 0.84,
    y: 0.76,
    label: "CASSA · MINI-BOSS",
    title: "Livello 5 — Cassa: Mini-Boss",
    message: "Il direttore ti proporrà un problema nuovo che integra tutte le competenze affrontate nella missione."
  }
];

export function getNextRouteIndex(current: number, direction: -1 | 1): number {
  return Phaser.Math.Clamp(current + direction, 0, SUPERMARKET_ROUTE.length - 1);
}

export class SupermarketScene extends Phaser.Scene {
  private player?: Phaser.Physics.Arcade.Sprite;
  private routeIndex = 0;
  private maxUnlockedRoute = 0;
  private routeMarkers: Phaser.GameObjects.Container[] = [];
  private routeHint?: Phaser.GameObjects.Text;
  private levelLabel?: Phaser.GameObjects.Text;
  private priceTag?: Phaser.GameObjects.Text;
  private isMoving = false;
  private dialogOpen = false;
  private keys?: {
    next: Phaser.Input.Keyboard.Key;
    previous: Phaser.Input.Keyboard.Key;
    interact: Phaser.Input.Keyboard.Key;
  };

  constructor() {
    super("supermarket");
  }

  preload(): void {
    this.load.on("loaderror", (file: Phaser.Loader.File) => {
      this.game.events.emit("asset-error", file.key);
    });
    this.load.image("supermarket-background", SUPERMARKET_BACKGROUND);
    this.load.spritesheet("nerd", NERD_ATLAS, { frameWidth: 37, frameHeight: 39 });
  }

  create(): void {
    const { width, height } = SUPERMARKET_WORLD;
    // The approved panoramic artwork is the actual game world background.
    // The player, route markers and lesson interactions remain separate Phaser objects.
    this.add.image(width / 2, height / 2, "supermarket-background")
      .setDisplaySize(width, height)
      .setDepth(-1000)
      .setName("level-background");

    // Temporary single background: the five final artworks will replace it later.
    this.levelLabel = this.add.text(18, 18, "LIVELLO 1 / 5", {
      fontFamily: "monospace", fontSize: "13px", color: "#ffffff",
      backgroundColor: "#101a35", padding: { x: 9, y: 6 }
    }).setScrollFactor(0).setDepth(1200);

    this.physics.world.setBounds(0, 0, width, height);
    this.cameras.main.setBounds(0, 0, width, height);

    this.createAnimations();

    this.priceTag = this.add.text(480, 66, "TOTALE: --", {
      fontFamily: "monospace", fontSize: "11px", color: "#00e5f5",
      backgroundColor: "#101a35", padding: { x: 7, y: 5 }
    }).setScrollFactor(0).setDepth(1000);

    this.drawGuidedRoute();
    const playerAnchor = { x: width * 0.5, y: height * 0.84 };
    this.player = this.physics.add.sprite(playerAnchor.x, playerAnchor.y, "nerd", 0);
    this.player.setScale(1.9).setDepth(600).setCollideWorldBounds(true);
    this.player.setOrigin(0.5, 0.5);
    this.player.play("nerd-idle");
    this.cameras.main.stopFollow();
    this.cameras.main.setScroll(0, 0);

    if (this.input.keyboard) {
      this.keys = {
        next: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        previous: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        interact: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E)
      };
      this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER)
        .on("down", () => this.dialogOpen ? this.closeStop() : this.openCurrentStop());
      this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE)
        .on("down", () => this.moveAlongRoute(1));
    }

    this.routeHint = this.add.text(480, 500, "", {
      fontFamily: "monospace",
      fontSize: "12px",
      color: "#ffffff",
      backgroundColor: "#101a35",
      padding: { x: 10, y: 7 },
      align: "center"
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1100).setY(450);

    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      if (this.dialogOpen) {
        this.closeStop();
        return;
      }
      const marker = this.routeMarkers.find((item) => item.getBounds().contains(pointer.worldX, pointer.worldY));
      if (marker) {
        const target = Number(marker.getData("routeIndex"));
        if (target === this.routeIndex) this.openCurrentStop();
        else this.moveToStop(target);
        return;
      }
      if (!this.isMoving) this.openCurrentStop();
    });

    this.game.events.on("lesson-close-request", this.closeStop, this);
    this.game.events.on("route-unlock", this.setMaxUnlockedRoute, this);
    this.game.events.on("price-updated", this.updatePriceTag, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off("lesson-close-request", this.closeStop, this);
      this.game.events.off("route-unlock", this.setMaxUnlockedRoute, this);
      this.game.events.off("price-updated", this.updatePriceTag, this);
    });

    this.refreshRouteMarkers();
    this.game.events.emit("ready");
    this.time.delayedCall(180, () => this.openCurrentStop());
  }

  // Final per-level backgrounds will be connected after the approved artwork is ready.
  // Until then, the same temporary panorama remains visible in every stage.
  private setCurrentLevel(level: number): void {
    this.levelLabel?.setText(`LIVELLO ${Phaser.Math.Clamp(level, 1, 5)} / 5`);
  }

  private createAnimations(): void {
    if (!this.anims.exists("nerd-idle")) {
      this.anims.create({
        key: "nerd-idle",
        frames: this.anims.generateFrameNumbers("nerd", { start: 0, end: 3 }),
        frameRate: 4,
        repeat: -1
      });
    }
    if (!this.anims.exists("nerd-walk")) {
      this.anims.create({
        key: "nerd-walk",
        frames: this.anims.generateFrameNumbers("nerd", { start: 4, end: 7 }),
        frameRate: 9,
        repeat: -1
      });
    }
    if (!this.anims.exists("nerd-run")) {
      this.anims.create({
        key: "nerd-run",
        frames: this.anims.generateFrameNumbers("nerd", { start: 8, end: 11 }),
        frameRate: 12,
        repeat: -1
      });
    }
    if (!this.anims.exists("nerd-jump")) {
      this.anims.create({
        key: "nerd-jump",
        frames: this.anims.generateFrameNumbers("nerd", { start: 12, end: 15 }),
        frameRate: 7,
        repeat: 0
      });
    }
  }

  private getStopPosition(index: number): { x: number; y: number } {
    const stop = SUPERMARKET_ROUTE[index];
    return {
      x: stop.x * SUPERMARKET_WORLD.width,
      y: stop.y * SUPERMARKET_WORLD.height
    };
  }

  private drawGuidedRoute(): void {
    const points = SUPERMARKET_ROUTE.map((_, index) => this.getStopPosition(index));
    const route = this.add.graphics().setDepth(800);
    route.lineStyle(3, 0x00e5f5, 0.38);
    route.beginPath();
    points.forEach((point, index) => {
      if (index === 0) route.moveTo(point.x, point.y);
      else route.lineTo(point.x, point.y);
    });
    route.strokePath();

    SUPERMARKET_ROUTE.forEach((stop, index) => {
      const point = this.getStopPosition(index);
      const marker = this.add.container(point.x, point.y).setDepth(850 + index);
      const circle = this.add.circle(0, -22, 9, 0x101a35, 0.92).setStrokeStyle(2, 0x00e5f5);
      const number = this.add.text(0, -22, String(index + 1), {
        fontFamily: "monospace", fontSize: "12px", color: "#ffffff", fontStyle: "bold"
      }).setOrigin(0.5);
      const label = this.add.text(0, -43, stop.label, {
        fontFamily: "monospace", fontSize: "8px", color: "#ffffff",
        backgroundColor: "#101a35", padding: { x: 4, y: 3 }
      }).setOrigin(0.5, 1);
      marker.add([circle, number, label]);
      marker.setSize(100, 62).setData("routeIndex", index);
      this.routeMarkers.push(marker);
    });
  }

  private updatePriceTag(value: string): void {
    this.priceTag?.setText(value === "—" ? "TOTALE: --" : `TOTALE €${value}`);
  }

  private setMaxUnlockedRoute(index: number): void {
    this.maxUnlockedRoute = Phaser.Math.Clamp(Math.floor(index), 0, 4);
    this.setCurrentLevel(getSupermarketLevel(this.maxUnlockedRoute));
    this.refreshRouteMarkers();
  }

  private refreshRouteMarkers(): void {
    this.routeMarkers.forEach((marker, index) => {
      const circle = marker.getAt(0) as Phaser.GameObjects.Arc;
      circle.setFillStyle(index <= this.routeIndex ? 0x087bfa : 0x101a35);
      circle.setStrokeStyle(3, index === this.routeIndex ? 0xd000e8 : 0x00e5f5);
      marker.setAlpha(index <= this.maxUnlockedRoute ? 1 : 0.45);
    });
    const stop = SUPERMARKET_ROUTE[this.routeIndex];
    this.routeHint?.setText(
      `TAPPA ${this.routeIndex + 1}/${SUPERMARKET_ROUTE.length} · ${stop.label} · → AVANTI · ← INDIETRO · E INTERAGISCI`
    );
  }

  private moveAlongRoute(direction: -1 | 1): void {
    this.moveToStop(getNextRouteIndex(this.routeIndex, direction));
  }

  private moveToStop(targetIndex: number): void {
    if (!this.player || this.isMoving || this.dialogOpen || targetIndex === this.routeIndex) return;
    if (targetIndex < 0 || targetIndex >= SUPERMARKET_ROUTE.length) return;
    if (targetIndex > this.maxUnlockedRoute) return;
    if (targetIndex > this.routeIndex && targetIndex !== this.routeIndex + 1) return;

    // Guided navigation changes the active learning station, never the avatar position.
    this.routeIndex = targetIndex;
    this.refreshRouteMarkers();
    this.openCurrentStop();
  }

  private openCurrentStop(): void {
    if (this.isMoving || this.dialogOpen) return;
    this.dialogOpen = true;
    const stop = SUPERMARKET_ROUTE[this.routeIndex];
    this.game.events.emit("lesson-open", { stopId: stop.id });
    this.routeHint?.setText("ATTIVITÀ DIDATTICA · COMPLETA LA TAPPA PER PROSEGUIRE");
  }

  private closeStop(): void {
    if (!this.dialogOpen) return;
    this.dialogOpen = false;
    this.game.events.emit("lesson-close");
    this.refreshRouteMarkers();
  }

  update(): void {
    if (!this.keys) return;
    if (this.dialogOpen) {
      if (Phaser.Input.Keyboard.JustDown(this.keys.interact)) this.closeStop();
      return;
    }
    if (this.isMoving) return;
    if (Phaser.Input.Keyboard.JustDown(this.keys.next)) this.moveAlongRoute(1);
    else if (Phaser.Input.Keyboard.JustDown(this.keys.previous)) this.moveAlongRoute(-1);
    else if (Phaser.Input.Keyboard.JustDown(this.keys.interact)) this.openCurrentStop();
  }
}
