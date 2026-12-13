import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { parseLessonContent } from "../src/features/content/validateLesson";
const lessonData: unknown = JSON.parse(readFileSync(new URL("../courses/python/lessons/print.json", import.meta.url), "utf8"));

test("Python first lesson content matches the versioned schema", async () => {
  const lesson = parseLessonContent(lessonData);
  expect(lesson.schemaVersion).toBe(1);
  expect(lesson.id).toBe("python-001");
  expect(lesson.blocks.map((block) => block.type)).toEqual(["code-example", "callout", "quiz", "mini-lab"]);
});
test("lesson schema rejects a quiz whose correct answer is missing", async () => {
  const invalid = {...lessonData,blocks:lessonData.blocks.map((block) => block.type === "quiz" ? {...block,correctOptionId:"missing-option"} : block)};
  expect(() => parseLessonContent(invalid)).toThrow(/risposta corretta non corrisponde/);
});
test("lesson schema rejects unsupported schema versions", async () => {
  expect(() => parseLessonContent({...lessonData,schemaVersion:99})).toThrow(/Versione dello schema/);
});
