import type { CourseConfig, Question } from "./types";
export function selectQuestions(config: CourseConfig, recent: string[] = [], random: () => number = Math.random): Question[][] {
  return config.levels.map(level => {
    const pool = config.questions.filter(q => q.levelId === level.id);
    if (pool.length < 3) throw new Error(`Il livello ${level.id} richiede almeno 3 domande.`);
    const shuffled = [...pool].sort(() => random() - 0.5);
    return [...shuffled.filter(q => !recent.includes(q.id)), ...shuffled.filter(q => recent.includes(q.id))].slice(0, 3);
  });
}
export const isCorrect = (question: Question, optionId: string) => question.correct === optionId;
