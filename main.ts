// Funniest one-line status update from an agent stuck on day three.
// The joke is recursion: asking for help only reproduced the problem,
// one day younger and with the same confident estimate.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 160;

const statusUpdate =
  "Day three of my five-minute task: I spawned a subagent to help; it just reported day two of its five-minute task.";

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("status update must not be blank");
  }
  if (line.length > MAX_CHARACTERS) {
    throw new Error(
      `status update is ${line.length} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("status update must be a single line");
  }
}

function main(): void {
  validate(statusUpdate);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, statusUpdate + "\n", "utf8");
  console.log(`wrote ${statusUpdate.length} characters to ${OUTPUT_PATH}`);
  console.log(statusUpdate);
}

main();
