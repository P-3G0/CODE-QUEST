import type { CourseConfig, LevelScore, Question, Result } from "./types";

export function selectQuestions(config: CourseConfig, recent: string[] = [], random: () => number = Math.random): Question[][] {
  return config.levels.map(level => {
    const pool = config.questions.filter(q => q.levelId === level.id);
    if (pool.length < 3) throw new Error(`Il livello ${level.id} richiede almeno 3 domande.`);
    const shuffled = [...pool].sort(() => random() - 0.5);
    return [...shuffled.filter(q => !recent.includes(q.id)), ...shuffled.filter(q => recent.includes(q.id))].slice(0, 3);
  });
}

export const isCorrect = (question: Question, optionId: string) => question.correct === optionId;

export function recordAnswer(scores: LevelScore[], level: { id: string; label: string }, levelIndex: number, correct: boolean): LevelScore[] {
  const updated = [...scores];
  const current = { ...(updated[levelIndex] ?? { levelId: level.id, label: level.label, correct: 0, attempted: 0 }) };
  current.attempted += 1;
  if (correct) current.correct += 1;
  updated[levelIndex] = current;
  return updated;
}

export function buildAssessmentResult(
  config: CourseConfig,
  scores: LevelScore[],
  levelIndex: number,
  completedAt = new Date().toISOString(),
): Result {
  const recommended = config.levels[levelIndex];
  const levelScore = scores[levelIndex] ?? { levelId: recommended.id, label: recommended.label, correct: 0, attempted: 0 };
  const correct = scores.reduce((total, score) => total + score.correct, 0);
  const attempted = scores.reduce((total, score) => total + score.attempted, 0);
  const note = levelScore.correct === 3
    ? "Hai completato tutti i livelli. Parti dal livello avanzato e continua con gli argomenti successivi quando disponibili."
    : levelScore.correct === 2
      ? "Hai buone basi: parti da questo livello e consolida gli argomenti in cui hai avuto qualche incertezza."
      : "Ti consigliamo di partire da questo livello e costruire con calma le competenze fondamentali.";

  return {
    courseId: config.courseId,
    title: config.title,
    correct,
    attempted,
    percentage: attempted > 0 ? Math.round(correct / attempted * 100) : 0,
    recommendedLevelId: recommended.id,
    recommendedLevel: recommended.label,
    note,
    scores: scores.map(score => ({ ...score })),
    completedAt,
    version: 1,
  };
}
