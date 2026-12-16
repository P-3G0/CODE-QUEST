const STORAGE_KEY = "codequest.adventure-progress.v1";
const CHALLENGE_IDS = new Set(["ortofrutta", "bevande", "snack"]);

export function readAdventureProgress(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(value)) return [];
    return [...new Set(value.filter((id): id is string => typeof id === "string" && CHALLENGE_IDS.has(id)))];
  } catch {
    return [];
  }
}

export function writeAdventureProgress(completedChallenges: string[]): void {
  if (typeof window === "undefined") return;
  try {
    const safeIds = [...new Set(completedChallenges.filter((id) => CHALLENGE_IDS.has(id)))];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(safeIds));
  } catch {
    // Progress remains available for the current session if browser storage is blocked.
  }
}
