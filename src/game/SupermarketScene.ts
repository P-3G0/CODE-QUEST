import Phaser from "phaser";

const ASSET_BASE = import.meta.env.BASE_URL;
const WORLD_BACKGROUND = `${ASSET_BASE}Supermercato%20pixel%20art%20r%C3%A9tro%2016-bit.png`;
const NERD_ATLAS = `${ASSET_BASE}assets/characters/nerd/nerd_sprite_atlas.png`;

type RouteStop = {
  id: string;
  x: number;
  y: number;
  label: string;
  title: string;
  message: string;
};

// Fixed route through the supermarket. Coordinates are normalized to the artwork.
export const SUPERMARKET_ROUTE: RouteStop[] = [
  {
    id: "entrance",
    x: 0.145,
    y: 0.735,
    label: "INGRESSO",
    title: "Benvenuto al supermercato",
    message: "Il direttore ha bisogno di aiuto: i prezzi dei prodotti sono impazziti. Segui il percorso tra gli scaffali per imparare Python e sistemare il negozio."
  },
  {
    id: "produce",
    x: 0.425,
    y: 0.745,
    label: "ORTOFRUTTA",
    title: "Tappa 1 — Le variabili",
    message: "Una variabile è un contenitore con un nome al quale assegniamo un valore. Nel reparto ortofrutta userai variabili per memorizzare nome del prodotto, quantità e prezzo."
  },
  {
    id: "price-terminal",
    x: 0.565,
    y: 0.705,
    label: "TERMINALE",
    title: "Tappa 2 — Prova pratica",
    message: "Al terminale proverai a modificare il prezzo di un prodotto con una variabile Python. Nella versione didattica completa, il codice eseguito aggiornerà l'etichetta nel mondo di gioco."
  },
  {
    id: "manager",
    x: 0.735,
    y: 0.565,
    label: "DIRETTORE",
    title: "Tappa 3 — Verifica",
    message: "Il direttore controllerà quello che hai imparato. Qui si svolgeranno il mini-test e, soltanto dopo averlo superato, la sfida dedicata all'argomento."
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
  private routeLine?: Phaser.GameObjects.Graphics;
  private routeHint?: Phaser.GameObjects.Text;
  private priceTag?: Phaser.GameObjects.Text;
  private isMoving = false;
  private dialogOpen = false;
  private keys?: {
    next: Phaser.Input.Keyboard.Key;
    previous: Phaser.Input.Keyboard.Key;
    interact: Phaser.Input.Keyboard.Key;
  };
  private routeOffset = { x: 0, y: 0, width: 960, height: 540 };

  constructor() {
    super("supermarket");
  }

  preload(): void {
    this.load.on("loaderror", () => this.game.events.emit("asset-error"));
    this.load.image("supermarket", WORLD_BACKGROUND);
    this.load.spritesheet("nerd", NERD_ATLAS, { frameWidth: 37, frameHeight: 39 });
  }

  create(): void {
    const background = this.add.image(0, 0, "supermarket").setOrigin(0);
    const source = this.textures.get("supermarket").getSourceImage() as HTMLImageElement;
    const scale = Math.min(960 / source.width, 540 / source.height);
    background.setScale(scale);
    const width = background.displayWidth;
    const height = background.displayHeight;
    const offsetX = (960 - width) / 2;
    const offsetY = (540 - height) / 2;
    background.setPosition(offsetX, offsetY);
    this.routeOffset = { x: offsetX, y: offsetY, width, height };

    this.physics.world.setBounds(offsetX, offsetY, width, height);
    this.cameras.main.setBounds(offsetX, offsetY, width, height);

    this.createAnimations();
    this.drawGuidedRoute();
    this.priceTag = this.add.text(offsetX + width * 0.585, offsetY + height * 0.625, "TOTALE: --", {\n      fontFamily: "monospace", fontSize: "11px", color: "#00e5f5",\n      backgroundColor: "#101a35", padding: { x: 7, y: 5 }\n    }).setDepth(900);

    const first = this.getStopPosition(0);
    this.player = this.physics.add.sprite(first.x, first.y, "nerd", 0);
    this.player.setScale(1.65).setDepth(first.y).setCollideWorldBounds(true);
    this.player.play("nerd-idle");
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

    if (this.input.keyboard) {
      this.keys = {
        next: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        previous: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        interact: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER)
      };
      this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE)
        .on("down", () => this.moveAlongRoute(1));
      this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E)
        .on("down", () => this.dialogOpen ? this.closeStop() : this.openCurrentStop());
    }

    this.routeHint = this.add.text(480, 500, "TAPPA 1/4 · PREMI → PER AVANZARE · INVIO PER INTERAGIRE", {
      fontFamily: "monospace",
      fontSize: "12px",
      color: "#ffffff",
      backgroundColor: "#101a35",
      padding: { x: 10, y: 7 },
      align: "center"
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1000);

    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      if (this.dialogOpen) {
        this.closeStop();
        return;
      }
      const marker = this.routeMarkers.find((item) => {
        const bounds = item.getBounds();
        return bounds.contains(pointer.worldX, pointer.worldY);
      });
      if (marker) {
        const target = Number(marker.getData("routeIndex"));
        if (target === this.routeIndex) this.openCurrentStop();
        else if (target < this.routeIndex) this.moveToStop(target);
        else if (target === this.routeIndex + 1) this.moveToStop(target);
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
    this.time.delayedCall(180, () => this.openCurrentStop());
  }

  private createAnimations(): void {
    this.anims.create({
      key: "nerd-idle",
      frames: this.anims.generateFrameNumbers("nerd", { start: 0, end: 3 }),
      frameRate: 5,
      repeat: -1
    });
    this.anims.create({
      key: "nerd-walk",
      frames: this.anims.generateFrameNumbers("nerd", { start: 4, end: 7 }),
      frameRate: 9,
      repeat: -1
    });
  }

  private getStopPosition(index: number): { x: number; y: number } {
    const stop = SUPERMARKET_ROUTE[index];
    return {
      x: this.routeOffset.x + stop.x * this.routeOffset.width,
      y: this.routeOffset.y + stop.y * this.routeOffset.height
    };
  }

  private drawGuidedRoute(): void {
    this.routeLine = this.add.graphics().setDepth(800);
    const points = SUPERMARKET_ROUTE.map((_, index) => this.getStopPosition(index));
    this.routeLine.lineStyle(4, 0x00e5f5, 0.8);
    this.routeLine.beginPath();
    points.forEach((point, index) => {
      if (index === 0) this.routeLine!.moveTo(point.x, point.y);
      else this.routeLine!.lineTo(point.x, point.y);
    });
    this.routeLine.strokePath();

    SUPERMARKET_ROUTE.forEach((stop, index) => {
      const point = this.getStopPosition(index);
      const marker = this.add.container(point.x, point.y).setDepth(850 + index);
      const circle = this.add.circle(0, -22, 12, 0x101a35, 1).setStrokeStyle(3, 0x00e5f5);
      const number = this.add.text(0, -22, String(index + 1), {
        fontFamily: "monospace", fontSize: "12px", color: "#ffffff", fontStyle: "bold"
      }).setOrigin(0.5);
      const label = this.add.text(0, -43, stop.label, {
        fontFamily: "monospace", fontSize: "9px", color: "#ffffff",
        backgroundColor: "#101a35", padding: { x: 4, y: 3 }
      }).setOrigin(0.5, 1);
      marker.add([circle, number, label]);
      marker.setSize(90, 60).setData("routeIndex", index);
      this.routeMarkers.push(marker);
    });
  }

  private updatePriceTag(value: string): void {\n    this.priceTag?.setText(value === "—" ? "TOTALE: --" : `TOTALE €${value}`);\n  }\n\n  private setMaxUnlockedRoute(index: number): void {
    this.maxUnlockedRoute = Phaser.Math.Clamp(Math.floor(index), 0, SUPERMARKET_ROUTE.length - 1);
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
    // Forward travel is sequential; revisiting any previously reached stop is allowed.
    if (targetIndex > this.routeIndex && targetIndex !== this.routeIndex + 1) return;

    this.isMoving = true;
    const destination = this.getStopPosition(targetIndex);
    const direction = destination.x - this.player.x;
    this.player.setFlipX(direction < 0);
    this.player.play("nerd-walk", true);
    this.tweens.add({
      targets: this.player,
      x: destination.x,
      y: destination.y,
      duration: 950,
      ease: "Sine.easeInOut",
      onComplete: () => {
        this.routeIndex = targetIndex;
        this.isMoving = false;
        this.player?.play("nerd-idle", true);
        this.player?.setDepth(this.player.y);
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
