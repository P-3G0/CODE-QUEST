import type { Topic } from "./conditions";
export type CourseNode={topic:Topic; unlocked:boolean; progress:{briefingDone:boolean;bossDone:boolean;xp:number}};
