import { ALL_TOPIC_ORDER } from "./pythonModules";
import {questionsForTopic} from "./questionBank";
import {lordEncounter,type LordEncounterId} from "../game/lordPython";
// Each encounter uses only the first N completed topics; availability checks the same prefix.
// Spread questions across the syllabus, using a distinct template per topic where possible.
export function lordQuestions(id:LordEncounterId,attempt:number){
 const encounter=lordEncounter(id),topics=ALL_TOPIC_ORDER.slice(0,encounter.threshold/100);
 const run=Math.max(0,Math.floor(attempt))%100003;
 return Array.from({length:encounter.questions},(_,i)=>{
 const index=encounter.questions>=topics.length?i%topics.length:Math.floor(i*topics.length/encounter.questions);
 const topic=topics[index];
 const bank=questionsForTopic(topic,run+id*71,run+id);
 const minTier=Math.min(id-1,2);
 const eligible=bank.filter(q=>["Base","Intermedio","Applicazione","Avanzato"].indexOf(q.difficulty)>=minTier);
 const pool=eligible.length?eligible:bank;
 const q=pool[(index*3+run+Math.floor(i/topics.length)+id)%pool.length];
 return {...q,topic};
 });
}
