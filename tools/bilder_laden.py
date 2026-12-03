#!/usr/bin/env python3
"""Lädt alle Bilder aus data/bilder.js von Wikimedia Commons herunter,
speichert sie in img/ und schreibt Urheber + Lizenz nach data/bildnachweis.js.

Aufruf (im Projektordner):  python3 tools/bilder_laden.py
Optionen:  --neu   lädt auch schon vorhandene Bilder erneut
Nur Python-Standardbibliothek, keine Installation nötig.
"""
import json, os, re, sys, time, html, urllib.parse, urllib.request, urllib.error

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = "https://commons.wikimedia.org/w/api.php"
UA = "GeschichtsbuchDigital/1.0 (Schul-Lernseite; Kontakt ueber GitHub jubitwo)"
BREITE = 960  # Standardbreite von Wikimedia (nicht-standardisierte Breiten werden gedrosselt)
LOG = os.path.join(ROOT, "tools", "bilder_log.txt")


def hole(url, versuche=5):
    """Lädt eine URL; wartet bei Drosselung (HTTP 429/503) und versucht es erneut."""
    warte = 5
    for n in range(versuche):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 503) and n < versuche - 1:
                pause = int(e.headers.get("Retry-After") or warte)
                print("   … Wikimedia bremst (HTTP %d), warte %d s" % (e.code, pause))
                time.sleep(pause); warte *= 2
                continue
            raise
    raise RuntimeError("zu viele Versuche")


def get_json(params):
    params = dict(params, format="json", formatversion="2")
    return json.loads(hole(API + "?" + urllib.parse.urlencode(params)))


def info_titel(titel):
    d = get_json({"action": "query", "titles": "File:" + titel, "prop": "imageinfo",
                  "iiprop": "url|extmetadata|mime", "iiurlwidth": BREITE})
    p = d.get("query", {}).get("pages", [{}])[0]
    if p.get("missing") or not p.get("imageinfo"):
        return None
    return p


def info_suche(suche):
    for q in (suche + " filetype:bitmap", suche, suche.split()[0]):
        p = _suche(q)
        if p:
            return p
    return None


def _suche(q):
    d = get_json({"action": "query", "generator": "search", "gsrsearch": q,
                  "gsrnamespace": "6", "gsrlimit": "1", "prop": "imageinfo",
                  "iiprop": "url|extmetadata|mime", "iiurlwidth": BREITE})
    pages = d.get("query", {}).get("pages", [])
    return pages[0] if pages and pages[0].get("imageinfo") else None


def text(meta, key):
    v = (meta.get(key) or {}).get("value", "")
    v = re.sub(r"<[^>]+>", "", v)
    return html.unescape(v).strip()


def urheber(meta, b):
    if b.get("urheber"):
        return b["urheber"]
    a = text(meta, "Artist") or text(meta, "Credit")
    a = re.sub(r",?\s*\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?", "", a).strip(" ,")
    a = re.sub(r"\s+", " ", a)
    a = re.sub(r"(Unknown author|Unknown source|Anonymous)+", "unbekannt", a, flags=re.I)
    a = re.sub(r"(unbekannt\s*)+", "unbekannt ", a).strip()
    if a.lower().startswith("no machine-readable author"):
        a = ""
    if not a or a.lower() in ("own work", "eigenes werk", "unknown", "unbekannt", "eu", "blogspot"):
        return "siehe Dateiseite"
    return a


def main():
    neu = "--neu" in sys.argv
    src = open(os.path.join(ROOT, "data", "bilder.js"), encoding="utf-8").read()
    body = src[src.index("GB.bilder"):]
    bilder = json.loads(body[body.index("{"):body.rindex("}") + 1])
    os.makedirs(os.path.join(ROOT, "img"), exist_ok=True)
    nachweis_pfad = os.path.join(ROOT, "data", "bildnachweis.js")
    credits = {}
    if os.path.exists(nachweis_pfad) and not neu:
        alt = open(nachweis_pfad, encoding="utf-8").read()
        m = re.search(r"GB\.credits\s*=\s*(\{.*\})\s*;", alt, re.S)
        if m:
            credits = json.loads(m.group(1))

    probleme = []
    for key, b in bilder.items():
        if key in credits and os.path.exists(os.path.join(ROOT, credits[key]["lokal"])) and not neu:
            print("✓ vorhanden:", key)
            continue
        try:
            p = info_titel(b["datei"])
            quelle = "Datei"
            if p is None:
                p = info_suche(b["suche"])
                quelle = "SUCHE"
            if p is None:
                probleme.append(key + ": nichts gefunden")
                print("✗", key, "– nichts gefunden")
                continue
            ii = p["imageinfo"][0]
            meta = ii.get("extmetadata", {})
            mime = ii.get("mime", "image/jpeg")
            ext = {"image/png": ".png", "image/gif": ".gif", "image/webp": ".webp"}.get(mime, ".jpg")
            lokal = "img/" + key + ext
            try:
                daten = hole(ii.get("thumburl") or ii["url"])
            except Exception:
                daten = hole(ii["url"])  # Ersatz: Originaldatei
            with open(os.path.join(ROOT, lokal), "wb") as f:
                f.write(daten)
            credits[key] = {
                "lokal": lokal,
                "datei": p["title"].replace("File:", "", 1),
                "seite": ii.get("descriptionurl", ""),
                "urheber": urheber(meta, b),
                "lizenz": text(meta, "LicenseShortName") or "siehe Dateiseite",
                "lizenzUrl": text(meta, "LicenseUrl"),
            }
            hinweis = "  ← per Suche gefunden, bitte prüfen!" if quelle == "SUCHE" else ""
            print("↓", key, "→", credits[key]["datei"], "|", credits[key]["lizenz"], hinweis)
            if quelle == "SUCHE":
                probleme.append(key + ": per Suche ersetzt durch „" + credits[key]["datei"] + "“ – bitte Bild prüfen")
            time.sleep(2)
        except Exception as e:  # Netzwerkfehler etc.
            probleme.append(key + ": " + repr(e))
            print("✗", key, repr(e))

    with open(nachweis_pfad, "w", encoding="utf-8") as f:
        f.write("/* Automatisch erzeugt von tools/bilder_laden.py – nicht von Hand bearbeiten. */\n")
        f.write("window.GB = window.GB || {};\nGB.credits = ")
        f.write(json.dumps(credits, ensure_ascii=False, indent=1))
        f.write(";\n")
    print("\nFertig:", len(credits), "Bilder mit Nachweis gespeichert.")
    with open(LOG, "w", encoding="utf-8") as f:
        f.write(time.strftime("%Y-%m-%d %H:%M") + "  geladen: %d von %d\n" % (len(credits), len(bilder)))
        f.write("\n".join(probleme) + "\n")
    if probleme:
        print("\nBitte prüfen (steht auch in tools/bilder_log.txt):")
        for p in probleme:
            print(" -", p)


if __name__ == "__main__":
    main()
