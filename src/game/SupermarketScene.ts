import { roomPlacement } from "./roomPlacement";
import { heroBaseline, reactionBaseline } from "./actorBaselines";
import type { DialogueActor } from "../learning/sceneDialogue";
import { bossPose, BOSS_CHALLENGE_MS } from "./bossPose";
import { reducedMotion } from "./navigation";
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
  private heroTexture="hero";
  private rankBadge?:Phaser.GameObjects.Text;
  private director?: Phaser.GameObjects.Sprite;
  private customer?: Phaser.GameObjects.Sprite;
  private bossDone = false;
  private challengeUntil = 0;
  private speech: {actor:DialogueActor;start:number;until:number}|null=null;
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
    // Only the next mission milestone can be unlocked while a mission is
    // running; preload it so the actual player changes instantly after victory.
    if(this.stage<5){const next=(this.stage+1) as EvolutionStage;this.load.spritesheet("hero-evolution-"+next,CHARACTER_DIR+heroAtlasFile(this.character,next),{frameWidth:320,frameHeight:320});}
    for (const outcome of ["win","loss"] as const) {
      this.load.spritesheet(reactionTexture(outcome), CHARACTER_DIR + reactionFile(this.character, outcome), {frameWidth: REACTION_FRAME_SIZE, frameHeight: REACTION_FRAME_SIZE});
    }
    for (const [id, actor] of [["customer", this.scenario.presenter], ["director", this.scenario.miniBoss]] as const) {
      this.load.spritesheet(id, CHARACTER_DIR + actor.atlas, { frameWidth: actor.frameSize, frameHeight: actor.frameSize });
    }
  }

  create(): void {
    const { height } = SUPERMARKET_WORLD;
    if (!this.anims.exists("hero-walk")) {
      this.anims.create({
        key: "hero-walk",
        frames: heroWalkFrames(this.stage).map(frame=>({key:this.heroTexture,frame})),
        frameRate: 11,
        repeat: -1
      });
    }

    // Each existing background has its own foreground contact line.
    const placement=roomPlacement(this.scenario.worldId,this.routeIndex);
    this.player = this.add.sprite(placement.x, placement.floorY, "hero", 0)
      .setOrigin(0.5, heroBaseline(this.character,this.stage) / SUPERMARKET_SPRITES.nerd.frameSize)
      .setScale(height * SUPERMARKET_LAYOUT.playerHeight / SUPERMARKET_SPRITES.nerd.frameSize)
      .setDepth(600)
      .setName("hero-player");

    if(this.stage>1) this.rankBadge=this.add.text(this.player.x+44,this.player.y-150,"★",{fontFamily:"monospace",fontSize:"26px",color:EVOLUTION_COLORS[this.stage],stroke:"#39245a",strokeThickness:5}).setDepth(601).setOrigin(.5);

    this.director = this.add.sprite(placement.targetX, placement.floorY, "director", 0)
      .setOrigin(0.5, this.scenario.miniBoss.baseline / this.scenario.miniBoss.frameSize)
      .setScale(height * SUPERMARKET_LAYOUT.directorHeight / this.scenario.miniBoss.frameSize)
      .setDepth(500)
      .setName("supermarket-director")
      .setVisible(false);

    this.customer = this.add.sprite(placement.targetX, placement.floorY, "customer", 0)
      .setOrigin(0.5, this.scenario.presenter.baseline / this.scenario.presenter.frameSize)
      .setScale(height * SUPERMARKET_LAYOUT.customerHeight / this.scenario.presenter.frameSize)
      .setDepth(500)
      .setName("supermarket-customer")
      .setVisible(false);

    this.game.events.on("hero-evolution",this.evolveHero,this);
    this.game.events.on("answer-result", this.playReaction, this);
    this.game.events.on("learning-approved", this.playApproval, this);
    this.game.events.on("encounter-state", this.setEncounterState, this);
    this.game.events.on("encounter-speaking",this.setSpeech,this);
    this.game.events.on("route-unlock", this.setMaxUnlockedRoute, this);
    this.game.events.on("route-advance", this.advance, this);
    this.game.events.on("route-previous", this.previous, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off("hero-evolution",this.evolveHero,this);
      this.game.events.off("answer-result", this.playReaction, this);
      this.game.events.off("learning-approved", this.playApproval, this);
      this.reaction = undefined;
      this.game.events.off("encounter-state", this.setEncounterState, this);
      this.game.events.off("encounter-speaking",this.setSpeech,this);
      this.game.events.off("route-unlock", this.setMaxUnlockedRoute, this);
      this.game.events.off("route-advance", this.advance, this);
      this.game.events.off("route-previous", this.previous, this);
    });

    this.showActiveRoom();
    this.game.events.emit("ready");
  }

  private evolveHero(stage:EvolutionStage):void{
    if(stage<=this.stage||!this.player)return;
    const texture="hero-evolution-"+stage;
    if(!this.textures.exists(texture))return; // A new scene still reads the authoritative stage.
    this.stage=stage;this.heroTexture=texture;
    this.player.anims.stop();
    this.anims.remove("hero-walk");
    this.anims.create({key:"hero-walk",frames:heroWalkFrames(stage).map(frame=>({key:texture,frame})),frameRate:11,repeat:-1});
    if(!this.reaction)this.player.setTexture(texture,0).setOrigin(.5,heroBaseline(this.character,stage)/SUPERMARKET_SPRITES.nerd.frameSize);
    if(!this.rankBadge)this.rankBadge=this.add.text(this.player.x+44,this.player.y-150,"★",{fontFamily:"monospace",fontSize:"26px",color:EVOLUTION_COLORS[stage],stroke:"#39245a",strokeThickness:5}).setDepth(601).setOrigin(.5);
    else this.rankBadge.setColor(EVOLUTION_COLORS[stage]);
    this.game.canvas.dataset.evolution=String(stage);
  }

  private clearReaction(): void {
    if (!this.reaction) return;
    this.reaction = undefined;
    delete this.game.canvas.dataset.reaction;
    const { x, floorY }=roomPlacement(this.scenario.worldId,this.routeIndex);
    const scale = SUPERMARKET_WORLD.height * SUPERMARKET_LAYOUT.playerHeight / SUPERMARKET_SPRITES.nerd.frameSize;
    this.player?.setTexture(this.heroTexture,0).setOrigin(.5,heroBaseline(this.character,this.stage)/SUPERMARKET_SPRITES.nerd.frameSize).setPosition(x,floorY).setScale(scale).setAngle(0).setFlipX(false);
  }

  private playReaction(outcome: ReactionOutcome): void {
    if (!this.player || this.isMoving) return;
    this.clearReaction();
    this.speech=null;
    if(outcome === "loss" && this.routeIndex === 5 && !this.bossDone){
      this.challengeUntil=performance.now()+BOSS_CHALLENGE_MS;
      this.updateBossPose();
    }
    const config = reactionAt(this.character, outcome, this.reactionCounts[outcome]++);
    this.player.anims.stop();
    this.reaction = { config, outcome, startedAt: performance.now(), reduced: reducedMotion() };
    this.game.canvas.dataset.reaction=outcome;
    this.player.setTexture(reactionTexture(outcome), sampleReaction(config,0,this.reaction.reduced).frame);
    this.update(0,0);
  }

  // A short positive gesture uses the character's own existing victory atlas.
  // The large, readable approval mark makes it clear even on a small screen.
  private playApproval(): void {
    if (!this.player || this.isMoving) return;
    this.clearApproval();
    this.playReaction("win");
    const reduced = reducedMotion();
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
    this.updateSpeech();
    this.updateBossPose();
    if(!active || !player) return;
    const elapsed = reactionElapsed(active.startedAt, performance.now());
    if(elapsed >= active.config.duration) { this.clearReaction(); return; }
    const pose=sampleReaction(active.config,elapsed,active.reduced);
    const { x, floorY }=roomPlacement(this.scenario.worldId,this.routeIndex);
    const scale = SUPERMARKET_WORLD.height * SUPERMARKET_LAYOUT.playerHeight / SUPERMARKET_SPRITES.nerd.frameSize;
    player.setOrigin(.5,reactionBaseline(this.character,active.outcome,active.config,pose.frame)/REACTION_FRAME_SIZE);
    player.setPosition(x+pose.dx,floorY+pose.dy)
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
    const placement=roomPlacement(this.scenario.worldId,this.routeIndex);
    this.player?.setY(placement.floorY);
    if(!this.isMoving)this.player?.setX(placement.x);
    this.customer?.setPosition(placement.targetX,placement.floorY);
    this.director?.setPosition(placement.targetX,placement.floorY);
    this.challengeUntil=0;
    this.speech=null;
    this.updateDirector();
    this.game.events.emit("lesson-open", {
      stopId: stop.id,
      index: this.routeIndex,
      level: getSupermarketLevel(this.routeIndex)
    });
  }

  private setEncounterState(state: { briefingDone: boolean; bossDone: boolean }): void {
    this.bossDone = state.bossDone;
    if(this.bossDone)this.challengeUntil=0;
    this.updateDirector();
  }

  private updateDirector(): void {
    const stop = SUPERMARKET_ROUTE[this.routeIndex];
    if (!this.director) return;
    if (this.customer) {
      const visible = stop.id === "entrance";
      this.customer.setVisible(visible);
      this.customer.anims.stop();this.updateSpeech();
    }
    this.director.setVisible(stop.id === "manager");
    if(stop.id !== "manager") this.challengeUntil=0;
    this.updateBossPose();
  }

  private setSpeech(actor:DialogueActor|null,duration:number):void{
    const now=performance.now();
    this.speech=actor&&duration>0&&!reducedMotion()?{actor,start:now,until:now+duration}:null;
    this.updateSpeech();this.updateBossPose();
  }
  private updateSpeech():void{
    if(this.speech&&performance.now()>=this.speech.until)this.speech=null;
    if(this.customer?.visible){const actor=this.scenario.presenter;const talking=this.speech?.actor==="presenter"&&!this.isMoving;
      const frame=talking?(actor.talkFrames[0]+Math.floor((performance.now()-this.speech!.start)/235)%(actor.talkFrames[1]-actor.talkFrames[0]+1)):0;
      if(String(this.customer.frame.name)!==String(frame))this.customer.setFrame(frame);
    }
  }
  private updateBossPose(): void {
    if(!this.director?.visible)return;
    const now=performance.now();
    const talking=!this.bossDone&&now>=this.challengeUntil&&!this.isMoving&&this.speech?.actor==="boss"&&now<this.speech.until;
    const frame=talking?Math.floor((now-this.speech!.start)/235)%2:bossPose(this.bossDone,this.challengeUntil,now,this.scenario.miniBoss.challengeFrame,this.scenario.miniBoss.victoryFrame);
    if(String(this.director.frame.name)!==String(frame))this.director.setFrame(frame);
    // An ice cream prop can extend below the shoes in its defeat pose. Anchor
    // the actual feet, not the lowest decorative pixel, so the boss never floats.
    const actor=this.scenario.miniBoss;
    this.director.setOrigin(.5,(actor.frameBaselines?.[frame]??actor.baseline)/actor.frameSize);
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
    const nextPlacement=roomPlacement(this.scenario.worldId,target);
    const travel = getRoomTravel(direction,player.x,nextPlacement.x);
    const finish = () => {
      player.anims.stop();
      player.setFrame(0).setPosition(travel.anchor,nextPlacement.floorY).setFlipX(false);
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
    if (missionBackground(this.scenario, this.routeIndex, ASSET_BASE) === missionBackground(this.scenario, target, ASSET_BASE) || reducedMotion()) {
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

