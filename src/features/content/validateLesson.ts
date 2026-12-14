import type { LessonBlock, LessonContent } from "./model";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}
function validateBlock(value: unknown, index: number): LessonBlock {
  if (!isRecord(value) || !isText(value.type)) throw new Error(`Blocco ${index}: tipo mancante o non valido.`);
  switch (value.type) {
    case "explanation":
      if (!isText(value.text)) throw new Error(`Blocco ${index}: testo della spiegazione mancante.`);
      return value as unknown as LessonBlock;
    case "code-example":
      if (!isText(value.filename) || typeof value.code !== "string") throw new Error(`Blocco ${index}: esempio di codice incompleto.`);
      if (value.output !== undefined && typeof value.output !== "string") throw new Error(`Blocco ${index}: output non valido.`);
      return value as unknown as LessonBlock;
    case "callout":
      if (!isText(value.title) || !isText(value.text)) throw new Error(`Blocco ${index}: richiamo incompleto.`);
      return value as unknown as LessonBlock;
    case "quiz": {
      if (!isText(value.id) || !isText(value.eyebrow) || !isText(value.prompt) ||
          !Array.isArray(value.options) || value.options.length < 2 || !isText(value.correctOptionId) ||
          !isText(value.correctTitle) || !isText(value.correctFeedback) ||
          !isText(value.incorrectTitle) || !isText(value.incorrectFeedback)) {
        throw new Error(`Blocco ${index}: quiz incompleto.`);
      }
      const ids = value.options.map((option: unknown) =>
        isRecord(option) && isText(option.id) && isText(option.label) ? option.id : null);
      if (ids.some((id: string | null) => id === null) || new Set(ids).size !== ids.length) {
        throw new Error(`Blocco ${index}: le opzioni del quiz devono avere ID univoci e testi validi.`);
      }
      if (!ids.includes(value.correctOptionId)) throw new Error(`Blocco ${index}: la risposta corretta non corrisponde a un'opzione.`);
      return value as unknown as LessonBlock;
    }
    case "mini-lab":
      if (!isText(value.eyebrow) || !isText(value.title) || !isText(value.description) ||
          typeof value.starterCode !== "string" || !isText(value.openLabLabel) || !isText(value.nextLessonLabel)) {
        throw new Error(`Blocco ${index}: mini-lab incompleto.`);
      }
      return value as unknown as LessonBlock;
    case "variable-playground": {
      if (!isText(value.variableName) || !isText(value.initialValue) || !isText(value.description) ||
          !Array.isArray(value.choices) || value.choices.length < 2) throw new Error(`Blocco ${index}: simulatore variabile incompleto.`);
      const ids = value.choices.map((choice: unknown) => isRecord(choice) && isText(choice.id) && isText(choice.label) && isText(choice.value) ? choice.id : null);
      if (ids.some((id: string | null) => id === null) || new Set(ids).size !== ids.length) throw new Error(`Blocco ${index}: scelte del simulatore non valide.`);
      return value as unknown as LessonBlock;
    }
    case "type-explorer": {
      if (!Array.isArray(value.examples) || value.examples.length < 2 || !isText(value.reminderTitle) || !isText(value.reminderText)) throw new Error(`Blocco ${index}: esploratore dei tipi incompleto.`);
      const ids = value.examples.map((item: unknown) => isRecord(item) && isText(item.id) && isText(item.label) && isText(item.code) && isText(item.value) && isText(item.description) ? item.id : null);
      if (ids.some((id: string | null) => id === null) || new Set(ids).size !== ids.length) throw new Error(`Blocco ${index}: esempi dei tipi non validi.`);
      return value as unknown as LessonBlock;
    }
    case "condition-explorer": {
      if (!isText(value.title) || !isText(value.subtitle) ||
          typeof value.initialLeft !== "number" || !Number.isFinite(value.initialLeft) ||
          typeof value.initialRight !== "number" || !Number.isFinite(value.initialRight) ||
          !Array.isArray(value.comparisons) || value.comparisons.length < 2) {
        throw new Error(`Blocco ${index}: esploratore delle condizioni incompleto.`);
      }
      const ids = value.comparisons.map((item: unknown) =>
        isRecord(item) && isText(item.id) && isText(item.label) && isText(item.meaning) ? item.id : null);
      if (ids.some((id: string | null) => id === null) || new Set(ids).size !== ids.length) {
        throw new Error(`Blocco ${index}: confronti non validi o con ID duplicati.`);
      }
      return value as unknown as LessonBlock;
    }
    case "operator-explorer": {
      if (!isText(value.title) || !isText(value.subtitle) ||
          typeof value.initialLeft !== "number" || !Number.isFinite(value.initialLeft) ||
          typeof value.initialRight !== "number" || !Number.isFinite(value.initialRight) ||
          !Array.isArray(value.operators) || value.operators.length < 2) {
        throw new Error(`Blocco ${index}: esploratore degli operatori incompleto.`);
      }
      const ids = value.operators.map((operator: unknown) =>
        isRecord(operator) && isText(operator.id) && isText(operator.symbol) &&
        isText(operator.label) && isText(operator.meaning) && isText(operator.example) ? operator.id : null);
      if (ids.some((id: string | null) => id === null) || new Set(ids).size !== ids.length) {
        throw new Error(`Blocco ${index}: operatori non validi o con ID duplicati.`);
      }
      return value as unknown as LessonBlock;
    }
    case "loop-explorer": {
      if (!isText(value.title) || !isText(value.subtitle) || !isText(value.forTemplate) || !isText(value.whileTemplate) || !isText(value.forSummary) || !isText(value.whileSummary) ||
          !Number.isInteger(value.minCount) || !Number.isInteger(value.maxCount) || !Number.isInteger(value.initialCount) ||
          (value.minCount as number) < 1 || (value.maxCount as number) < (value.minCount as number) ||
          (value.initialCount as number) < (value.minCount as number) || (value.initialCount as number) > (value.maxCount as number)) {
        throw new Error(`Blocco ${index}: esploratore dei cicli incompleto o con intervallo non valido.`);
      }
      return value as unknown as LessonBlock;
    }
    case "loop-concepts": {
      if (!Array.isArray(value.items) || value.items.length < 2) throw new Error(`Blocco ${index}: concetti dei cicli incompleti.`);
      const ids = value.items.map((item: unknown) => isRecord(item) && isText(item.id) && isText(item.title) && isText(item.text) ? item.id : null);
      if (ids.some((id: string | null) => id === null) || new Set(ids).size !== ids.length) throw new Error(`Blocco ${index}: concetti dei cicli non validi o con ID duplicati.`);
      return value as unknown as LessonBlock;
    }
    case "code-challenge":
      if (![value.eyebrow, value.title, value.taskTitle, value.task, value.editorLabel, value.placeholder, value.openLabLabel, value.nextLessonLabel].every(isText) ||
          typeof value.exampleCode !== "string" || (value.editorId !== undefined && !isText(value.editorId)) || (value.nextLessonAfterQuiz !== undefined && typeof value.nextLessonAfterQuiz !== "boolean")) throw new Error(`Blocco ${index}: consegna pratica incompleta.`)
      return value as unknown as LessonBlock;
    default:
      throw new Error(`Blocco ${index}: tipo "${value.type}" non supportato dallo schema versione 1.`);
  }
}
export function parseLessonContent(value: unknown): LessonContent {
  if (!isRecord(value)) throw new Error("Il contenuto della lezione deve essere un oggetto.");
  if (value.schemaVersion !== 1) throw new Error("Versione dello schema della lezione non supportata.");
  for (const field of ["id", "courseId", "title", "titleAccent", "eyebrow", "missionLabel", "intro"]) {
    if (!isText(value[field])) throw new Error(`Campo obbligatorio non valido: ${field}.`);
  }
  if (!Number.isInteger(value.sequence) || (value.sequence as number) < 1) throw new Error("La sequenza deve essere un intero positivo.");
  if (!Number.isInteger(value.durationMinutes) || (value.durationMinutes as number) < 1) throw new Error("La durata deve essere un intero positivo.");
  if (!Array.isArray(value.blocks) || value.blocks.length === 0) throw new Error("La lezione deve contenere almeno un blocco.");
  return {
    schemaVersion: 1, id: value.id as string, courseId: value.courseId as string,
    sequence: value.sequence as number, title: value.title as string, titleAccent: value.titleAccent as string,
    durationMinutes: value.durationMinutes as number, eyebrow: value.eyebrow as string,
    missionLabel: value.missionLabel as string, intro: value.intro as string,
    blocks: value.blocks.map(validateBlock),
  };
}
