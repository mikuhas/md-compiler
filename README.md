# MD Compiler (mdc)
Markdownを圧縮し、トークン削減・構造最適化・差分可視化を行うCLIツール。

---

## 🚀 Overview
このツールはMarkdownを解析し、以下を実行する：
冗長表現の削減
構造の記号化
モード別圧縮（Claude / GPT）
デフォルト指示セット注入
トークン数の可視化
差分表示
input → output 自動変換
複数ファイル対応
目的は「意味を保ったまま最大限トークンを削減すること」

---

## 📁 Project Structure
```
input/        # 元Markdown
output/       # 圧縮後Markdown
defaults/     # モード別ルール
src/          # コアロジック
```

---

## ⚙️ Install
```
## npm install
```

---

## 🧪 Run
基本実行
```
npm run md
```
Claudeモード（推奨）
```
npm run md -- --mode=claude
```
GPTモード
```
npm run md -- --mode=gpt
```
デフォルトルール適用
```
npm run md -- --default
```

---

## 📊 Output Example
```
✔ CLAUDE.md → output/CLAUDE.min.md
  mode: claude
  Chars : 806 → 662
  Tokens: 520 → 310 (-40.3%)

--- diff ---
- 長いタスクはPLAN.mdを作る
+ long→PLAN.md
- TODOは常に更新すること
+ TODO更新
```

---

## 🧠 Core Concept
構造圧縮
文圧縮
冗長削除
モード最適化

---

## 📌 CLI Options
Option	Description
--mode=claude	Claude最適化
--mode=gpt	GPT最適化
--default	デフォルト注入

---

## 🔧 Pipeline
input.md → rules → compress → tokenize → diff → output.md

---

## 📈 Goal
30〜60%トークン削減