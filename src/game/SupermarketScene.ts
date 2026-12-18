import Phaser from "phaser";
import { reactionAt, sampleReaction, REACTION_ICONS, type Reaction, type ReactionOutcome } from "./characterReactions";
import { CHARACTERS, type CharacterId } from "./characters";
import { getRoomTravel, SUPERMARKET_LAYOUT, SUPERMARKET_ROUTE, SUPERMARKET_SPRITES, SUPERMARKET_WORLD } from "./SupermarketEnvironment";
import { canNavigateToScene, getSupermarketLevel } from "./supermarketProgress";

export { SUPERMARKET_ROUTE } from "./SupermarketEnvironment";

const ASSET_BASE = import.meta.env.BASE_URL;
const CHARACTER_DIR = `${ASSET_BASE}assets/characters/`;
const BACKGROUND_DIR = `${ASSET_BASE}assets/worlds/supermarket/`;

export function getNextRouteIndex(current: number, direction: -1 | 1): number {
  return Phaser.Math.Clamp(current + direction, 0, SUPERMARKET_ROUTE.length - 1);
}

export class SupermarketScene extends Phaser.Scene {
  private player?: Phaser.GameObjects.Sprite;
  private director?: Phaser.GameObjects.Sprite;
  private customer?: Phaser.GameObjects.Sprite;
  private bossDone = false;
  private background?: Phaser.GameObjects.Image;
  private routeIndex: number;
  private maxUnlockedRoute: number;
  private isMoving = false;
  private reaction?: { config: Reaction; elapsed: number; reduced: boolean };
  private reactionCounts: Record<ReactionOutcome, number> = { win: 0, loss: 0 };
  private reactionGraphics?: Phaser.GameObjects.Graphics;
  private reactionLabel?: Phaser.GameObjects.Text;

  constructor(initialIndex = 0, unlocked = 0, private character: CharacterId = "nerd") {
    super("supermarket");
    this.routeIndex = initialIndex;
    this.maxUnlockedRoute = unlocked;
  }

  preload(): void {
    this.load.on("loaderror", (file: Phaser.Loader.File) => {
      this.game.events.emit("asset-error", file.key);
    });
    for (const stop of SUPERMARKET_ROUTE) {
      if (stop.backgroundFile) this.load.image(`supermarket-${stop.id}`, BACKGROUND_DIR + stop.backgroundFile);
    }
    this.load.spritesheet("hero", CHARACTER_DIR + CHARACTERS[this.character].file, {frameWidth: 320, frameHeight: 320});
    for (const [id, asset] of Object.entries(SUPERMARKET_SPRITES)) {
      if (id === "nerd") continue;
      this.load.spritesheet(id, CHARACTER_DIR + asset.file, {
        frameWidth: asset.frameSize, frameHeight: asset.frameSize
      });
    }
  }

