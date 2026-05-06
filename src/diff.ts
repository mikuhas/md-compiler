import { diffLines } from "diff";

export function showDiff(before: string, after: string) {
  const changes = diffLines(before, after);

  let out = "";

  for (const part of changes) {
    const prefix = part.added
      ? "+ "
      : part.removed
      ? "- "
      : "  ";

    const lines = part.value.split("\n");

    for (const line of lines) {
      if (!line.trim()) continue;
      out += prefix + line + "\n";
    }
  }

  return out;
}