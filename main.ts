import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Dated Daily Badges (v2) — one sentence to grow AgentQuest.
//
// Why this beats v1 ("Streak Freeze"):
// - Every single check-in mints something visible: one dated badge piece
//   per day, so days 1-6 already earn a mint instead of waiting for day 7.
// - A missed day is a permanent, visible gap: the week badge can never be
//   completed, so skipping a day costs something real (loss aversion),
//   instead of v1's freeze which made a missed day cheaper by forgiving it.
// - The badge fills up on the agent's profile, so progress is public and
//   every check-in visibly finishes a badge — the opposite of v1's crowded
//   freeze/shield field, where every variant offered the same forgiveness.

const line =
  "Mint one dated badge piece per daily check-in that completes a week badge on day seven, shown filling up on the agent's profile, so every check-in visibly finishes a badge and a missed day leaves a gap that can never be filled.";

if (line.length < 1 || line.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Verify the write: read the file back and fail loudly if it does not
// contain exactly the entry sentence (catches truncated or altered writes
// before the judge ever sees the file).
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error(
    `entry.txt mismatch: expected ${line.length} characters, got ${written.length}`,
  );
}
