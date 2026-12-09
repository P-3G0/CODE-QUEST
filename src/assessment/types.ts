export type Option = { id: string; label: string };
export type Question = { id: string; levelId: string; prompt: string; options: Option[]; correct: string; explanation: string };
export type Level = { id: string; label: string; description: string };
export type CourseConfig = { courseId: string; title: string; levels: Level[]; questions: Question[] };
export type LevelScore = { levelId: string; label: string; correct: number; attempted: number };
export type Result = { courseId: string; title: string; correct: number; attempted: number; percentage: number; recommendedLevelId: string; recommendedLevel: string; note: string; scores: LevelScore[]; completedAt: string; version: 1 };
