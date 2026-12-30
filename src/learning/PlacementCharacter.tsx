import { reducedMotion } from "../game/navigation";
import { heroAtlasFile, heroWalkFrames, EVOLUTION_COLORS, type EvolutionStage } from "../game/evolution";
import { useEffect, useRef } from "react";
import { CHARACTERS, type CharacterId } from "../game/characters";
import { reactionAt, reactionFile, sampleReaction, REACTION_FRAME_SIZE, REACTION_ATLAS_COLUMNS, type ReactionOutcome } from "../game/characterReactions";
import "./placementCharacter.css";

export type PlacementReaction = { outcome: ReactionOutcome; count: number };
const size = REACTION_FRAME_SIZE;
const width = 440;
const height = 340;
type Atlases = Record<"idle" | ReactionOutcome, Promise<HTMLImageElement | null>>;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise(resolve => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

// Preload only the selected protagonist; reuse the exact mission atlas and clock.
export default function PlacementCharacter({ character, reaction,stage=1,showName=true,walking=false }: { character: CharacterId; reaction: PlacementReaction | null;stage?:EvolutionStage;showName?:boolean;walking?:boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const atlases = useRef<Atlases | null>(null);
  useEffect(() => {
    const base = import.meta.env.BASE_URL + "assets/characters/";
    atlases.current = {
      idle: loadImage(base + heroAtlasFile(character,stage)),
      win: loadImage(base + reactionFile(character, "win")),
      loss: loadImage(base + reactionFile(character, "loss")),
    };
    return () => { atlases.current = null; };
  }, [character,stage]);

  useEffect(() => {
    const images = atlases.current;
    const context = canvas.current?.getContext("2d");
    if (!images || !context) return;
    let cancelled = false;
    let raf = 0;
    const draw = (image: HTMLImageElement, frame: number, dx = 0, dy = 0, sx = 1, sy = 1, angle = 0) => {
      if (cancelled) return;
      context.clearRect(0, 0, width, height);
      context.save();
      context.imageSmoothingEnabled = false;
      context.translate(width / 2 + dx, 320 + dy);
      context.rotate(angle * Math.PI / 180);
      context.scale(sx, sy);
      if(stage>1){context.shadowColor=EVOLUTION_COLORS[stage];context.shadowBlur=6;}
      context.drawImage(image, (frame % REACTION_ATLAS_COLUMNS) * size, Math.floor(frame / REACTION_ATLAS_COLUMNS) * size,
        size, size, -size / 2, -312, size, size);
      context.restore();
    };
    const idle = async () => {
      const image = await images.idle;
      if (image && !cancelled) draw(image, 0);
    };
    if(walking&&!reducedMotion()) {
      void images.idle.then(image=>{if(!image||cancelled)return;const frames=heroWalkFrames(stage),start=performance.now();const tick=(now:number)=>{if(cancelled)return;draw(image,frames[Math.floor((now-start)/90)%frames.length]);raf=requestAnimationFrame(tick);};tick(start);});
    } else if (!reaction) void idle();
    else {
      const config = reactionAt(character, reaction.outcome, reaction.count);
      // Load may finish after a fast tap; never play a stale reaction after navigation.
      void images[reaction.outcome].then(image => {
        if (cancelled) return;
        if (!image) { void idle(); return; }
        const reduced = reducedMotion();
        const startedAt = performance.now();
        const tick = (now: number) => {
          if (cancelled) return;
          const elapsed = Math.max(0, now - startedAt);
          if (elapsed >= config.duration) { void idle(); return; }
          const pose = sampleReaction(config, elapsed, reduced);
          draw(image, pose.frame, pose.dx, pose.dy, pose.sx, pose.sy, pose.angle);
          raf = requestAnimationFrame(tick);
        };
        tick(startedAt);
      });
    }
    return () => { cancelled = true; cancelAnimationFrame(raf); };
  }, [character, reaction,stage,walking]);

  return <aside className="placement-character" aria-label={"Personaggio: " + CHARACTERS[character].name}>
    <canvas ref={canvas} width={width} height={height} role="img" aria-label={CHARACTERS[character].name} data-reaction={walking?"walk":reaction?.outcome??"idle"} />
    {showName&&<strong>{CHARACTERS[character].name}</strong>}
  </aside>;
}

