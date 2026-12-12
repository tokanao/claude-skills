#!/bin/bash
# Desktop / Downloads 直下の画像を新しい順に N 件表示（macOS 用、既定3件）
n="${1:-3}"
find "$HOME/Desktop" "$HOME/Downloads" -maxdepth 1 -type f \
  \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.gif' -o -iname '*.webp' -o -iname '*.heic' \) \
  -exec stat -f '%m	%Sm	%N' -t '%Y-%m-%d %H:%M' {} + 2>/dev/null \
  | sort -rn | head -n "$n" | cut -f2- | nl -w1 -s'. '
exit 0
