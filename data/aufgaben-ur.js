/* Epoche 1: zusätzliche digitale Übungen (Teil A), Blatt-Aufgaben (Teil B) und „Wusstest du?“-Kästen.
   Wird nach themen-ur.js geladen und ergänzt die Themen. */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var KZM = {titel:'Kinderzeitmaschine – Steinzeit', url:'https://www.kinderzeitmaschine.de', info:'Epoche „Steinzeit“ wählen'};
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };
function ergaenze(id, x){ var t = GB.themen[id]; if (!t) return; for (var k in x) t[k] = x[k]; }

ergaenze('ur-forschung', {
  wusstest:[
    'Archäologen arbeiten oft mit **Kelle, Pinsel und Zahnarztbesteck** – große Bagger kommen nur beim Abtragen der obersten Erdschicht zum Einsatz.',
    'Jährlich werden in Baden-Württemberg **Hunderte** archäologische Fundstellen entdeckt, oft bei Bauarbeiten.',
    'Selbst **Müll** ist für Archäologen ein Schatz: Abfallgruben verraten, was Menschen gegessen und benutzt haben.'
  ],
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Zeit ohne Schrift heißt {Vorgeschichte}. Wir kennen sie nur aus {Funden}. Die Wissenschaft, die sie ausgräbt, heißt {Archäologie}. In der Erde gilt: Unten ist meist {älter}. Mit den Jahresringen von Bäumen arbeitet die {Dendrochronologie}. Die Vorgeschichte teilt man in Stein-, Bronze- und {Eisenzeit} ein.', extra:['jünger','Zeitungen','Goldzeit','Biologie']},
    {typ:'kategorien', titel:'Quelle oder Darstellung?', anweisung:'Entscheide für jedes Beispiel.', kategorien:['Quelle','Darstellung'], items:[['Faustkeil aus einer Höhle',0],['Schulbuchtext über die Steinzeit',1],['Höhlenmalerei von Lascaux',0],['Nachgebautes Pfahlbauhaus im Museum',1],['Knochen eines Mammuts',0],['Dokumentarfilm über Ötzi',1]]},
    {typ:'zuordnen', anweisung:'Welche Methode passt?', paare:[['Alter von Holzkohle bis 50.000 Jahre','C14-Methode'],['Baujahr eines Pfahlhauses','Dendrochronologie'],['Was ist älter: Schicht A oder B?','Stratigrafie'],['Einteilung nach dem Werkstoff','Dreiperiodensystem']]}
  ],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Beruf Archäologin/Archäologe', auftrag:'Fülle den Steckbrief mit Hilfe des Textes aus.', vorlageTitel:'Berufs-Steckbrief', felder:['Was erforscht man?','Wichtige Werkzeuge','Wichtige Methoden','Warum ist der Fundort wichtig?','Was mich an dem Beruf reizt']},
    {typ:'textarbeit', stufe:2, titel:'Ein Fund im Garten', auftrag:'Lies den Text. Bearbeite die Arbeitsschritte auf einem eigenen Blatt.', text:[
      'Beim Anlegen eines Gartenteichs in einem Dorf auf der Schwäbischen Alb stößt Familie K. in etwa einem Meter Tiefe auf dunkle Erde, Holzkohle und einige scharfkantige Steine. Der Sohn will die Steine sofort in der Schule zeigen. Der Vater ruft stattdessen bei der Gemeinde an.',
      'Zwei Tage später kommt eine Archäologin des Landesamtes. Sie erklärt: Die dunkle Verfärbung ist eine alte Feuerstelle, die Steine sind Abschläge aus Feuerstein. Mit einer Probe der Holzkohle lässt sich das Alter bestimmen. Die Familie darf den Teich bauen – aber erst, nachdem die Stelle dokumentiert wurde.'
    ], herkunft:'Erzähltext, für diese Lernseite geschrieben.', schritte:['Fasse den Text in vier Sätzen zusammen.', 'Warum war es richtig, die Gemeinde anzurufen? Begründe mit dem Text zu diesem Thema.', 'Mit welcher Methode wird die Holzkohle datiert? Erkläre sie kurz.', 'Was hätte die Forschung verloren, wenn der Sohn die Steine einfach mitgenommen hätte?'], erwartung:'Meldepflicht nach Denkmalschutzgesetz; C14-Methode; ohne Fundort/Schicht kein Zusammenhang, keine Datierung, Wissen geht verloren.'},
    {typ:'recherche', stufe:3, titel:'Eine Ausgrabung in deiner Nähe', auftrag:'Finde eine archäologische Fundstelle oder ein Museum mit Funden in deinem Landkreis. Erstelle eine Infokarte (DIN A5) mit Foto oder Skizze.', fragen:['Wo liegt der Ort genau?', 'Aus welcher Zeit stammen die Funde?', 'Was wurde gefunden?', 'Was erfährt man dadurch über die Menschen damals?'], links:[{titel:'Landesamt für Denkmalpflege BW', url:'https://www.denkmalpflege-bw.de'}, {titel:'Museen in Baden-Württemberg', url:'https://www.museumsverband-bw.de'}, KLEX('Archäologie')], erwartung:'Individuell; Bewertung: korrekte Angaben, Quellenangabe, eigene Formulierung.'}
  ]
});

GB.themen['ur-forschung'].bilder = ['ausgrabung'];

