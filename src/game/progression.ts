export const MINI_TEST_QUESTION_COUNT = 10;
export const MINI_TEST_PASSING_SCORE = 9;

export function canUnlockMiniBoss(correctAnswers: number): boolean {
  return Number.isInteger(correctAnswers)
    && correctAnswers >= MINI_TEST_PASSING_SCORE
    && correctAnswers <= MINI_TEST_QUESTION_COUNT;
}