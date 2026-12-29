import {CHARACTERS,type CharacterId} from "../game/characters";
import {heroAtlasFile,heroBackgroundSize,type EvolutionStage} from "../game/evolution";
import {lordAtlasFile,lordArenaFile,lordFrame,LORD_FORMS,type LordForm,type LordPose} from "../game/lordPythonArt";
import SceneDialogue,{useSpeaking} from "./SceneDialogue";
import "./worldPreview.css";
import "./lordPython.css";
export default function LordPythonArena({character,stage,form,pose,animationKey=0,dialogue}:{character:CharacterId;stage:EvolutionStage;form:LordForm;pose:LordPose;animationKey?:string|number;dialogue?:string}){
 const {speaking,speak}=useSpeaking();
 const base=import.meta.env.BASE_URL;
 return <div className="game-panel lord-game-panel">
  <div className="game-heading"><h2>Lord Python · {LORD_FORMS[form]}</h2><span className="lord-form-label">Forma {form}/5</span></div>
  <div className="world-stage lord-arena" aria-label="Arena del Terminale Centrale">
   <img className="world-background" src={base+lordArenaFile} alt="Il covo tecnologico di Lord Python"/>
   <span className="world-hero lord-hero" style={{backgroundImage:`url(${base}assets/characters/${heroAtlasFile(character,stage)})`,backgroundSize:heroBackgroundSize(stage)}} role="img" aria-label={CHARACTERS[character].name}/>
   <span key={form+":"+pose+":"+animationKey} className={`lord-sprite lord-pose-${pose}${pose==="idle"&&speaking==="boss"?" lord-speaking":""}`} style={{backgroundImage:`url(${base+lordAtlasFile(form)})`,backgroundPosition:`${lordFrame(pose)*100/3}% 0`}} role="img" aria-label={"Lord Python · "+LORD_FORMS[form]} data-form={form} data-pose={pose}/>
   {dialogue&&pose!=="defeat"&&<SceneDialogue key={form} lines={[{name:"Lord Python",text:dialogue,actor:"boss",x:74}]} onSpeak={speak}/>}
  </div>
 </div>;
}