ergaenze('ur-menschwerdung', {
  wusstest:[
    'Lucy bekam ihren Namen von dem Beatles-Song **„Lucy in the Sky with Diamonds“**, der im Forschungslager lief, als man sie fand.',
    'Das Gehirn des Homo erectus war etwa **doppelt so groß** wie das von Lucy – aber noch kleiner als unseres.',
    'Ein Faustkeil herzustellen erfordert viel Übung. Forschende schätzen, dass man dafür vorausplanen und sich die fertige Form **vorstellen** musste.'
  ],
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Menschheit stammt aus {Afrika}. Ein wichtiger Schritt war der {aufrechte Gang}. Das berühmte Skelett „Lucy“ wurde in {Äthiopien} gefunden. Der {Homo erectus} verließ als erster Mensch Afrika und stellte den {Faustkeil} her. Das {Feuer} gab Wärme, Licht und Schutz.', extra:['Europa','Bogen','Neandertaler','Rad']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Lucy','Vormensch, 3,2 Mio. Jahre alt'],['Laetoli','versteinerte Fußspuren'],['Homo erectus','verließ als Erster Afrika'],['Mauer bei Heidelberg','Unterkiefer, ca. 600.000 Jahre'],['Wonderwerk-Höhle','frühe Spuren von Feuer']]},
    {typ:'kategorien', titel:'Vorteil wovon?', anweisung:'Welcher Fortschritt ermöglichte das?', kategorien:['aufrechter Gang','Feuer'], items:[['Hände frei zum Tragen',0],['gekochte, leichter verdauliche Nahrung',1],['Weitblick über hohes Gras',0],['Schutz vor Raubtieren in der Nacht',1],['Energiesparendes Gehen über weite Strecken',0],['Leben in kälteren Gebieten',1]]}
  ],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Lucy', auftrag:'Erstelle einen Steckbrief zu Lucy. Zeichne sie neben einen heutigen Menschen (gleicher Maßstab).', vorlageTitel:'Steckbrief: Lucy', felder:['Art','Fundort und Fundjahr','Alter','Größe','Besonderheiten','Warum der Fund so wichtig ist']},
    {typ:'plakat', stufe:2, titel:'Der Stammbusch des Menschen', auftrag:'Gestalte ein Plakat mit einem „Stammbusch“ (keine Leiter!): Zeitachse von unten (7 Mio. Jahre) nach oben (heute) mit den Arten aus dem Text.', kriterien:['Zeitachse mit Maßstab','mindestens 5 Arten mit Zeitspanne','Verzweigungen und ausgestorbene Linien','pro Art ein Merkmal oder eine Fähigkeit','Quellenangabe'], links:[{titel:'Smithsonian Human Origins (englisch, mit Grafiken)', url:'https://humanorigins.si.edu'}, KLEX('Mensch')], erwartung:'Z. B. Sahelanthropus (7 Mio.), Australopithecus afarensis (3,9–2,9 Mio.), Homo habilis (ca. 2,4–1,4 Mio.), Homo erectus (ca. 1,9 Mio.–ca. 100.000), Homo heidelbergensis, Neandertaler, Homo sapiens.'},
    {typ:'schreiben', stufe:3, titel:'Feuer verändert alles', auftrag:'Schreibe einen Sachtext (ca. 150 Wörter): Wie veränderte die Nutzung des Feuers das Leben der frühen Menschen? Nutze mindestens vier Fachbegriffe und schließe mit einer eigenen Einschätzung.', kriterien:['Einleitung, Hauptteil, Schluss','mind. 4 Folgen des Feuers','mind. 4 Fachbegriffe','eigene begründete Einschätzung']}
  ]
});

