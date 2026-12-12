---
name: see-ss
description: Desktop か Downloads にある最新の画像（スクショ）を読み込む。/see-ss で手動実行する。
argument-hint: [番号] [指示]
disable-model-invocation: true
allowed-tools: Read Bash(bash "${CLAUDE_SKILL_DIR}/scripts/latest.sh" *) Bash(sips *)
---

## 新しい画像（新しい順）

!`bash "${CLAUDE_SKILL_DIR}/scripts/latest.sh" 3`

## 手順

1. 上の一覧の1番目を Read で読む。引数の先頭が数字なら、その番号の画像を読む。
2. 一覧が空なら「Desktop/Downloads に画像がありません」とだけ返す。
3. .heic は Read できないので `sips -s format png "<元ファイル>" --out /tmp/see-ss.png` で変換してから読む。
4. 引数に指示があればそれに従う。なければ画像の内容を短く要約して次の指示を待つ。
5. 読んだファイル名と日時を1行で添える。

引数: $ARGUMENTS