  create(): void {
    const { width, height } = SUPERMARKET_WORLD;
    if (!this.anims.exists("hero-walk")) {
      this.anims.create({
        key: "hero-walk",
        frames: this.anims.generateFrameNumbers("hero", { start: 4, end: 7 }),
        frameRate: 9,
        repeat: -1
      });
    }

    this.anims.create({key: "lucia-talk", frames: this.anims.generateFrameNumbers("customer", {start: 0, end: 3}), frameRate: 2, repeat: -1, yoyo: true});
    // The feet share a fixed baseline in every connected room.
    this.player = this.add.sprite(width * SUPERMARKET_LAYOUT.playerX, height * SUPERMARKET_LAYOUT.floorY, "hero", 0)
      .setOrigin(0.5, SUPERMARKET_SPRITES.nerd.baseline / SUPERMARKET_SPRITES.nerd.frameSize)
      .setScale(height * SUPERMARKET_LAYOUT.playerHeight / SUPERMARKET_SPRITES.nerd.frameSize)
      .setDepth(600)
      .setName("hero-player");

    this.director = this.add.sprite(width * SUPERMARKET_LAYOUT.targetX, height * SUPERMARKET_LAYOUT.floorY, "director", 0)
      .setOrigin(0.5, SUPERMARKET_SPRITES.director.baseline / SUPERMARKET_SPRITES.director.frameSize)
      .setScale(height * SUPERMARKET_LAYOUT.directorHeight / SUPERMARKET_SPRITES.director.frameSize)
      .setDepth(500)
      .setName("supermarket-director")
      .setVisible(false);

    this.customer = this.add.sprite(width * SUPERMARKET_LAYOUT.targetX, height * SUPERMARKET_LAYOUT.floorY, "customer", 0)
      .setOrigin(0.5, SUPERMARKET_SPRITES.customer.baseline / SUPERMARKET_SPRITES.customer.frameSize)
      .setScale(height * SUPERMARKET_LAYOUT.customerHeight / SUPERMARKET_SPRITES.customer.frameSize)
      .setDepth(500)
      .setName("supermarket-customer")
      .setVisible(false);

    this.reactionGraphics = this.add.graphics().setDepth(650);
    this.reactionLabel = this.add.text(0,0,"",{ fontFamily: "monospace", fontSize: "22px", fontStyle: "bold", color: "#ffffff", stroke: "#17203a", strokeThickness: 6, align: "center" }).setOrigin(.5).setDepth(660).setVisible(false);
    this.game.events.on("answer-result", this.playReaction, this);
    this.game.events.on("encounter-state", this.setEncounterState, this);
    this.game.events.on("route-unlock", this.setMaxUnlockedRoute, this);
    this.game.events.on("route-advance", this.advance, this);
    this.game.events.on("route-previous", this.previous, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off("answer-result", this.playReaction, this);
      this.reaction = undefined;
      this.game.events.off("encounter-state", this.setEncounterState, this);
      this.game.events.off("route-unlock", this.setMaxUnlockedRoute, this);
      this.game.events.off("route-advance", this.advance, this);
      this.game.events.off("route-previous", this.previous, this);
    });