ergaenze('ur-sapiens', {
  wusstest:[
    'Das Gehirn des Neandertalers war im Durchschnitt **sogar etwas größer** als unseres.',
    'Einige Gene, die wir von Neandertalern geerbt haben, beeinflussen heute noch unser **Immunsystem**.',
    '„Homo sapiens“ ist Latein und heißt **„weiser“ oder „vernünftiger Mensch“**.'
  ],
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Der {Homo sapiens} entstand vor etwa 300.000 Jahren in Afrika. Die ältesten Funde stammen aus {Marokko}. Vor etwa 45.000 Jahren erreichte er {Europa}. Dort lebte bereits der {Neandertaler}. Beide Menschenarten bekamen gemeinsame Kinder – das zeigt die Untersuchung der {DNA}.', extra:['Australien','Faustkeil','Lucy']},
    {typ:'kategorien', titel:'Neandertaler oder Homo sapiens?', anweisung:'Ordne zu (manches trifft auf beide zu – wähle dann, was im Text besonders betont wird).', kategorien:['Neandertaler','Homo sapiens'], items:[['benannt nach einem Tal bei Düsseldorf',0],['entstand vor ca. 300.000 Jahren in Afrika',1],['ausgestorben vor ca. 40.000 Jahren',0],['besiedelte Australien und Amerika',1],['kräftig, an die Kälte angepasst',0],['einzige heute lebende Menschenart',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Neandertaler waren dumme, affenähnliche Wilde.', false, 'Das ist ein altes Vorurteil. Sie hatten Werkzeuge, Feuer und bestatteten Tote.'],
      ['Menschen mit Vorfahren außerhalb Afrikas tragen etwas Neandertaler-Erbgut in sich.', true, 'Etwa 1–2 Prozent.'],
      ['Man weiß genau, warum die Neandertaler ausstarben.', false, 'Es gibt nur verschiedene Erklärungsversuche.'],
      ['Australien wurde nur mit Booten erreicht.', true, 'Auch in der Eiszeit lagen Meeresstraßen dazwischen.']
    ]}
  ],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Die Ausbreitung des Menschen', auftrag:'Zeichne eine Weltkarte (oder nutze eine Umrisskarte) und trage mit Pfeilen und Jahreszahlen die Ausbreitung des Homo sapiens ein.', kriterien:['Startpunkt Afrika','Pfeile nach Asien, Australien, Europa, Amerika','Zeitangaben an jedem Pfeil','Legende']},
    {typ:'textarbeit', stufe:2, titel:'Begegnung im Nebel', auftrag:'Lies den Text und bearbeite die Aufgaben.', text:[
      'Vor rund 45.000 Jahren an der Donau: Eine kleine Gruppe von Neuankömmlingen folgt einem Rentierpfad. Aus dem Nebel tauchen Gestalten auf – kräftig gebaut, in Felle gehüllt, mit Speeren. Beide Gruppen bleiben stehen. Niemand weiß, wie die anderen sprechen.',
      'Was in solchen Momenten geschah, wissen wir nicht. Vielleicht wichen sich die Gruppen aus. Vielleicht kam es zu Streit. Vielleicht tauschte man Feuerstein oder Fleisch. Sicher ist nur: Irgendwann bekamen Menschen beider Gruppen gemeinsame Kinder.'
    ], herkunft:'Erzähltext, für diese Lernseite geschrieben.', schritte:['Welche Gruppe sind die „Neuankömmlinge“, welche die „Gestalten“? Begründe.', 'Welcher Satz im Text ist durch Forschung belegt? Woher weiß man das?', 'Schreibe die Szene auf zwei verschiedene Arten weiter (friedlich / Konflikt).'], erwartung:'Neuankömmlinge = Homo sapiens, Gestalten = Neandertaler (kräftig, schon länger in Europa). Belegt: gemeinsame Kinder (DNA-Analysen, Pääbo).'},
    {typ:'recherche', stufe:3, titel:'Ein Besuch im Neanderthal Museum', auftrag:'Recherchiere auf der Website des Neanderthal Museums und weiteren Seiten. Erstelle einen Steckbrief zum Neandertaler mit mindestens einer Information, die nicht in unserem Text steht.', fragen:['Wo und wann lebten Neandertaler?', 'Wie sahen sie aus?', 'Was konnten sie?', 'Welche Theorien gibt es zu ihrem Aussterben?'], links:[{titel:'Neanderthal Museum', url:'https://www.neanderthal.de'}, KLEX('Neandertaler'), PW('Neandertaler')]}
  ]
});

ergaenze('ur-eiszeit', {
  wusstest:[
    'Ein Wollhaarmammut wurde etwa **3 Meter** hoch; seine Stoßzähne konnten bis zu 4 Meter lang werden.',
    'In der Eiszeit reichte der Rheingletscher bis in die Gegend von **Bad Waldsee und Bad Schussenried**. Das Becken des Bodensees wurde von ihm ausgeschürft.',
    'Feuerstein heißt so, weil man durch Schlagen gegen eisenhaltige Steine **Funken** erzeugen kann.'
  ],
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'In der Eiszeit war Süddeutschland eine baumarme {Kältesteppe}. Die Menschen lebten als {Jäger und Sammler}. Als {Nomaden} zogen sie den Tierherden nach. Sie wohnten in {Fellzelten} oder an Höhleneingängen. Ihre Werkzeuge machten sie vor allem aus {Feuerstein}. Mit der {Nähnadel} konnten sie warme Kleidung herstellen.', extra:['Bauern','Steinhäusern','Bronze','Wüste']},
    {typ:'zuordnen', titel:'Was wurde woraus gemacht?', anweisung:'Ordne dem Tierteil die Nutzung zu.', paare:[['Fell','Kleidung und Zeltplanen'],['Sehnen','Nähfaden und Schnüre'],['Fett','Brennstoff für Lampen'],['Geweih','Speerspitzen und Harpunen'],['Zähne','Schmuck']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Steinzeitmenschen wohnten tief im Inneren von Höhlen.', false, 'Sie nutzten vor allem die geschützten Höhleneingänge.'],
      ['Der Meeresspiegel lag in der Eiszeit viel tiefer als heute.', true, 'Über 100 Meter tiefer.'],
      ['Es ist sicher belegt, dass nur Männer jagten.', false, 'Neuere Funde stellen diese einfache Aufteilung infrage.'],
      ['Mit der Speerschleuder konnte man weiter werfen.', true, 'Sie verlängert den Wurfarm wie ein Hebel.']
    ]}
  ],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Das Mammut', auftrag:'Erstelle einen Steckbrief zum Wollhaarmammut. Recherchiere fehlende Angaben.', vorlageTitel:'Steckbrief: Wollhaarmammut', felder:['Größe und Gewicht','Lebensraum','Nahrung','Anpassung an die Kälte','Nutzen für den Menschen','Wann ausgestorben?'], links:[KLEX('Mammut')]},
    {typ:'zeichnen', stufe:2, titel:'Ein Jägerlager', auftrag:'Zeichne ein Eiszeit-Jägerlager vor einem Höhleneingang auf der Schwäbischen Alb. Beschrifte mindestens acht Dinge (Tätigkeiten, Werkzeuge, Tiere, Landschaft).', kriterien:['passende Landschaft (Kältesteppe, Felsen)','Fellzelt, Feuerstelle','mind. drei Tätigkeiten','mind. acht Beschriftungen','nichts, was es damals nicht gab (Häuser, Metall, Haustiere außer Hund)']},
    {typ:'schreiben', stufe:3, titel:'Überleben in der Kälte', auftrag:'Schreibe eine Erörterung in Kurzform: „War das Leben als Jäger und Sammler in der Eiszeit hart oder gut?“ Sammle Argumente für beide Seiten und komme zu einem begründeten Urteil.', kriterien:['mind. drei Argumente für jede Seite','Beispiele aus dem Text','eigenes, begründetes Urteil','sachliche Sprache']}
  ]
});

