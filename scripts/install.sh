#!/usr/bin/env bash
set -euo pipefail

TARGET="gemini"
while [[ $# -gt 0 ]]; do
  case "$1" in
    --target) TARGET="${2:-gemini}"; shift 2 ;;
    *) echo "Usage: $0 [--target gemini|claude|codex]"; exit 1 ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC_DIR="$(dirname "$SCRIPT_DIR")/skills"

case "$TARGET" in
  gemini) DEST="$HOME/.gemini/config/skills" ;;
  claude) DEST="$HOME/.claude/skills" ;;
  codex)  DEST="$HOME/.codex/skills" ;;
  *) echo "Unknown target: $TARGET (use gemini, claude, or codex)"; exit 1 ;;
esac

mkdir -p "$DEST"
cp -R "$SRC_DIR/"* "$DEST/"
echo "Installed $(ls -1 "$SRC_DIR" | wc -l | tr -d ' ') skills to $DEST"
