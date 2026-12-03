/* Epoche 2: Frühe Hochkulturen – Teil 3 (Weltblick) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['hk-indus-china'] = {
  mira:'Unsere Zeitreise ist kein Europa-Ausflug! Auch an zwei weiteren großen Flüssen Asiens entstanden früh Städte und Schrift. Eine dieser Schriften kann bis heute <b>niemand lesen</b>.',
  bilder:['mohenjodaro','orakelknochen'],
  text:[
    '## Die Indus-Kultur: Städte nach Plan',
    'Am **Indus** im heutigen **Pakistan** und Nordwesten **Indiens** blühte etwa von **2600 bis 1900 v. Chr.** eine Hochkultur, die man nach einer ihrer Städte auch **Harappa-Kultur** nennt. Sie war flächenmäßig größer als Ägypten und Mesopotamien zusammen. Ihre bekanntesten Städte sind **Mohenjo-daro** und **Harappa**, in denen jeweils vermutlich mehrere zehntausend Menschen lebten.',
    'Die Städte waren erstaunlich **geplant**: Die Straßen verliefen **rechtwinklig** wie auf einem Schachbrett. Die Häuser bestanden aus gebrannten Ziegeln mit **genormten Maßen**. Viele Häuser hatten ein **Bad** und eine Toilette, das Abwasser floss in **abgedeckte Kanäle** unter den Straßen – eine Kanalisation, wie es sie in Europa erst Tausende Jahre später wieder gab. In Mohenjo-daro gibt es ein großes, wasserdichtes Becken, das **„Große Bad“**.',
    'Die Menschen trieben **Handel** bis nach Mesopotamien; dort fand man ihre Siegel. Auf kleinen Stempelsiegeln aus Speckstein sind Tiere und kurze Zeichenreihen eingeritzt: die **Indus-Schrift**. Weil die Texte sehr kurz sind und es keinen „Stein von Rosette“ gibt, ist sie **bis heute nicht entziffert**.',
    'Rätselhaft ist auch: Man fand **keine prächtigen Paläste** und keine Königsgräber. Wer regierte, weiß man nicht. Ab etwa 1900 v. Chr. wurden die Städte nach und nach verlassen. Als Gründe vermuten Forschende **Klimaveränderungen** und weniger Monsunregen, sich verlagernde Flüsse und den Zusammenbruch des Handels.',
    '## China: Kultur am Gelben Fluss',
    'Am **Huang He**, dem „Gelben Fluss“, entstand in China eine eigene Hochkultur. Der Fluss trägt fruchtbaren gelben Lössboden mit sich, verursachte aber auch verheerende **Überschwemmungen** – daher sein Beiname „Kummer Chinas“. Hier bauten Bauern **Hirse** an, weiter südlich am Jangtse **Reis**.',
    'Die erste Dynastie, deren Existenz durch Funde sicher belegt ist, ist die **Shang-Dynastie** (etwa **1600 bis 1046 v. Chr.**). Ihre Könige herrschten von befestigten Städten aus. Shang-Handwerker gossen prachtvolle **Bronzegefäße**, die bei Ahnenopfern verwendet wurden.',
    'Um Fragen an die Götter und Ahnen zu stellen („Wird die Ernte gut?“, „Sollen wir in den Krieg ziehen?“), ritzten Wahrsager Fragen in Schildkrötenpanzer und Rinderknochen und erhitzten sie. Aus den entstehenden Rissen lasen sie die Antwort. Diese **Orakelknochen** (ab etwa 1250 v. Chr.) tragen die **ältesten Zeugnisse der chinesischen Schrift**. Das Besondere: Die chinesische Schrift wurde seitdem **ohne Unterbrechung** weiterentwickelt. Viele heutige Schriftzeichen lassen sich auf die Zeichen der Orakelknochen zurückführen.'
  ],
  einfach:[
    'Am Fluss **Indus** (heute Pakistan) gab es von 2600 bis 1900 v. Chr. eine Hochkultur.',
    'Die Städte **Mohenjo-daro** und **Harappa** waren genau geplant. Die Straßen waren gerade. Viele Häuser hatten ein **Bad** und eine **Toilette** mit Abwasserkanal.',
    'Die Menschen hatten eine Schrift. Aber **niemand kann sie heute lesen**.',
    'Am **Gelben Fluss** in China entstand auch eine Hochkultur. Die erste bekannte Herrscherfamilie heißt **Shang** (ab ca. 1600 v. Chr.).',
    'Die Shang schrieben Fragen auf **Knochen** und Schildkrötenpanzer. Das ist die älteste chinesische Schrift.',
    'Die chinesische Schrift wird **bis heute** benutzt und weiterentwickelt.'
  ],
  vertiefung:[
    {titel:'Seide – ein Geheimnis aus China', text:[
      'Schon sehr früh lernten Menschen in China, aus den Fäden der Kokons der **Seidenraupe** Stoffe zu weben. Wie man Seide herstellt, hielt China lange geheim.',
      'Später wurde Seide über lange Handelswege bis nach Rom gebracht. Diese Wege nennt man heute die **Seidenstraße**.'
    ]}
  ],
  welt:{titel:'Vier Flüsse – vier Schriften', text:'Keilschrift (Mesopotamien), Hieroglyphen (Ägypten), Indus-Schrift und chinesische Schrift entstanden an vier Flüssen. Drei davon können wir lesen. Nur die **chinesische** wird bis heute verwendet – von über einer Milliarde Menschen.'},
  wusstest:[
    'Die Ziegel der Indus-Städte hatten oft das Verhältnis **1 : 2 : 4** (Höhe : Breite : Länge) – überall gleich.',
    'Bisher wurden über **4000** Indus-Siegel und -Inschriften gefunden – die meisten haben **nur fünf oder weniger Zeichen**.',
    'Auf Orakelknochen fand man sogar Fragen wie: **„Wird der König Zahnschmerzen bekommen?“**'
  ],
  quelle:{
    titel:'Mohenjo-daro – eine Stadt aus der Luft',
    bild:'mohenjodaro',
    fragen:['Beschreibe, was du auf dem Bild erkennst (Mauern, Wege, Becken).', 'Was sagen geplante Straßen und Abwasserkanäle über die Gesellschaft aus?', 'Vergleiche mit Uruk oder Gizeh: Was fehlt in Mohenjo-daro? Welche Vermutung lässt sich daraus ableiten?'],
    hilfe:'Ziegelmauern, rechtwinklige Wege, Becken (Großes Bad), Brunnen. Planung → starke Organisation, Regeln, gemeinsame Maße, Sorge um Sauberkeit/Gesundheit. Es fehlen prächtige Paläste, Königsgräber, große Tempel → Herrschaft vielleicht weniger auf einen einzelnen König ausgerichtet (Vermutung, unsicher).'
  },
  glossar:[
    ['Indus-Kultur','Hochkultur am Indus (ca. 2600–1900 v. Chr.), auch Harappa-Kultur.'],
    ['Kanalisation','System von unterirdischen Kanälen zur Ableitung von Abwasser.'],
    ['Dynastie','Herrscherfamilie, in der die Macht weitervererbt wird.'],
    ['Orakelknochen','Knochen und Schildkrötenpanzer mit eingeritzten Fragen an Götter und Ahnen (China, Shang-Zeit).'],
    ['Löss','Fruchtbarer, feiner, gelblicher Boden.']
  ],
  merksatz:'Am Indus entstand um 2600 v. Chr. eine Hochkultur mit planmäßig angelegten Städten und Kanalisation; ihre Schrift ist bis heute nicht entziffert. Am Gelben Fluss in China herrschte ab etwa 1600 v. Chr. die Shang-Dynastie. Ihre Orakelknochen tragen die ältesten Zeugnisse der chinesischen Schrift, die bis heute verwendet wird.',
  quiz:[
    {f:'Was ist besonders an den Städten der Indus-Kultur?', a:['Sie hatten riesige Pyramiden.','Sie waren planmäßig angelegt und hatten Abwasserkanäle.','Sie lagen auf Bergen.','Sie hatten keine Häuser.'], r:1, e:''},
    {f:'Warum kann man die Indus-Schrift nicht lesen?', a:['Sie wurde nie gefunden.','Die Texte sind kurz, und es gibt keinen zweisprachigen Text.','Sie ist verboten.','Sie besteht nur aus Zahlen.'], r:1, e:'Ein „Stein von Rosette“ fehlt.'},
    {f:'Wie heißt die erste sicher belegte Dynastie Chinas?', a:['Ming','Shang','Han','Qin'], r:1, e:'Etwa 1600–1046 v. Chr.'},
    {f:'Was ist das Besondere an der chinesischen Schrift?', a:['Sie wurde 1822 entziffert.','Sie wird seit über 3000 Jahren ohne Unterbrechung verwendet.','Sie hat nur 26 Zeichen.','Sie stammt aus Ägypten.'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Erste Städte in Mesopotamien', j:-3500, jt:'ca. 3500 v. Chr.'},
    {t:'Blüte der Indus-Kultur beginnt', j:-2600, jt:'ca. 2600 v. Chr.'},
    {t:'Indus-Städte werden verlassen', j:-1900, jt:'ab ca. 1900 v. Chr.'},
    {t:'Beginn der Shang-Dynastie', j:-1600, jt:'ca. 1600 v. Chr.'},
    {t:'Älteste Orakelknochen-Inschriften', j:-1250, jt:'ca. 1250 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Indus oder China?', anweisung:'Ordne zu.', kategorien:['Indus-Kultur','frühes China'], items:[['Mohenjo-daro',0],['Orakelknochen',1],['Gelber Fluss',1],['Schrift bis heute nicht entziffert',0],['Shang-Dynastie',1],['Großes Bad',0],['Bronzegefäße für Ahnenopfer',1],['genormte Ziegel',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Indus-Kultur lag im heutigen {Pakistan}. Ihre Städte hatten gerade Straßen und eine {Kanalisation}. Ihre Schrift ist bis heute nicht {entziffert}. In China entstand am {Gelben Fluss} eine Hochkultur. Die Shang ritzten Fragen in {Orakelknochen}.', extra:['Ägypten','Nil','Papyrus']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['In Mohenjo-daro fand man prächtige Königsgräber.', false, 'Paläste und Königsgräber fehlen.'],
      ['Die Indus-Kultur trieb Handel bis nach Mesopotamien.', true, 'Ihre Siegel wurden dort gefunden.'],
      ['Der Gelbe Fluss heißt auch „Kummer Chinas“.', true, 'Wegen der schweren Überschwemmungen.'],
      ['Die chinesische Schrift ist ausgestorben.', false, 'Sie wird bis heute verwendet.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Lege eine Vergleichstabelle an: Ägypten – Mesopotamien – Indus – China (Fluss, Zeit, Schrift, Besonderheit).'],
  heftLoesung:'Ägypten: Nil, ab ca. 3000 v. Chr., Hieroglyphen, Pyramiden/Pharao. Mesopotamien: Euphrat/Tigris, ab ca. 3500, Keilschrift, Städte/Gesetze. Indus: Indus, ca. 2600–1900, unentziffert, Stadtplanung/Kanalisation. China: Huang He, ab ca. 1600, Orakelknochen-Schrift (bis heute), Bronzen.',
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Eine Stadt nach Plan', auftrag:'Zeichne den Grundriss einer Indus-Stadt auf Karopapier: rechtwinklige Straßen, Häuserblöcke, Brunnen, Abwasserkanäle, Großes Bad. Erkläre deine Legende.', kriterien:['Schachbrettmuster','Kanäle eingezeichnet','Legende','Maßstab']},
    {typ:'recherche', stufe:2, titel:'Wie sieht ein chinesisches Schriftzeichen heute aus?', auftrag:'Suche drei Schriftzeichen (z. B. für Sonne, Mond, Mensch, Pferd) in ihrer frühen Form auf Orakelknochen und in der heutigen Form. Zeichne beide nebeneinander und beschreibe die Veränderung.', fragen:['Welche Zeichen hast du gewählt?', 'Wie sahen sie früher aus?', 'Was ist gleich geblieben?'], links:[KLEX('Chinesische Schrift'), PW('Chinesische Schrift')]},
    {typ:'schreiben', stufe:3, titel:'Das Rätsel der Indus-Schrift', auftrag:'Schreibe einen Sachtext (ca. 150 Wörter): Warum ist die Indus-Schrift bis heute nicht entziffert? Vergleiche mit der Entzifferung der Hieroglyphen. Was müsste man finden, um sie zu lesen?', kriterien:['Gründe: kurze Texte, unbekannte Sprache, kein zweisprachiger Text','Vergleich Stein von Rosette','Schlussfolgerung']}
  ],
  lehrer:'Weltblick-Thema: Perspektive über Europa/Nahen Osten hinaus. Gut als Gruppenpuzzle mit Mesopotamien und Ägypten kombinierbar.',
  quellen:[
    {titel:'UNESCO World Heritage: Archaeological Ruins at Moenjodaro', url:'https://whc.unesco.org/en/list/138', info:'englisch'},
    {titel:'Andrew Robinson: The Indus. Lost Civilizations. London: Reaktion Books 2015'},
    {titel:'Kai Vogelsang: Geschichte Chinas. Stuttgart: Reclam (mehrere Auflagen seit 2012)'},
    PW('China')
  ]
};

GB.themen['hk-israel'] = {
  mira:'Ein kleines Volk zwischen großen Reichen – und eine Idee, die bis heute Milliarden Menschen prägt: der Glaube an <b>einen einzigen Gott</b>. Hier geht es um Geschichte, nicht um Glaubensfragen. Deshalb unterscheiden wir genau zwischen dem, was die Bibel erzählt, und dem, was die Forschung belegen kann.',
  miraStimmung:'ernst',
  bilder:['qumran','tel_dan'],
  text:[
    '## Ein Land zwischen den Großmächten',
    'Das Gebiet des heutigen **Israel** und **Palästina** liegt zwischen Ägypten im Süden und Mesopotamien im Norden und Osten. Durch dieses schmale Land führten wichtige Handels- und Heerstraßen. Hier lebten im 2. Jahrtausend v. Chr. verschiedene Völker, darunter die **Kanaanäer**. Um 1200 v. Chr. sind in einer ägyptischen Inschrift (der Stele des Pharao Merenptah) zum ersten Mal Menschen namens **„Israel“** erwähnt.',
    '## Was erzählt die Bibel – was weiß die Forschung?',
    'Unsere wichtigste Quelle ist die **Hebräische Bibel** (jüdisch: **Tanach**; für Christen das **Alte Testament**). Sie erzählt von den Stammvätern **Abraham, Isaak und Jakob**, vom Auszug aus Ägypten unter **Mose** und von großen Königen. Diese Texte wurden über viele Jahrhunderte gesammelt und aufgeschrieben, ein großer Teil erst **Jahrhunderte nach** den Ereignissen. Sie sind vor allem **religiöse Texte**, keine Geschichtsbücher im heutigen Sinn. Ob es Abraham oder Mose als historische Personen gab, lässt sich mit Funden nicht belegen.',
    'Nach der Bibel entstand um **1000 v. Chr.** ein Königreich unter **Saul**, **David** und **Salomo**, der in **Jerusalem** einen **Tempel** baute. Wie groß dieses Reich wirklich war, wird in der Forschung diskutiert. Eine Steininschrift aus Tel Dan (9. Jh. v. Chr.) erwähnt aber das **„Haus Davids“** – ein Hinweis darauf, dass es eine Königsfamilie Davids gab.',
    '## Zwei Reiche, zwei Katastrophen',
    'Später gab es zwei Königreiche: **Israel** im Norden und **Juda** mit Jerusalem im Süden. Beide gerieten zwischen die Großmächte. **722 v. Chr.** eroberten die **Assyrer** das Nordreich Israel. **587/586 v. Chr.** zerstörte der babylonische König **Nebukadnezar II.** Jerusalem und den Tempel und verschleppte einen großen Teil der Oberschicht nach Babylon: das **Babylonische Exil**.',
    'Gerade in dieser Krise wurden viele Überlieferungen gesammelt und aufgeschrieben. Ohne Land, König und Tempel hielten die Menschen an ihrem **Gott** und seinen **Geboten** fest, am **Sabbat** als Ruhetag und an der **Beschneidung**. Als der Perserkönig **Kyros II.** 539 v. Chr. Babylon eroberte, durften die Verschleppten zurückkehren und einen **neuen Tempel** bauen.',
    '## Der Glaube an einen Gott',
    'Die meisten Völker der Zeit verehrten viele Götter. Im alten Israel entwickelte sich – wohl allmählich – der Glaube, dass es **nur einen Gott** gibt, der die Welt geschaffen hat, sich nicht in Bildern darstellen lässt und von den Menschen **Gerechtigkeit** verlangt. Diesen Glauben an einen Gott nennt man **Monotheismus**. Wichtige Regeln sind in den **Zehn Geboten** zusammengefasst.',
    'Aus dieser Tradition entstand das **Judentum**. Später gingen aus ihm das **Christentum** und – mit eigenen Wurzeln – der **Islam** hervor. Alle drei berufen sich auf **Abraham**; man nennt sie deshalb auch **abrahamitische Religionen**.'
  ],
  einfach:[
    'Das Land Israel liegt zwischen **Ägypten** und **Mesopotamien**.',
    'Die wichtigste Quelle ist die **Hebräische Bibel**. Sie ist vor allem ein **religiöses Buch**. Vieles wurde erst lange nach den Ereignissen aufgeschrieben.',
    'Um **1000 v. Chr.** gab es Könige wie **David** und **Salomo**. Salomo baute einen **Tempel in Jerusalem**.',
    '**587 v. Chr.** zerstörten die Babylonier Jerusalem. Viele Menschen mussten nach Babylon. Das nennt man **Exil**.',
    'Die Israeliten glaubten an **einen einzigen Gott**. Das heißt **Monotheismus**.',
    'Daraus entstand das **Judentum**. Später entstanden daraus auch das **Christentum** und – mit eigenen Wurzeln – der **Islam**.'
  ],
  vertiefung:[
    {titel:'Die Schriftrollen vom Toten Meer', text:[
      '1947 fanden Beduinenhirten in Höhlen bei **Qumran** am Toten Meer Tonkrüge mit alten Schriftrollen. In den folgenden Jahren entdeckte man Reste von rund **900 Schriften**, darunter Teile aller Bücher der Hebräischen Bibel außer einem.',
      'Die Rollen sind etwa **2000 bis 2300 Jahre** alt – rund tausend Jahre älter als die bis dahin ältesten vollständigen Handschriften. Der Vergleich zeigt, wie sorgfältig die Texte über Jahrhunderte abgeschrieben wurden. Die große **Jesaja-Rolle** ist im Israel-Museum in Jerusalem ausgestellt.'
    ]}
  ],
  welt:{titel:'Ein kleines Land – eine große Wirkung', text:'Politisch war das alte Israel klein und oft abhängig von Ägypten, Assyrien, Babylon und Persien. Seine religiösen Ideen haben aber die Welt verändert: Heute gehören über die Hälfte aller Menschen einer abrahamitischen Religion an. Der **Sabbat** ist der Ursprung unseres freien **Wochenendes**, und die Idee, dass vor Gott alle Menschen gleich viel wert sind, wirkt bis in heutige Menschenrechte nach.'},
  wusstest:[
    'Die Woche mit **sieben Tagen** und einem Ruhetag hat ihre Wurzeln in der jüdischen Tradition.',
    'Das Wort **„Bibel“** kommt vom griechischen *biblia*, „Bücher“ – nach der Hafenstadt Byblos, über die Papyrus gehandelt wurde.',
    'In Baden-Württemberg gibt es jüdisches Leben seit dem Mittelalter; heute gibt es **Synagogen** zum Beispiel in Stuttgart, Ulm, Karlsruhe und Freiburg.'
  ],
  quelle:{
    titel:'Die Zehn Gebote',
    text:'Ich bin der HERR, dein Gott, der dich aus dem Land Ägypten, aus dem Sklavenhaus, herausgeführt hat. Du sollst neben mir keine anderen Götter haben. Du sollst dir kein Gottesbild machen. … Gedenke des Sabbattags: Halte ihn heilig! Sechs Tage sollst du arbeiten … Der siebte Tag ist ein Ruhetag … Du sollst an ihm keine Arbeit tun: du, dein Sohn und deine Tochter, dein Sklave und deine Sklavin, dein Vieh … Ehre deinen Vater und deine Mutter! Du sollst nicht morden. Du sollst nicht die Ehe brechen. Du sollst nicht stehlen. Du sollst nicht falsch gegen deinen Nächsten aussagen. Du sollst nicht das Haus deines Nächsten begehren.',
    herkunft:'Hebräische Bibel, 2. Buch Mose (Exodus) 20,2–17, gekürzt; freie, vereinfachte Übersetzung für diese Lernseite.',
    fragen:['Teile die Gebote in zwei Gruppen: Was betrifft das Verhältnis zu Gott, was das Zusammenleben der Menschen?', 'Was ist neu im Vergleich zur Religion Ägyptens?', 'Wer soll am Sabbat ruhen? Was fällt dir daran auf?', 'Welche Gebote findest du in heutigen Gesetzen wieder?'],
    hilfe:'Gott: nur ein Gott, kein Bild, Sabbat heiligen. Mitmenschen: Eltern ehren, nicht morden, nicht ehebrechen, nicht stehlen, nicht lügen, nicht neiden. Neu: nur ein Gott, keine Bilder (Ägypten: viele Götter mit Bildern/Statuen). Sabbat: auch Sklaven und Tiere ruhen → ein für alle gültiger Ruhetag, soziale Idee. Heute: Mord, Diebstahl, Falschaussage sind strafbar; Sonntagsruhe im Grundgesetz (Art. 140 GG / Art. 139 WRV).'
  },
  glossar:[
    ['Monotheismus','Glaube an einen einzigen Gott.'],
    ['Hebräische Bibel','Heilige Schrift des Judentums (Tanach); bei Christen Teil des Alten Testaments.'],
    ['Babylonisches Exil','Verschleppung eines Teils der Bevölkerung Judas nach Babylon (ab 597/587 v. Chr.).'],
    ['Sabbat','Wöchentlicher Ruhetag im Judentum (Freitagabend bis Samstagabend).'],
    ['abrahamitische Religionen','Judentum, Christentum und Islam, die sich auf Abraham berufen.']
  ],
  merksatz:'Im Land zwischen Ägypten und Mesopotamien entwickelte sich im alten Israel der Glaube an einen einzigen Gott (Monotheismus). Um 1000 v. Chr. gab es ein Königtum mit Jerusalem als Zentrum; 587/586 v. Chr. zerstörten die Babylonier den Tempel. Die Hebräische Bibel ist die wichtigste Quelle, aber vor allem ein religiöser Text. Aus dem Judentum gingen das Christentum und – mit eigenen Wurzeln – der Islam hervor.',
  quiz:[
    {f:'Was bedeutet Monotheismus?', a:['Glaube an viele Götter','Glaube an einen einzigen Gott','Glaube an Naturgeister','kein Glaube'], r:1, e:''},
    {f:'Wer zerstörte 587/586 v. Chr. Jerusalem und den Tempel?', a:['die Römer','die Ägypter','der babylonische König Nebukadnezar II.','die Griechen'], r:2, e:'Danach folgte das Babylonische Exil.'},
    {f:'Warum ist die Bibel keine einfache „Geschichtsquelle“?', a:['Sie ist zu kurz.','Sie ist vor allem ein religiöser Text und wurde oft lange nach den Ereignissen aufgeschrieben.','Sie ist gefälscht.','Sie wurde erst 1947 gefunden.'], r:1, e:'Man muss sie wie jede Quelle kritisch lesen.'},
    {f:'Welche Religionen berufen sich auf Abraham?', a:['Hinduismus und Buddhismus','Judentum, Christentum und Islam','nur das Judentum','die ägyptische Religion'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Erste Erwähnung „Israels“ auf der Merenptah-Stele', j:-1208, jt:'um 1208 v. Chr.'},
    {t:'Königtum in Jerusalem (David, Salomo)', j:-1000, jt:'um 1000 v. Chr.'},
    {t:'Assyrer erobern das Nordreich Israel', j:-722, jt:'722 v. Chr.'},
    {t:'Babylonier zerstören Jerusalem und den Tempel', j:-587, jt:'587/586 v. Chr.'},
    {t:'Kyros erlaubt die Rückkehr aus dem Exil', j:-539, jt:'539 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Das alte Israel lag zwischen {Ägypten} und Mesopotamien. Der Glaube an einen Gott heißt {Monotheismus}. König {Salomo} baute nach der Bibel den Tempel in {Jerusalem}. 587/586 v. Chr. folgte das {Babylonische Exil}. Der wöchentliche Ruhetag heißt {Sabbat}.', extra:['Rom','Polytheismus','Uruk']},
    {typ:'kategorien', titel:'Bibel oder Fund?', anweisung:'Woher stammt die Information vor allem?', kategorien:['Erzählung der Bibel','archäologischer Fund / Inschrift'], items:[['Mose führt das Volk aus Ägypten',0],['Merenptah-Stele nennt „Israel“',1],['Abraham zieht aus Ur nach Kanaan',0],['Tel-Dan-Stele nennt das „Haus Davids“',1],['Schriftrollen von Qumran',1],['Salomo ist der weiseste König',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die meisten Völker der Zeit verehrten nur einen Gott.', false, 'Die meisten verehrten viele Götter.'],
      ['Viele Texte der Bibel wurden im Exil gesammelt und aufgeschrieben.', true, ''],
      ['Die Schriftrollen vom Toten Meer wurden 1947 gefunden.', true, ''],
      ['Der Islam entstand im alten Israel.', false, 'Er entstand im 7. Jh. n. Chr. in Arabien, beruft sich aber auch auf Abraham.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erkläre den Unterschied zwischen Polytheismus und Monotheismus mit je einem Beispiel aus dieser Epoche.'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Die Schriftrollen vom Toten Meer', auftrag:'Erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Qumran-Rollen', felder:['Fundort','Fundjahr','Finder','Alter','Material','Inhalt','Warum so wichtig?'], links:[KLEX('Schriftrollen vom Toten Meer')]},
    {typ:'plakat', stufe:2, titel:'Drei Religionen – eine Wurzel', auftrag:'Gestalte ein Plakat: Judentum, Christentum, Islam. Zeige, was sie verbindet (Abraham, ein Gott, Gebote) und was sie unterscheidet. Achte auf respektvolle, sachliche Sprache.', kriterien:['für jede Religion: heilige Schrift, Gotteshaus, Ruhetag, wichtige Person','Gemeinsamkeiten in der Mitte','sachlich und respektvoll','Quellenangaben'], links:[{titel:'Religionen-entdecken.de', url:'https://www.religionen-entdecken.de', info:'Kinderseite zu Religionen'}, KLEX('Judentum')]},
    {typ:'recherche', stufe:3, titel:'Jüdisches Leben in Baden-Württemberg', auftrag:'Recherchiere die Geschichte einer jüdischen Gemeinde oder Synagoge in deiner Region (z. B. Hechingen, Haigerloch, Buttenhausen, Laupheim, Ulm). Erstelle eine Infotafel (DIN A4).', fragen:['Seit wann gab es dort jüdisches Leben?', 'Was ist von der Synagoge oder dem Friedhof erhalten?', 'Was geschah in der Zeit des Nationalsozialismus?', 'Gibt es heute eine Gedenkstätte oder ein Museum?'], links:[{titel:'Alemannia Judaica – jüdische Geschichte im süddeutschen Raum', url:'https://www.alemannia-judaica.de'}, {titel:'Landeszentrale für politische Bildung BW – Gedenkstätten', url:'https://www.gedenkstaetten-bw.de'}], erwartung:'Regionale Beispiele: Hechingen (Alte Synagoge), Haigerloch (Ehemalige Synagoge, Gedenkstätte), Buttenhausen (Jüdisches Museum), Laupheim (Museum zur Geschichte von Christen und Juden).'}
  ],
  lehrer:'Religionssensibel unterrichten: Unterscheidung Glaubensaussage – historische Aussage betonen. Die Profi-Recherche baut eine Brücke zur NS-Zeit und zur Regionalgeschichte (Hohenzollern).',
  quellen:[
    {titel:'Die Bibel (z. B. Einheitsübersetzung), Exodus 20; 2. Buch der Könige 24–25'},
    {titel:'Israel Finkelstein, Neil A. Silberman: Keine Posaunen vor Jericho. Die archäologische Wahrheit über die Bibel. München: C. H. Beck 2002'},
    {titel:'The Leon Levy Dead Sea Scrolls Digital Library', url:'https://www.deadseascrolls.org.il', info:'englisch'},
    {titel:'Alemannia Judaica', url:'https://www.alemannia-judaica.de'}
  ]
};
})();