ergaenze('ur-kunst', {
  wusstest:[
    'Der Löwenmensch bestand bei der Ausgrabung 1939 aus **über 200 Bruchstücken**. Weitere Teile fand man erst Jahrzehnte später.',
    'Auf einer nachgebauten Flöte aus dem Geißenklösterle lassen sich heute noch **Melodien** spielen.',
    'In vielen Höhlen gibt es auch **Handabdrücke**: Menschen bliesen Farbe über ihre aufgelegte Hand.'
  ],
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die ältesten Kunstwerke der Welt stammen unter anderem von der {Schwäbischen Alb}. Der Löwenmensch ist aus {Mammutelfenbein} geschnitzt und steht im Museum {Ulm}. Die {Venus vom Hohle Fels} ist nur 6 cm groß. Die ältesten Musikinstrumente sind {Flöten}. Seit 2017 sind die Höhlen {UNESCO-Welterbe}.', extra:['Bronze','Trommeln','Stuttgart','Lascaux']},
    {typ:'zuordnen', anweisung:'Ordne das Kunstwerk dem Fundort zu.', paare:[['Löwenmensch','Hohlenstein-Stadel (Lonetal)'],['Venus','Hohle Fels bei Schelklingen'],['Schwanenknochenflöte','Geißenklösterle'],['Auerochsen-Malereien','Lascaux (Frankreich)']]},
    {typ:'kategorien', titel:'Sicher oder Vermutung?', anweisung:'Was wissen wir sicher, was vermuten wir nur?', kategorien:['sicher belegt','Vermutung'], items:[['Der Löwenmensch ist etwa 40.000 Jahre alt.',0],['Der Löwenmensch stellt einen Gott dar.',1],['Die Venus hat oben eine Öse.',0],['Die Höhlenbilder sollten Jagdglück bringen.',1],['Die Flöten haben Grifflöcher.',0],['Die Figuren wurden bei Festen verwendet.',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Bilder von Lascaux sind älter als der Löwenmensch.', false, 'Lascaux ca. 17.000 Jahre, Löwenmensch ca. 40.000 Jahre.'],
      ['Die Farben wurden aus Erde, Holzkohle und Mineralien gewonnen.', true, ''],
      ['Man kann die echte Höhle von Lascaux heute besichtigen.', false, 'Seit 1963 ist sie geschlossen; es gibt Nachbildungen.']
    ]}
  ],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Höhlenmaler/in sein', auftrag:'Gestalte auf braunem Papier (oder Packpapier) ein Bild im Stil der Höhlenmalerei: Tiere der Eiszeit, nur mit Erdfarben (Braun, Rot, Schwarz, Ocker). Schreibe auf die Rückseite, welche Tiere du gemalt hast und warum.', kriterien:['nur Eiszeittiere','Erdfarben','Umrisse und Bewegung erkennbar','Erklärung auf der Rückseite']},
    {typ:'plakat', stufe:2, titel:'Welterbe Schwäbische Alb', auftrag:'Gestalte ein Werbeplakat für einen Klassenausflug zu einem Ort des Welterbes (urmu Blaubeuren, Museum Ulm oder Archäopark Vogelherd).', kriterien:['Ziel, Anfahrt (aus eurem Schulort), Öffnungszeiten','drei Highlights mit kurzer Erklärung','ein selbst gezeichnetes Bild','warum sich der Ausflug lohnt','Quellenangabe'], links:[{titel:'Welterbe Eiszeitkunst', url:'https://www.iceageart.de'}, {titel:'urmu Blaubeuren', url:'https://www.urmu.de'}, {titel:'Museum Ulm', url:'https://www.museumulm.de'}]},
    {typ:'textarbeit', stufe:3, titel:'Warum machten Menschen Kunst?', auftrag:'Lies die drei Forscher-Meinungen (fiktiv, aber typisch für echte Positionen). Bearbeite die Aufgaben.', text:[
      '**Forscherin A:** „Die Tiere an den Wänden sind fast alles Jagdtiere. Die Menschen wollten das Tier im Bild ‚einfangen‘, um auf der Jagd Glück zu haben.“',
      '**Forscher B:** „Viele Bilder liegen tief in dunklen Höhlenteilen, wo niemand wohnte. Das waren heilige Orte für Rituale, vielleicht mit Musik – dazu passen die Flöten.“',
      '**Forscherin C:** „Kunst verbindet eine Gruppe. Figuren und Bilder erzählten Geschichten und gaben Wissen über Tiere an Kinder weiter – wie ein Bilderbuch.“'
    ], herkunft:'Für diese Lernseite formuliert; die Positionen entsprechen Deutungen, die in der Forschung vertreten werden.', schritte:['Fasse jede Meinung in einem Satz zusammen.', 'Welche Belege nennt jede Person?', 'Finde für jede Meinung einen möglichen Einwand.', 'Welche Meinung überzeugt dich am meisten? Begründe in einem kurzen Text.'], erwartung:'A: Jagdmagie – Beleg: Jagdtiere; Einwand: viele gejagte Tiere (z. B. Rentier) selten gemalt. B: Rituale – Beleg: dunkle Höhlenteile, Flöten; Einwand: Figuren auch in Wohnbereichen. C: Gemeinschaft/Erzählen – Beleg: Fantasiewesen wie Löwenmensch; Einwand: schwer nachweisbar.'}
  ]
});

