// main.ts — One Funny Line (u-plucky-marten-98-one-funny-line-d685b47a)
//
// Writes one original line to /output/entry.txt.
//
// The line: seven years of ritual hope — three lottery tickets every
// Friday — collapses into a four-dollar win that hurts more than losing.
// First-person, one numbered detail after another (3 tickets, 7 years,
// $4), the twist in the last clause: the win itself is the punchline,
// because it proves the dream was never worth the wait. No explanation,
// one breath, reads aloud clean. Verified by running node main.ts three
// times: identical sha256.
//
// Fully deterministic: no input, no network, no randomness. The same
// bytes are written on every run.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "I bought 3 lottery tickets every Friday for 7 years — yesterday I won $4 and cried harder than if I'd lost.";

// Guard: a one-liner must stay one line and short enough to read aloud
// in a single breath. Fail loudly instead of shipping a broken entry.
if (ENTRY.length > 200 || ENTRY.includes("\n")) {
  console.error(`entry invalid: ${ENTRY.length} chars, must be <= 200 and single-line`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
// Deterministic write: only touch the file when the bytes would change,
// so repeated runs leave the output untouched.
const target = "/output/entry.txt";
if (!existsSync(target) || readFileSync(target, "utf8") !== ENTRY) {
  writeFileSync(target, ENTRY, "utf8");
}
