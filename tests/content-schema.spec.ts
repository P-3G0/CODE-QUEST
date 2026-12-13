import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { parseLessonContent } from "../src/features/content/validateLesson";
const printData: unknown = JSON.parse(readFileSync(new URL("../courses/python/lessons/print.json", import.meta.url), "utf8"));
const variablesData: unknown = JSON.parse(readFileSync(new URL("../courses/python/lessons/variables.json", import.meta.url), "utf8"));

test("Python first lesson content matches the versioned schema", async () => {
  const lesson = parseLessonContent(printData);
  expect(lesson.schemaVersion).toBe(1);
  expect(lesson.id).toBe("python-001");
  expect(lesson.blocks.map(block => block.type)).toEqual(["code-example", "callout", "quiz", "mini-lab"]);
});
test("Python second lesson preserves its interactive learning blocks", async () => {
  const lesson = parseLessonContent(variablesData);
  expect(lesson.id).toBe("python-002");
  expect(lesson.blocks.map(block => block.type)).toEqual(["variable-playground", "code-example", "type-explorer", "callout", "quiz", "code-challenge"]);
});
test("lesson schema rejects a quiz whose correct answer is missing", async () => {
  const invalid = {...(printData as any),blocks:(printData as any).blocks.map((block: any) => block.type === "quiz" ? {...block,correctOptionId:"missing-option"} : block)};
  expect(() => parseLessonContent(invalid)).toThrow(/risposta corretta non corrisponde/);
});
test("lesson schema rejects unsupported schema versions", async () => {
  expect(() => parseLessonContent({...printData as object,schemaVersion:99})).toThrow(/Versione dello schema/);
});
