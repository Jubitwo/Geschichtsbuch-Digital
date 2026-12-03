/* Epoche 5: Frühe Neuzeit – Teil 1 (Renaissance, Entdeckungen, Amerika) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['fn-renaissance'] = {
  mira:'Um 1450 erfindet ein Goldschmied in Mainz eine Maschine, die die Welt mehr verändert als jeder König: die <b>Druckpresse</b>. Gleichzeitig entdecken Künstler und Gelehrte die Antike neu und stellen den <b>Menschen</b> in den Mittelpunkt. Und ein Schwabe beweist, wie sich die Planeten bewegen.',
  bilder:['gutenbergbibel','vitruv'],
  text:[
    '## Eine „Wiedergeburt“ der Antike',
    'Im 14. und 15. Jahrhundert begannen Gelehrte in **Italien**, besonders in **Florenz**, die Werke der antiken Griechen und Römer neu zu lesen und zu bewundern. Sie wollten die Kunst und das Wissen der Antike wiederbeleben. Diese Zeit nennt man **Renaissance** (französisch „Wiedergeburt“). Reiche Kaufmannsfamilien wie die **Medici** in Florenz bezahlten Künstler und Gelehrte.',
    'Die Gelehrten nannten sich **Humanisten** (von lateinisch *humanitas*, Menschlichkeit). Sie lasen die antiken Texte im Original, lernten Griechisch und Hebräisch und betonten die Würde und die Fähigkeiten des **einzelnen Menschen**. Nicht nur das Jenseits, auch das Leben auf der Erde war ihnen wichtig. Der berühmteste Humanist war **Erasmus von Rotterdam**.',
    '## Neue Kunst',
    'Künstler malten nun mit der **Zentralperspektive**: Bilder bekamen räumliche Tiefe wie ein Blick durchs Fenster. Sie studierten den menschlichen Körper genau, manche sezierten sogar Leichen. **Leonardo da Vinci** (1452–1519) war Maler (Mona Lisa), Erfinder, Ingenieur und Naturforscher zugleich. **Michelangelo** schuf die Statue des David und malte die Decke der **Sixtinischen Kapelle** in Rom. In Deutschland war **Albrecht Dürer** aus Nürnberg der berühmteste Künstler.',
    '## Die Revolution des Buchdrucks',
    'Um **1450** entwickelte **Johannes Gutenberg** in **Mainz** den Buchdruck mit **beweglichen Metallbuchstaben** (Lettern). Die Buchstaben wurden einzeln gegossen, zu Zeilen und Seiten zusammengesetzt, mit Farbe eingeschwärzt und mit einer **Presse** auf Papier gedruckt. Danach konnte man sie für neue Texte wiederverwenden. Um 1454/55 erschien die **Gutenberg-Bibel** in etwa 180 Exemplaren.',
    'Bücher wurden dadurch **viel billiger** und schneller herstellbar. Bis 1500 gab es in über 250 europäischen Städten Druckereien; vermutlich wurden bis dahin schon über zehn Millionen Bücher gedruckt. Wissen, Ideen – und bald auch Streitschriften und Flugblätter – verbreiteten sich so schnell wie nie zuvor. Ohne den Buchdruck hätte es die **Reformation** in dieser Form nicht gegeben.',
    '## Ein neues Bild vom Himmel',
    'Im Mittelalter glaubte man, die **Erde** stehe im Mittelpunkt des Weltalls. **Nikolaus Kopernikus** veröffentlichte **1543** die Lehre, dass sich die Erde und die anderen Planeten um die **Sonne** drehen. Der in **Weil der Stadt** geborene und in **Tübingen** ausgebildete **Johannes Kepler** berechnete um 1609, dass die Planeten auf **Ellipsen** um die Sonne laufen. **Galileo Galilei** beobachtete mit einem Fernrohr die Monde des Jupiter. Weil das kirchliche Lehren widersprach, wurde Galilei **1633** verurteilt und musste seine Ansicht widerrufen. Trotzdem setzte sich das neue Weltbild durch: Man begann, die Natur durch **Beobachtung, Messung und Experiment** zu erforschen.'
  ],
  einfach:[
    'Ab etwa 1400 begeisterten sich Gelehrte in **Italien** für die **Antike**. Diese Zeit heißt **Renaissance** („Wiedergeburt“).',
    'Die **Humanisten** stellten den **Menschen** in den Mittelpunkt.',
    'Künstler wie **Leonardo da Vinci** und **Michelangelo** malten Bilder mit räumlicher Tiefe.',
    'Um **1450** erfand **Johannes Gutenberg** in Mainz den **Buchdruck** mit beweglichen Buchstaben.',
    'Bücher wurden billiger. Wissen verbreitete sich schnell.',
    '**Kopernikus** sagte: Die Erde dreht sich um die **Sonne**. **Johannes Kepler** aus Weil der Stadt berechnete die Bahnen der Planeten.'
  ],
  vertiefung:[
    {titel:'Universitäten im Südwesten', text:[
      'Auch in Südwestdeutschland wurden damals Universitäten gegründet: **Freiburg** (1457) und **Tübingen** (1477, von Graf Eberhard im Bart). Der Humanist **Johannes Reuchlin** aus Pforzheim lehrte in Tübingen und war einer der besten Kenner der hebräischen Sprache. Er verteidigte jüdische Bücher gegen Gelehrte, die sie verbrennen lassen wollten.',
      'Am **Tübinger Stift** studierten später berühmte Männer wie Johannes Kepler, Hegel, Hölderlin und Schelling.'
    ]}
  ],
  region:{titel:'Johannes Kepler aus Weil der Stadt', text:'**Johannes Kepler** wurde 1571 in **Weil der Stadt** geboren und studierte in **Tübingen**. Seine drei Gesetze der Planetenbewegung gelten bis heute. In Weil der Stadt erinnert das **Kepler-Museum** an ihn. Ein NASA-Weltraumteleskop, das Tausende Planeten bei anderen Sternen fand, trug seinen Namen: **Kepler**.'},
  wusstest:[
    'Leonardo da Vinci schrieb seine Notizen oft in **Spiegelschrift** – von rechts nach links.',
    'Eine Seite der Gutenberg-Bibel hat **42 Zeilen** – darum heißt sie auch „B42“.',
    'Galilei wurde von der katholischen Kirche erst **1992** offiziell rehabilitiert.'
  ],
  quelle:{
    titel:'Pico della Mirandola über die Würde des Menschen',
    text:'Gott sprach zum Menschen: „Wir haben dir keinen festen Platz, keine eigene Gestalt und keine besondere Aufgabe gegeben, Adam, damit du den Platz, die Gestalt und die Aufgaben, die du dir selbst wünschst, nach deinem eigenen Willen und Urteil haben und besitzen kannst. … Du sollst dich selbst formen, wie du willst. Du kannst zum Niedrigeren, zu den Tieren, entarten; du kannst dich aber auch zum Höheren, zum Göttlichen, erheben.“',
    herkunft:'Giovanni Pico della Mirandola, Rede über die Würde des Menschen, 1486; gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Was ist nach Pico das Besondere am Menschen?', 'Vergleiche mit der Ständeordnung des Mittelalters: Was ist neu?', 'Welche Verantwortung ergibt sich daraus für jeden Menschen?', 'Erkennst du diese Idee in unserer heutigen Gesellschaft wieder?'],
    hilfe:'Der Mensch hat keinen festgelegten Platz; er kann frei wählen und sich selbst formen. Neu: Nicht Geburt bestimmt den Platz, sondern Wille und Urteil des Einzelnen. Verantwortung: Man ist für sich selbst verantwortlich, kann sich zum Guten oder Schlechten entwickeln. Heute: freie Berufswahl, Selbstbestimmung, Menschenwürde (Art. 1 GG).'
  },
  glossar:[
    ['Renaissance','„Wiedergeburt“ der antiken Kunst und Bildung (ca. 1400–1600).'],
    ['Humanismus','Bildungsbewegung, die den Menschen und die antiken Texte in den Mittelpunkt stellte.'],
    ['Zentralperspektive','Darstellung räumlicher Tiefe in Bildern.'],
    ['Buchdruck','Herstellung von Büchern mit beweglichen Lettern und einer Druckpresse.'],
    ['heliozentrisches Weltbild','Die Sonne steht im Mittelpunkt, die Planeten kreisen um sie.']
  ],
  merksatz:'In der Renaissance (ab ca. 1400) entdeckten Humanisten und Künstler die Antike neu und stellten den Menschen in den Mittelpunkt. Um 1450 erfand Gutenberg den Buchdruck mit beweglichen Lettern – Wissen verbreitete sich schnell. Kopernikus, Kepler und Galilei begründeten das heliozentrische Weltbild und eine Wissenschaft, die auf Beobachtung und Messung beruht.',
  quiz:[
    {f:'Was bedeutet „Renaissance“?', a:['Erneuerung der Kirche','Wiedergeburt','Entdeckung','Revolution'], r:1, e:''},
    {f:'Was war das Neue an Gutenbergs Erfindung?', a:['Papier','bewegliche Metalllettern','Tinte','Bücher überhaupt'], r:1, e:''},
    {f:'Was besagt das heliozentrische Weltbild?', a:['Die Erde ist flach.','Die Erde steht im Mittelpunkt.','Die Planeten kreisen um die Sonne.','Die Sonne kreist um den Mond.'], r:2, e:''},
    {f:'Wo wurde Johannes Kepler geboren?', a:['in Florenz','in Weil der Stadt','in Mainz','in Rom'], r:1, e:''},
    {f:'Wer malte die Decke der Sixtinischen Kapelle?', a:['Leonardo','Dürer','Michelangelo','Gutenberg'], r:2, e:''}
  ],
  sortieren:{items:[
    {t:'Gutenberg erfindet den Buchdruck', j:1450, jt:'um 1450'},
    {t:'Gründung der Universität Tübingen', j:1477, jt:'1477'},
    {t:'Picos Rede über die Würde des Menschen', j:1486, jt:'1486'},
    {t:'Michelangelo malt die Sixtinische Kapelle aus', j:1508, jt:'1508–1512'},
    {t:'Kopernikus veröffentlicht das neue Weltbild', j:1543, jt:'1543'},
    {t:'Galilei wird verurteilt', j:1633, jt:'1633'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Zeit der „Wiedergeburt“ der Antike heißt {Renaissance}. Gelehrte, die den Menschen in den Mittelpunkt stellten, hießen {Humanisten}. In Mainz erfand {Gutenberg} den Buchdruck. {Kopernikus} lehrte, dass die Erde um die Sonne kreist. {Kepler} berechnete die Planetenbahnen.', extra:['Reformation','Mönche','Luther','Galilei']},
    {typ:'zuordnen', titel:'Wer machte was?', anweisung:'Ordne zu.', paare:[['Leonardo da Vinci','Mona Lisa und Erfindungen'],['Michelangelo','Decke der Sixtinischen Kapelle'],['Albrecht Dürer','berühmtester deutscher Künstler'],['Erasmus von Rotterdam','berühmtester Humanist'],['Galileo Galilei','Jupitermonde mit dem Fernrohr']]},
    {typ:'kategorien', titel:'Mittelalter oder Renaissance?', anweisung:'Welches Denken passt eher zu welcher Zeit?', kategorien:['eher Mittelalter','eher Renaissance'], items:[['Die Erde steht im Mittelpunkt.',0],['Der Mensch kann sich selbst formen.',1],['Bücher werden von Hand abgeschrieben.',0],['Bücher werden gedruckt.',1],['Wissen durch Beobachtung und Messung',1],['Jeder hat seinen festen Platz durch Geburt.',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Renaissance begann in Italien.', true, ''],
      ['Gutenberg erfand das Papier.', false, 'Papier kam aus China; Gutenberg erfand den Druck mit beweglichen Lettern.'],
      ['Galilei wurde für seine Lehre von der Kirche verurteilt.', true, '1633.'],
      ['Die Universität Tübingen wurde 1477 gegründet.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne die Schritte des Buchdrucks (Lettern gießen – setzen – einfärben – pressen) als Ablaufschema.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Zeichnen mit Zentralperspektive', auftrag:'Zeichne eine Straße oder einen Raum mit Zentralperspektive: Setze einen Fluchtpunkt in die Mitte und lass alle Linien in die Tiefe darauf zulaufen.', kriterien:['Fluchtpunkt eingezeichnet','Linien laufen zum Fluchtpunkt','Gegenstände werden nach hinten kleiner']},
    {typ:'steckbrief', stufe:2, titel:'Johannes Kepler', auftrag:'Erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Johannes Kepler', felder:['Lebensdaten','Geburtsort','Ausbildung','Wichtigste Entdeckung','Wo er arbeitete','Was nach ihm benannt ist'], links:[KLEX('Johannes Kepler'), {titel:'Kepler-Museum Weil der Stadt', url:'https://www.kepler-museum.de'}]},
    {typ:'textarbeit', stufe:3, titel:'Medienrevolution damals und heute', auftrag:'Vergleiche die Erfindung des Buchdrucks mit der Erfindung des Internets.', schritte:['Wie veränderte der Buchdruck die Verbreitung von Wissen? Nenne drei Folgen.', 'Welche ähnlichen Folgen hat das Internet?', 'Welche Gefahren gab es damals (Flugblätter mit Hetze) und welche heute (Fake News)?', 'Schreibe ein Fazit (ca. 100 Wörter).']}
  ],
  lehrer:'Regionalbezug Kepler/Tübingen. Medienrevolution-Vergleich (Buchdruck – Internet) als Gegenwartsbezug. Buchdruck als Voraussetzung der Reformation betonen.',
  quellen:[
    {titel:'Gutenberg-Museum Mainz', url:'https://www.gutenberg-museum.de'},
    {titel:'Kepler-Museum Weil der Stadt', url:'https://www.kepler-museum.de'},
    {titel:'Volker Reinhardt: Die Renaissance in Italien. München: C. H. Beck (Wissen)'},
    PW('Renaissance'),
    KLEX('Renaissance')
  ]
};

GB.themen['fn-entdeckungen'] = {
  mira:'Pfeffer war im Mittelalter so wertvoll wie Silber. Wer einen Seeweg nach Indien fand, würde unglaublich reich. So begann ein Wettlauf auf den Weltmeeren – und eine Karte, auf der zum ersten Mal das Wort <b>„America“</b> steht, wurde von einem Mann aus der Gegend um Freiburg gezeichnet.',
  bilder:['waldseemueller','karavelle'],
  text:[
    '## Warum segelten sie los?',
    'Europäer wollten **Gewürze** wie Pfeffer, Zimt und Muskat, **Seide** und **Gold** aus Asien. Diese Waren kamen bisher über lange Landwege und durch viele Hände nach Europa – und wurden dabei immer teurer. Nachdem die **Osmanen** 1453 Konstantinopel erobert hatten, kontrollierten sie wichtige Handelswege. Die Europäer suchten deshalb einen **Seeweg nach Indien**. Dazu kamen andere Gründe: Abenteuerlust, Ruhm, der Wunsch, den **christlichen Glauben** zu verbreiten, und die Konkurrenz zwischen den Königreichen.',
    '## Neue Technik',
    'Möglich wurden die Fahrten durch neue Technik: die **Karavelle**, ein wendiges Schiff, das auch gegen den Wind kreuzen konnte; der **Kompass**; Geräte wie der **Jakobsstab** und das Astrolabium, mit denen man den Stand der Sterne und daraus die geografische Breite bestimmen konnte; und bessere **Seekarten**. Viele Gelehrte wussten längst, dass die Erde eine **Kugel** ist. Der Nürnberger **Martin Behaim** baute 1492 den ältesten erhaltenen **Globus** – Amerika fehlt darauf noch.',
    '## Die großen Fahrten',
    '**Portugal** tastete sich an der Küste Afrikas entlang nach Süden. **1488** umrundete **Bartolomeu Dias** die Südspitze Afrikas (Kap der Guten Hoffnung). **1498** erreichte **Vasco da Gama** auf diesem Weg **Indien**.',
    'Der Genuese **Christoph Kolumbus** glaubte, man könne Indien schneller erreichen, wenn man nach **Westen** segelt – er unterschätzte allerdings die Größe der Erde stark. Die Königin von **Spanien** bezahlte die Fahrt. Am **12. Oktober 1492** landete Kolumbus auf einer Insel der **Bahamas**. Er glaubte bis zu seinem Tod, in Asien gewesen zu sein; deshalb nannte er die Bewohner „Indios“. Tatsächlich hatte er einen für die Europäer **neuen Kontinent** erreicht – auf dem aber seit über 15.000 Jahren Menschen lebten.',
    '**1494** teilten Spanien und Portugal im **Vertrag von Tordesillas** die neu entdeckten Gebiete der Welt entlang einer Linie im Atlantik unter sich auf. Deshalb spricht man in **Brasilien** bis heute Portugiesisch. **1519–1522** gelang der Expedition von **Ferdinand Magellan** die erste **Weltumsegelung**. Magellan selbst starb unterwegs auf den Philippinen; von etwa 240 Männern kehrten nur 18 zurück.',
    '## Folgen',
    'Die Entdeckungen veränderten die ganze Welt. Zwischen Amerika und Europa wurden Pflanzen und Tiere ausgetauscht: Nach Europa kamen **Kartoffel, Mais, Tomate, Kakao, Tabak** und Truthahn; nach Amerika **Pferde, Rinder, Schweine, Weizen** – und gefährliche **Krankheiten** wie Pocken, gegen die die Bewohner Amerikas keine Abwehrkräfte hatten. Spanien und Portugal wurden reich. Für die Menschen in Amerika und Afrika begann eine Zeit der **Eroberung, Unterdrückung und Ausbeutung**.'
  ],
  einfach:[
    'Die Europäer wollten **Gewürze, Seide und Gold** aus Asien. Sie suchten einen **Seeweg nach Indien**.',
    'Neue **Schiffe** und Geräte wie der **Kompass** halfen ihnen.',
    '**1498** fand **Vasco da Gama** den Seeweg um Afrika nach Indien.',
    '**1492** segelte **Kolumbus** nach Westen. Er landete in **Amerika**, glaubte aber, er sei in Indien.',
    'Spanien und Portugal **teilten die Welt** unter sich auf.',
    'Nach Europa kamen **Kartoffel, Mais und Tomate**. Nach Amerika kamen Pferde – und **Krankheiten**, an denen viele Menschen starben.'
  ],
  vertiefung:[
    {titel:'Warum heißt Amerika „Amerika“?', text:[
      'Der Kartograf **Martin Waldseemüller**, der aus der Gegend von **Freiburg** stammte und dort studierte, zeichnete **1507** eine große Weltkarte. Er hatte die Reiseberichte des Italieners **Amerigo Vespucci** gelesen, der als einer der Ersten erkannte, dass es sich um einen eigenen Kontinent handelte.',
      'Waldseemüller schrieb deshalb auf den neuen Erdteil den Namen **„America“** – nach Amerigos Vornamen. Das einzige erhaltene Exemplar dieser Karte kaufte die US-Kongressbibliothek 2003; sie gilt als **„Geburtsurkunde Amerikas“**.'
    ]}
  ],
  region:{titel:'Ein Kartograf aus dem Breisgau', text:'**Martin Waldseemüller** wurde um 1470 in **Wolfenweiler** bei Freiburg geboren und studierte an der **Universität Freiburg**. Seine Weltkarte von 1507 mit dem Namen „America“ zeichnete er im lothringischen Saint-Dié. Auf seine Herkunft weist auch sein Name hin: Sein Vater war Metzger, später Ratsherr in Freiburg.'},
  wusstest:[
    'Kolumbus’ Flaggschiff **Santa María** lief an Weihnachten 1492 auf ein Riff und ging verloren.',
    'Pfeffer war so wertvoll, dass reiche Kaufleute spöttisch **„Pfeffersäcke“** genannt wurden.',
    'Ohne die Kartoffel aus Südamerika gäbe es weder **Pommes** noch **Spätzle mit Kartoffelsalat**.'
  ],
  quelle:{
    titel:'Kolumbus über die Bewohner der Insel',
    text:'Sie besitzen keine Waffen und kennen sie nicht einmal; denn als ich ihnen Schwerter zeigte, fassten sie sie an der Schneide und schnitten sich aus Unwissenheit. … Sie müssen gute Diener sein und klug, denn ich sehe, dass sie schnell alles nachsprechen, was man ihnen sagt. Ich glaube, sie würden leicht Christen werden. … Mit fünfzig Mann könnte man sie alle unterwerfen und mit ihnen machen, was man will.',
    herkunft:'Bordbuch des Christoph Kolumbus, Einträge vom 12. und 14. Oktober 1492 (überliefert in einer Abschrift von Bartolomé de Las Casas); gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Wie beschreibt Kolumbus die Menschen, die er trifft?', 'Was plant er offenbar mit ihnen? Belege mit dem Text.', 'Welche Absichten der Europäer werden hier deutlich?', 'Wie hätten die Bewohner der Insel die Ankunft der Fremden wohl beschrieben?'],
    hilfe:'Friedlich, ohne Waffen, lernfähig, bekehrbar – aber aus europäischer, überlegener Sicht. Er plant Unterwerfung, Dienst (Ausbeutung) und Bekehrung: „gute Diener“, „mit fünfzig Mann unterwerfen“. Absichten: Herrschaft, Arbeitskräfte, Gold, Mission. Perspektive der Taíno: fremde, bewaffnete Männer auf großen Schiffen, Neugier, später Angst.'
  },
  glossar:[
    ['Karavelle','Kleines, wendiges Segelschiff der Entdeckungsfahrten.'],
    ['Seeweg','Verbindung über das Meer.'],
    ['Vertrag von Tordesillas','Aufteilung der neu entdeckten Gebiete zwischen Spanien und Portugal (1494).'],
    ['Weltumsegelung','Fahrt mit dem Schiff einmal um die Erde.'],
    ['Kolumbianischer Austausch','Austausch von Pflanzen, Tieren und Krankheiten zwischen Amerika und Europa/Afrika.']
  ],
  merksatz:'Auf der Suche nach einem Seeweg zu den Gewürzen Asiens erreichte Kolumbus 1492 Amerika, Vasco da Gama 1498 Indien; Magellans Expedition umsegelte 1519–1522 die Welt. Neue Schiffe und Navigationsgeräte machten das möglich. Spanien und Portugal teilten die Welt auf. Der Austausch von Pflanzen, Tieren und Krankheiten veränderte die Welt; für die Menschen Amerikas begann eine Zeit der Eroberung.',
  quiz:[
    {f:'Was suchten die Europäer vor allem?', a:['neues Land zum Wohnen','einen Seeweg zu den Gewürzen Asiens','den Nordpol','neue Religionen'], r:1, e:''},
    {f:'Wo landete Kolumbus 1492?', a:['in Indien','auf einer Insel der Bahamas','in Brasilien','in China'], r:1, e:''},
    {f:'Wer erreichte 1498 als Erster auf dem Seeweg Indien?', a:['Kolumbus','Magellan','Vasco da Gama','Dias'], r:2, e:''},
    {f:'Woher hat Amerika seinen Namen?', a:['von Kolumbus','von Amerigo Vespucci','von einem Indianerstamm','von einem König'], r:1, e:'Eingetragen von Martin Waldseemüller 1507.'},
    {f:'Was kam aus Amerika nach Europa?', a:['Pferde','Kartoffel und Mais','Weizen','Pocken'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Osmanen erobern Konstantinopel', j:1453, jt:'1453'},
    {t:'Dias umrundet das Kap der Guten Hoffnung', j:1488, jt:'1488'},
    {t:'Kolumbus erreicht Amerika', j:1492, jt:'1492'},
    {t:'Vertrag von Tordesillas', j:1494, jt:'1494'},
    {t:'Vasco da Gama erreicht Indien', j:1498, jt:'1498'},
    {t:'Waldseemüllers Karte mit „America“', j:1507, jt:'1507'},
    {t:'Magellans Weltumsegelung', j:1519, jt:'1519–1522'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Entdecker und ihre Fahrten', anweisung:'Ordne zu.', paare:[['Bartolomeu Dias','Kap der Guten Hoffnung 1488'],['Christoph Kolumbus','Bahamas 1492'],['Vasco da Gama','Indien 1498'],['Ferdinand Magellan','erste Weltumsegelung'],['Martin Waldseemüller','Karte mit dem Namen „America“']]},
    {typ:'kategorien', titel:'Kolumbianischer Austausch', anweisung:'In welche Richtung ging was?', kategorien:['von Amerika nach Europa','von Europa nach Amerika'], items:[['Kartoffel',0],['Pferd',1],['Tomate',0],['Pocken',1],['Kakao',0],['Weizen',1],['Mais',0],['Rinder',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Europäer suchten einen Seeweg nach {Indien}. Sie wollten vor allem {Gewürze}. Kolumbus segelte nach {Westen} und erreichte 1492 Amerika. Im Vertrag von {Tordesillas} teilten Spanien und Portugal die Welt. Die erste Weltumsegelung leitete {Magellan}.', extra:['China','Salz','Osten','Gutenberg']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Im Mittelalter glaubten alle Gelehrten, die Erde sei flach.', false, 'Gelehrte wussten, dass sie eine Kugel ist.'],
      ['Kolumbus wusste, dass er einen neuen Kontinent entdeckt hatte.', false, 'Er glaubte, in Asien zu sein.'],
      ['In Brasilien spricht man Portugiesisch wegen des Vertrags von Tordesillas.', true, ''],
      ['Amerika war vor Kolumbus unbewohnt.', false, 'Dort lebten seit über 15.000 Jahren Menschen.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Weltkarte mit den Routen von Kolumbus, Vasco da Gama und Magellan (verschiedene Farben).'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Speisekarte ohne Amerika', auftrag:'Schreibe eine Speisekarte deines Lieblingsrestaurants oder deiner Schulmensa. Streiche alles, was es ohne Amerika in Europa nicht gäbe (Kartoffel, Tomate, Mais, Paprika, Kakao, Bohnen …). Was bleibt übrig?', kriterien:['mind. acht Gerichte','richtige Pflanzen gestrichen','kurzes Fazit']},
    {typ:'steckbrief', stufe:2, titel:'Christoph Kolumbus', auftrag:'Erstelle einen Steckbrief – mit Licht und Schatten.', vorlageTitel:'Steckbrief: Kolumbus', felder:['Lebensdaten, Herkunft','Wer bezahlte die Fahrt?','Was er suchte','Was er fand','Wie er die Bewohner behandelte','Warum er heute umstritten ist'], links:[KLEX('Christoph Kolumbus'), PW('Kolumbus')]},
    {typ:'recherche', stufe:3, titel:'„Entdeckung“ – das richtige Wort?', auftrag:'Recherchiere, warum heute oft nicht mehr von der „Entdeckung“ Amerikas gesprochen wird, und was der „Indigenous Peoples’ Day“ in den USA bedeutet. Schreibe eine Stellungnahme.', fragen:['Wer lebte vor 1492 in Amerika?', 'Was bedeutet „Entdeckung“ aus Sicht der Europäer und aus Sicht der Bewohner?', 'Welche anderen Wörter werden vorgeschlagen (z. B. „Begegnung“, „Eroberung“)?'], links:[{titel:'bpb: Kolonialismus', url:'https://www.bpb.de'}]}
  ],
  lehrer:'Perspektivwechsel (Kolumbus-Bordbuch) und Begriffsreflexion („Entdeckung“). Regionalbezug Waldseemüller/Freiburg.',
  quellen:[
    {titel:'Library of Congress: Waldseemüller Map (1507)', url:'https://www.loc.gov/item/2003626426/', info:'englisch'},
    {titel:'Wolfgang Reinhard: Die Unterwerfung der Welt. Globalgeschichte der europäischen Expansion 1415–2015. München: C. H. Beck 2016'},
    PW('Entdeckungsfahrten'),
    KLEX('Zeitalter der Entdeckungen')
  ]
};

GB.themen['fn-amerika'] = {
  mira:'1519 landen etwa 500 spanische Soldaten an der Küste Mexikos. Zwei Jahre später liegt die prächtige Hauptstadt der Azteken mit über 200.000 Einwohnern in Trümmern. Wie konnte das geschehen? Und wer erzählt die Geschichte?',
  miraStimmung:'ernst',
  bilder:['codex_mendoza','machu_picchu'],
  text:[
    '## Die Azteken',
    'Die **Azteken** (eigentlich **Mexica**) beherrschten im 15. Jahrhundert ein großes Reich im heutigen Mexiko. Ihre Hauptstadt **Tenochtitlan** lag auf einer Insel in einem See und war über Dämme mit dem Festland verbunden. Um 1500 lebten dort wohl über 200.000 Menschen – mehr als in Paris oder Venedig. Es gab Tempelpyramiden, Paläste, riesige **Märkte**, Kanäle, Wasserleitungen und schwimmende Gärten (**Chinampas**) zur Landwirtschaft. Die Azteken hatten einen genauen **Kalender** und eine Bilderschrift.',
    'Ihre Herrschaft war hart: Unterworfene Völker mussten hohe **Tribute** zahlen und Gefangene für **Menschenopfer** liefern, die zur Religion der Azteken gehörten. Viele Nachbarvölker **hassten** die Azteken deshalb.',
    '## Die Eroberung Mexikos',
    '**1519** landete der Spanier **Hernán Cortés** mit etwa 500 Soldaten, einigen Pferden und Kanonen in Mexiko. Er verbündete sich mit Völkern, die von den Azteken unterdrückt wurden, vor allem mit den **Tlaxcalteken** – Zehntausende Krieger kämpften auf seiner Seite. Der Aztekenherrscher **Moctezuma II.** empfing die Fremden in Tenochtitlan; Cortés nahm ihn gefangen. Moctezuma kam bei Kämpfen ums Leben. Dann brach die **Pocken**-Epidemie aus, die die Spanier eingeschleppt hatten, und tötete einen großen Teil der Bevölkerung. **1521** eroberten die Spanier und ihre Verbündeten nach monatelanger Belagerung die zerstörte Stadt. Auf ihren Ruinen entstand **Mexiko-Stadt**.',
    '## Die Inka',
    'In den Anden in Südamerika lag das Reich der **Inka** (Tawantinsuyu). Es reichte vom heutigen Ecuador bis nach Chile. Die Inka bauten ein **Straßennetz** von rund 40.000 Kilometern mit Hängebrücken, Rasthäusern und Läufern, die Nachrichten weitergaben. Sie hatten keine Buchstabenschrift, sondern hielten Zahlen mit Knotenschnüren (**Quipu**) fest. Bekannt ist die Bergstadt **Machu Picchu**.',
    '**1532** traf der Spanier **Francisco Pizarro** mit nur etwa 170 Männern auf den Inka-Herrscher **Atahualpa**, der gerade einen Bürgerkrieg gegen seinen Bruder gewonnen hatte. In **Cajamarca** nahmen die Spanier ihn in einem Überraschungsangriff gefangen. Atahualpa bot als Lösegeld an, einen Raum mit **Gold** und zwei mit Silber zu füllen. Die Spanier nahmen das Gold – und **töteten** ihn trotzdem 1533.',
    '## Warum siegten so wenige?',
    'Historiker nennen mehrere Gründe: die **Verbündeten** unter den unterdrückten Völkern; die eingeschleppten **Krankheiten**, gegen die die Menschen Amerikas keine Abwehrkräfte hatten; **Stahlwaffen, Rüstungen, Pferde** und Feuerwaffen; der **Bürgerkrieg** im Inkareich; und die Rücksichtslosigkeit der Eroberer.',
    '## Folgen',
    'Die Folgen waren katastrophal. Durch Krankheiten, Kriege, Zwangsarbeit in Bergwerken und auf Plantagen und Hunger ging die Bevölkerung in vielen Gebieten Amerikas im 16. Jahrhundert um **bis zu 90 Prozent** zurück. Die Spanier verteilten Land und Menschen an Siedler (**Encomienda**), zwangen die Bewohner zur Arbeit und zur Taufe. Gold und vor allem **Silber** aus Amerika flossen nach Spanien. Weil Arbeitskräfte fehlten, verschleppten Europäer bald Millionen Menschen aus **Afrika** als Sklaven nach Amerika. Ein spanischer Priester, **Bartolomé de Las Casas**, prangerte die Verbrechen öffentlich an.'
  ],
  einfach:[
    'In Mexiko lebten die **Azteken**. Ihre Hauptstadt **Tenochtitlan** lag auf einer Insel und war riesig.',
    'Die Azteken unterdrückten andere Völker. Diese hassten sie.',
    '**1519** kam der Spanier **Cortés** mit wenigen Soldaten. Viele unterdrückte Völker halfen ihm.',
    'Die Spanier brachten die **Pocken** mit. Viele Azteken starben daran. **1521** eroberten die Spanier Tenochtitlan.',
    'In Südamerika lebten die **Inka**. Sie hatten ein großes **Straßennetz**.',
    '**1532** nahm **Pizarro** den Inka-Herrscher gefangen und ließ ihn töten.',
    'In Amerika starben sehr viele Menschen durch Krankheiten, Krieg und Zwangsarbeit.'
  ],
  vertiefung:[
    {titel:'Die Debatte von Valladolid', text:[
      '**1550/51** ließ der spanische König in **Valladolid** öffentlich darüber streiten, ob es gerecht sei, die Menschen Amerikas mit Gewalt zu unterwerfen. Der Gelehrte Juan Ginés de Sepúlveda meinte, sie seien von Natur aus zum Dienen bestimmt.',
      '**Bartolomé de Las Casas** widersprach: Die Bewohner Amerikas seien vernünftige Menschen mit den gleichen Rechten wie alle anderen. Die Debatte hatte keinen klaren Sieger – aber sie gilt als eine der ersten öffentlichen Diskussionen über **Menschenrechte**.'
    ]}
  ],
  welt:{titel:'Die Sicht der Besiegten', text:'Lange kannte man die Eroberung fast nur aus den Berichten der Spanier. Doch es gibt auch Zeugnisse der Azteken: Ein Mönch, **Bernardino de Sahagún**, ließ um 1550–1570 aztekische Zeitzeugen in ihrer Sprache Nahuatl erzählen und malen, was sie erlebt hatten (Florentiner Codex). Darin heißt es über das Ende Tenochtitlans: Die Straßen waren voller Trümmer, die Mauern voller Blut, das Wasser rot.'},
  wusstest:[
    'Das Wort **„Schokolade“** kommt aus dem Nahuatl, der Sprache der Azteken (*xocolatl*). Auch **Tomate** und **Avocado** stammen aus dieser Sprache.',
    'Machu Picchu wurde von den Spaniern **nie gefunden** – erst 1911 machte ein US-Forscher die Stadt weltbekannt.',
    'Das Silber aus dem Berg **Potosí** (heute Bolivien) war so viel, dass es die Preise in ganz Europa steigen ließ.'
  ],
  quelle:{
    titel:'Las Casas klagt an',
    text:'Die Spanier drangen in die Dörfer ein und verschonten weder Kinder noch Greise, weder Schwangere noch Wöchnerinnen. … Sie wetteten, wer mit einem Hieb einen Menschen spalten könnte. … Die Ursache, warum die Christen eine so unendliche Zahl von Seelen getötet haben, war allein, dass sie das Gold zu ihrem letzten Ziel machten und sich in kurzer Zeit bereichern wollten.',
    herkunft:'Bartolomé de Las Casas (1484–1566), Kurzgefasster Bericht von der Verwüstung der Westindischen Länder, 1552; gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Welche Taten der Spanier beschreibt Las Casas?', 'Welche Ursache nennt er?', 'Las Casas war selbst Spanier und Priester. Warum ist sein Bericht besonders bemerkenswert?', 'Spaniens Gegner (z. B. England und die Niederlande) verbreiteten den Text gern. Warum? Was bedeutet das für den Umgang mit der Quelle?'],
    hilfe:'Massaker an Wehrlosen, Grausamkeit, Wetten. Ursache: Gier nach Gold. Bemerkenswert: Kritik von innen, aus eigenem Erleben (er war selbst früher Siedler mit Encomienda). Gegner nutzten ihn als Propaganda gegen Spanien (Schwarze Legende) → Inhalt wird durch andere Quellen weitgehend bestätigt, aber Zahlen und Zuspitzung kritisch prüfen.'
  },
  glossar:[
    ['Azteken','Volk in Mexiko mit großem Reich und der Hauptstadt Tenochtitlan.'],
    ['Inka','Volk mit großem Reich in den Anden Südamerikas.'],
    ['Konquistador','Spanischer Eroberer in Amerika.'],
    ['Encomienda','System, bei dem Siedler Land und die Arbeitskraft der Einheimischen zugeteilt bekamen.'],
    ['Quipu','Knotenschnüre der Inka zum Festhalten von Zahlen.']
  ],
  merksatz:'Die Azteken in Mexiko und die Inka in den Anden hatten große, gut organisierte Reiche. Spanische Eroberer unter Cortés (1519–1521) und Pizarro (ab 1532) zerstörten sie – mithilfe unterdrückter Völker, eingeschleppter Krankheiten und überlegener Waffen. Die Bevölkerung Amerikas ging dramatisch zurück; Silber und Gold flossen nach Spanien. Las Casas klagte die Verbrechen an.',
  quiz:[
    {f:'Wo lag Tenochtitlan?', a:['auf einem Berg','auf einer Insel in einem See','in der Wüste','am Meer'], r:1, e:''},
    {f:'Was half Cortés vor allem bei der Eroberung?', a:['eine riesige spanische Armee','Verbündete unter den unterdrückten Völkern und die Pocken','die Inka','ein Vertrag mit Moctezuma'], r:1, e:''},
    {f:'Was ist ein Quipu?', a:['eine Waffe','Knotenschnüre zum Zählen','ein Tempel','ein Schiff'], r:1, e:''},
    {f:'Was geschah mit Atahualpa?', a:['Er wurde freigelassen.','Er wurde trotz Lösegeld getötet.','Er wurde König von Spanien.','Er floh nach Mexiko.'], r:1, e:''},
    {f:'Wer klagte die Verbrechen der Spanier an?', a:['Cortés','Pizarro','Las Casas','Kolumbus'], r:2, e:''}
  ],
  sortieren:{items:[
    {t:'Gründung Tenochtitlans', j:1325, jt:'um 1325'},
    {t:'Cortés landet in Mexiko', j:1519, jt:'1519'},
    {t:'Fall Tenochtitlans', j:1521, jt:'1521'},
    {t:'Pizarro nimmt Atahualpa gefangen', j:1532, jt:'1532'},
    {t:'Debatte von Valladolid', j:1550, jt:'1550/51'},
    {t:'Las Casas veröffentlicht seinen Bericht', j:1552, jt:'1552'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Azteken oder Inka?', anweisung:'Ordne zu.', kategorien:['Azteken','Inka'], items:[['Tenochtitlan',0],['Machu Picchu',1],['Moctezuma',0],['Atahualpa',1],['Quipu-Knotenschnüre',1],['schwimmende Gärten (Chinampas)',0],['Straßennetz in den Anden',1],['Cortés',0]]},
    {typ:'zuordnen', titel:'Gründe für den Sieg der Spanier', anweisung:'Ordne jedem Grund eine Erklärung zu.', paare:[['Verbündete','Tlaxcalteken kämpften gegen die Azteken'],['Krankheiten','Pocken töteten viele Menschen'],['Waffen','Stahl, Rüstungen, Feuerwaffen'],['Bürgerkrieg','die Inka waren geschwächt']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Hauptstadt der Azteken hieß {Tenochtitlan}. Der Spanier {Cortés} eroberte sie 1521. Viele Menschen starben an den {Pocken}. In Südamerika lebten die {Inka}. {Pizarro} nahm ihren Herrscher gefangen. Der Priester {Las Casas} klagte die Verbrechen an.', extra:['Cusco','Pest','Kolumbus']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Spanier siegten nur durch ihre eigene Stärke.', false, 'Verbündete und Krankheiten waren entscheidend.'],
      ['Tenochtitlan war größer als die meisten europäischen Städte.', true, ''],
      ['Das Wort „Schokolade“ stammt aus der Sprache der Azteken.', true, ''],
      ['Es gibt keine Zeugnisse der Azteken selbst über die Eroberung.', false, 'z. B. der Florentiner Codex.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Lege eine Tabelle an: Gründe für den Sieg der Spanier – Folgen für die Menschen Amerikas.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Tenochtitlan', auftrag:'Zeichne einen Plan von Tenochtitlan: Insel im See, Dämme zum Festland, Tempelbezirk in der Mitte, Kanäle, schwimmende Gärten.', kriterien:['Insel und See','Dämme','Tempelbezirk','Kanäle und Chinampas','Legende']},
    {typ:'schreiben', stufe:2, titel:'Zwei Berichte über 1521', auftrag:'Schreibe zwei kurze Berichte über den Fall Tenochtitlans: einen aus Sicht eines spanischen Soldaten, einen aus Sicht einer aztekischen Frau.', kriterien:['beide Perspektiven','Fakten aus dem Text','Gefühle','respektvolle Darstellung']},
    {typ:'recherche', stufe:3, titel:'Indigene Völker heute', auftrag:'Recherchiere, wie viele Nachfahren der Azteken (Nahua), Maya oder Quechua heute leben, welche Sprachen sie sprechen und mit welchen Problemen sie kämpfen. Erstelle eine Infoseite.', fragen:['Wie viele Menschen sprechen heute Nahuatl oder Quechua?', 'Welche Rechte haben indigene Völker heute?', 'Welche Probleme gibt es (Land, Armut, Diskriminierung)?'], links:[{titel:'bpb: Indigene Völker', url:'https://www.bpb.de'}, KLEX('Indigene Völker')]}
  ],
  lehrer:'Multiperspektivität (Florentiner Codex, Las Casas). Mythos „wenige Spanier besiegten Millionen“ differenzieren (Verbündete, Seuchen). Überleitung zur Sklaverei.',
  quellen:[
    {titel:'Bartolomé de Las Casas: Kurzgefaßter Bericht von der Verwüstung der Westindischen Länder (insel taschenbuch)'},
    {titel:'Stefan Rinke: Conquistadoren und Azteken. Cortés und die Eroberung Mexikos. München: C. H. Beck 2019'},
    PW('Azteken'),
    KLEX('Inka')
  ]
};
})();
