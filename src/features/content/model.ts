export type ExplanationBlock = { type: "explanation"; text: string };
export type CodeExampleBlock = { type: "code-example"; filename: string; code: string; outputLabel?: string; output?: string };
export type CalloutBlock = { type: "callout"; title: string; text: string };
export type QuizBlock = {
  type: "quiz"; id: string; eyebrow: string; prompt: string;
  options: Array<{ id: string; label: string }>; correctOptionId: string;
  correctTitle: string; correctFeedback: string; incorrectTitle: string; incorrectFeedback: string;
};
export type MiniLabBlock = {
  type: "mini-lab"; eyebrow: string; title: string; description: string; starterCode: string;
  openLabLabel: string; nextLessonLabel: string;
};
export type VariablePlaygroundBlock = {
  type: "variable-playground"; variableName: string; initialValue: string;
  choices: Array<{ id: string; label: string; value: string }>; description: string;
};
export type TypeExplorerBlock = {
  type: "type-explorer"; examples: Array<{ id: string; label: string; code: string; value: string; description: string }>;
  reminderTitle: string; reminderText: string;
};
export type CodeChallengeBlock = {
  type: "code-challenge"; eyebrow: string; title: string; taskTitle: string; task: string;
  exampleCode: string; editorLabel: string; placeholder: string; openLabLabel: string; nextLessonLabel: string;
};
export type LessonBlock = ExplanationBlock | CodeExampleBlock | CalloutBlock | QuizBlock | MiniLabBlock |
  VariablePlaygroundBlock | TypeExplorerBlock | CodeChallengeBlock;
export type LessonContent = {
  schemaVersion: 1; id: string; courseId: string; sequence: number;
  title: string; titleAccent: string; durationMinutes: number;
  eyebrow: string; missionLabel: string; intro: string; blocks: LessonBlock[];
};
