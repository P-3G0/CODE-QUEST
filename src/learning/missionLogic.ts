import type { QuizPuzzle } from "./quizPuzzles";
export type QuizExample = { expression: string; result: string };
export type QuizQuestion = { kind?: "concept"|"read"|"complete"|"debug"|"puzzle"; puzzle?: QuizPuzzle; question: string; code?: string; solutionCode?: string; options: string[]; correctIndex: number; explanation: string; example?: QuizExample; difficulty: "Base" | "Intermedio" | "Applicazione" | "Avanzato" };
export const QUIZ_LENGTH = 20;
export const QUIZ_PASS = 18;
export function scoreQuiz(answers: number[], questions: QuizQuestion[]): number {
  return answers.reduce((score, answer, index) => score + (answer === questions[index]?.correctIndex ? 1 : 0), 0);
}
export function passedVariablesQuiz(answers: number[], questions: QuizQuestion[]): boolean {
  return questions.length === QUIZ_LENGTH && answers.length === QUIZ_LENGTH && scoreQuiz(answers, questions) >= QUIZ_PASS;
}
export function isExpectedOutput(output: string, expected: string): boolean {
  return output.trim().replace(/\r/g, "") === expected;
}

export function hasRequiredCodeStructure(code: string, minimumAssignments: number, operators: string[]): boolean {
  const withoutComments = code.split(/\r?\n/).map((line) => line.replace(/#.*$/, "")).join("\n");
  const assignments = withoutComments.split("\n").filter((line) =>
    /^\s*[A-Za-z_]\w*\s*=(?!=)/.test(line)
  ).length;
  return assignments >= minimumAssignments &&
    /\bprint\s*\(/.test(withoutComments) &&
    operators.every((operator) => withoutComments.includes(operator));
}