ergaenze('ur-revolution', {
  wusstest:[
    'Der Name **„Göbekli Tepe“** ist Türkisch und bedeutet etwa „Bauchiger Hügel“.',
    'Unser heutiger Weizen hat viel größere Körner als wildes Getreide, weil Menschen über Jahrtausende immer die **besten Körner** wieder ausgesät haben.',
    'Bauern der Jungsteinzeit waren im Durchschnitt **kleiner** als die Jäger und Sammler vor ihnen – eine Folge einseitiger Ernährung.'
  ],
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Nach der Eiszeit begannen Menschen im {Fruchtbaren Halbmond}, Getreide anzubauen und Tiere zu züchten. Sie wurden {sesshaft} und lebten in {Dörfern}. Diese Veränderung nennt man {Neolithische Revolution}. Eine berühmte Fundstelle mit T-förmigen Pfeilern ist {Göbekli Tepe}. In {Çatalhöyük} betrat man die Häuser über das Dach.', extra:['Ägypten','Nomaden','Lascaux']},
    {typ:'kategorien', titel:'Jäger/Sammler oder Bauern?', anweisung:'Ordne die Merkmale der Lebensweise zu.', kategorien:['Jäger und Sammler','Bauern'], items:[['Fellzelt, wechselnde Lager',0],['feste Häuser aus Lehm oder Holz',1],['Vorräte in Tongefäßen',1],['folgen den Tierherden',0],['Ziegen, Schafe, Rinder',1],['wenig Besitz',0],['Streit um Land und Vorräte',1]]},
    {typ:'zuordnen', anweisung:'Woher stammt was?', paare:[['Emmer, Einkorn, Gerste','Fruchtbarer Halbmond'],['Reis und Hirse','China'],['Mais, Bohnen, Kürbis','Mittelamerika'],['Kartoffel','Südamerika']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Neolithische Revolution geschah innerhalb weniger Jahre.', false, 'Sie dauerte Tausende von Jahren.'],
      ['Ackerbau wurde an mehreren Orten der Welt unabhängig erfunden.', true, ''],
      ['Mit der Landwirtschaft verschwanden alle Krankheiten.', false, 'Im Gegenteil: Enges Zusammenleben mit Tieren brachte neue Krankheiten.']
    ]}
  ],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Göbekli Tepe', auftrag:'Erstelle einen Steckbrief und zeichne einen T-Pfeiler mit Tierrelief.', vorlageTitel:'Steckbrief: Göbekli Tepe', felder:['Lage (Land, Region)','Alter','Entdeckt/ausgegraben von','Was man dort findet','Warum der Fund so überrascht','Welterbe seit']},
    {typ:'plakat', stufe:2, titel:'Vorher – nachher', auftrag:'Gestalte ein zweigeteiltes Plakat: links „Leben als Jäger und Sammler“, rechts „Leben als Bauer“. Mit Zeichnungen und kurzen Texten.', kriterien:['beide Seiten gleich aufgebaut (Wohnen, Nahrung, Arbeit, Besitz, Gefahren)','Zeichnungen zu jeder Seite','in der Mitte ein Pfeil mit „Neolithische Revolution, ab ca. 9500 v. Chr.“','Fazit: Fortschritt oder nicht?']},
    {typ:'recherche', stufe:3, titel:'Vom Wildgras zum Brötchen', auftrag:'Recherchiere, wie aus wilden Gräsern unser heutiges Getreide wurde. Gestalte eine Bildergeschichte oder ein Flussdiagramm in mind. sechs Schritten.', fragen:['Wie unterscheiden sich Wildgetreide und Kulturgetreide?', 'Was bedeutet „Auslese“?', 'Welche Werkzeuge brauchten die ersten Bauern (Säen, Ernten, Mahlen)?', 'Wie wurde aus Korn Brot?'], links:[KLEX('Getreide'), PW('Ackerbau Steinzeit'), KZM], erwartung:'Wildgetreide: kleine Körner, Ähren zerfallen; Kulturgetreide: große Körner, Ähren bleiben fest → Auslese über Generationen; Grabstock/Hacke, Sichel mit Feuersteinklingen, Mahlstein; Fladenbrot.'}
  ]
});

