import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { parseLessonContent } from "../src/features/content/validateLesson";
const printData: unknown = JSON.parse(readFileSync(new URL("../courses/python/lessons/print.json", import.meta.url), "utf8"));
const variablesData: unknown = JSON.parse(readFileSync(new URL("../courses/python/lessons/variables.json", import.meta.url), "utf8"));
const operationsData: unknown = JSON.parse(readFileSync(new URL("../courses/python/lessons/operations.json", import.meta.url), "utf8"));
const conditionsData: unknown = JSON.parse(readFileSync(new URL("../courses/python/lessons/conditions.json", import.meta.url), "utf8"));
const loopsData: unknown = JSON.parse(readFileSync(new URL("../courses/python/lessons/loops.json", import.meta.url), "utf8"));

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

test("Python third lesson preserves calculator and practice blocks", async () => {
  const lesson = parseLessonContent(operationsData);
  expect(lesson.id).toBe("python-003");
  expect(lesson.blocks.map(block => block.type)).toEqual(["operator-explorer", "code-example", "callout", "quiz", "code-challenge"]);
  const explorer = lesson.blocks.find(block => block.type === "operator-explorer");
  expect(explorer?.type === "operator-explorer" ? explorer.operators.map(operator => operator.id) : []).toEqual(["add", "subtract", "multiply", "divide"]);
});
test("operator explorer rejects duplicate operator IDs", async () => {
  const invalid = structuredClone(operationsData) as any;
  const explorer = invalid.blocks.find((block: any) => block.type === "operator-explorer");
  explorer.operators[1].id = explorer.operators[0].id;
  expect(() => parseLessonContent(invalid)).toThrow(/operatori non validi o con ID duplicati/);
});

test("Python fourth lesson preserves comparison, quiz and code challenge blocks", async () => {
  const lesson = parseLessonContent(conditionsData);
  expect(lesson.id).toBe("python-004");
  expect(lesson.blocks.map(block => block.type)).toEqual(["condition-explorer", "code-example", "callout", "quiz", "code-challenge"]);
  const explorer = lesson.blocks.find(block => block.type === "condition-explorer");
  expect(explorer?.type === "condition-explorer" ? explorer.comparisons.map(item => item.id) : []).toEqual([">", ">=", "==", "!=", "<", "<="]);
  const challenge = lesson.blocks.find(block => block.type === "code-challenge");
  expect(challenge?.type === "code-challenge" ? challenge.nextLessonAfterQuiz : false).toBe(true);
});
test("condition explorer rejects duplicate comparison IDs", async () => {
  const invalid = structuredClone(conditionsData) as any;
  const explorer = invalid.blocks.find((block: any) => block.type === "condition-explorer");
  explorer.comparisons[1].id = explorer.comparisons[0].id;
  expect(() => parseLessonContent(invalid)).toThrow(/confronti non validi o con ID duplicati/);
});


test("Python fifth lesson validates interactive loop explorer, concepts, quiz and practice", () => {
  const lesson = parseLessonContent(loopsData);
  expect(lesson.id).toBe("python-005");
  expect(lesson.sequence).toBe(5);
  expect(lesson.blocks.map(block => block.type)).toEqual(["loop-explorer", "loop-concepts", "callout", "quiz", "code-example", "code-challenge"]);
  const explorer = lesson.blocks.find(block => block.type === "loop-explorer");
  expect(explorer?.type === "loop-explorer" ? [explorer.minCount, explorer.initialCount, explorer.maxCount] : []).toEqual([1, 4, 8]);
  const challenge = lesson.blocks.find(block => block.type === "code-challenge");
  expect(challenge?.type === "code-challenge" ? challenge.editorId : null).toBe("loops-practice");
});

test("loop explorer rejects invalid iteration ranges", () => {
  const invalid = structuredClone(loopsData) as any;
  const explorer = invalid.blocks.find((block: any) => block.type === "loop-explorer");
  explorer.initialCount = 99;
  expect(() => parseLessonContent(invalid)).toThrow(/esploratore dei cicli incompleto o con intervallo non valido/);
});
