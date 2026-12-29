import type { CharacterId } from "./characters";

/** The catalogue has stable IDs independent of the visible names. A course is
 * playable only when its curriculum and its navigation adapter are implemented. */
export const COURSE_CATALOG = [
 {id:"python",title:"Python",icon:"assets/course-logos/python.svg",description:"Programmazione, logica e automazione",antagonist:"Lord Python",available:true},
 {id:"sql",title:"SQL",icon:"sql-logo.svg",description:"Database, interrogazioni e relazione tra dati",antagonist:"Barone Query",available:false},
 {id:"excel",title:"Excel",icon:"assets/course-logos/excel.svg",description:"Formule, tabelle e automazione",antagonist:"Professor X-Cell",available:false},
 {id:"power-bi",title:"Power BI",icon:"assets/course-logos/power-bi.svg",description:"Dashboard e visualizzazione dei dati",antagonist:"Dottor Visual",available:false},
 {id:"statistics",title:"Statistica",icon:"assets/course-logos/statistics.svg",description:"Probabilità, dispersione e interpretazione",antagonist:"Conte Caos",available:false},
 {id:"data-analytics",title:"Data Analytics",icon:"data-analytics-logo.svg",description:"Trasforma i dati in informazioni",antagonist:null,available:false},
 {id:"ai",title:"Intelligenza artificiale",icon:"assets/course-logos/ai.svg",description:"Comprendi e usa l’intelligenza artificiale",antagonist:null,available:false}
] as const;
export type CourseId=typeof COURSE_CATALOG[number]["id"];
export const courseStorageKey=(character:CharacterId,course:CourseId,scope:string)=>"code-quest:course:v1:"+character+":"+course+":"+scope;
