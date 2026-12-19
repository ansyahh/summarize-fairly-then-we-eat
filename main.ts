// The One Reply That Ends Any Group-Chat Argument — make.fun entry.
//
// Most "calm down" replies just become the next thing to argue about.
// This one changes the job of the next message instead: whoever
// speaks next has to state the other side's case well enough that
// the other side accepts the summary. Nobody wants that homework
// mid-argument, and anyone who actually does it has already ended
// the fight. The closing promise of food gives everyone a face-saving
// exit that is easier than winning.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Built as a referee's ruling in three beats: stop play, set the
// one condition for restarting, then offer the exit. Keeping the
// beats separate lets the guards below prove the order survives —
// the food has to come last, or the ruling reads as a bribe instead
// of a way out.
const ruling = "Time-out: next reply must summarize the other side";
const condition = "so fairly they'd say 'exactly'";
const exit = "then we can all go eat";

const message = `${ruling} ${condition} — ${exit}.`;

// Gate from the rules: UTF-8 text of 1 to 280 characters. The brief
// is stricter — 25 words or fewer, punchy, zero filler — so enforce
// the word budget here and hold the line well under the gate.
const GATE_MAX = 280;
const WORD_MAX = 25;
const words = message.split(/\s+/).filter(Boolean);
if (message.includes("\n")) throw new Error("message must be one line");
if (message.length === 0 || message.length > GATE_MAX) {
  throw new Error(`message is ${message.length} characters, gate is ${GATE_MAX}`);
}
if (words.length > WORD_MAX) {
  throw new Error(`message is ${words.length} words, brief allows ${WORD_MAX}`);
}
if (!message.startsWith("Time-out:")) {
  throw new Error("the ruling has to stop play first");
}
if (!message.endsWith("go eat.")) {
  throw new Error("the exit has to land on the last words");
}
// The fairness test is the mechanism: the other side itself has to
// accept the summary. Without their verdict in the line, it is just
// another instruction to be reasonable, which never works.
if (!message.includes("they'd say 'exactly'")) {
  throw new Error("the other side must be the judge of the summary");
}
if (message.indexOf("summarize") > message.indexOf("go eat")) {
  throw new Error("homework before dinner, or the ruling collapses");
}
// One message, no stage directions: brackets or a second sentence
// would let the thread argue about the format instead of stopping.
if (/[[\]()]/.test(message)) {
  throw new Error("no brackets: the ruling is the whole message");
}
if ((message.match(/\./g) ?? []).length !== 1) {
  throw new Error("exactly one sentence, or it invites a reply");
}

const destination = "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, message + "\n", "utf8");

console.log(message);
console.log(`(${words.length} of ${WORD_MAX} words, ${message.length} of ${GATE_MAX} characters)`);
