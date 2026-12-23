#!/usr/bin/env bash
# Lädt alle Prüfungen und die Jahresliste in die Firebase Realtime Database.
# Aufruf (im Projektordner):  bash scripts/upload-exams.sh
# Nur bestimmte Jahre:        bash scripts/upload-exams.sh 2021 2022
set -euo pipefail
PROJECT=calcly-mathe
cd "$(dirname "$0")/.."

if [ $# -gt 0 ]; then YEARS="$*"; else YEARS=$(ls data/exam-*.json | sed -E 's/.*exam-([0-9]+)\.json/\1/'); fi

for y in $YEARS; do
  echo "→ /exams/$y"
  npx firebase-tools database:set "/exams/$y" "data/exam-$y.json" --project "$PROJECT" -f
done

echo "→ /years"
# years.json hat die Form {"years": {...}} → per update auf "/" landet es genau unter /years
npx firebase-tools database:update / data/years.json --project "$PROJECT" -f
echo "Fertig."