    this.showActiveRoom();
    this.game.events.emit("ready");
  }

  private clearReaction(): void {
    if (!this.reaction) return;
    this.reaction = undefined;
    this.reactionGraphics?.clear();
    this.reactionLabel?.setVisible(false);
    const { width, height } = SUPERMARKET_WORLD;
    const scale = height * SUPERMARKET_LAYOUT.playerHeight / SUPERMARKET_SPRITES.nerd.frameSize;
    this.player?.setPosition(width * SUPERMARKET_LAYOUT.playerX, height * SUPERMARKET_LAYOUT.floorY).setScale(scale).setAngle(0).setFlipX(false).setFrame(0);
  }

  private playReaction(outcome: ReactionOutcome): void {
    if (!this.player || this.isMoving || SUPERMARKET_ROUTE[this.routeIndex].id !== "produce") return;
    this.clearReaction();
    const config = reactionAt(this.character, outcome, this.reactionCounts[outcome]++);
    this.player.anims.stop();
    this.reaction = { config, elapsed: 0, reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches };
    this.reactionLabel?.setText(config.name).setVisible(true);
    this.update(0, 0);
  }

  update(_time: number, delta: number): void {
    const active = this.reaction, player = this.player, g = this.reactionGraphics;
    if (!active || !player || !g) return;
    active.elapsed += delta;
    const t = active.elapsed / active.config.duration;
    if (t >= 1) { this.clearReaction(); return; }
    const { width, height } = SUPERMARKET_WORLD;
    const anchorX = width * SUPERMARKET_LAYOUT.playerX, anchorY = height * SUPERMARKET_LAYOUT.floorY;
    const scale = height * SUPERMARKET_LAYOUT.playerHeight / SUPERMARKET_SPRITES.nerd.frameSize;
    const pose = sampleReaction(active.config, t, active.reduced);
    player.setPosition(anchorX + pose.dx, anchorY + pose.dy).setScale(scale * pose.sx, scale * pose.sy).setAngle(pose.angle).setFrame(pose.frame);
    const effectY = anchorY - height * SUPERMARKET_LAYOUT.playerHeight * .74;
    this.reactionLabel?.setPosition(anchorX + 20, effectY - 112).setAlpha(Math.min(1, (1-t)*5));
    g.clear();
    const icon = REACTION_ICONS[active.config.icon];
    // Integer-sized pixels and hard outlines retain the pixel-art look at native resolution.
    const count = active.reduced ? 1 : 5;
    for (let i=0; i<count; i++) {
      const phase = i / count * Math.PI * 2;
      let dx = 0, dy = 0, pixel = 4;
      if (active.reduced) { dx = 106; dy = -35; }
      else switch (active.config.effect) {
        case "burst": dx = Math.cos(phase)*(55+95*t); dy = Math.sin(phase)*(45+55*t)-35; break;
        case "orbit": dx = Math.cos(phase+t*Math.PI*2)*112; dy = Math.sin(phase+t*Math.PI*2)*60-20; break;
        case "rain": dx = (i-2)*42; dy = -86 + ((t+i*.14)%1)*160; break;
        case "rise": dx = (i-2)*42 + Math.sin(t*5+i)*12; dy = 45-125*t-i*9; break;
        case "pulse": dx = Math.cos(phase)*(85+15*Math.sin(t*Math.PI*2)); dy = Math.sin(phase)*48-35; pixel = Math.round(3+2*Math.sin(t*Math.PI)); break;
      }
      const x = Math.round(anchorX + dx), y = Math.round(effectY + dy), a = Math.min(1,(1-t)*4);
      // Shadow/outline so bright icons remain visible in every department.
      g.fillStyle(0x161b31, a);
      for (let row=0; row<icon.length; row++) for(let col=0;col<icon[row].length;col++) if(icon[row][col]==="#") g.fillRect(x+col*pixel-1,y+row*pixel-1,pixel+2,pixel+2);
      g.fillStyle(active.config.color,a);
      for (let row=0; row<icon.length; row++) for(let col=0;col<icon[row].length;col++) if(icon[row][col]==="#") g.fillRect(x+col*pixel,y+row*pixel,pixel,pixel);
    }
  }

  private showActiveRoom(): void {
    const stop = SUPERMARKET_ROUTE[this.routeIndex];
    if (stop.backgroundFile) {
      const key = `supermarket-${stop.id}`;
      const { width, height } = SUPERMARKET_WORLD;
      if (!this.background) {
        this.background = this.add.image(width / 2, height / 2, key)
          .setDepth(0).setName("level-background");
      } else {
        this.background.setTexture(key);
      }
      this.background.setVisible(true);
      this.background.setDisplaySize(width, height);
    } else {
      this.background?.setVisible(false);
    }
    this.updateDirector();
    this.game.events.emit("lesson-open", {
      stopId: stop.id,
      index: this.routeIndex,
      level: getSupermarketLevel(this.routeIndex)
    });
  }

  private setEncounterState(state: { briefingDone: boolean; bossDone: boolean }): void {
    this.bossDone = state.bossDone;
    this.updateDirector();
  }

  private updateDirector(): void {
    const stop = SUPERMARKET_ROUTE[this.routeIndex];
    if (!this.director) return;
    if (this.customer) {
      const visible = stop.id === "entrance";
      this.customer.setVisible(visible);
      if (visible && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) { if (!this.customer.anims.isPlaying) this.customer.play("lucia-talk"); }
      else { this.customer.anims.stop(); this.customer.setFrame(0); }
    }
    if (stop.id === "manager") this.director.setVisible(true).setFrame(this.bossDone ? 3 : 2);
    else this.director.setVisible(false);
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
    this.clearReaction();
    this.isMoving = true;
    this.game.events.emit("route-moving", true);
    const travel = getRoomTravel(direction);
    const finish = () => {
      player.anims.stop();
      player.setFrame(0).setX(travel.anchor).setFlipX(false);
      this.isMoving = false;
      this.game.events.emit("route-moving", false);
    };
    const enter = () => {
      this.routeIndex = target;
      player.setX(travel.entry);
      this.showActiveRoom();
      this.tweens.add({
        targets: player,
        x: travel.anchor,
        duration: travel.entryDuration,
        ease: "Linear",
        onComplete: finish
      });
    };
    if (SUPERMARKET_ROUTE[this.routeIndex].backgroundFile === SUPERMARKET_ROUTE[target].backgroundFile || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      this.routeIndex = target;
      this.showActiveRoom();
      finish();
      return;
    }
    // Walk through the whole foreground, leave the frame, then enter the next room.
    player.setFlipX(direction < 0);
    player.play("hero-walk");
    this.tweens.add({
      targets: player,
      x: travel.exit,
      duration: travel.exitDuration,
      ease: "Linear",
      onComplete: enter
    });
  }
}
