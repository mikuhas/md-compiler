type Rule = {
  pattern: RegExp;
  replace: string;
};

export const rules: Rule[] = [
  // =========================
  // 基本構文圧縮（最重要）
  // =========================
  { pattern: /(.+?)は(.+?)する/g, replace: "$1→$2" },
  { pattern: /(.+?)を(.+?)する/g, replace: "$1→$2" },
  { pattern: /(.+?)が(.+?)する/g, replace: "$1→$2" },
  { pattern: /(.+?)できる/g, replace: "$1可" },
  { pattern: /(.+?)することができる/g, replace: "$1可" },

  // =========================
  // 条件・分岐
  // =========================
  { pattern: /(.+?)の場合/g, replace: "$1時" },
  { pattern: /(.+?)のとき/g, replace: "$1時" },
  { pattern: /(.+?)があれば(.+?)する/g, replace: "$1→$2" },

  // =========================
  // 禁止・制約
  // =========================
  { pattern: /(.+?)は禁止/g, replace: "NO_$1" },
  { pattern: /してはいけない/g, replace: "NG" },

  // =========================
  // 更新・参照
  // =========================
  { pattern: /(.+?)を更新(する)?/g, replace: "upd→$1" },
  { pattern: /(.+?)を参照(する)?/g, replace: "ref→$1" },

  // =========================
  // 助詞削除（強い）
  // =========================
  { pattern: /すること/g, replace: "" },
  { pattern: /こと/g, replace: "" },
  { pattern: /です/g, replace: "" },
  { pattern: /である/g, replace: "" },

  // =========================
  // 冗長語削除
  // =========================
  { pattern: /基本的に/g, replace: "" },
  { pattern: /可能です/g, replace: "可" },
  { pattern: /可能/g, replace: "可" },
  { pattern: /行う/g, replace: "" },

  // =========================
  // 接続詞圧縮
  // =========================
  { pattern: /および/g, replace: "&" },
  { pattern: /または/g, replace: "|" },
  { pattern: /そして/g, replace: "&" },

  // =========================
  // 頻出ドメイン最適化（効く）
  // =========================
  { pattern: /長いタスクはPLAN\.mdを作(成)?/g, replace: "long→PLAN.md" },
  { pattern: /TODOは常に更新/g, replace: "TODO更新" },
  { pattern: /最小トークンで出力/g, replace: "MIN" },
  { pattern: /説明禁止/g, replace: "NO_DESC" },
  { pattern: /繰り返し禁止/g, replace: "NO_DUP" },

  // =========================
  // UI系（今回のドメイン特化）
  // =========================
  { pattern: /ユーザー/g, replace: "user" },
  { pattern: /アプリケーション/g, replace: "app" },
  { pattern: /インターフェース/g, replace: "UI" },
  { pattern: /デザイン/g, replace: "design" },

  // =========================
  // スペース最適化
  // =========================
  { pattern: /　/g, replace: " " }, // 全角スペース
];