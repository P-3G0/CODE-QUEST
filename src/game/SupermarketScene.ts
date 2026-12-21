import { heroAtlasFile, heroWalkFrames, EVOLUTION_COLORS, type EvolutionStage } from "./evolution";
import Phaser from "phaser";
import { MISSION_SCENARIOS, missionBackground, type MissionScenario } from "../learning/missionContract";
import { reactionAt, sampleReaction, reactionElapsed, reactionTexture, reactionFile, REACTION_FRAME_SIZE, type Reaction, type ReactionOutcome } from "./characterReactions";
import { type CharacterId } from "./characters";
import { getRoomTravel, SUPERMARKET_LAYOUT, SUPERMARKET_ROUTE, SUPERMARKET_SPRITES, SUPERMARKET_WORLD } from "./SupermarketEnvironment";
import { canNavigateToScene, getSupermarketLevel } from "./supermarketProgress";

export { SUPERMARKET_ROUTE } from "./SupermarketEnvironment";

const ASSET_BASE = import.meta.env.BASE_URL;
const CHARACTER_DIR = `${ASSET_BASE}assets/characters/`;

export function getNextRouteIndex(current: number, direction: -1 | 1): number {
  return Phaser.Math.Clamp(current + direction, 0, SUPERMARKET_ROUTE.length - 1);
}

export class SupermarketScene extends Phaser.Scene {
  private player?: Phaser.GameObjects.Sprite;
  private rankBadge?:Phaser.GameObjects.Text;
  private director?: Phaser.GameObjects.Sprite;
  private customer?: Phaser.GameObjects.Sprite;
  private bossDone = false;
  private background?: Phaser.GameObjects.Image;
  private routeIndex: number;
  private maxUnlockedRoute: number;
  private isMoving = false;
  private reaction?: { config: Reaction; outcome: ReactionOutcome; startedAt: number; reduced: boolean };
  private approval?: { badge: Phaser.GameObjects.Text; startedAt: number; reduced: boolean };
  private reactionCounts: Record<ReactionOutcome, number> = { win: 0, loss: 0 };

  constructor(initialIndex = 0, unlocked = 0, private character: CharacterId = "nerd", private scenario: MissionScenario = MISSION_SCENARIOS.variables, private stage:EvolutionStage=1) {
    super("supermarket");
    this.routeIndex = initialIndex;
    this.maxUnlockedRoute = unlocked;
  }

  preload(): void {
    this.load.on("loaderror", (file: Phaser.Loader.File) => {
      this.game.events.emit("asset-error", file.key);
    });
    SUPERMARKET_ROUTE.forEach((stop, index) => {
      const background = missionBackground(this.scenario, index, ASSET_BASE);
      if (background) this.load.image(`supermarket-${stop.id}`, background);
    });
    this.load.spritesheet("hero", CHARACTER_DIR + heroAtlasFile(this.character,this.stage), {frameWidth: 320, frameHeight: 320});
    for (const outcome of ["win","loss"] as const) {
      this.load.spritesheet(reactionTexture(outcome), CHARACTER_DIR + reactionFile(this.character, outcome), {frameWidth: REACTION_FRAME_SIZE, frameHeight: REACTION_FRAME_SIZE});
    }
    for (const [id, actor] of [["customer", this.scenario.presenter], ["director", this.scenario.miniBoss]] as const) {
      this.load.spritesheet(id, CHARACTER_DIR + actor.atlas, { frameWidth: actor.frameSize, frameHeight: actor.frameSize });
    }
  }

