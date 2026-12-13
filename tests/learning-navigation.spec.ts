import { expect, test } from "@playwright/test";
import { getAssessmentEntryScreen, getEditorNextLesson } from "../src/features/learning/navigation";

test.describe("learning navigation rules", () => {
  test("maps assessment recommendations to the supported Python entry lesson", () => {
    expect(getAssessmentEntryScreen("fondamenta")).toBe("lesson");
    expect(getAssessmentEntryScreen("intermedio")).toBe("conditions");
    expect(getAssessmentEntryScreen("avanzato")).toBe("loops");
    expect(getAssessmentEntryScreen("unknown")).toBe("lesson");
  });

  test("keeps the editor next-lesson sequence consistent", () => {
    expect(getEditorNextLesson("lesson")).toBe("variables");
    expect(getEditorNextLesson("variables")).toBe("operations");
    expect(getEditorNextLesson("operations")).toBe("conditions");
    expect(getEditorNextLesson("conditions")).toBe("loops");
    expect(getEditorNextLesson("loops")).toBeNull();
  });
});
