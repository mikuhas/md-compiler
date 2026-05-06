import { dict } from "./dict";

export function compress(md: string): string {
  let out = md;

  // @xxx 行を削除
  out = out.replace(/^@\w+\n?/gm, "");

  // 空行削除
  out = out.replace(/\n\s*\n/g, "\n");

  // 辞書置換
  for (const [k, v] of Object.entries(dict)) {
    out = out.split(k).join(v);
  }

  const lines = out.split("\n").map((l) => l.trim());
  out = [...new Set(lines)].join("\n");

  out = out.replace(/すること/g, "");
  out = out.replace(/こと/g, "");
  out = out.replace(/です/g, "");
  out = out.replace(/[ ]+/g, " ");
  out = out.replace(/[ \t]+$/gm, "");

  return out.trim();
}
