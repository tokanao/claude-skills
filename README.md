# claude-skills

Claude Code 用の個人スキル集。

## see-ss

`/see-ss` で Desktop / Downloads 直下の最新画像（スクショ）を読み込む。CLI に画像パスを貼る手間を省く。

```
/see-ss              # 最新の1枚を読む
/see-ss 2 このエラー直して   # 2番目に新しい画像を読み、指示に従う
```

macOS 専用（`stat -f` を使用）。

## 導入

```
git clone https://github.com/tokanao/claude-skills ~/claude-skills
mkdir -p ~/.claude/skills && ln -s ~/claude-skills/see-ss ~/.claude/skills/see-ss
```

更新は `git -C ~/claude-skills pull`。
