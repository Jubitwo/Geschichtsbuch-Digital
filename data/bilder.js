/* Bildliste (Wikimedia Commons). Dieses Format bitte beibehalten:
   nach dem Gleichheitszeichen unten folgt reines JSON – das Skript tools/bilder_laden.py liest es.
   datei  = Dateiname auf Commons (ohne „File:“)
   suche  = Ersatz-Suchbegriff, falls die Datei nicht (mehr) existiert */
window.GB = window.GB || {};
GB.bilder =
{
 "erde_blue_marble": {
  "datei": "The Earth seen from Apollo 17.jpg",
  "suche": "Blue Marble Apollo 17 earth",
  "alt": "Die Erde aus dem Weltall fotografiert",
  "titel": "**Die Erde**, fotografiert 1972 von der Besatzung von Apollo 17."
 },
 "ausgrabung": {
  "datei": "Archaeological excavation.jpg",
  "suche": "archaeological excavation stratigraphy trench",
  "alt": "Archäologen bei einer Ausgrabung mit sichtbaren Erdschichten",
  "titel": "**Ausgrabung**: Schicht für Schicht wird die Erde abgetragen und genau dokumentiert."
 },
 "lucy": {
  "datei": "Lucy blackbg.jpg",
  "suche": "Lucy Australopithecus afarensis skeleton cast",
  "alt": "Nachbildung des Skeletts von Lucy vor schwarzem Hintergrund",
  "titel": "**Lucy** (Australopithecus afarensis), ca. 3,2 Millionen Jahre alt, gefunden 1974 in Äthiopien (Abguss)."
 },
 "faustkeil": {
  "datei": "Biface Cintegabelle MHNT PRE 2009.0.201.1 V2.jpg",
  "suche": "Acheulean handaxe biface",
  "alt": "Faustkeil aus Feuerstein",
  "titel": "**Faustkeil**: das „Taschenmesser“ der Altsteinzeit, über eine Million Jahre lang hergestellt."
 },
 "mauer_unterkiefer": {
  "datei": "Unterkiefer von Mauer.jpg",
  "suche": "Unterkiefer von Mauer Homo heidelbergensis",
  "alt": "Der Unterkiefer von Mauer",
  "titel": "**Unterkiefer von Mauer** (bei Heidelberg, Nachbildung), ca. 600.000 Jahre alt – namensgebend für den Homo heidelbergensis."
 },
 "neandertaler": {
  "datei": "Homo sapiens neanderthalensis.jpg",
  "suche": "Neanderthal skull La Chapelle-aux-Saints",
  "alt": "Schädel eines Neandertalers",
  "titel": "**Schädel eines Neandertalers**: flache Stirn, starke Überaugenwülste, großes Gehirn."
 },
 "loewenmensch": {
  "datei": "Löwenmensch1.jpg",
  "suche": "Löwenmensch Hohlenstein-Stadel Ulm",
  "alt": "Figur aus Mammutelfenbein mit Löwenkopf und Menschenkörper",
  "titel": "**Der Löwenmensch** aus dem Hohlenstein-Stadel (Lonetal), Mammutelfenbein, ca. 40.000 Jahre alt, Museum Ulm."
 },
 "venus_hohlefels": {
  "datei": "Venus of Hohle Fels.jpg",
  "suche": "Venus vom Hohle Fels",
  "alt": "Kleine Frauenfigur aus Mammutelfenbein",
  "titel": "**Venus vom Hohle Fels** bei Schelklingen, ca. 40.000 Jahre alt, nur 6 cm groß (urmu Blaubeuren)."
 },
 "floete": {
  "datei": "Flute Geissenkloesterle.jpg",
  "suche": "Geißenklösterle Flöte Schwanenknochen",
  "alt": "Knochenflöte mit Grifflöchern",
  "titel": "**Flöte aus Schwanenknochen** aus dem Geißenklösterle (Schwäbische Alb): eines der ältesten Musikinstrumente der Welt."
 },
 "lascaux": {
  "datei": "Lascaux painting.jpg",
  "suche": "Lascaux cave painting aurochs",
  "alt": "Höhlenmalerei aus Lascaux mit Tieren",
  "titel": "**Höhlenmalerei von Lascaux** (Frankreich), ca. 17.000 Jahre alt.",
  "urheber": "unbekannte Maler der Altsteinzeit (Foto gemeinfrei)"
 },
 "lascaux_pferd": {
  "datei": "Lascaux2.jpg",
  "suche": "Lascaux horse painting",
  "alt": "Gemaltes Pferd in der Höhle von Lascaux",
  "titel": "**Pferd** aus der Höhle von Lascaux.",
  "urheber": "unbekannte Maler der Altsteinzeit (Foto gemeinfrei)"
 },
 "goebekli": {
  "datei": "Göbekli Tepe, Urfa.jpg",
  "suche": "Göbekli Tepe T-shaped pillars",
  "alt": "T-förmige Steinpfeiler in Göbekli Tepe",
  "titel": "**Göbekli Tepe** (Türkei): T-förmige Steinpfeiler, über 11.000 Jahre alt."
 },
 "catal": {
  "datei": "Çatalhöyük, 7400 BC, Konya, Turkey - UNESCO World Heritage Site, 08.jpg",
  "suche": "Çatalhöyük",
  "alt": "Ausgrabung in Çatalhöyük mit eng aneinander gebauten Häusern",
  "titel": "**Çatalhöyük** (Türkei): Häuser dicht an dicht, Eingang über das Dach."
 },
 "pfahlbau": {
  "datei": "Pfahlbauten Unteruhldingen 2.jpg",
  "suche": "Pfahlbaumuseum Unteruhldingen",
  "alt": "Rekonstruierte Pfahlbauhäuser am Bodensee",
  "titel": "**Pfahlbauten in Unteruhldingen** am Bodensee: Nachbauten im Freilichtmuseum auf Grundlage echter Funde."
 },
 "langhaus": {
  "datei": "Bandkeramik Langhaus.jpg",
  "suche": "Langhaus Bandkeramik",
  "alt": "Nachbau eines jungsteinzeitlichen Langhauses",
  "titel": "**Langhaus der Bandkeramik**: Nachbau eines Bauernhauses aus der Zeit um 5000 v. Chr."
 },
 "oetzi_beil": {
  "datei": "Ötzi axe replica.jpg",
  "suche": "Ötzi copper axe replica",
  "alt": "Nachbildung des Kupferbeils von Ötzi",
  "titel": "**Nachbildung von Ötzis Kupferbeil** – ein wertvolles Statussymbol der Kupferzeit."
 },
 "oetzi_fundort": {
  "datei": "Tisenjoch.jpg",
  "suche": "Tisenjoch",
  "alt": "Hochgebirge am Tisenjoch",
  "titel": "**Tisenjoch** in den Ötztaler Alpen: Hier wurde Ötzi 1991 gefunden."
 },
 "nebra": {
  "datei": "Nebra Scheibe.jpg",
  "suche": "Himmelsscheibe von Nebra",
  "alt": "Bronzescheibe mit goldenen Sternen, Sonne und Mondsichel",
  "titel": "**Himmelsscheibe von Nebra**, ca. 3600 Jahre alt, Landesmuseum für Vorgeschichte Halle."
 },
 "stonehenge": {
  "datei": "Stonehenge2007 07 30.jpg",
  "suche": "Stonehenge",
  "alt": "Steinkreis von Stonehenge",
  "titel": "**Stonehenge** (England): gebaut in mehreren Phasen ab etwa 3000 v. Chr."
 },
 "heuneburg": {
  "datei": "Heuneburg Lehmziegelmauer.jpg",
  "suche": "Heuneburg Lehmziegelmauer Freilichtmuseum",
  "alt": "Rekonstruierte weiße Lehmziegelmauer der Heuneburg",
  "titel": "**Heuneburg** an der Donau bei Herbertingen: rekonstruierte Lehmziegelmauer nach griechischem Vorbild."
 },
 "hochdorf": {
  "datei": "Keltenmuseum Hochdorf Kline.jpg",
  "suche": "Keltenmuseum Hochdorf",
  "alt": "Nachbildung der bronzenen Liege aus dem Fürstengrab von Hochdorf",
  "titel": "**Fürstengrab von Hochdorf**: Nachbildung der Bronzeliege, Keltenmuseum Hochdorf/Enz."
 },
 "mikrolithen": {
  "datei": "Microlithes.jpg",
  "suche": "Mesolithic microliths flint",
  "alt": "Winzige Feuersteinspitzen aus der Mittelsteinzeit",
  "titel": "**Mikrolithen**: winzige Feuersteinspitzen der Mittelsteinzeit, oft nur 1–2 cm groß."
 },
 "einbaum": {
  "datei": "Pesse canoe.jpg",
  "suche": "Einbaum Pesse",
  "alt": "Sehr alter Einbaum aus Holz",
  "titel": "**Einbaum von Pesse** (Niederlande), etwa 10.000 Jahre alt – das älteste bekannte Boot der Welt."
 },
 "huenengrab": {
  "datei": "Grosssteingrab Kleinenkneten.jpg",
  "suche": "Großsteingrab",
  "alt": "Großsteingrab aus riesigen Findlingen",
  "titel": "**Großsteingrab** in Norddeutschland: gebaut aus Findlingen, die Gletscher der Eiszeit zurückließen."
 }
}
;
