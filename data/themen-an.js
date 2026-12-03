/* Epoche 3: Antike – Teil 1 (Polis, Olympia, Athen) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };
var KZM = {titel:'Kinderzeitmaschine – Antike', url:'https://www.kinderzeitmaschine.de'};

GB.themen['an-polis'] = {
  mira:'Griechenland ist voller Berge, Buchten und Inseln. Ein großes Reich wie Ägypten entstand hier nie. Stattdessen gab es Hunderte kleiner Staaten – jeder mit eigener Regierung, eigenen Gesetzen und eigenem Stolz. Von einem dieser Wörter stammt unser Wort <b>„Politik“</b>.',
  bilder:['akropolis'],
  text:[
    '## Ein Land der Berge und Meere',
    'Das griechische Festland ist von **Gebirgen** durchzogen, dazu kommen Hunderte **Inseln**. Fruchtbares Land gibt es nur in kleinen Tälern und Ebenen. Verbindungen über Land waren mühsam, über das **Meer** dagegen oft leichter. So entstand kein Großreich, sondern ab etwa **800 v. Chr.** viele kleine, unabhängige Stadtstaaten. Ein solcher Stadtstaat heißt **Polis** (Mehrzahl: Poleis). Es gab über 700 davon.',
    '## Was gehört zu einer Polis?',
    'Zu einer Polis gehörten die **Stadt** und das umliegende **Land** mit Dörfern und Feldern. Meist lag die Stadt am Fuß eines Burgbergs, der **Akropolis** („Oberstadt“), auf dem die wichtigsten Tempel standen. In der Stadt gab es die **Agora**, den Marktplatz, auf dem man handelte, sich traf und über Politik sprach.',
    'Jede Polis hatte eigene **Gesetze**, eigene **Münzen**, ein eigenes Heer und eine Schutzgottheit. Die Polis war für die **Bürger** – die freien, erwachsenen Männer mit Bürgerrecht – das Wichtigste überhaupt. Die meisten Poleis hatten nur wenige tausend Einwohner. Die größten waren **Athen** und **Sparta**.',
    '## Griechen ziehen in die Welt',
    'Zwischen etwa **750 und 550 v. Chr.** verließen viele Griechen ihre Heimat und gründeten neue Städte rund um das **Mittelmeer** und das **Schwarze Meer**. Man nennt das die **Große Kolonisation**. Gründe waren **Landmangel** und Hunger, Streit in der Heimat und die Suche nach **Handelsplätzen**. So entstanden zum Beispiel **Massalia** (Marseille), **Neapolis** (Neapel), **Syrakus** auf Sizilien und **Byzantion** (das spätere Konstantinopel, heute Istanbul). Der Philosoph Platon schrieb später, die Griechen säßen um das Meer **„wie Frösche um einen Teich“**.',
    '## Was alle Griechen verband',
    'Obwohl die Poleis oft gegeneinander Krieg führten, fühlten sich alle als **Hellenen** (Griechen). Sie verband: die gemeinsame **Sprache** und die **Buchstabenschrift**, die sie um 800 v. Chr. von den Phöniziern übernommen und um Vokale ergänzt hatten; die gemeinsamen **Götter**; die **Olympischen Spiele** und berühmte Heiligtümer wie das **Orakel von Delphi**; und die Epen des Dichters **Homer**, die **Ilias** (über den Trojanischen Krieg) und die **Odyssee**. Wer kein Griechisch sprach, war für sie ein „Barbar“ – ursprünglich einfach jemand, dessen Sprache wie „bar-bar“ klang.'
  ],
  einfach:[
    'Griechenland hat viele **Berge** und **Inseln**. Darum gab es kein großes Reich.',
    'Es gab viele kleine Staaten. Ein solcher Stadtstaat heißt **Polis**.',
    'Zu einer Polis gehörten eine Stadt und das Land drumherum. Auf dem Burgberg (**Akropolis**) standen Tempel. Auf dem Marktplatz (**Agora**) trafen sich die Menschen.',
    'Viele Griechen zogen weg und gründeten neue Städte am Mittelmeer, zum Beispiel **Marseille** und **Neapel**.',
    'Alle Griechen hatten dieselbe **Sprache**, dieselben **Götter** und die **Olympischen Spiele**.',
    'Von „Polis“ kommt unser Wort **Politik**.'
  ],
  vertiefung:[
    {titel:'Homer und der Trojanische Krieg', text:[
      'Die **Ilias** erzählt von einem Krieg der Griechen gegen die Stadt **Troja**, der zehn Jahre dauerte. Am Ende gewannen die Griechen mit einer List: dem **Trojanischen Pferd**. Die **Odyssee** berichtet von der zehnjährigen Heimreise des Helden Odysseus. Davon kommt unser Wort „Odyssee“ für eine lange Irrfahrt.',
      'Ob es den Krieg wirklich gab, ist umstritten. Der Kaufmann **Heinrich Schliemann** grub ab 1870 in der Türkei eine Stadt aus, die er für Troja hielt. Dort gab es tatsächlich eine bedeutende Stadt, die mehrfach zerstört wurde. Homers Epen sind aber **Dichtung**, keine Geschichtsberichte.'
    ]}
  ],
  region:{titel:'Griechen an der Donau?', text:'Über **Massalia** (Marseille) und die Rhône handelten griechische Kaufleute mit den **Kelten** im Norden. Deshalb fand man an der **Heuneburg** bei Herbertingen griechische Keramik und Weinamphoren – und die Lehmziegelmauer nach griechischem Vorbild. Auch der riesige Bronzekessel im Fürstengrab von **Hochdorf** stammt aus der griechischen Welt.'},
  wusstest:[
    'Unsere Wörter **Politik, Demokratie, Theater, Gymnasium, Musik, Mathematik** und **Alphabet** stammen aus dem Griechischen.',
    '„Alphabet“ kommt von den ersten beiden griechischen Buchstaben: **Alpha** und **Beta**.',
    'Viele griechische Städte prägten eigene **Münzen**. Athens Münzen zeigten eine **Eule**, das Tier der Göttin Athene.'
  ],
  quelle:{
    titel:'Aristoteles über die Polis',
    text:'Der Mensch ist von Natur aus ein Wesen, das in einer Polis lebt. Wer aber nicht in einer Gemeinschaft leben kann oder sie nicht braucht, weil er sich selbst genügt, der ist kein Teil der Polis – er ist entweder ein Tier oder ein Gott.',
    herkunft:'Aristoteles (384–322 v. Chr.), Politik, Buch I, Kap. 2; vereinfacht übersetzt für diese Lernseite.',
    fragen:['Erkläre die Aussage „Der Mensch ist ein Wesen, das in einer Polis lebt“ mit eigenen Worten.', 'Warum ist jemand, der allein lebt, nach Aristoteles „ein Tier oder ein Gott“?', 'Stimmst du Aristoteles zu? Begründe mit Beispielen aus deinem Leben.'],
    hilfe:'Menschen brauchen die Gemeinschaft, um gut zu leben (Sprache, Recht, Arbeitsteilung, Freundschaft). Wer ohne Gemeinschaft lebt, ist entweder nicht menschlich (Tier) oder braucht niemanden, weil er vollkommen ist (Gott). Eigene Meinung mit Beispielen (Familie, Schule, Verein, Staat).'
  },
  glossar:[
    ['Polis','Griechischer Stadtstaat aus Stadt und Umland (Mehrzahl: Poleis).'],
    ['Akropolis','„Oberstadt“: Burgberg einer griechischen Stadt mit Tempeln.'],
    ['Agora','Markt- und Versammlungsplatz einer griechischen Stadt.'],
    ['Kolonisation','Gründung neuer Siedlungen in fremden Gebieten.'],
    ['Hellenen','Name, den sich die Griechen selbst gaben.']
  ],
  merksatz:'Wegen der Gebirge und Inseln entstanden in Griechenland ab etwa 800 v. Chr. viele unabhängige Stadtstaaten (Poleis). Zwischen 750 und 550 v. Chr. gründeten Griechen Kolonien rund ums Mittelmeer. Trotz vieler Kriege untereinander verbanden Sprache, Schrift, Götter, Olympische Spiele und Homers Epen alle Griechen.',
  quiz:[
    {f:'Warum entstand in Griechenland kein Großreich?', a:['Weil die Griechen keine Könige mochten','Weil Gebirge und Meer das Land in kleine Gebiete teilten','Weil die Ägypter es verboten','Weil es keine Städte gab'], r:1, e:''},
    {f:'Was ist die Agora?', a:['ein Tempel','der Burgberg','der Markt- und Versammlungsplatz','ein Schiff'], r:2, e:''},
    {f:'Welche Stadt ist eine griechische Kolonie?', a:['Rom','Marseille (Massalia)','Babylon','Memphis'], r:1, e:'Gegründet um 600 v. Chr.'},
    {f:'Was verband alle Griechen?', a:['ein gemeinsamer König','gemeinsame Sprache, Götter und Spiele','eine gemeinsame Hauptstadt','eine gemeinsame Armee'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Griechen übernehmen das phönizische Alphabet', j:-800, jt:'um 800 v. Chr.'},
    {t:'Erste Olympische Spiele (Überlieferung)', j:-776, jt:'776 v. Chr.'},
    {t:'Gründung von Syrakus', j:-733, jt:'733 v. Chr.'},
    {t:'Gründung von Massalia (Marseille)', j:-600, jt:'um 600 v. Chr.'},
    {t:'Aristoteles schreibt über die Polis', j:-330, jt:'um 330 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Ein griechischer Stadtstaat heißt {Polis}. Auf dem Burgberg, der {Akropolis}, standen Tempel. Gehandelt wurde auf der {Agora}. Viele Griechen gründeten neue Städte am {Mittelmeer}. Die Griechen nannten sich selbst {Hellenen}.', extra:['Pharao','Forum','Atlantik']},
    {typ:'zuordnen', titel:'Griechische Wörter in unserer Sprache', anweisung:'Was bedeutet das griechische Wort ursprünglich?', paare:[['Polis','Stadtstaat'],['Demos','Volk'],['Kratos','Herrschaft, Macht'],['Gymnasion','Sportplatz, Übungsstätte'],['Theatron','Schauplatz']]},
    {typ:'kategorien', titel:'Trennend oder verbindend?', anweisung:'Was trennte die Griechen, was verband sie?', kategorien:['trennte','verband'], items:[['Gebirge und Meer',0],['gemeinsame Sprache',1],['eigene Gesetze jeder Polis',0],['Olympische Spiele',1],['Kriege zwischen Poleis',0],['die Epen Homers',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Alle Einwohner einer Polis waren Bürger mit Rechten.', false, 'Bürger waren nur freie erwachsene Männer mit Bürgerrecht.'],
      ['Byzantion ist das heutige Istanbul.', true, ''],
      ['„Barbar“ hieß ursprünglich: jemand, der kein Griechisch spricht.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne den Plan einer Polis mit Akropolis, Agora, Stadtmauer, Hafen und Umland.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Die Kolonisation auf der Karte', auftrag:'Trage auf einer Mittelmeer-Karte Griechenland und mindestens sechs Kolonien ein (Massalia, Neapolis, Syrakus, Byzantion, Kyrene, Tarent …). Zeichne Pfeile für die Wege der Siedler.', kriterien:['Mittelmeer und Schwarzes Meer','mind. sechs Kolonien mit heutigem Namen','Legende']},
    {typ:'schreiben', stufe:2, titel:'Abschied von der Heimat', auftrag:'Du bist ein junger Grieche um 600 v. Chr. und brichst mit anderen auf, um in Massalia eine neue Stadt zu gründen. Schreibe einen Tagebucheintrag: Warum gehst du? Was nimmst du mit? Was erwartest du?', kriterien:['mind. zwei Gründe der Kolonisation','Bezug zu Polis, Göttern, Orakel','Gefühle']},
    {typ:'recherche', stufe:3, titel:'Das Orakel von Delphi', auftrag:'Recherchiere, wie das Orakel von Delphi funktionierte und warum Städte vor einer Koloniegründung dorthin schickten. Gestalte eine Infoseite.', fragen:['Wer war die Pythia?','Wie liefen Befragungen ab?','Warum waren die Antworten oft mehrdeutig? Finde ein Beispiel.','Welche Rolle spielte das Orakel für die Kolonisation?'], links:[KLEX('Orakel von Delphi'), PW('Delphi'), KZM]}
  ],
  lehrer:'Einstieg in die Antike; Geografie als Erklärung (Karte!). Regionalbezug zur Heuneburg (Epoche 1) herstellen.',
  quellen:[
    PW('Antikes Griechenland'),
    {titel:'Aristoteles: Politik, Buch I (z. B. Reclam)'},
    {titel:'Hans-Joachim Gehrke: Kleine Geschichte der Antike. München: C. H. Beck 1999'},
    KLEX('Antikes Griechenland')
  ]
};

GB.themen['an-olympia'] = {
  mira:'Alle vier Jahre ruhten in Griechenland die Waffen – damit Athleten und Zuschauer sicher nach <b>Olympia</b> reisen konnten. Die Spiele waren aber kein reines Sportfest. Sie waren ein <b>Fest für Zeus</b>.',
  miraStimmung:'staunt',
  bilder:['olympia_stadion','diskuswerfer'],
  text:[
    '## Ein Fest für Zeus',
    'In **Olympia** auf der Halbinsel Peloponnes lag ein großes **Heiligtum des Zeus**, des Göttervaters. Hier fanden nach antiker Überlieferung ab **776 v. Chr.** alle vier Jahre die **Olympischen Spiele** statt. Den Zeitraum von vier Jahren nannte man **Olympiade**; die Griechen zählten sogar ihre Jahre danach. Im Zeustempel stand eine riesige Statue des Gottes aus Gold und Elfenbein, geschaffen von dem Bildhauer **Phidias** – eines der **sieben Weltwunder** der Antike.',
    'Vor den Spielen zogen Boten durch Griechenland und verkündeten den **Olympischen Frieden** (Ekecheiria): Für die Zeit der Spiele durften Athleten und Zuschauer nicht angegriffen werden.',
    '## Die Wettkämpfe',
    'Die ältesten und wichtigsten Wettbewerbe waren **Laufwettbewerbe**, allen voran der **Stadionlauf** über eine Bahnlänge (etwa 192 Meter in Olympia). Davon kommt unser Wort **„Stadion“**. Später kamen hinzu: **Fünfkampf** (Lauf, Weitsprung, Diskus, Speerwurf, Ringen), **Ringen**, **Faustkampf**, das brutale **Pankration** (eine Art Kampf ohne viele Regeln) und **Wagenrennen** im Hippodrom. Die Athleten traten **nackt** an. Die Spiele dauerten schließlich fünf Tage, mit Opfern, Prozessionen und Festmählern.',
    '## Wer durfte mitmachen?',
    'Teilnehmen durften nur **freie griechische Männer**. **Sklaven** und Nicht-Griechen waren ausgeschlossen. **Verheiratete Frauen** durften nicht einmal zuschauen. Für Frauen gab es in Olympia aber eigene Wettläufe zu Ehren der Göttin **Hera**, die **Heraia**. Bei den Wagenrennen siegte der **Besitzer** der Pferde, nicht der Wagenlenker – so gewann 396 v. Chr. sogar eine Frau, die Spartanerin **Kyniska**.',
    'Der Siegespreis in Olympia war nur ein **Kranz aus Olivenzweigen**. Zu Hause erwarteten den Sieger aber großer **Ruhm**, Geschenke, Ehrenplätze, kostenloses Essen auf Lebenszeit und manchmal sogar eine Statue.',
    '## Die Götter der Griechen',
    'Die Griechen glaubten an viele Götter, die auf dem Berg **Olymp** wohnten und sich wie Menschen verhielten: Sie liebten, stritten und waren eifersüchtig. Die wichtigsten waren **Zeus** (Göttervater, Blitz), seine Frau **Hera**, **Poseidon** (Meer), **Athene** (Weisheit, Schutzgöttin Athens), **Apollon** (Licht, Musik), **Artemis** (Jagd), **Aphrodite** (Liebe), **Ares** (Krieg), **Hermes** (Götterbote) und **Demeter** (Ackerbau).',
    '## Das Ende und der Neubeginn',
    'Die antiken Spiele fanden über tausend Jahre lang statt. Nachdem das Christentum Staatsreligion geworden war, endeten sie um **393/394 n. Chr.**, wohl nach einem Verbot heidnischer Feste durch Kaiser Theodosius. **1896** ließ der Franzose **Pierre de Coubertin** sie in **Athen** als moderne Olympische Spiele wieder aufleben.'
  ],
  einfach:[
    'Die **Olympischen Spiele** waren ein Fest für den Gott **Zeus**. Sie fanden ab 776 v. Chr. alle **vier Jahre** in **Olympia** statt.',
    'Während der Spiele war **Frieden**.',
    'Es gab **Laufen**, Ringen, Faustkampf, Fünfkampf und **Wagenrennen**.',
    'Mitmachen durften nur **freie griechische Männer**. Verheiratete Frauen durften nicht zuschauen.',
    'Der Sieger bekam einen **Kranz aus Olivenzweigen** und zu Hause viel Ruhm.',
    'Die Griechen glaubten an **viele Götter** auf dem Berg **Olymp**: Zeus, Hera, Poseidon, Athene und andere.',
    'Seit **1896** gibt es wieder Olympische Spiele.'
  ],
  vertiefung:[
    {titel:'Doping und Betrug in der Antike?', text:[
      'Auch in der Antike gab es Betrug. Wer bei Bestechung erwischt wurde, musste eine hohe Strafe zahlen. Von dem Geld wurden **Zeus-Statuen** (Zanes) aufgestellt, auf deren Sockeln der Name des Betrügers stand – für alle sichtbar am Weg ins Stadion.',
      'Gegen Bestechung schworen die Athleten vor den Spielen einen Eid am Altar des Zeus.'
    ]}
  ],
  wusstest:[
    'Das **olympische Feuer** wird bis heute in Olympia mit einem Hohlspiegel durch Sonnenstrahlen entzündet.',
    'Der **Marathonlauf** war in der Antike keine olympische Disziplin – er wurde erst 1896 erfunden.',
    'Im antiken Olympia gab es **keine Silber- und Bronzemedaille** – nur der Sieger zählte.'
  ],
  quelle:{
    titel:'Der Diskuswerfer',
    bild:'diskuswerfer',
    einleitung:'Der Bildhauer **Myron** schuf um 450 v. Chr. die Bronzefigur eines Diskuswerfers. Das Original ist verloren; erhalten sind römische Marmorkopien.',
    fragen:['Beschreibe die Haltung des Athleten. In welchem Moment der Bewegung ist er dargestellt?', 'Was wollte der Künstler mit dieser Darstellung zeigen (Körper, Schönheit, Kraft)?', 'Warum gibt es von vielen griechischen Werken nur römische Kopien?'],
    hilfe:'Kurz vor dem Abwurf, maximale Ausholbewegung – Spannung und Ruhe zugleich. Ideal des schönen, trainierten, ausgeglichenen Körpers (Harmonie). Bronze wurde oft eingeschmolzen; Römer bewunderten griechische Kunst und ließen sie in Marmor kopieren.'
  },
  glossar:[
    ['Olympiade','Zeitraum von vier Jahren zwischen zwei Olympischen Spielen.'],
    ['Heiligtum','Geweihter Bezirk mit Tempeln und Altären für eine Gottheit.'],
    ['Olymp','Höchster Berg Griechenlands, Wohnsitz der Götter.'],
    ['Pankration','Antiker Kampfsport, Mischung aus Ringen und Faustkampf.'],
    ['Polytheismus','Glaube an viele Götter.']
  ],
  merksatz:'Die Olympischen Spiele waren ein religiöses Fest für Zeus, das ab 776 v. Chr. alle vier Jahre in Olympia stattfand. Teilnehmen durften nur freie griechische Männer; der Sieger erhielt einen Olivenkranz und großen Ruhm. Die Spiele und die gemeinsamen Götter verbanden alle Griechen. Seit 1896 gibt es moderne Olympische Spiele.',
  quiz:[
    {f:'Zu Ehren welches Gottes fanden die Spiele statt?', a:['Poseidon','Zeus','Apollon','Ares'], r:1, e:''},
    {f:'Was bekam der Sieger in Olympia?', a:['eine Goldmedaille','einen Olivenkranz','ein Pferd','Geld'], r:1, e:'Zu Hause gab es aber viele Belohnungen.'},
    {f:'Wer durfte an den Spielen teilnehmen?', a:['alle Menschen','nur freie griechische Männer','auch Sklaven','nur Spartaner'], r:1, e:''},
    {f:'Wann wurden die modernen Olympischen Spiele gegründet?', a:['776 v. Chr.','393 n. Chr.','1896','1972'], r:2, e:'In Athen, durch Pierre de Coubertin.'}
  ],
  sortieren:{items:[
    {t:'Erste Olympische Spiele (Überlieferung)', j:-776, jt:'776 v. Chr.'},
    {t:'Myron schafft den Diskuswerfer', j:-450, jt:'um 450 v. Chr.'},
    {t:'Kyniska siegt im Wagenrennen', j:-396, jt:'396 v. Chr.'},
    {t:'Ende der antiken Spiele', j:394, jt:'um 393/394 n. Chr.'},
    {t:'Erste moderne Olympische Spiele in Athen', j:1896, jt:'1896'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Götter und ihre Zuständigkeit', anweisung:'Ordne zu.', paare:[['Zeus','Göttervater, Blitz'],['Poseidon','Meer'],['Athene','Weisheit, Schutz Athens'],['Hermes','Götterbote'],['Demeter','Ackerbau'],['Ares','Krieg']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Spiele fanden alle {vier} Jahre in {Olympia} statt. Während der Spiele herrschte der olympische {Frieden}. Der kürzeste Lauf hieß {Stadionlauf}. Der Sieger bekam einen {Olivenkranz}. Die modernen Spiele gibt es seit {1896}.', extra:['zwei','Athen','Goldmedaille','1776']},
    {typ:'kategorien', titel:'Antike oder heute?', anweisung:'Gilt das für die antiken oder die modernen Spiele?', kategorien:['antike Spiele','moderne Spiele'], items:[['Frauen dürfen teilnehmen',1],['religiöses Fest für Zeus',0],['Athleten treten nackt an',0],['Gold, Silber und Bronze',1],['Sportler aus aller Welt',1],['immer am selben Ort',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Der Marathonlauf war eine antike olympische Disziplin.', false, 'Er wurde 1896 eingeführt.'],
      ['Eine Frau konnte das Wagenrennen gewinnen.', true, 'Kyniska 396 v. Chr. – als Besitzerin der Pferde.'],
      ['Die griechischen Götter galten als vollkommen und fehlerlos.', false, 'Sie verhielten sich oft wie Menschen.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Vergleiche in einer Tabelle die antiken und die modernen Olympischen Spiele (mind. fünf Punkte).'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Eine griechische Gottheit', auftrag:'Wähle einen Gott oder eine Göttin und erstelle einen Steckbrief mit Zeichnung.', vorlageTitel:'Götter-Steckbrief', felder:['Name (griechisch / römisch)','Zuständig für','Erkennungszeichen','Familie','Eine Geschichte (Mythos) in 3 Sätzen'], links:[KLEX('Griechische Mythologie'), KZM]},
    {typ:'plakat', stufe:2, titel:'Olympia damals', auftrag:'Gestalte ein Werbeplakat für die Spiele im Jahr 400 v. Chr. – so, wie ein Herold sie angekündigt haben könnte.', kriterien:['Ort, Zeit, Gott','Disziplinen','Regeln (wer darf teilnehmen?)','olympischer Frieden','Preis','griechische Gestaltung (Säulen, Muster)']},
    {typ:'textarbeit', stufe:3, titel:'Ein Kritiker der Sportler', auftrag:'Lies die Kritik und bearbeite die Aufgaben.', text:['Der Dichter **Xenophanes** (um 570–475 v. Chr.) beschwerte sich sinngemäß: Ein Olympiasieger bekommt Ehrenplätze, Essen auf Staatskosten und Geschenke. Dabei ist er nicht so viel wert wie ich mit meiner Weisheit. Denn auch wenn ein guter Faustkämpfer oder Läufer in der Stadt lebt, wird die Stadt dadurch nicht besser regiert und die Speicher werden nicht voller.'], herkunft:'Xenophanes, Fragment 2 (nach Athenaios); sinngemäß zusammengefasst für diese Lernseite.', schritte:['Fasse die Kritik in zwei Sätzen zusammen.', 'Welche Belohnungen für Sieger nennt Xenophanes?', 'Übertrage die Kritik auf heute: Verdienen Profisportler zu viel? Schreibe eine begründete Stellungnahme.']}
  ],
  lehrer:'Motivierendes Thema; die Kategorien-Übung eignet sich als Einstieg im Plenum. Fächerverbindung Sport möglich (antiker Fünfkampf).',
  quellen:[
    {titel:'Internationales Olympisches Komitee: Ancient Olympic Games', url:'https://www.olympics.com', info:'englisch'},
    PW('Olympische Spiele Antike'),
    {titel:'Ulrich Sinn: Das antike Olympia. Götter, Spiel und Kunst. München: C. H. Beck 2004'},
    KLEX('Olympische Spiele')
  ]
};

GB.themen['an-athen'] = {
  mira:'Wir besuchen jetzt eine Versammlung, die die Welt verändert hat. Tausende Männer sitzen auf einem Hügel in Athen und stimmen über Krieg und Frieden ab. Das Wort dafür kennen wir bis heute: <b>Demokratie</b>. Aber Achtung – nicht alle durften mitmachen.',
  bilder:['pnyx','ostrakon'],
  text:[
    '## Vom Adel zum Volk',
    'Lange herrschten auch in Athen die **Adligen**, die reichsten Familien. Viele Bauern verschuldeten sich und gerieten in **Schuldknechtschaft**: Wer seine Schulden nicht zahlen konnte, wurde Sklave seines Gläubigers. Es drohten Aufstände. Um 594 v. Chr. erhielt der Politiker **Solon** den Auftrag, neue Gesetze zu machen. Er **schaffte die Schuldknechtschaft ab** und teilte die Bürger nach ihrem Vermögen ein. Je reicher, desto mehr Rechte – aber auch die Ärmeren durften nun an der Volksversammlung teilnehmen.',
    'Um **508/507 v. Chr.** ordnete **Kleisthenes** die Bürgerschaft neu. Er teilte sie in zehn neue Bezirke (Phylen) ein, in denen Menschen aus Stadt, Küste und Binnenland gemischt waren. So brach er die Macht der Adelsfamilien. Damit begann die **Demokratie** – griechisch für **„Herrschaft des Volkes“** (demos = Volk, kratos = Macht).',
    '## Wie funktionierte die Demokratie?',
    'Das wichtigste Organ war die **Volksversammlung** (Ekklesia). Sie traf sich etwa 40-mal im Jahr auf dem Hügel **Pnyx**. Jeder Bürger durfte sprechen und abstimmen – mit erhobener Hand. Sie entschied über **Gesetze**, **Krieg und Frieden**, Verträge und Ausgaben.',
    'Der **Rat der 500** bereitete die Versammlungen vor. Seine Mitglieder wurden jedes Jahr **ausgelost** – 50 aus jedem Bezirk. Auch fast alle anderen Ämter und die Richter an den **Volksgerichten** wurden **ausgelost**, damit jeder Bürger die gleiche Chance hatte und niemand zu mächtig wurde. Nur die zehn **Strategen** (Feldherren) wurden **gewählt**, weil man dafür Erfahrung brauchte. Unter dem Politiker **Perikles** (um 461–429 v. Chr.) erhielten Ratsmitglieder und Richter ein **Tagegeld** (Diäten), damit auch ärmere Bürger mitmachen konnten.',
    '## Das Scherbengericht',
    'Um zu verhindern, dass ein einzelner Politiker zum Alleinherrscher (**Tyrann**) wurde, gab es den **Ostrakismos** (Scherbengericht): Einmal im Jahr konnten die Bürger auf Tonscherben (**Ostraka**) den Namen eines Mannes ritzen, den sie für gefährlich hielten. Erhielt jemand die meisten Stimmen (bei mindestens 6000 abgegebenen Scherben), musste er für **zehn Jahre** die Stadt verlassen – ohne Strafe, ohne Verlust seines Besitzes. Archäologen haben Tausende solcher Scherben gefunden.',
    '## Demokratie – aber nicht für alle',
    'In Athen und Umgebung lebten im 5. Jahrhundert v. Chr. vielleicht 250.000 bis 300.000 Menschen. **Bürger** mit politischen Rechten waren aber nur die **freien Männer**, deren Eltern Athener waren – vielleicht **30.000 bis 40.000**. Ausgeschlossen waren **Frauen**, die **Metöken** (zugezogene Fremde, die oft seit Generationen in Athen lebten, Steuern zahlten und Kriegsdienst leisteten) und die vielen **Sklaven**. Die Demokratie Athens war also eine Demokratie einer **Minderheit**.',
    '## Damals und heute',
    'Athen hatte eine **direkte Demokratie**: Die Bürger entschieden selbst. Heute haben wir meist eine **repräsentative Demokratie**: Wir wählen Abgeordnete, die für uns entscheiden. Und heute gilt: **Alle** erwachsenen Staatsbürgerinnen und Staatsbürger dürfen wählen – unabhängig von Geschlecht und Vermögen.'
  ],
  einfach:[
    'Früher herrschten in Athen die **Reichen**. Arme Bauern konnten zu Sklaven werden, wenn sie Schulden hatten.',
    '**Solon** verbot das. **Kleisthenes** führte um 508 v. Chr. die **Demokratie** ein. Das heißt „Herrschaft des Volkes“.',
    'Die Bürger trafen sich in der **Volksversammlung**. Dort stimmten sie über Gesetze und Krieg ab.',
    'Viele Ämter wurden **ausgelost**. So hatte jeder Bürger eine Chance.',
    'Beim **Scherbengericht** konnten die Bürger einen gefährlichen Politiker für zehn Jahre aus der Stadt schicken.',
    'Aber: Nur **freie Männer** aus Athen durften mitmachen. **Frauen, Fremde und Sklaven** nicht.',
    'Heute dürfen **alle** Erwachsenen wählen.'
  ],
  vertiefung:[
    {titel:'Losen statt Wählen – eine gute Idee?', text:[
      'Für die Athener war das **Los** besonders demokratisch: Jeder hatte die gleiche Chance, und Reichtum oder Beliebtheit spielten keine Rolle. Wahlen galten eher als Vorteil für Reiche und Bekannte.',
      'Heute wird das Losverfahren wieder diskutiert: In einigen Ländern und auch in Deutschland gibt es **ausgeloste Bürgerräte**, die Empfehlungen für die Politik erarbeiten.'
    ]}
  ],
  wusstest:[
    'Für die Volksversammlung trieben Sklaven mit einem **rot gefärbten Seil** säumige Bürger von der Agora zur Pnyx – wer rote Farbe an der Kleidung hatte, musste eine Strafe zahlen.',
    'Einige erhaltene Scherben tragen den Namen **Themistokles** in immer derselben Handschrift – vielleicht hatten seine Gegner sie vorbereitet.',
    'Das Wort **„Idiot“** kommt vom griechischen *idiotes*: ein Bürger, der sich nur um Privates kümmert und nicht um die Polis.'
  ],
  quelle:{
    titel:'Perikles über die Demokratie',
    text:'Unsere Verfassung heißt Demokratie, weil der Staat nicht auf wenige, sondern auf die Mehrheit ausgerichtet ist. Vor dem Gesetz sind im privaten Streit alle gleich. Wer ein Amt bekommt, bekommt es wegen seiner Tüchtigkeit, nicht wegen seiner Herkunft. Und wer arm ist, aber der Stadt etwas Gutes tun kann, wird daran nicht wegen seiner Armut gehindert. … Wer sich um die Politik gar nicht kümmert, den halten wir nicht für einen ruhigen, sondern für einen nutzlosen Bürger.',
    herkunft:'Thukydides, Geschichte des Peloponnesischen Krieges II, 37 und 40 (Rede des Perikles auf die Gefallenen, 431 v. Chr., von Thukydides wiedergegeben); vereinfacht übersetzt für diese Lernseite.',
    fragen:['Welche Merkmale der Demokratie nennt Perikles?', 'Vergleiche mit dem Sachtext: Stimmt es, dass der Staat „auf die Mehrheit“ ausgerichtet war? Begründe.', 'Die Rede hielt Perikles bei einer Trauerfeier für gefallene Soldaten. Welche Absicht könnte er gehabt haben?', 'Wie denkst du über den letzten Satz? Beziehe ihn auf heute.'],
    hilfe:'Merkmale: Herrschaft der Mehrheit, Gleichheit vor dem Gesetz, Ämter nach Leistung, Arme nicht ausgeschlossen, politische Beteiligung als Pflicht. Kritik: „Mehrheit“ nur der Bürger (ca. 10–15 % der Bevölkerung); Frauen, Metöken, Sklaven ausgeschlossen. Absicht: Stolz auf Athen wecken, Opfer rechtfertigen, Kriegswillen stärken (Lobrede, idealisiert; zudem von Thukydides nachträglich formuliert). Heute: Bezug zu Wahlbeteiligung, Engagement.'
  },
  glossar:[
    ['Demokratie','„Herrschaft des Volkes“: Die Bürger bestimmen über die Politik.'],
    ['Volksversammlung','Versammlung aller Bürger, die über Gesetze, Krieg und Frieden abstimmte (Ekklesia).'],
    ['Ostrakismos','Scherbengericht: Verbannung eines Politikers für zehn Jahre durch Abstimmung.'],
    ['Metöken','Zugezogene Fremde in Athen, frei, aber ohne politische Rechte.'],
    ['direkte Demokratie','Die Bürger entscheiden selbst, nicht über gewählte Vertreter.']
  ],
  merksatz:'Durch die Reformen Solons (594 v. Chr.) und Kleisthenes’ (508/507 v. Chr.) entstand in Athen die erste Demokratie. Die Bürger entschieden in der Volksversammlung direkt über Politik; viele Ämter wurden ausgelost, das Scherbengericht schützte vor Tyrannen. Politische Rechte hatten aber nur freie athenische Männer – Frauen, Metöken und Sklaven waren ausgeschlossen.',
  quiz:[
    {f:'Was bedeutet „Demokratie“?', a:['Herrschaft der Reichen','Herrschaft des Volkes','Herrschaft eines Königs','Herrschaft der Priester'], r:1, e:''},
    {f:'Was schaffte Solon ab?', a:['die Volksversammlung','die Schuldknechtschaft','die Olympischen Spiele','die Sklaverei'], r:1, e:''},
    {f:'Wie wurden die meisten Ämter in Athen vergeben?', a:['durch Erbe','durch Los','durch Kauf','durch den König'], r:1, e:'Nur die Strategen wurden gewählt.'},
    {f:'Was passierte beim Scherbengericht?', a:['Ein Politiker wurde zum Tode verurteilt.','Ein Politiker musste für zehn Jahre die Stadt verlassen.','Ein neuer König wurde gewählt.','Töpfer wurden bestraft.'], r:1, e:''},
    {f:'Wer hatte in Athen KEINE politischen Rechte?', a:['freie athenische Männer','Frauen, Metöken und Sklaven','Strategen','Ratsmitglieder'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Solons Reformen', j:-594, jt:'594 v. Chr.'},
    {t:'Kleisthenes begründet die Demokratie', j:-508, jt:'508/507 v. Chr.'},
    {t:'Perikles prägt die Politik Athens', j:-461, jt:'ab ca. 461 v. Chr.'},
    {t:'Gefallenenrede des Perikles', j:-431, jt:'431 v. Chr.'},
    {t:'Frauenwahlrecht in Deutschland', j:1918, jt:'1918'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Die Einrichtungen der Demokratie', anweisung:'Ordne zu.', paare:[['Volksversammlung','entscheidet über Gesetze, Krieg und Frieden'],['Rat der 500','bereitet die Versammlungen vor'],['Strategen','gewählte Feldherren'],['Volksgerichte','ausgeloste Richter'],['Scherbengericht','verbannt gefährliche Politiker']]},
    {typ:'kategorien', titel:'Wer durfte mitbestimmen?', anweisung:'Ordne die Personen zu.', kategorien:['politische Rechte','keine politischen Rechte'], items:[['ein 30-jähriger Bauer, Sohn athenischer Eltern',0],['seine Ehefrau',1],['ein Töpfer aus Korinth, seit 20 Jahren in Athen',1],['ein Sklave im Silberbergwerk',1],['ein armer Ruderer der Flotte, Athener',0],['ein reicher Adliger aus Athen',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Um 508 v. Chr. führte {Kleisthenes} die Demokratie ein. Die Bürger trafen sich in der {Volksversammlung} auf der Pnyx. Viele Ämter wurden {ausgelost}. Beim {Scherbengericht} konnte ein Politiker verbannt werden. Unter {Perikles} gab es Tagegeld. Ausgeschlossen waren Frauen, {Metöken} und Sklaven.', extra:['Solon','gewählt','Senat']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Athen war eine repräsentative Demokratie wie Deutschland heute.', false, 'Athen hatte eine direkte Demokratie.'],
      ['Wer verbannt wurde, verlor seinen ganzen Besitz.', false, 'Er durfte seinen Besitz behalten.'],
      ['Tagegeld sollte auch Armen die Teilnahme ermöglichen.', true, ''],
      ['Etwa die Hälfte der Einwohner Athens hatte politische Rechte.', false, 'Nur etwa 10–15 Prozent.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne ein Schaubild der athenischen Demokratie (Bürger → Volksversammlung, Rat der 500, Gerichte, Strategen; Ausgeschlossene am Rand).'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Eine Scherbe gegen …', auftrag:'Gestalte aus Pappe oder einem Blumentopfscherben-Nachbau ein Ostrakon und erkläre auf der Rückseite das Scherbengericht.', vorlageTitel:'Das Scherbengericht', felder:['Wozu diente es?','Wie lief es ab?','Wie viele Stimmen waren nötig?','Was passierte mit dem Verbannten?','Meine Meinung dazu']},
    {typ:'schreiben', stufe:2, titel:'Ein Tag in der Volksversammlung', auftrag:'Schreibe aus Sicht eines athenischen Bürgers einen Bericht über eine Versammlung auf der Pnyx, in der über einen Krieg abgestimmt wird. Baue mind. fünf Fachbegriffe ein. Erwähne auch, wer nicht dabei sein darf.', kriterien:['Ablauf: Rede, Gegenrede, Abstimmung','mind. fünf Fachbegriffe','Hinweis auf Ausgeschlossene','eigene Gedanken der Person']},
    {typ:'textarbeit', stufe:3, titel:'Demokratie damals und heute', auftrag:'Vergleiche die athenische Demokratie mit der Demokratie in Deutschland.', schritte:['Lege eine Tabelle an: Wer darf wählen/abstimmen? Wie werden Entscheidungen getroffen? Wie werden Ämter vergeben? Schutz vor Machtmissbrauch?', 'Recherchiere für Deutschland die passenden Angaben (Bundestag, Wahlrecht ab 18, Gewaltenteilung, Grundgesetz).', 'Beurteile: War Athen eine „echte“ Demokratie? Begründe in einem kurzen Text.'], links:[{titel:'HanisauLand – Politik für Kinder (bpb)', url:'https://www.hanisauland.de'}, {titel:'Bundeszentrale für politische Bildung', url:'https://www.bpb.de'}], erwartung:'Athen: nur freie Männer, direkte Abstimmung, Los, Ostrakismos. Deutschland: alle Staatsbürger ab 18 (teils 16), repräsentativ (Wahlen), Wahl/Ernennung, Gewaltenteilung/Verfassungsgericht. Urteil: für ihre Zeit revolutionär, nach heutigen Maßstäben eingeschränkt.'}
  ],
  lehrer:'Kernthema mit Bezug zur Gemeinschaftskunde. Die Kategorien-Übung macht den Ausschluss großer Gruppen konkret. Quelle Perikles: Absicht der Rede und Überlieferung durch Thukydides thematisieren.',
  quellen:[
    {titel:'Bundeszentrale für politische Bildung: Demokratie', url:'https://www.bpb.de'},
    {titel:'Thukydides: Der Peloponnesische Krieg, Buch II (z. B. Reclam)'},
    {titel:'Jochen Bleicken: Die athenische Demokratie. Paderborn: Schöningh (UTB), 4. Aufl. 1995'},
    {titel:'HanisauLand', url:'https://www.hanisauland.de'}
  ]
};
})();
