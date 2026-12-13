# claude-skills

Claude Code 用の個人スキル集と mod（プラグイン）のマーケットプレイス `tokanao-mods`。

## see-ss

`/see-ss` で Desktop / Downloads 直下の最新画像（スクショ）を読み込む。CLI に画像パスを貼る手間を省く。

```
/see-ss              # 最新の1枚を読む
/see-ss 2 このエラー直して   # 2番目に新しい画像を読み、指示に従う
```

macOS 専用（`stat -f` を使用）。

### 導入

```
git clone https://github.com/tokanao/claude-skills ~/claude-skills
mkdir -p ~/.claude/skills && ln -s ~/claude-skills/see-ss ~/.claude/skills/see-ss
```

更新は `git -C ~/claude-skills pull`。

## outline（mod）

自分が送ったプロンプトを `#番号 HH:MM 1行目` の形式で、チャット横のペイン「Outline」に一覧表示する。
セッション開始時に自動で開き、閉じた後は `/outline` で再表示できる。スラッシュコマンドや通知など、自分で入力していないものは載らない。
ペインは端末幅が足りない（約 110〜144 桁未満）と自動では表示されないので、その場合は `/outline` で開く。

### 導入

シェルから:

```
claude plugin marketplace add tokanao/claude-skills
claude plugin install outline@tokanao-mods
```

Claude Code のプロンプトからなら `/plugin install outline --marketplace tokanao/claude-skills`（`Add marketplace?` に `y`、スコープは user を選択）。

更新は `claude plugin marketplace update tokanao-mods` の後に `claude plugin update outline@tokanao-mods`。
