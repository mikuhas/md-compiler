import {
  readFileSync,
  writeFileSync,
  readdirSync,
  mkdirSync,
  existsSync,
} from "fs";
import { join } from "path";

import { compress } from "./compress";
import { stats } from "./stats";
import { showDiff } from "./diff";

const INPUT_DIR = "input";
const OUTPUT_DIR = "output";
const DEFAULT_DIR = "defaults";

// 引数解析
const args = process.argv.slice(2);

// --mode=xxx
const modeArg = args.find((a) => a.startsWith("--mode="));
const mode = modeArg ? modeArg.split("=")[1] : null;

// --default フラグ
const useDefault = args.includes("--default") || !!mode;

// outputディレクトリ作成
if (!existsSync(OUTPUT_DIR)) {
  mkdirSync(OUTPUT_DIR);
}

// input内の.mdファイル取得
const files = readdirSync(INPUT_DIR).filter(
  (f) => f.endsWith(".md") && !f.endsWith(".min.md"),
);

if (files.length === 0) {
  console.error("No .md files in input/");
  process.exit(1);
}

// default読み込み関数
function loadDefault(mode: string | null): string {
  if (!mode) return "";

  const path = join(DEFAULT_DIR, `${mode}.md`);

  if (!existsSync(path)) {
    console.warn(`⚠ default not found: ${path}`);
    return "";
  }

  return readFileSync(path, "utf-8");
}

const defaultContent = loadDefault(mode);

files.forEach((file) => {
  const inputPath = join(INPUT_DIR, file);
  const outputPath = join(OUTPUT_DIR, file.replace(".md", ".min.md"));

  let input = readFileSync(inputPath, "utf-8");

  // default注入
  if (useDefault && defaultContent) {
    input = input + "\n" + defaultContent;
  }

  const output = compress(input);

  writeFileSync(outputPath, output);

  const diff = showDiff(input, output);

  // ファイル出力
  const diffPath = join(OUTPUT_DIR, file.replace(".md", ".diff.md"));

  writeFileSync(diffPath, diff, "utf-8");

  const s = stats(input, output);

  console.log(`✔ ${file} → ${outputPath}`);

  if (mode) {
    console.log(`  mode: ${mode}`);
  }

  console.log(`  Chars : ${s.beforeChars} → ${s.afterChars}`);

  console.log(`  Tokens: ${s.beforeTokens} → ${s.afterTokens} (-${s.rate}%)`);
});
