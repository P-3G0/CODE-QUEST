// A boss is stationary unless a submitted answer warrants a short reaction.
// No timer or render loop can restart a completed challenge pose on its own.
export const BOSS_CHALLENGE_MS=800;
export function bossPose(done: boolean, challengeUntil: number, now: number, challengeFrame: number, defeatedFrame: number): number {
  return done ? defeatedFrame : now < challengeUntil ? challengeFrame : 0;
}
