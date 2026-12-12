export type LearningProgress = {
  xp: number;
  completedMissions: number[];
};

export type Level = {
  name: string;
  minXp: number;
  icon: string;
};

export const PROGRESS_STORAGE_KEY = "codequest.learning-progress.v1";
export const XP_PER_MISSION = 50;
export const PYTHON_MISSION_IDS = [1, 2, 3, 4, 5] as const;

export const LEVELS: readonly Level[] = [
  { name: "Apprendista", minXp: 0, icon: "🌱" },
  { name: "Esploratore", minXp: 100, icon: "🧭" },
  { name: "Costruttore", minXp: 250, icon: "🛠️" },
  { name: "Programmatore", minXp: 500, icon: "💻" },
  { name: "Code Master", minXp: 850, icon: "🏆" },
];

export const EMPTY_PROGRESS: LearningProgress = {
  xp: 0,
  completedMissions: [],
};

export function normalizeProgress(value: unknown): LearningProgress {
  if (!value || typeof value !== "object") return { ...EMPTY_PROGRESS };
  const candidate = value as Partial<LearningProgress>;
  const completedMissions = Array.isArray(candidate.completedMissions)
    ? [...new Set(candidate.completedMissions.filter(
        (id): id is number => Number.isInteger(id) && PYTHON_MISSION_IDS.includes(id as (typeof PYTHON_MISSION_IDS)[number]),
      ))].sort((a, b) => a - b)
    : [];
  const completedXp = completedMissions.length * XP_PER_MISSION;
  const storedXp = Number(candidate.xp);
  return {
    xp: Number.isFinite(storedXp) ? Math.max(completedXp, Math.max(0, storedXp)) : completedXp,
    completedMissions,
  };
}

export function completeMission(progress: LearningProgress, missionId: number): LearningProgress {
  if (!PYTHON_MISSION_IDS.includes(missionId as (typeof PYTHON_MISSION_IDS)[number])) return progress;
  if (progress.completedMissions.includes(missionId)) return progress;
  return normalizeProgress({
    xp: progress.xp + XP_PER_MISSION,
    completedMissions: [...progress.completedMissions, missionId],
  });
}

export function getLevelState(xp: number) {
  const levelIndex = LEVELS.reduce(
    (index, level, currentIndex) => xp >= level.minXp ? currentIndex : index,
    0,
  );
  const currentLevel = LEVELS[levelIndex];
  const nextLevel = LEVELS[levelIndex + 1];
  const progressPercent = nextLevel
    ? Math.min(100, ((xp - currentLevel.minXp) / (nextLevel.minXp - currentLevel.minXp)) * 100)
    : 100;
  return { levelIndex, currentLevel, nextLevel, progressPercent };
}
