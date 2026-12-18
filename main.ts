// Revision after length check: 159/200 confirmed, kept as written.
// Entry: a cat's out-of-office auto-reply, cap 200 characters.
// The joke needs the cat to sound like management, not a pet:
// "I am in charge" plus cancelled meetings sets the office frame.
// Seven days is the concrete vacation length the brief implies.
// "all boxes are mine" is the cat-specific decree in the middle,
// placed between two office phrases so it reads as policy.
// Emergencies being stared at is pure cat behaviour dressed as
// an escalation procedure, and it is the closing twist.
// Eight candidates were pairwise-judged in candidates.md; the
// treat-bag and vase versions lost on scene completeness.
// Title is the sentence itself, matching the board hook pattern.
// Length is guarded in code so an over-cap edit fails loudly.
// Output goes to /output/entry.txt with a trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Out of office: my human left for 7 days, so I am in charge; all meetings are cancelled, all boxes are mine, and emergencies will be stared at until they leave.";
const CAP = 200;

if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP} ${text}`);