  create(): void {
    const { width, height } = SUPERMARKET_WORLD;
    if (!this.anims.exists("hero-walk")) {
      this.anims.create({
        key: "hero-walk",
        frames: heroWalkFrames(this.stage).map(frame=>({key:"hero",frame})),
        frameRate: 11,
        repeat: -1
      });
    }

    this.anims.create({key: "lucia-talk", frames: this.anims.generateFrameNumbers("customer", {start: this.scenario.presenter.talkFrames[0], end: this.scenario.presenter.talkFrames[1]}), frameRate: 4, repeat: -1, yoyo: true});
    this.anims.create({key:"boss-challenge",frames:[0,1,2,1].map(frame=>({key:"director",frame})),frameRate:3,repeat:-1});
    // The feet share a fixed baseline in every connected room.
    this.player = this.add.sprite(width * SUPERMARKET_LAYOUT.playerX, height * SUPERMARKET_LAYOUT.floorY, "hero", 0)
      .setOrigin(0.5, SUPERMARKET_SPRITES.nerd.baseline / SUPERMARKET_SPRITES.nerd.frameSize)
      .setScale(height * SUPERMARKET_LAYOUT.playerHeight / SUPERMARKET_SPRITES.nerd.frameSize)
      .setDepth(600)
      .setName("hero-player");

    if(this.stage>1) this.rankBadge=this.add.text(this.player.x+44,this.player.y-150,"★",{fontFamily:"monospace",fontSize:"26px",color:EVOLUTION_COLORS[this.stage],stroke:"#39245a",strokeThickness:5}).setDepth(601).setOrigin(.5);

    this.director = this.add.sprite(width * SUPERMARKET_LAYOUT.targetX, height * SUPERMARKET_LAYOUT.floorY, "director", 0)
      .setOrigin(0.5, this.scenario.miniBoss.baseline / this.scenario.miniBoss.frameSize)
      .setScale(height * SUPERMARKET_LAYOUT.directorHeight / this.scenario.miniBoss.frameSize)
      .setDepth(500)
      .setName("supermarket-director")
      .setVisible(false);

    this.customer = this.add.sprite(width * SUPERMARKET_LAYOUT.targetX, height * SUPERMARKET_LAYOUT.floorY, "customer", 0)
      .setOrigin(0.5, this.scenario.presenter.baseline / this.scenario.presenter.frameSize)
      .setScale(height * SUPERMARKET_LAYOUT.customerHeight / this.scenario.presenter.frameSize)
      .setDepth(500)
      .setName("supermarket-customer")
      .setVisible(false);

    this.game.events.on("answer-result", this.playReaction, this);
    this.game.events.on("learning-approved", this.playApproval, this);
    this.game.events.on("encounter-state", this.setEncounterState, this);
    this.game.events.on("route-unlock", this.setMaxUnlockedRoute, this);
    this.game.events.on("route-advance", this.advance, this);
    this.game.events.on("route-previous", this.previous, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off("answer-result", this.playReaction, this);
      this.game.events.off("learning-approved", this.playApproval, this);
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
    const { width, height } = SUPERMARKET_WORLD;
    const scale = height * SUPERMARKET_LAYOUT.playerHeight / SUPERMARKET_SPRITES.nerd.frameSize;
    this.player?.setTexture("hero",0).setPosition(width * SUPERMARKET_LAYOUT.playerX, height * SUPERMARKET_LAYOUT.floorY).setScale(scale).setAngle(0).setFlipX(false);
  }

  private playReaction(outcome: ReactionOutcome): void {
    if (!this.player || this.isMoving) return;
    this.clearReaction();
    const config = reactionAt(this.character, outcome, this.reactionCounts[outcome]++);
    this.player.anims.stop();
    this.reaction = { config, outcome, startedAt: performance.now(), reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches };
    this.player.setTexture(reactionTexture(outcome), sampleReaction(config,0,this.reaction.reduced).frame);
    this.update(0,0);
  }

  // A short positive gesture uses the character's own existing victory atlas.
  // The large, readable approval mark makes it clear even on a small screen.
  private playApproval(): void {
    if (!this.player || this.isMoving) return;
    this.clearApproval();
    this.playReaction("win");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const badge = this.add.text(this.player.x + 82, this.player.y - 190, "✓ OK", {
      fontFamily:"monospace",fontSize:"37px",fontStyle:"bold",color:"#c8ffd5",backgroundColor:"#164c39",
      stroke:"#10291e",strokeThickness:3,padding:{x:12,y:7}
    }).setOrigin(.5).setDepth(602);
    this.approval = {badge,startedAt:performance.now(),reduced};
  }

  private clearApproval(): void {
    this.approval?.badge.destroy();
    this.approval=undefined;
  }

  update(_time: number, _delta: number): void {
    if(this.approval){
      const a=this.approval, t=(performance.now()-a.startedAt)/1500;
      if(t>=1)this.clearApproval();
      else if(!a.reduced){a.badge.setY((this.player?.y ?? 583)-190-12*Math.sin(Math.PI*t));a.badge.setAlpha(t>.8?1-(t-.8)/.2:1);}
    }
    const active=this.reaction, player=this.player;
    if(player && this.rankBadge)this.rankBadge.setPosition(player.x+44,player.y-150);
    if(!active || !player) return;
    const elapsed = reactionElapsed(active.startedAt, performance.now());
    if(elapsed >= active.config.duration) { this.clearReaction(); return; }
    const pose=sampleReaction(active.config,elapsed,active.reduced);
    const { width, height } = SUPERMARKET_WORLD;
    const scale = height * SUPERMARKET_LAYOUT.playerHeight / SUPERMARKET_SPRITES.nerd.frameSize;
    player.setPosition(width*SUPERMARKET_LAYOUT.playerX+pose.dx,height*SUPERMARKET_LAYOUT.floorY+pose.dy)
      .setScale(scale*pose.sx, scale*pose.sy).setAngle(pose.angle);
    if (String(player.frame.name) !== String(pose.frame)) player.setFrame(pose.frame);
  }

  private showActiveRoom(): void {
    const stop = SUPERMARKET_ROUTE[this.routeIndex];
    if (missionBackground(this.scenario, this.routeIndex, ASSET_BASE)) {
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
    if (stop.id === "manager") {
      this.director.setVisible(true);
      if(this.bossDone||window.matchMedia("(prefers-reduced-motion: reduce)").matches){this.director.anims.stop();this.director.setFrame(this.bossDone?this.scenario.miniBoss.victoryFrame:this.scenario.miniBoss.challengeFrame);}
      else if(!this.director.anims.isPlaying)this.director.play("boss-challenge");
    } else {this.director.anims.stop();this.director.setVisible(false);}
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
    this.clearApproval();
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
    if (missionBackground(this.scenario, this.routeIndex, ASSET_BASE) === missionBackground(this.scenario, target, ASSET_BASE) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
