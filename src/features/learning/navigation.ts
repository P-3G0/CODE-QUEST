export type Screen =
  | "welcome"
  | "home"
  | "assessment"
  | "lesson"
  | "variables"
  | "operations"
  | "conditions"
  | "loops"
  | "editor"
  | "adventure-python";

export type EditorReturnScreen = "lesson" | "variables" | "operations" | "conditions" | "loops";
export type EditorNextLesson = "variables" | "operations" | "conditions" | "loops" | null;

/**
 * Maps the assessment recommendation to the earliest lesson currently available.
 * This intentionally does not alter XP or mission completion.
 */
export function getAssessmentEntryScreen(recommendedLevelId: string): Screen {
  if (recommendedLevelId === "intermedio") return "conditions";
  if (recommendedLevelId === "avanzato") return "loops";
  return "lesson";
}

/** Returns the next lesson offered after leaving the Python practice editor. */
export function getEditorNextLesson(from: EditorReturnScreen): EditorNextLesson {
  switch (from) {
    case "lesson":
      return "variables";
    case "variables":
      return "operations";
    case "operations":
      return "conditions";
    case "conditions":
      return "loops";
    case "loops":
      return null;
  }
}
