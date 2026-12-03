#!/bin/bash
# Doppelklick im Finder: lädt alle Bilder von Wikimedia Commons in den Ordner img/
cd "$(dirname "$0")"
echo "Geschichtsbuch digital – Bilder werden geladen …"
echo
python3 tools/bilder_laden.py "$@"
echo
read -n 1 -s -r -p "Fertig. Taste drücken zum Schließen."
