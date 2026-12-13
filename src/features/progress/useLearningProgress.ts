import { useEffect, useState } from "react";
import {
  completeMission as addCompletedMission,
  type LearningProgress,
} from "./model";
import { readProgress, writeProgress } from "./storage";

/**
 * Owns the current learner's progress state and its local persistence.
 * UI components consume progress and the mission-completion action only.
 */
export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgress>(readProgress);
  const [lastUnlocked, setLastUnlocked] = useState<number | null>(null);

  useEffect(() => {
    writeProgress(progress);
  }, [progress]);

  function completeMission(missionId: number) {
    if (progress.completedMissions.includes(missionId)) return;
    setLastUnlocked(missionId);
    setProgress((current) => addCompletedMission(current, missionId));
  }

  return { progress, completeMission, lastUnlocked };
}
