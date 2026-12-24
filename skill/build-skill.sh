#!/usr/bin/env bash
# Monta o pacote .skill a partir dos arquivos canônicos do repositório.
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT=$PWD
NAME=genealogia-luso-brasileira
VERSION=$(tr -d '[:space:]' < skill/VERSION)
PKG="$NAME-v$VERSION.skill"
OUT=$(mktemp -d)
trap 'rm -rf "$OUT"' EXIT
mkdir -p "$OUT/$NAME/referencias" "$OUT/$NAME/scripts" "$OUT/$NAME/exemplo"
cp skill/SKILL.md "$OUT/$NAME/"
cp metodo/*.md acervos/*.md "$OUT/$NAME/referencias/"
cp gerador/README.md "$OUT/$NAME/referencias/gerador.md"
cp gerador/build-tree.mjs "$OUT/$NAME/scripts/"
cp -r gerador/exemplo/tickets "$OUT/$NAME/exemplo/"
cp LICENSE LICENSE-DOCS.md "$OUT/$NAME/"
# No pacote, metodo/ e acervos/ viram uma pasta só: ajustar os links.
for f in "$OUT/$NAME"/referencias/*.md; do
  sed -e 's#(\.\./gerador/README\.md)#(gerador.md)#g' \
      -e 's#(\.\./gerador/exemplo/#(../exemplo/#g' \
      -e 's#(exemplo/tickets/)#(../exemplo/tickets/)#g' \
      -e 's#(\.\./\(metodo\|acervos\)/#(#g' \
      -e 's#`\(metodo\|acervos\)/#`#g' \
      -e 's#`gerador/exemplo/#`exemplo/#g' \
      -e 's#node build-tree\.mjs#node scripts/build-tree.mjs#g' "$f" > "$f.tmp"
  mv "$f.tmp" "$f"
done
rm -f "$NAME"*.skill
(cd "$OUT" && zip -rqX "$ROOT/$PKG" "$NAME")
echo "→ $PKG"
