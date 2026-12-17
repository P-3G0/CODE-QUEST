import { describe, expect, it } from "vitest";
import { canUnlockMiniBoss } from "./progression";

describe("mini-test progression gate", () => {
  it("unlocks the mini-boss at 9/10", () => {
    expect(canUnlockMiniBoss(9)).toBe(true);
    expect(canUnlockMiniBoss(10)).toBe(true);
  });

  it("does not unlock below 9/10 or for invalid scores", () => {
    for (const score of [0, 1, 8, 11, -1, 9.5, Number.NaN]) {
      expect(canUnlockMiniBoss(score)).toBe(false);
    }
  });
});