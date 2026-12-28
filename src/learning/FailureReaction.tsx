import { useMemo } from "react";
import type { CharacterId } from "../game/characters";
import type { EvolutionStage } from "../game/evolution";
import PlacementCharacter from "./PlacementCharacter";

/** One loss choreography per failed attempt. Re-rendering the review does not restart it. */
export default function FailureReaction({character,count,stage=1}:{character:CharacterId;count:number;stage?:EvolutionStage}){
  const reaction=useMemo(()=>({outcome:"loss" as const,count}),[count]);
  return <div className="failure-character" aria-label="Animazione di sconfitta">
    <PlacementCharacter character={character} stage={stage} reaction={reaction}/>
  </div>;
}