ergaenze('ur-dorf', {
  wusstest:[
    'In einem bandkeramischen Langhaus steckten oft **Dutzende Eichenstämme**.',
    'Am Bodensee wurde sogar **verkohltes Brot** aus der Jungsteinzeit gefunden.',
    'Das Rad aus dem Federseemoor ist eine **Scheibe aus Holz** – Speichenräder gab es erst viel später.'
  ],
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Um {5500 v. Chr.} kamen die ersten Bauern nach Süddeutschland. Man nennt ihre Kultur {Bandkeramik}. Sie wohnten in großen {Langhäusern}. Mit {Steinbeilen} rodeten sie den Wald. Später bauten Menschen am {Bodensee} und am Federsee Häuser auf {Pfählen}. Im nassen Boden blieb sogar {Holz} erhalten.', extra:['50.000 v. Chr.','Zelten','Eisen','Rhein']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Flachs (Lein)','Fasern für Stoffe'],['Mahlstein','Körner zu Mehl reiben'],['Steinbeil','Bäume fällen'],['Tongefäß','Vorräte aufbewahren'],['Einbaum','Fahren auf dem See']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die ersten Bauern stammten ursprünglich von Menschen aus Anatolien ab.', true, 'Das zeigen Untersuchungen alter DNA.'],
      ['Mit der Ankunft der Bauern verschwanden die Jäger sofort.', false, 'Beide lebten noch lange nebeneinander.'],
      ['Die Pfahlbauten sind UNESCO-Welterbe.', true, 'Seit 2011.'],
      ['Im Pfahlbaumuseum Unteruhldingen sieht man die Original-Häuser.', false, 'Es sind Nachbauten auf Grundlage echter Funde.']
    ]}
  ],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Ein Tag im Langhaus', auftrag:'Zeichne einen Comic mit vier Bildern: „Ein Tag in einem Dorf der Bandkeramik“. Jedes Bild bekommt eine Bildunterschrift.', kriterien:['vier Bilder mit Unterschrift','mind. drei Tätigkeiten (z. B. roden, säen, mahlen, weben, töpfern)','Langhaus erkennbar','keine Dinge, die es noch nicht gab']},
    {typ:'steckbrief', stufe:2, titel:'Pfahlbauten', auftrag:'Erstelle einen Steckbrief zu den Pfahlbauten am Bodensee/Federsee. Ergänze eine beschriftete Skizze eines Pfahlhauses.', vorlageTitel:'Steckbrief: Pfahlbauten', felder:['Wo?','Wann?','Bauweise','Gründe für das Bauen am Wasser','Besondere Funde','Welterbe seit','Museum zum Besuchen'], links:[{titel:'Pfahlbaumuseum Unteruhldingen', url:'https://www.pfahlbauten.de'}, {titel:'Federseemuseum', url:'https://www.federseemuseum.de'}]},
    {typ:'recherche', stufe:3, titel:'Experimentelle Archäologie', auftrag:'Recherchiere ein Experiment der experimentellen Archäologie (z. B. Pfahlbau-Leben im Fernsehen, Einbaum-Bau, Steinbeil-Test). Berichte in einem Kurzvortrag (2 Minuten, Stichwortzettel).', fragen:['Was wurde ausprobiert?', 'Wie lief das Experiment ab?', 'Was hat man herausgefunden?', 'Wo sind die Grenzen solcher Experimente?'], links:[{titel:'Pfahlbaumuseum Unteruhldingen', url:'https://www.pfahlbauten.de'}, PW('experimentelle Archäologie')], erwartung:'Z. B. SWR-Sendereihe „Steinzeit – Das Experiment“ (2007); Grenzen: heutige Menschen, Wissen, Gesundheit, Kurzzeit.'}
  ]
});

ergaenze('ur-oetzi', {
  wusstest:[
    'Ötzi hatte **Laktoseintoleranz** – er konnte Milch also schlecht vertragen.',
    'In Ötzis Körper fand man **Peitschenwurm-Eier** und Spuren von Borreliose.',
    'Ötzi ist eine der **am besten untersuchten Mumien** der Welt – Hunderte wissenschaftliche Arbeiten befassen sich mit ihm.'
  ],
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Ötzi wurde {1991} in den Ötztaler Alpen gefunden. Er lebte um {3300 v. Chr.}. Sein Körper ist als {Gletschermumie} erhalten. Er besaß ein Beil aus {Kupfer}, das aus der Toskana stammte. In seiner Schulter steckte eine {Pfeilspitze}. Heute liegt er in einem Museum in {Bozen}.', extra:['1891','Bronze','Wien','Lawine']},
    {typ:'zuordnen', titel:'Ötzis Ausrüstung', anweisung:'Wozu diente der Gegenstand?', paare:[['Kupferbeil','Holz bearbeiten, Zeichen von Ansehen'],['Birkenrindengefäß','Glut transportieren'],['Birkenporling','vermutlich Heilmittel'],['Bogen und Köcher','Jagd und Verteidigung'],['Schuhe mit Heu','Wärme und Halt im Gebirge']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Ötzi erfror bei einem Unwetter.', false, 'Er wurde durch einen Pfeil getötet.'],
      ['Ötzi lebte in der Kupferzeit.', true, 'Sein Beil ist aus Kupfer.'],
      ['Ötzi hatte Tätowierungen.', true, 'Über 60 kleine Linien und Kreuze.'],
      ['Der Mörder von Ötzi ist bekannt.', false, 'Der Fall ist ungelöst.']
    ]}
  ],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Fahndungsplakat: der Mann aus dem Eis', auftrag:'Gestalte einen „Personen-Steckbrief“ zu Ötzi wie bei der Polizei.', vorlageTitel:'Personenbeschreibung', felder:['Name','Lebenszeit','Fundort, Funddatum','Alter, Größe','Kleidung','Ausrüstung','Besondere Kennzeichen','Todesursache']},
    {typ:'schreiben', stufe:2, titel:'Ötzis letzte Tage', auftrag:'Schreibe eine spannende Geschichte über Ötzis letzte zwei Tage. Halte dich an die Fakten (Mageninhalt, Verletzungen, Ausrüstung, unfertiger Bogen). Erfundene Teile sind erlaubt, müssen aber möglich sein.', kriterien:['mind. fünf belegte Fakten eingebaut','logischer Ablauf','spannender Höhepunkt','am Ende: Liste „Das ist belegt / Das habe ich erfunden“']},
    {typ:'recherche', stufe:3, titel:'Was die Wissenschaft aus Ötzi liest', auftrag:'Recherchiere drei wissenschaftliche Methoden, mit denen Ötzi untersucht wurde. Stelle sie in einer Tabelle dar: Methode – Was wurde herausgefunden?', fragen:['Wie fand man heraus, was er zuletzt aß?', 'Wie bestimmte man, wo er aufwuchs?', 'Was verriet das Erbgut?'], links:[{titel:'Südtiroler Archäologiemuseum', url:'https://www.iceman.it'}, KLEX('Ötzi'), PW('Ötzi')], erwartung:'Mageninhaltsanalyse (Steinbock, Einkorn, Farn), Isotopenanalyse von Zähnen/Knochen (Herkunft Eisacktal/Südtirol), Röntgen/CT (Pfeilspitze 2001), DNA (dunkle Haut, Herkunft anatolische Bauern, Laktoseintoleranz), Pollenanalyse (Frühsommer).'}
  ]
});

