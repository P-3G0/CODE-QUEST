import Phaser from "phaser";
import { SUPERMARKET_LAYOUT, SUPERMARKET_ROUTE, SUPERMARKET_WORLD } from "./SupermarketEnvironment";
import { canNavigateToScene, getSupermarketLevel } from "./supermarketProgress";

export { SUPERMARKET_ROUTE } from "./SupermarketEnvironment";

const ASSET_BASE = import.meta.env.BASE_URL;
const NERD_ATLAS = `${ASSET_BASE}assets/characters/nerd/nerd_sprite_atlas.png`;
const BACKGROUND_DIR = `${ASSET_BASE}assets/worlds/supermarket/`;
const TEMP_BACKGROUND = "supermarket-placeholder";

export function getNextRouteIndex(current: number, direction: -1 | 1): number {
  return Phaser.Math.Clamp(current + direction, 0, SUPERMARKET_ROUTE.length - 1);
}

export class SupermarketScene extends Phaser.Scene {
  private player?: Phaser.GameObjects.Sprite;
  private background?: Phaser.GameObjects.Image;
  private routeIndex: number;
  private maxUnlockedRoute: number;
  private isMoving = false;

  constructor(initialIndex = 0, unlocked = 0) {
    super("supermarket");
    this.routeIndex = initialIndex;
    this.maxUnlockedRoute = unlocked;
  }

  preload(): void {
    this.load.on("loaderror", (file: Phaser.Loader.File) => {
      this.game.events.emit("asset-error", file.key);
    });
    this.load.image(TEMP_BACKGROUND, `${BACKGROUND_DIR}supermarket_gameplay.jpg`);
    for (const stop of SUPERMARKET_ROUTE) {
      if (stop.backgroundFile) this.load.image(`supermarket-${stop.id}`, BACKGROUND_DIR + stop.backgroundFile);
    }
    this.load.spritesheet("nerd", NERD_ATLAS, { frameWidth: 37, frameHeight: 39 });
  }

  create(): void {
    const { width, height } = SUPERMARKET_WORLD;
    this.background = this.add.image(width / 2, height / 2, TEMP_BACKGROUND)
      .setDepth(-1000).setName("level-background");

    if (!this.anims.exists("nerd-walk")) {
      this.anims.create({
        key: "nerd-walk",
        frames: this.anims.generateFrameNumbers("nerd", { start: 4, end: 7 }),
        frameRate: 9,
        repeat: -1
      });
    }

    // The feet share a fixed baseline in every connected room.
    this.player = this.add.sprite(width * SUPERMARKET_LAYOUT.playerX, height * SUPERMARKET_LAYOUT.floorY, "nerd", 0)
      .setOrigin(0.5, 1)
      .setScale(height * SUPERMARKET_LAYOUT.playerHeight / 39)
      .setDepth(600)
      .setName("nerd-player");

    this.game.events.on("route-unlock", this.setMaxUnlockedRoute, this);
    this.game.events.on("route-advance", this.advance, this);
    this.game.events.on("route-previous", this.previous, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off("route-unlock", this.setMaxUnlockedRoute, this);
      this.game.events.off("route-advance", this.advance, this);
      this.game.events.off("route-previous", this.previous, this);
    });

    this.showActiveRoom();
    this.game.events.emit("ready");
  }

  private showActiveRoom(): void {
    const stop = SUPERMARKET_ROUTE[this.routeIndex];
    if (this.background) {
      const key = stop.backgroundFile ? `supermarket-${stop.id}` : TEMP_BACKGROUND;
      this.background.setTexture(key);
      // Preserve source proportions; the final art will use the common 16:9 composition.
      const { width, height } = SUPERMARKET_WORLD;
      this.background.setScale(Math.max(width / this.background.width, height / this.background.height));
    }
    this.game.events.emit("lesson-open", {
      stopId: stop.id,
      index: this.routeIndex,
      level: getSupermarketLevel(this.routeIndex)
    });
  }

  private setMaxUnlockedRoute(index: number): void {
    this.maxUnlockedRoute = Phaser.Math.Clamp(Math.floor(index), 0, SUPERMARKET_ROUTE.length - 1);
  }

  private advance(): void {
    this.moveAlongRoute(1);
  }

  private previous(): void {
    this.moveAlongRoute(-1);
  }

  private moveAlongRoute(direction: -1 | 1): void {
    const player = this.player;
    const target = this.routeIndex + direction;
    if (!player || this.isMoving || !canNavigateToScene(this.routeIndex, target, this.maxUnlockedRoute)) return;
    this.isMoving = true;
    const anchorX = SUPERMARKET_WORLD.width * SUPERMARKET_LAYOUT.playerX;
    const finish = () => {
      this.routeIndex = target;
      player.anims.stop();
      player.setFrame(0).setX(anchorX).setFlipX(false);
      this.isMoving = false;
      this.showActiveRoom();
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    // A short directed walk makes the change of department explicit.
    // The background stays still; no camera scroll or repeated idle animation.
    player.setFlipX(direction < 0);
    player.play("nerd-walk");
    this.tweens.add({
      targets: player,
      x: anchorX + direction * SUPERMARKET_WORLD.width * 0.10,
      duration: 380,
      onComplete: finish
    });
  }
}
