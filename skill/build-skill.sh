#!/usr/bin/env bash
# Monta o pacote .skill a partir dos arquivos canônicos do repositório.
set -euo pipefail
cd "$(dirname "$0")/.."
NAME=genealogia-luso-brasileira
OUT=$(mktemp -d)
mkdir -p "$OUT/$NAME/referencias" "$OUT/$NAME/scripts" "$OUT/$NAME/exemplo"
cp skill/SKILL.md "$OUT/$NAME/"
cp metodo/*.md acervos/*.md "$OUT/$NAME/referencias/"
cp gerador/build-tree.mjs "$OUT/$NAME/scripts/"
cp -r gerador/exemplo/tickets "$OUT/$NAME/exemplo/"
rm -f "$NAME.skill"
(cd "$OUT" && zip -rq "$OLDPWD/$NAME.skill" "$NAME")
rm -rf "$OUT"
echo "→ $NAME.skill"
