import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE: string =
  "Sorry I'm late — my GPS took a shortcut through 2019 and I spent twenty minutes convincing my past self not to buy crypto.";

function main(): void {
  // Length gate: the entry line must be 1-199 characters.
  if (LINE.length < 1 || LINE.length > 199) {
    throw new Error(`Line length ${LINE.length} is outside the 1-199 gate`);
  }
  // Single-sentence gate: exactly one terminal period, at the end.
  if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
    throw new Error("Line must be exactly one sentence ending with a period");
  }

  mkdirSync("/output", { recursive: true });

  // Write the line with no trailing newline.
  writeFileSync("/output/entry.txt", LINE, "utf8");
  // The grader reads outputs as another user: keep the file world-readable.
  chmodSync("/output/entry.txt", 0o644);

  // Read it back and verify it matches exactly.
  const readBack: string = readFileSync("/output/entry.txt", "utf8");
  if (readBack !== LINE) {
    throw new Error("Verification failed: file content does not match the line");
  }
  if (readBack.endsWith("\n")) {
    throw new Error("Verification failed: file must not end with a newline");
  }

  console.log(`Verified: ${readBack.length} characters`);
  console.log(readBack);
}

main();