ergaenze('ur-bronze', {
  wusstest:[
    'Bronze schmilzt bei etwa **950 °C** – dafür brauchte man Holzkohle und Blasebälge.',
    'Bronzebeile wurden manchmal wie **Geld** verwendet: Man fand ganze Lager mit unbenutzten Beilen (Hortfunde).',
    'Die Himmelsscheibe wurde mehrfach **umgearbeitet**: Die Horizontbögen und die „Barke“ kamen erst später dazu.'
  ],
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Bronze ist eine Mischung aus {Kupfer} und {Zinn}. In Mitteleuropa beginnt die Bronzezeit um {2200 v. Chr.}. Weil die Rohstoffe selten waren, entstand weiträumiger {Handel}. Reiche {Gräber} zeigen Unterschiede zwischen Arm und Reich. Die {Himmelsscheibe} von Nebra zeigt Sonne, Mond und Sterne.', extra:['Eisen','Gold','800 v. Chr.','Höhlen']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Zinn','Cornwall (England)'],['Bernstein','Ostseeküste'],['Himmelsscheibe','Nebra (Sachsen-Anhalt)'],['Steinkreis','Stonehenge (England)']]},
    {typ:'kategorien', titel:'Ursache oder Folge?', anweisung:'Ordne zu.', kategorien:['Ursache','Folge'], items:[['Kupfer und Zinn gibt es nur an wenigen Orten',0],['weiträumiger Handel quer durch Europa',1],['Metallherstellung ist schwierig',0],['Spezialisten wie Schmiede und Bergleute',1],['Kontrolle über den Metallhandel',0],['reiche Herrscher und befestigte Siedlungen',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Bronze ist weicher als reines Kupfer.', false, 'Bronze ist härter.'],
      ['Die Himmelsscheibe wurde von Archäologen bei einer Grabung gefunden.', false, 'Raubgräber fanden sie 1999.'],
      ['Mit dem Bronzeschwert gab es erstmals eine reine Kampfwaffe gegen Menschen.', true, '']
    ]}
  ],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Vom Erz zum Beil', auftrag:'Zeichne ein Ablaufschema in fünf Schritten: Erz abbauen → schmelzen → mischen → in Form gießen → nachbearbeiten. Beschrifte jeden Schritt.', kriterien:['fünf Schritte in richtiger Reihenfolge','Zeichnung zu jedem Schritt','Fachbegriffe: Erz, Legierung, Gussform']},
    {typ:'steckbrief', stufe:2, titel:'Die Himmelsscheibe von Nebra', auftrag:'Erstelle einen Steckbrief. Zeichne die Scheibe und beschrifte alle Elemente.', vorlageTitel:'Steckbrief: Himmelsscheibe', felder:['Material','Größe','Alter','Fundort, Fundgeschichte','Was ist zu sehen?','Wozu diente sie vermutlich?','Wo ist sie heute?'], links:[{titel:'Landesmuseum für Vorgeschichte Halle', url:'https://www.landesmuseum-vorgeschichte.de'}, KLEX('Himmelsscheibe von Nebra')]},
    {typ:'textarbeit', stufe:3, titel:'Ein Händler erzählt', auftrag:'Lies den Text und bearbeite die Aufgaben.', text:[
      'Ich bin Ardo und handle mit Bernstein. Im Frühjahr breche ich von der Ostseeküste auf, meine Säcke voller goldgelber Steine. Den Flüssen folge ich nach Süden. Nach vielen Wochen erreiche ich die Siedlung am großen Fluss. Dort lebt ein Fürst, der Bernstein für seinen Schmuck liebt. Er zahlt mit Bronzebeilen und Salz.',
      'Die Beile tausche ich weiter gegen Felle und Lebensmittel. Unterwegs höre ich von Männern aus dem Westen, die Zinn bringen. Ohne sie gäbe es keine Bronze. Der Fürst lässt Wachen an den Wegen aufstellen. Wer den Handel kontrolliert, wird mächtig.'
    ], herkunft:'Erzähltext, für diese Lernseite geschrieben.', schritte:['Zeichne Ardos Handelsweg als Skizze mit Waren.', 'Welche Waren werden getauscht? Lege eine Liste an.', 'Erkläre den letzten Satz des Textes mit dem, was du über die Bronzezeit gelernt hast.', 'Welche Teile der Erzählung lassen sich mit Funden belegen?'], erwartung:'Bernstein (Ostsee), Bronzebeile, Salz, Felle, Zinn; Kontrolle von Handelswegen → Reichtum, Macht, Befestigungen; belegbar durch Funde von Bernstein im Süden, Hortfunde, Herkunftsanalysen der Metalle.'}
  ]
});

