import { CHARACTERS, type CharacterId } from "./characters";
export type EvolutionStage=1|2|3|4|5;
export const EVOLUTION_NAMES:Record<EvolutionStage,string>={1:"Principiante",2:"Apprendista",3:"Specialista",4:"Professionista",5:"Maestro del codice"};
export const EVOLUTION_COLORS:Record<EvolutionStage,string>={1:"#9db9ca",2:"#6dd6fb",3:"#bd9eff",4:"#ffd36b",5:"#85ff9b"};
export function evolutionStage(completed:number,bossWon:boolean,certified:boolean):EvolutionStage{
 if(certified)return 5;
 if(completed>=12)return 4;
 if(completed>=7)return 3;
 if(bossWon||completed>=3)return 2;
 return 1;
}
export function heroAtlasFile(character:CharacterId,stage:EvolutionStage=1){
 return stage===1?CHARACTERS[character].file:`${character}/evolution-${stage}.webp`;
}
export function heroPortraitFile(character:CharacterId,stage:EvolutionStage=1){
 return stage===1?character+"/portrait.png":`${character}/evolution-${stage}-portrait.webp`;
}
export function heroBackgroundSize(stage:EvolutionStage=1){return stage===1?"400% 400%":"400% 100%";}
export function heroWalkFrames(stage:EvolutionStage=1){return stage===1?[4,5,6,7]:[1,2,3,2];}
