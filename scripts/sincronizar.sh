#!/bin/sh
# Copia o plugin da fonte (os arquivos versionados no commit atual do devkit) para plugins/didatica.
# Uso: scripts/sincronizar.sh [caminho do devkit]   (padrão: ~/devkit)
set -eu
DEVKIT="${1:-$HOME/devkit}"
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
git -C "$DEVKIT" diff --quiet HEAD -- plugins/didatica || { echo "plugins/didatica tem mudanças sem commit no devkit: faça o commit antes." >&2; exit 1; }
rm -rf "$RAIZ/plugins/didatica"
mkdir -p "$RAIZ/plugins/didatica"
git -C "$DEVKIT" archive HEAD:plugins/didatica | tar -x -C "$RAIZ/plugins/didatica"
echo "ok: plugins/didatica = devkit $(git -C "$DEVKIT" rev-parse --short HEAD). Confira a versão nos manifestos e nos dois marketplaces."
