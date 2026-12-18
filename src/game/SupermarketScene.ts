import Phaser from "phaser";
import { SUPERMARKET_WORLD } from "./SupermarketEnvironment";

const ASSET_BASE = import.meta.env.BASE_URL;
const NERD_ATLAS = `${ASSET_BASE}assets/characters/nerd/nerd_sprite_atlas.png`;
const SUPERMARKET_BACKGROUND = `${ASSET_BASE}assets/worlds/supermarket/supermarket_gameplay.jpg`;
const LEVEL_BACKGROUNDS = [
  `${ASSET_BASE}assets/worlds/supermarket/levels/livello-1-ingresso.svg`,
  `${ASSET_BASE}assets/worlds/supermarket/levels/livello-2-ortofrutta.svg`,
  `${ASSET_BASE}assets/worlds/supermarket/levels/livello-3-scaffali.svg`,
  `${ASSET_BASE}assets/worlds/supermarket/levels/livello-4-panetteria.svg`,
  `${ASSET_BASE}assets/worlds/supermarket/levels/livello-5-cassa.svg`
];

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
    title: "Step 1 — Ingresso: lezione e laboratorio",
    message: "Dopo il briefing, imparerai a usare le variabili Python con una spiegazione e un laboratorio guidato. Quando avrai completato l'attività, potrai avanzare verso Ortofrutta."
  },
  {
    id: "produce",
    x: 0.36,
    y: 0.76,
    label: "ORTOFRUTTA",
    title: "Step 2 — Ortofrutta: verifica",
    message: "Qui affronterai 10 esercizi per verificare la lezione e il laboratorio. Servono almeno 9 risposte corrette per proseguire. Se necessario, potrai riprovare con un set differente."
  },
  {
    id: "price-terminal",
    x: 0.46,
    y: 0.76,
    label: "TERMINALE",
    title: "Step 3 — Terminale: scrittura autonoma",
    message: "Imparerai a tradurre un problema in codice, poi selezionerai Ho capito e scriverai da zero un programma Python. L'editor non mostrerà una soluzione già pronta."
  },
  {
    id: "manager",
    x: 0.80,
    y: 0.76,
    label: "DIRETTORE",
    title: "Step 4 — Direttore: mini-Boss",
    message: "Il direttore ti proporrà un problema nuovo che integra tutte le competenze affrontate nella missione. Il Boss finale del livello resterà una verifica distinta."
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
      // Level backgrounds are optional until their PNG assets are uploaded.
      // Keep the existing panorama as a fallback without marking the whole app broken.
      if (!String(file.key).startsWith("supermarket-level-")) {
        this.game.events.emit("asset-error");
      }
    });
    this.load.image("supermarket-background", SUPERMARKET_BACKGROUND);
    LEVEL_BACKGROUNDS.forEach((url, index) => {
      this.load.image(`supermarket-level-${index + 1}`, url);
    });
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

    // The avatar stays at the same authored screen position; only the static
    // level artwork changes when the learner unlocks the next stage.
    this.setLevelBackground(0);

    this.physics.world.setBounds(0, 0, width, height);
    this.cameras.main.setBounds(0, 0, width, height);

    this.createAnimations();

    this.priceTag = this.add.text(480, 66, "TOTALE: --", {
      fontFamily: "monospace", fontSize: "11px", color: "#00e5f5",
      backgroundColor: "#101a35", padding: { x: 7, y: 5 }
    }).setScrollFactor(0).setDepth(1000);

    this.drawGuidedRoute();
    const first = this.getStopPosition(0);
    this.player = this.physics.add.sprite(first.x, first.y, "nerd", 0);
    this.player.setScale(1.9).setDepth(600).setCollideWorldBounds(true);
    this.player.setOrigin(0.5, 0.5);
    this.player.play("nerd-idle");
    this.cameras.main.setDeadzone(300, 120);
    this.cameras.main.startFollow(this.player, true, 0.12, 0.08);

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

  private setLevelBackground(levelIndex: number): void {
    const key = `supermarket-level-${levelIndex + 1}`;
    if (!this.textures.exists(key)) return;
    const current = this.children.getByName("level-background") as Phaser.GameObjects.Image | null;
    if (current) {
      current.setTexture(key).setDisplaySize(SUPERMARKET_WORLD.width, SUPERMARKET_WORLD.height);
    }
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
    this.maxUnlockedRoute = Phaser.Math.Clamp(Math.floor(index), 0, SUPERMARKET_ROUTE.length - 1);
    this.setLevelBackground(Math.min(this.maxUnlockedRoute, LEVEL_BACKGROUNDS.length - 1));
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

    this.isMoving = true;
    // The avatar remains anchored at the same position; stage progression is
    // communicated by the background transition and the learning panel.
    const destination = this.getStopPosition(0);
    this.player.setFlipX(false);
    this.player.play("nerd-walk", true);
    this.tweens.add({
      targets: this.player,
      x: destination.x,
      y: destination.y,
      duration: 1050,
      ease: "Sine.easeInOut",
      onComplete: () => {
        this.routeIndex = targetIndex;
        this.isMoving = false;
        this.player?.play("nerd-idle", true);
        this.refreshRouteMarkers();
        this.openCurrentStop();
      }
    });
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
