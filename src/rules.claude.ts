type Rule = {
  pattern: RegExp;
  replace: string;
};

export const rules_claude: Rule[] = [
  // =========================
  // ① 構造圧縮（最優先）
  // =========================
  { pattern: /##\s*PURPOSE/g, replace: "P" },
  { pattern: /##\s*CORE/g, replace: "C" },
  { pattern: /##\s*RULES/g, replace: "R" },
  { pattern: /##\s*OUTPUT/g, replace: "O" },
  { pattern: /##\s*THINK/g, replace: "T" },
  { pattern: /##\s*FORMAT/g, replace: "F" },

  // =========================
  // ② 日本語 → 記号（超重要）
  // =========================
  { pattern: /(.+?)は(.+?)する/g, replace: "$1→$2" },
  { pattern: /(.+?)を(.+?)する/g, replace: "$1→$2" },
  { pattern: /(.+?)が(.+?)する/g, replace: "$1→$2" },

  // =========================
  // ③ 能力・状態
  // =========================
  { pattern: /(.+?)することができる/g, replace: "$1可" },
  { pattern: /(.+?)できる/g, replace: "$1可" },
  { pattern: /可能/g, replace: "可" },

  // =========================
  // ④ 制約・禁止（Claudeはこれ強い）
  // =========================
  { pattern: /(.+?)は禁止/g, replace: "NO_$1" },
  { pattern: /してはいけない/g, replace: "NG" },
  { pattern: /不要な(.+?)/g, replace: "NO_$1" },

  // =========================
  // ⑤ 更新・参照（頻出）
  // =========================
  { pattern: /(.+?)を更新(する)?/g, replace: "upd→$1" },
  { pattern: /(.+?)を参照(する)?/g, replace: "ref→$1" },

  // =========================
  // ⑥ 条件分岐
  // =========================
  { pattern: /(.+?)の場合/g, replace: "$1時" },
  { pattern: /(.+?)のとき/g, replace: "$1時" },
  { pattern: /(.+?)があれば(.+?)する/g, replace: "$1→$2" },

  // =========================
  // ⑦ 助詞削除（攻め）
  // =========================
  { pattern: /すること/g, replace: "" },
  { pattern: /こと/g, replace: "" },
  { pattern: /です/g, replace: "" },
  { pattern: /である/g, replace: "" },

  // =========================
  // ⑧ 接続詞圧縮
  // =========================
  { pattern: /および/g, replace: "&" },
  { pattern: /または/g, replace: "|" },
  { pattern: /そして/g, replace: "&" },

  // =========================
  // ⑨ Claude特化短縮（重要）
  // =========================
  { pattern: /長いタスクはPLAN\.mdを作(成)?/g, replace: "long→PLAN.md" },
  { pattern: /TODOは常に更新/g, replace: "TODO更新" },
  { pattern: /最小トークンで出力/g, replace: "MIN" },
  { pattern: /説明禁止/g, replace: "NO_DESC" },
  { pattern: /繰り返し禁止/g, replace: "NO_DUP" },

  // =========================
  // ⑩ 英語化（トークン削減）
  // =========================
  { pattern: /ユーザー/g, replace: "user" },
  { pattern: /アプリケーション/g, replace: "app" },
  { pattern: /インターフェース/g, replace: "UI" },
  { pattern: /デザイン/g, replace: "design" },

  // =========================
  // ⑪ 最終圧縮（危険だが効く）
  // =========================
  { pattern: /の/g, replace: "" },   // ← 攻め（Claudeは耐える）
];