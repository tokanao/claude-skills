# claude-skills

## 技術スタック
- Claude Code スキル（SKILL.md）と mod（hooks module, TSX）。ビルド不要

## 主要ファイルマップ
- スキル see-ss → `see-ss/`
- マーケットプレイス定義（name: tokanao-mods） → `.claude-plugin/marketplace.json`
- outline mod マニフェスト → `plugins/outline/.claude-plugin/plugin.json`
- outline mod 本体（記録・ペイン描画・/outline） → `plugins/outline/hooks/register.tsx`
- outline の $.state 型契約 → `plugins/outline/types/index.d.ts`
- outline のテスト → `plugins/outline/tests/outline.test.tsx`（`claude plugin test plugins/outline`）

## 設計判断・理由
- plugin.json / marketplace.json とも version を省略（コミット単位で更新を配る方針）
- outline は origin が composer / bridge かつ非スラッシュコマンドのみ記録（通知・SDK 由来を除外）

## 作業中
- タスク: outline mod の作成と公開
- 完了ステップ: 実装・validate・test・tsc・headless 読み込み確認、README 追記、commit
- 次の一手: push → marketplace add / install
- 中断時の注意: なし

## TODO
