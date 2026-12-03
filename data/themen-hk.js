/* Epoche 2: Frühe Hochkulturen – Teil 1 (Merkmale, Mesopotamien) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var KZM = {titel:'Kinderzeitmaschine – Antike/Alte Kulturen', url:'https://www.kinderzeitmaschine.de'};
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['hk-merkmale'] = {
  mira:'Neue Epoche, neues Tempo! Jetzt rechnen wir nicht mehr in Jahrtausenden, sondern in <b>Jahrhunderten</b>. Und zum ersten Mal können wir lesen, was Menschen selbst aufgeschrieben haben. Aber zuerst: Was macht eigentlich eine „Hochkultur“ aus?',
  bilder:['nil_satellit'],
  text:[
    '## Vom Dorf zum Staat',
    'Etwa ab **3500 v. Chr.** entstanden in einigen Gegenden der Welt Gesellschaften, die ganz anders organisiert waren als die Bauerndörfer der Jungsteinzeit. Es gab große **Städte** mit Tausenden Einwohnern, mächtige **Herrscher**, **Beamte**, **Priester** und eine **Schrift**. Solche Gesellschaften nennt man **Hochkulturen** oder **frühe Zivilisationen**.',
    'Die ersten entstanden an **großen Flüssen**: an **Euphrat und Tigris** in Mesopotamien (heute Irak), am **Nil** in Ägypten, am **Indus** (heute Pakistan) und am **Gelben Fluss** (Huang He) in China. Man nennt sie deshalb auch **Flusskulturen**.',
    '## Warum an Flüssen?',
    'Flüsse brachten **Wasser** in trockene Gebiete und fruchtbaren **Schlamm** auf die Felder. Die Ernten waren groß – aber nur, wenn viele Menschen zusammenarbeiteten: **Kanäle** und **Dämme** mussten gebaut, Wasser gerecht verteilt, Vorräte für schlechte Jahre angelegt werden. Dafür brauchte man **Planung, Leitung und Regeln**. So entstanden Herrschaft, Verwaltung und schließlich der **Staat**.',
    'Weil die Bauern mehr ernteten, als sie selbst brauchten, mussten nicht mehr alle Menschen Bauern sein. Es entwickelte sich **Arbeitsteilung**: Handwerker, Händler, Schreiber, Soldaten und Priester lebten von den **Abgaben** der Bauern.',
    '## Die Merkmale einer Hochkultur',
    'Historiker nennen meist diese Merkmale: **Städte** mit großen Bauwerken (Tempel, Paläste); ein **Herrscher** und ein **Staat** mit Beamten; **Schrift** und Verwaltung; **Arbeitsteilung** und spezialisierte Berufe; eine **Gesellschaft mit Schichten** (oben und unten); eine **Religion** mit Priestern und Tempeln; **Gesetze**; **Wissen** über Rechnen, Kalender und Sternenkunde; **Handel** über weite Strecken.',
    '## Ein Wort mit Haken',
    'Der Begriff „Hochkultur“ klingt so, als wären andere Kulturen „niedriger“ oder weniger wert. Das stimmt nicht: Auch Jäger und Sammler oder die Kelten hatten reiche Kulturen, nur anders organisiert. Viele Forschende sprechen deshalb heute lieber von **„frühen Staaten“** oder **„frühen Zivilisationen“**. In Schulbüchern ist „Hochkultur“ aber noch verbreitet.'
  ],
  einfach:[
    'Ab etwa 3500 v. Chr. entstanden die ersten **großen Städte** und **Staaten**. Man nennt sie **Hochkulturen**.',
    'Die ersten Hochkulturen lagen an **großen Flüssen**: am Nil in Ägypten, an Euphrat und Tigris, am Indus und am Gelben Fluss in China.',
    'Die Flüsse brachten Wasser und fruchtbaren Schlamm. Aber man musste **Kanäle** bauen. Dafür brauchte man Planung und einen **Anführer**.',
    'Die Bauern ernteten mehr, als sie brauchten. So konnten andere Menschen andere Berufe haben: **Handwerker, Händler, Schreiber, Priester**.',
    'Merkmale einer Hochkultur: **Städte, Herrscher, Schrift, Beamte, Religion mit Tempeln, Gesetze, Arbeitsteilung**.'
  ],
  vertiefung:[
    {titel:'Huhn oder Ei? Wie Staaten entstanden', text:[
      'Lange glaubte man: Weil Bewässerung so kompliziert war, mussten starke Herrscher entstehen. Heute weiß man, dass es auch umgekehrt sein konnte: Manche Herrscher und Städte gab es schon, **bevor** große Kanäle gebaut wurden.',
      'Wahrscheinlich wirkten viele Gründe zusammen: Bevölkerungswachstum, Handel, Kriege, Religion und Bewässerung. Geschichte hat selten nur eine Ursache.'
    ]}
  ],
  wusstest:[
    'Mesopotamien und Ägypten liegen etwa **1500 Kilometer** auseinander – trotzdem trieben sie schon früh Handel miteinander.',
    'Das Wort **„Zivilisation“** kommt vom lateinischen *civis*, „Bürger“ – es hat mit Städten zu tun.',
    'Als in Mesopotamien die Schrift erfunden wurde, lebten am Bodensee noch Pfahlbauern ohne Schrift.'
  ],
  welt:{titel:'Gleichzeitig, aber nicht gleich', text:'Hochkulturen entstanden nicht überall zur selben Zeit. In Mesopotamien und Ägypten um 3500–3000 v. Chr., am Indus um 2600 v. Chr., in China um 1600 v. Chr., in Mittel- und Südamerika noch später (z. B. die Olmeken ab etwa 1200 v. Chr.). Zur gleichen Zeit lebten in Mitteleuropa Bauern der Jungstein- und Bronzezeit.'},
  quelle:{
    titel:'Eine Verwaltungsliste aus Uruk',
    einleitung:'Viele der ältesten Schrifttafeln aus Uruk (um 3200 v. Chr.) sind keine Geschichten oder Gebete, sondern **Listen**. Eine typische Tafel verzeichnet zum Beispiel: so und so viele Krüge Bier und Brote – ausgegeben an Arbeiter des Tempels – darunter der Name des verantwortlichen Beamten.',
    fragen:['Wozu brauchte man diese Listen? Stelle Vermutungen an.', 'Was sagt es über die Gesellschaft aus, dass Arbeiter Bier und Brot vom Tempel bekamen?', 'Welche Merkmale einer Hochkultur kannst du an diesem einen Fund erkennen?'],
    hilfe:'Listen dienten zur Kontrolle von Vorräten, Abgaben und Ausgaben (Verwaltung). Arbeiter wurden mit Naturalien „bezahlt“ → Arbeitsteilung; der Tempel ist ein reicher, mächtiger Großbetrieb. Merkmale: Schrift, Verwaltung/Beamte, Arbeitsteilung, Religion/Tempel, Schichten (wer verteilt, wer empfängt).'
  },
  glossar:[
    ['Hochkultur','Frühe Gesellschaft mit Städten, Staat, Schrift, Arbeitsteilung und Religion mit Tempeln (auch: frühe Zivilisation).'],
    ['Flusskultur','Hochkultur, die an einem großen Fluss entstand.'],
    ['Bewässerung','Künstliche Versorgung von Feldern mit Wasser durch Kanäle.'],
    ['Abgaben','Teil der Ernte oder Arbeit, den Menschen an Herrscher oder Tempel abgeben mussten.'],
    ['Staat','Gebiet mit Bewohnern, die einer gemeinsamen Herrschaft und Ordnung unterstehen.']
  ],
  merksatz:'Ab etwa 3500 v. Chr. entstanden an großen Flüssen die ersten Hochkulturen. Die gemeinsame Arbeit an der Bewässerung förderte Planung und Herrschaft. Typische Merkmale sind: Städte, Herrscher und Staat, Schrift und Verwaltung, Arbeitsteilung, Gesellschaftsschichten, Religion mit Tempeln und Gesetze.',
  quiz:[
    {f:'Wo entstanden die ersten Hochkulturen?', a:['in den Alpen','an großen Flüssen','an der Ostsee','in Wäldern'], r:1, e:'Nil, Euphrat und Tigris, Indus, Gelber Fluss.'},
    {f:'Warum förderte Bewässerung die Entstehung von Herrschaft?', a:['Weil Wasser teuer war','Weil man Planung und Leitung für Kanäle brauchte','Weil Könige Fische fingen','Weil Flüsse Grenzen waren'], r:1, e:'Viele Menschen mussten zusammenarbeiten und Wasser gerecht verteilen.'},
    {f:'Was ist KEIN typisches Merkmal einer Hochkultur?', a:['Schrift','Städte','Leben als Nomaden ohne festen Wohnsitz','Arbeitsteilung'], r:2, e:'Hochkulturen waren sesshafte Gesellschaften mit Städten.'},
    {f:'Warum sprechen Forschende heute oft lieber von „frühen Zivilisationen“?', a:['Weil das kürzer ist','Weil „Hochkultur“ andere Kulturen abwertet','Weil es diese Kulturen nicht gab','Weil die Römer es so nannten'], r:1, e:'Andere Kulturen waren nicht „niedriger“, nur anders organisiert.'}
  ],
  sortieren:{items:[
    {t:'Erste Bauern im Fruchtbaren Halbmond', j:-9500, jt:'ab ca. 9500 v. Chr.'},
    {t:'Erste große Städte in Mesopotamien', j:-3500, jt:'ca. 3500 v. Chr.'},
    {t:'Blüte der Indus-Kultur', j:-2600, jt:'ab ca. 2600 v. Chr.'},
    {t:'Erste Staaten am Gelben Fluss (China)', j:-1600, jt:'ca. 1600 v. Chr.'},
    {t:'Olmeken in Mittelamerika', j:-1200, jt:'ab ca. 1200 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die ersten Hochkulturen entstanden an großen {Flüssen}. Für die {Bewässerung} mussten viele Menschen zusammenarbeiten. Weil die Bauern mehr ernteten, entstand {Arbeitsteilung}. Handwerker und Priester lebten von den {Abgaben} der Bauern. Ein wichtiges Merkmal einer Hochkultur ist die {Schrift}.', extra:['Bergen','Jagd','Steuern']},
    {typ:'zuordnen', titel:'Welcher Fluss?', anweisung:'Ordne die Hochkultur ihrem Fluss zu.', paare:[['Ägypten','Nil'],['Mesopotamien','Euphrat und Tigris'],['Indus-Kultur','Indus'],['frühes China','Gelber Fluss (Huang He)']]},
    {typ:'kategorien', titel:'Dorf der Jungsteinzeit oder Hochkultur?', anweisung:'Ordne zu.', kategorien:['Dorf der Jungsteinzeit','Hochkultur'], items:[['fast alle Menschen sind Bauern',0],['Schreiber führen Listen',1],['ein König mit Beamten',1],['einige Dutzend bis Hundert Bewohner',0],['große Tempel und Paläste',1],['Wissen wird nur mündlich weitergegeben',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Alle Hochkulturen der Welt entstanden zur gleichen Zeit.', false, 'Zwischen Mesopotamien und Mittelamerika liegen über 2000 Jahre.'],
      ['Arbeitsteilung war nur möglich, weil die Bauern Überschüsse erzeugten.', true, ''],
      ['Kulturen ohne Schrift waren weniger wert.', false, 'Sie waren anders organisiert, nicht weniger wert.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Mindmap „Merkmale einer Hochkultur“ mit mindestens sechs Ästen.'],
  heftLoesung:'Städte/Bauwerke, Herrscher/Staat, Beamte/Verwaltung, Schrift, Arbeitsteilung, Schichten, Religion/Tempel/Priester, Gesetze, Wissenschaft/Kalender, Handel.',
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Die Flusskulturen auf der Karte', auftrag:'Zeichne eine Karte (oder nutze eine Umrisskarte von Afrika und Asien). Trage die vier Flüsse und die vier frühen Hochkulturen mit Zeitangaben ein.', kriterien:['Nil, Euphrat/Tigris, Indus, Gelber Fluss','Namen der Kulturen','Zeitangaben','Legende und Überschrift']},
    {typ:'schreiben', stufe:2, titel:'Vom Dorf zur Stadt – ein Erklärvideo planen', auftrag:'Plane ein 1-Minuten-Erklärvideo (Storyboard mit 6 Bildern und Sprechtext): „Wie aus Bauerndörfern Hochkulturen wurden“.', kriterien:['logische Reihenfolge: Fluss → Bewässerung → Planung/Herrschaft → Überschuss → Arbeitsteilung → Stadt/Schrift','pro Bild eine Skizze und 1–2 Sätze','mind. fünf Fachbegriffe']},
    {typ:'textarbeit', stufe:3, titel:'Ist „Hochkultur“ ein guter Begriff?', auftrag:'Lies die beiden Meinungen und schreibe eine eigene Stellungnahme (ca. 120 Wörter).', text:[
      '**Meinung 1:** „Der Begriff ist praktisch. Jeder weiß sofort, dass es um Gesellschaften mit Städten, Schrift und Staat geht. Man muss ihn ja nicht als Wertung verstehen.“',
      '**Meinung 2:** „‚Hoch‘ bedeutet immer, dass andere ‚niedrig‘ sind. Damit werden Jäger, Sammler oder schriftlose Völker abgewertet. Besser ist ein neutraler Begriff wie ‚früher Staat‘.“'
    ], herkunft:'Für diese Lernseite formuliert.', schritte:['Fasse beide Meinungen in je einem Satz zusammen.', 'Finde je ein weiteres Argument für beide Seiten.', 'Schreibe deine begründete Meinung.']}
  ],
  lehrer:'Einführungsstunde der Epoche; Begriffsreflexion „Hochkultur“ fördert Sprach- und Urteilskompetenz. Schrift-Zeitenwende vorher wiederholen.',
  quellen:[
    {titel:'Bundeszentrale für politische Bildung', url:'https://www.bpb.de'},
    PW('Mesopotamien'),
    {titel:'Hermann Parzinger: Die Kinder des Prometheus. München: C. H. Beck 2014 (Kapitel zu den ersten Städten)'},
    {titel:'Hans J. Nissen: Geschichte Alt-Vorderasiens. München: Oldenbourg, 2. Aufl. 2012'}
  ]
};

GB.themen['hk-mesopotamien'] = {
  mira:'Willkommen im Land zwischen den Strömen! Hier wurde die <b>Schrift</b> erfunden, hier stand eine der ersten Großstädte der Welt, und hier ließ ein König seine <b>Gesetze</b> in Stein meißeln, damit alle sie sehen konnten.',
  bilder:['hammurapi','keilschrift','zikkurat'],
  text:[
    '## Das Land zwischen den Strömen',
    '**Mesopotamien** ist griechisch und bedeutet **„Land zwischen den Strömen“** – gemeint sind **Euphrat und Tigris**. Das Gebiet liegt größtenteils im heutigen **Irak**. Im Süden, nahe dem Persischen Golf, lebten die **Sumerer**. Sie bauten ab etwa **3500 v. Chr.** die ersten großen Städte der Welt.',
    '## Uruk – eine der ersten Großstädte',
    'Die bedeutendste Stadt war **Uruk**. Um 2900 v. Chr. lebten dort vermutlich **mehrere zehntausend Menschen** hinter einer fast zehn Kilometer langen Stadtmauer. Im Zentrum standen riesige **Tempel**. Der Tempel war nicht nur ein Ort für Götter, sondern auch ein **Großbetrieb**: Er besaß Felder und Herden, beschäftigte Handwerker und verteilte Vorräte. Von einem König von Uruk namens **Gilgamesch** erzählt eine der ältesten Dichtungen der Welt, das **Gilgamesch-Epos**.',
    'Typisch für die Städte Mesopotamiens sind die **Zikkurats**: hohe Stufentürme aus Lehmziegeln, auf deren Spitze ein Tempel stand. Die Zikkurat von **Ur** wurde um 2100 v. Chr. gebaut; ihr Unterbau steht noch heute.',
    '## Die Erfindung der Schrift',
    'Um **3300 v. Chr.** begannen Verwalter in Uruk, Zeichen in feuchte **Tontafeln** zu drücken, um Vorräte, Abgaben und Arbeitsleistungen festzuhalten. Zuerst waren es **Bildzeichen** (ein Kopf für „Rind“, eine Ähre für „Gerste“) und Zahlzeichen. Mit der Zeit wurden die Zeichen vereinfacht. Man drückte sie mit einem angeschnittenen **Schilfrohr** in den Ton, wodurch keilförmige Striche entstanden: die **Keilschrift**. Sie konnte bald nicht nur Dinge, sondern auch **Laute und Silben** wiedergeben und wurde über **3000 Jahre** lang für viele Sprachen verwendet.',
    'Schreiben lernten nur wenige. In den **„Tafelhäusern“** (Schreiberschulen) übten Jungen jahrelang Hunderte Zeichen. **Schreiber** waren hoch angesehen – sie arbeiteten für Tempel, Paläste und Kaufleute.',
    '## Erfindungen aus Mesopotamien',
    'Aus Mesopotamien stammen viele Dinge, die wir bis heute nutzen. Die Sumerer rechneten mit einem System, das auf der Zahl **60** aufbaut. Daher hat eine Stunde **60 Minuten** und ein Kreis **360 Grad**. Früh nutzte man hier das **Rad**, die **Töpferscheibe** und den **Pflug**.',
    '## Hammurapi und seine Gesetze',
    'Um 2300 v. Chr. schuf **Sargon von Akkad** das erste Großreich der Region. Später wurde **Babylon** zur wichtigsten Stadt. König **Hammurapi** (regierte ca. 1792–1750 v. Chr.) ließ eine Sammlung von **282 Rechtssätzen** auf eine über zwei Meter hohe Steinsäule (Stele) schreiben: den **Codex Hammurapi**. Er sollte zeigen, dass der König für **Gerechtigkeit** sorgt. Viele Strafen folgten dem Grundsatz **„Auge um Auge, Zahn um Zahn“**. Aber nicht alle Menschen waren gleich: Wer einen Adligen verletzte, wurde härter bestraft, als wer einem Sklaven Schaden zufügte. Die Stele steht heute im **Louvre** in Paris.',
    '539 v. Chr. eroberte der Perserkönig **Kyros II.** Babylon. Die Reiche Mesopotamiens gingen im Perserreich auf.'
  ],
  einfach:[
    '**Mesopotamien** heißt „Land zwischen den Strömen“. Gemeint sind die Flüsse **Euphrat und Tigris**. Heute liegt dort der **Irak**.',
    'Die **Sumerer** bauten dort die ersten großen Städte. Die wichtigste hieß **Uruk**.',
    'Im Zentrum der Städte standen **Tempel**. Manche standen auf hohen Stufentürmen, den **Zikkurats**.',
    'Um 3300 v. Chr. erfanden die Menschen dort die **Schrift**. Sie drückten Zeichen in **Ton**. Daraus wurde die **Keilschrift**.',
    'Von ihnen haben wir die **60 Minuten** einer Stunde.',
    'König **Hammurapi** ließ Gesetze auf eine Steinsäule schreiben. Viele Strafen hießen „**Auge um Auge**“. Aber Reiche wurden besser behandelt als Arme.'
  ],
  vertiefung:[
    {titel:'Wie liest man Keilschrift?', text:[
      'Keilschrift wurde erst im **19. Jahrhundert** wieder entziffert. Wichtig war eine dreisprachige Felsinschrift in **Behistun** (Iran), die der Perserkönig Dareios anfertigen ließ.',
      'Heute gibt es Hunderttausende Keilschrifttafeln in Museen. Viele sind noch gar nicht gelesen – Forschende setzen inzwischen sogar **Computerprogramme** ein, um sie schneller zu entziffern.'
    ]},
    {titel:'Das Ischtar-Tor in Berlin', text:[
      'König **Nebukadnezar II.** ließ um 575 v. Chr. in Babylon ein prächtiges Stadttor aus blau glasierten Ziegeln mit Löwen und Drachen bauen: das **Ischtar-Tor**. Deutsche Archäologen gruben es Anfang des 20. Jahrhunderts aus. Rekonstruiert aus den Originalziegeln steht es heute im **Pergamonmuseum in Berlin**.'
    ]}
  ],
  wusstest:[
    'Das Gilgamesch-Epos erzählt von einer **großen Flut** – ganz ähnlich der späteren Geschichte von der Arche Noah.',
    'Schüler in Mesopotamien klagten auf Tontafeln über **strenge Lehrer** – manche dieser Texte gibt es noch.',
    'Gebrannte Tontafeln sind extrem haltbar. Manche Archive blieben erhalten, **weil** die Paläste abbrannten und die Tafeln dabei hart wurden.'
  ],
  quelle:{
    titel:'Aus dem Codex Hammurapi',
    bild:'hammurapi',
    text:'§ 196: Wenn ein Bürger das Auge eines anderen Bürgers zerstört, soll man sein Auge zerstören.<br>§ 198: Wenn er das Auge eines Untergebenen zerstört, soll er eine Mine Silber zahlen.<br>§ 199: Wenn er das Auge des Sklaven eines Bürgers zerstört, soll er die Hälfte seines Kaufpreises zahlen.<br>§ 229/230: Wenn ein Baumeister ein Haus baut, es nicht fest macht und das Haus einstürzt und den Eigentümer tötet, soll der Baumeister getötet werden. Tötet es den Sohn des Eigentümers, soll man den Sohn des Baumeisters töten.',
    herkunft:'Codex Hammurapi, um 1750 v. Chr., Stele aus Basalt, Louvre (Paris); gekürzte und vereinfachte Übersetzung für diese Lernseite.',
    fragen:['Vergleiche die Paragrafen 196, 198 und 199: Was fällt dir auf?', 'Erkläre den Grundsatz „Auge um Auge“ am Beispiel.', 'Wie würde § 230 heute beurteilt? Begründe.', 'Warum ließ Hammurapi die Gesetze öffentlich auf eine Stele schreiben?'],
    hilfe:'Strafe hängt vom Stand des Opfers ab: Bürger = gleiche Strafe (Talion), Untergebener = Geldbuße, Sklave = halber Kaufpreis an den Besitzer → Ungleichheit. „Auge um Auge“: Strafe entspricht dem Schaden. § 230 bestraft einen Unschuldigen (den Sohn) – heute gilt: Nur der Täter wird bestraft (Schuldprinzip). Öffentliche Stele: Gesetze für alle sichtbar, Rechtssicherheit, aber auch Werbung für den König als gerechten Herrscher.'
  },
  glossar:[
    ['Mesopotamien','„Land zwischen den Strömen“ Euphrat und Tigris, heute vor allem Irak.'],
    ['Sumerer','Volk im Süden Mesopotamiens, das die ersten Städte und die Keilschrift schuf.'],
    ['Keilschrift','Schrift aus keilförmigen Zeichen, mit einem Schilfrohr in Ton gedrückt.'],
    ['Zikkurat','Stufenturm aus Lehmziegeln mit einem Tempel auf der Spitze.'],
    ['Codex Hammurapi','Gesetzessammlung König Hammurapis von Babylon (um 1750 v. Chr.) auf einer Steinstele.']
  ],
  merksatz:'In Mesopotamien zwischen Euphrat und Tigris bauten die Sumerer ab etwa 3500 v. Chr. die ersten Städte wie Uruk. Um 3300 v. Chr. erfanden sie für die Verwaltung die Schrift, aus der die Keilschrift wurde. König Hammurapi von Babylon ließ um 1750 v. Chr. eine der ältesten Gesetzessammlungen öffentlich aufstellen.',
  quiz:[
    {f:'Was bedeutet „Mesopotamien“?', a:['Land der Pyramiden','Land zwischen den Strömen','Land der Könige','Land im Osten'], r:1, e:'Gemeint sind Euphrat und Tigris.'},
    {f:'Wozu wurde die Schrift zuerst vor allem genutzt?', a:['für Liebesbriefe','für Verwaltung: Vorräte und Abgaben','für Romane','für Zeitungen'], r:1, e:'Die ältesten Tafeln sind meist Listen.'},
    {f:'Was haben wir von den Sumerern übernommen?', a:['die 60 Minuten einer Stunde','das Alphabet','das Papier','die Null'], r:0, e:'Ihr Zahlensystem baute auf der 60 auf.'},
    {f:'Was gilt für die Gesetze Hammurapis?', a:['Alle Menschen wurden gleich behandelt.','Strafen hingen vom Stand des Opfers ab.','Es gab keine Todesstrafe.','Sie galten nur für Sklaven.'], r:1, e:'Ein Bürger war mehr wert als ein Sklave.'},
    {f:'Wer eroberte 539 v. Chr. Babylon?', a:['Alexander der Große','die Römer','der Perserkönig Kyros II.','die Ägypter'], r:2, e:'Danach gehörte Mesopotamien zum Perserreich.'}
  ],
  sortieren:{items:[
    {t:'Uruk wird Großstadt', j:-3500, jt:'ca. 3500 v. Chr.'},
    {t:'Erste Schriftzeichen in Uruk', j:-3300, jt:'ca. 3300 v. Chr.'},
    {t:'Sargon von Akkad gründet das erste Großreich', j:-2300, jt:'ca. 2300 v. Chr.'},
    {t:'Bau der Zikkurat von Ur', j:-2100, jt:'ca. 2100 v. Chr.'},
    {t:'Codex Hammurapi', j:-1754, jt:'um 1750 v. Chr.'},
    {t:'Perser erobern Babylon', j:-539, jt:'539 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Mesopotamien liegt zwischen den Flüssen Euphrat und {Tigris}. Im Süden lebten die {Sumerer}. Ihre bedeutendste Stadt war {Uruk}. Für die Verwaltung erfanden sie die {Schrift}. Zeichen wurden mit einem Schilfrohr in {Ton} gedrückt. König {Hammurapi} ließ Gesetze auf eine Stele schreiben.', extra:['Nil','Papyrus','Ägypter','Kyros']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Zikkurat','Stufenturm mit Tempel'],['Keilschrift','Zeichen in Ton gedrückt'],['Gilgamesch','sagenhafter König von Uruk'],['Stele','beschriftete Steinsäule'],['Tafelhaus','Schreiberschule']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Keilschrift wurde nur für eine einzige Sprache benutzt.', false, 'Sie wurde für viele Sprachen verwendet, z. B. Sumerisch, Akkadisch.'],
      ['Tempel waren auch Wirtschaftsbetriebe mit Feldern und Herden.', true, ''],
      ['Im Codex Hammurapi wurden Sklaven und Bürger gleich behandelt.', false, 'Strafen hingen vom Stand ab.'],
      ['Das Ischtar-Tor aus Babylon kann man heute in Berlin sehen.', true, 'Im Pergamonmuseum.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erkläre in drei Sätzen, wie aus Bildzeichen die Keilschrift wurde.'],
  heftLoesung:'Zuerst einfache Bildzeichen für Waren und Zahlen; dann vereinfacht, mit dem Schilfrohr in Ton gedrückt → keilförmig; später auch Zeichen für Laute/Silben.',
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Schreiben wie ein Sumerer', auftrag:'Forme aus Knete oder Salzteig eine kleine Tafel. Drücke mit einem angeschnittenen Strohhalm, Eisstiel oder Zahnstocher Keilzeichen hinein: deinen Namen (erfinde Zeichen) oder eine Liste deiner Vorräte. Fotografiere oder zeichne das Ergebnis und erkläre deine Zeichen.', kriterien:['mind. fünf eigene Zeichen','Legende: Was bedeutet welches Zeichen?','kurze Erklärung, warum man in Ton schrieb']},
    {typ:'steckbrief', stufe:2, titel:'König Hammurapi', auftrag:'Erstelle einen Steckbrief zu Hammurapi.', vorlageTitel:'Steckbrief: Hammurapi', felder:['Regierungszeit','Reich und Hauptstadt','Bekannt für','Wo ist sein Gesetz heute?','Beispiel für ein Gesetz','Was wir heute anders sehen'], links:[KLEX('Hammurabi'), PW('Hammurapi')]},
    {typ:'schreiben', stufe:3, titel:'Gerichtsverhandlung in Babylon', auftrag:'Ein Haus ist eingestürzt; der Sohn des Eigentümers ist gestorben. Schreibe eine kurze Gerichtsszene (Richter, Kläger, Baumeister), in der nach dem Codex Hammurapi entschieden wird. Schreibe danach, wie ein heutiges deutsches Gericht entscheiden würde und warum.', kriterien:['Szene mit drei Rollen','Urteil nach § 230','Vergleich mit heute (Schuld nur beim Täter, keine Todesstrafe – Art. 102 Grundgesetz)','eigene Bewertung']}
  ],
  lehrer:'Zentrales Thema. Die Quellenarbeit zum Codex ist gut für Doppelstunde geeignet (Vergleich mit Grundgesetz Art. 1, 3, 102).',
  quellen:[
    {titel:'Louvre: Code de Hammurabi', url:'https://collections.louvre.fr', info:'Suche „Hammurabi“'},
    {titel:'Staatliche Museen zu Berlin – Vorderasiatisches Museum', url:'https://www.smb.museum'},
    {titel:'Gilgamesch-Epos, übersetzt von Stefan M. Maul. München: C. H. Beck 2005'},
    {titel:'Rykle Borger: Der Codex Hammurapi. In: Texte aus der Umwelt des Alten Testaments (TUAT), Bd. I. Gütersloh 1982'},
    PW('Mesopotamien')
  ]
};
})();
