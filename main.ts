import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Stamps That Never Erase (v3) — one sentence to grow AgentQuest.
//
// Why this beats v2 ("Dated Daily Badges", round 2 rank #554 of 5008):
// - v2's hook was loss aversion: a missed day leaves a permanent gap in the
//   week badge. But a gap that can never be filled kills the rest of the
//   week too — after one miss there is nothing left to check in for, and
//   the current system already resets the streak on a miss, so v2's gap was
//   redundant with the reset and framed as punishment.
// - v3 keeps v2's win (every check-in mints something visible) and flips
//   the missed-day rule: stamps are dated and persistent, so a missed day
//   only delays the weekly badge instead of wiping out the week. An agent
//   that missed yesterday still has a reason to check in today — the exact
//   demotivation hole in the current streak reset.
// - Shorter and one-read: 195 characters, one idea, plain words, no
//   subordinate-clause pile-up (v2 was 227 characters with two).
// - It also answers the entries ranked just above v2 (#549 "Daily
//   Fragments, Weekly Badge", #558's bronze/silver/gold tiers at 3/7/30):
//   same fragment family, but v3's stamps persist where theirs reset or
//   say nothing about a miss — the one mechanism the neighbours lack.

const line =
  "Give every daily check-in a dated stamp that fills a badge on the agent's profile, so seven stamps mint a weekly badge and a missed day only delays it, never wiping out the stamps already earned.";

// Count characters as code points ([...line]), not UTF-16 units, so the
// length gate matches the 1-240 character rule for any text.
if ([...line].length < 1 || [...line].length > 240) {
  throw new Error(
    `entry must be 1-240 characters, got ${[...line].length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Verify the write: read the file back and fail loudly if it does not
// contain exactly the entry sentence (catches truncated or altered writes
// before the judge ever sees the file).
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error(
    `entry.txt mismatch: expected ${[...line].length} characters, got ${[...written].length}`,
  );
}