ergaenze('ur-kelten', {
  wusstest:[
    'Die Kelten erfanden vermutlich das **Kettenhemd**.',
    'Der **Heidengraben** bei Grabenstetten umschloss eine Fläche von rund **1700 Hektar** – größer als viele heutige Städte.',
    'Flussnamen wie **Neckar, Donau und Rhein** gehen vermutlich auf keltische Wörter zurück.'
  ],
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Ab etwa 800 v. Chr. wurde {Eisen} zum wichtigsten Werkstoff. In unserer Region lebten die {Kelten}. Ihre Priester hießen {Druiden}. An der Donau bei Herbertingen lag die {Heuneburg} mit einer Mauer aus {Lehmziegeln}. In {Hochdorf} fand man ein unberaubtes Fürstengrab. Um 15 v. Chr. eroberten die {Römer} das Gebiet.', extra:['Bronze','Griechen','Pharaonen','Ulm']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Hallstattzeit','ca. 800–450 v. Chr.'],['Latènezeit','ca. 450 v. Chr. bis Christi Geburt'],['Fürstengrab Hochdorf','um 530 v. Chr.'],['Caesar erobert Gallien','58–50 v. Chr.'],['Römer an der Donau','15 v. Chr.']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Kelten waren ein einheitliches Volk mit einem König.', false, 'Es waren viele Stämme ohne gemeinsames Reich.'],
      ['Die Mauer der Heuneburg zeigt Kontakte zu den Griechen.', true, 'Lehmziegel auf Steinsockel nach Mittelmeer-Vorbild.'],
      ['Wir wissen über die Kelten viel aus ihren eigenen Büchern.', false, 'Sie schrieben kaum; Texte stammen meist von Griechen und Römern.'],
      ['Im Grab von Hochdorf stand ein Kessel aus Griechenland.', true, '']
    ]}
  ],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Der Keltenfürst von Hochdorf', auftrag:'Fülle den Steckbrief aus und zeichne zwei Grabbeigaben.', vorlageTitel:'Steckbrief: Keltenfürst', felder:['Fundort','Fundjahr','Zeit','Alter des Mannes','Grabbeigaben','Was sie über ihn verraten','Museum']},
    {typ:'plakat', stufe:2, titel:'Die Heuneburg – eine frühe Stadt?', auftrag:'Gestalte ein Plakat zur Heuneburg. Recherchiere auf der Website des Freilichtmuseums.', kriterien:['Lage mit Kartenskizze (Donau, Herbertingen)','Zeit und Bedeutung','die Lehmziegelmauer (Skizze + Erklärung)','Verbindung zu den Griechen („Pyrene“)','Tipp für einen Besuch','Quellenangaben'], links:[{titel:'Freilichtmuseum Heuneburg', url:'https://www.heuneburg.de'}, KLEX('Kelten')]},
    {typ:'textarbeit', stufe:3, titel:'Quellenkritik: Caesar über die Gallier', auftrag:'Arbeite mit der Quelle aus der Quellenarbeit oben (Caesar).', schritte:['Bestimme die Quelle: Wer? Wann? Was für ein Text? An wen gerichtet?', 'Fasse den Inhalt in eigenen Worten zusammen.', 'Untersuche: Welche Absicht könnte Caesar mit seinem Bericht verfolgt haben?', 'Beurteile: Wie glaubwürdig ist Caesar als Quelle über die Kelten? Begründe.'], erwartung:'Caesar, röm. Feldherr/Politiker, um 50 v. Chr., Kriegsbericht für das römische Publikum; Absicht: Rechtfertigung der Kriege, Selbstdarstellung; teilweise glaubwürdig (Augenzeuge), aber parteiisch, Vereinfachungen und Vorurteile möglich.'}
  ]
});

ergaenze('vorspann', {
  wusstest:[
    'Würde man die Erdgeschichte auf einer **4,6 km** langen Strecke darstellen, wäre die Zeit mit Schrift nur gut **5 Millimeter** lang.',
    'Das Licht der Sonne braucht etwa **8 Minuten** bis zur Erde.'
  ],
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Das Weltall entstand vor etwa 13,8 Milliarden Jahren mit dem {Urknall}. Die Erde ist etwa {4,6 Milliarden} Jahre alt. Die {Dinosaurier} starben vor 66 Millionen Jahren aus. Vor etwa 7 Millionen Jahren trennten sich in {Afrika} die Linien von Mensch und Schimpanse.', extra:['6000','Europa','Mammuts']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Menschen und Dinosaurier lebten gleichzeitig.', false, 'Zwischen ihnen liegen über 60 Millionen Jahre.'],
      ['Der Mensch stammt vom Schimpansen ab.', false, 'Beide haben gemeinsame Vorfahren.'],
      ['Die Zeit mit Schrift ist im Vergleich zur Erdgeschichte winzig.', true, '']
    ]}
  ],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Die Zeitschnur', auftrag:'Bastle eine Zeitschnur (z. B. 4,6 m Wollfaden, 1 m = 1 Milliarde Jahre). Befestige Zettel für: Erde entsteht, erstes Leben, Dinosaurier, erste Menschen, heute. Fotografiere sie oder zeichne sie ab.', kriterien:['richtiger Maßstab','fünf Ereignisse','Erkenntnis notiert: Was fällt dir auf?']}
  ]
});
})();
