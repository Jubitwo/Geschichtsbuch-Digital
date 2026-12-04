# Geschichtsbuch digital

Interaktive Lernseite für Geschichte, Klasse 6–10 (Bildungsplan Baden-Württemberg 2016). Sie führt von den ersten Menschen bis heute und ist für das Selbstlernen am Handy, Tablet oder PC gedacht.

## Aufbau

- **Makro-Zeitstrahl** (Startseite): alle Epochen mit den Zeitenwenden dazwischen
- **Meso-Zeitstrahl** (`#/epoche/...`): eine Epoche mit ihren Abschnitten und Themen
- **Mikro** (`#/thema/...`): ein Thema mit Text, einfacher Sprache, Vertiefung, „Wusstest du?“, Fundstücken (Bildern), Quellenarbeit, Lexikon, Merksatz und Quellenangaben
- **Aufgaben je Thema**
  - **A · Digital üben** (wird automatisch geprüft): Quiz, Zeitstrahl ordnen, Lückentext, Zuordnen, Richtig/Falsch, Kategorien sortieren. Sind alle gelöst, gilt das Thema als „erledigt“.
  - **B · Auf dein Blatt** (in drei Niveaustufen ● ●● ●●●): Heftauftrag, Steckbrief, Plakat, Textarbeit, Recherche mit geprüften Seiten, Schreib- und Zeichenaufgaben. Jede Aufgabe lässt sich einzeln als Vorlage drucken.
- **Mein Lernstand** (`#/lernstand`): Übersicht für Schülerinnen und Schüler zum Vorzeigen oder Drucken
- **Zeitenwenden** (`#/wende/...`): Ereignisse, die eine neue Epoche langsam einläuten, mit einem Vergleich von vorher und nachher
- **Lehrerbereich** (`#/lehrer`, Code bei der Lehrkraft): Lösungen, Erwartungshorizonte und Stundenhinweise

Der Lernfortschritt wird nur lokal im Browser gespeichert. Es gibt keine Anmeldung und keine externen Schriften oder Tracker.

## Stand

| Epoche | Status |
|---|---|
| Vorspann | ✅ ausgearbeitet |
| Ur- und Frühgeschichte | ✅ ausgearbeitet (12 Themen, 68 digitale Übungen, 50 Blatt-Aufgaben) |
| Frühe Hochkulturen | ✅ ausgearbeitet (8 Themen inkl. Weltblick Indus/China und Israel) |
| Antike | ✅ ausgearbeitet (12 Themen, Griechenland und Rom, Limes in BW) |
| Mittelalter | ✅ ausgearbeitet (14 Themen, u. a. Reichenau, Burgen der Alb, Reichsstädte, Weltblick) |
| Frühe Neuzeit | ✅ ausgearbeitet (10 Themen, u. a. Bauernkrieg in Oberschwaben, Ludwigsburg/Karlsruhe, Schiller und Schubart, Sklavenhandel, USA) |
| 19. Jahrhundert | ✅ ausgearbeitet (10 Themen, u. a. Entstehung von Baden und Württemberg, Revolution 1848/49 in Baden, Benz/Daimler/Bosch, Kolonialismus und Völkermord an Herero und Nama) |
| Erster Weltkrieg und Weimarer Republik | ✅ ausgearbeitet (8 Themen, u. a. Karlsruhe 1916, Lenins Zug über Gottmadingen, Ebert aus Heidelberg, Erzberger aus Buttenhausen, Weißenhofsiedlung, Wahlanalyse 1928–1932) |
| Nationalsozialismus und Zweiter Weltkrieg | ✅ ausgearbeitet (7 Themen, u. a. KZ Heuberg und Oberer Kuhberg, Synagogen in Laupheim, Buttenhausen, Haigerloch, Hechingen, Grafeneck, Gurs, Elser, Scholl, Stauffenberg/Lautlingen, Vichy in Sigmaringen; keine grausamen Bilder) |
| Geteilte Welt 1945–1990 | ✅ ausgearbeitet (11 Themen, u. a. Zonen im Südwesten, Byrnes-Rede Stuttgart, Gründung Baden-Württembergs mit Hohenzollern, Gastarbeiter auf der Zollernalb, Mutlangen, de Gaulle in Ludwigsburg, Wyhl, Stammheim) |
| Gegenwart seit 1990 | ✅ ausgearbeitet (10 Themen, u. a. Partnerschaft mit Sachsen, Grenzregion Konstanz/Straßburg, NSU-Mord in Heilbronn, LEA Sigmaringen, Corona in Göppingen/Tübingen, Klima im Südwesten, Ukraine (Stand Ende 2026), Wahlalter 16 bei der Landtagswahl 2026) |

## Bilder laden (einmalig und nach jeder neuen Epoche)

Doppelklicke im Finder auf **„Bilder laden.command“**. Alternativ funktioniert auch `python3 tools/bilder_laden.py` im Terminal.
Das Skript lädt alle Bilder aus `data/bilder.js` von Wikimedia Commons in den Ordner `img/`. Urheber und Lizenz trägt es automatisch in `data/bildnachweis.js` ein.
Meldet das Skript „per Suche gefunden, bitte prüfen“, dann einfach kurz ansehen, ob das Bild passt.

Beim ersten Start blockiert macOS das Skript eventuell. Dann mit Rechtsklick → „Öffnen“ starten.

## Neue Themen ergänzen

Jedes ausgearbeitete Thema ist ein Objekt `GB.themen['id'] = {...}` in einer Datei `data/themen-<epoche>.js`. Die ID muss in `data/epochen.js` vorkommen, und die Datei muss bei der Epoche unter `datei:` eingetragen sein. Zusätzliche Übungen stehen in `data/aufgaben-<epoche>.js`.
Neue Bilder kommen nach `data/bilder.js`, danach „Bilder laden“ erneut ausführen.

## Veröffentlichen

Neues Repository **Geschichtsbuch-Digital** bei GitHub (jubitwo) anlegen, alle Dateien hochladen und unter Settings → Pages den Branch `main` aktivieren.
