/* Epoche 6: 19. Jahrhundert – Teil 4 (Leben im Kaiserreich, Imperialismus) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['rv-kaiserreich'] = {
  mira:'Pickelhaube, Paraden, Kaisergeburtstag – im Kaiserreich galt die Uniform viel. Ein Schuster aus Berlin zog sich 1906 eine Hauptmannsuniform an und konnte damit ein ganzes Rathaus besetzen. Gleichzeitig entstanden hier Dinge, die du heute noch kennst: die Krankenversicherung zum Beispiel.',
  bilder:['koepenick','wilhelm2'],
  text:[
    '## Ein Obrigkeitsstaat',
    'Das Kaiserreich (1871–1918) war ein **Obrigkeitsstaat**: Der **Kaiser** ernannte den Reichskanzler und die Regierung, er hatte den Oberbefehl über das Heer und entschied über Krieg und Frieden. Der **Reichstag** wurde zwar von allen Männern über 25 gewählt – ein für damalige Zeit modernes Wahlrecht –, aber er konnte den Kanzler nicht absetzen. In **Preußen**, dem größten Bundesstaat, galt sogar ein ungleiches **Dreiklassenwahlrecht**, bei dem die Stimme eines Reichen viel mehr zählte als die eines Arbeiters. **Frauen** durften nicht wählen.',
    '## Militär und Untertanengeist',
    'Das **Militär** hatte ein enormes Ansehen. Offiziere genossen höchsten Respekt, Schulkinder trugen Matrosenanzüge, der Sedantag (2. September, Sieg über Frankreich) wurde mit Paraden gefeiert. Gehorsam gegenüber der Obrigkeit galt als Tugend. Der Schriftsteller **Heinrich Mann** verspottete diesen „**Untertanengeist**“ in seinem Roman „Der Untertan“. Wie sehr die Uniform zählte, zeigte 1906 der Schuster **Wilhelm Voigt**: Als falscher „**Hauptmann von Köpenick**“ befahl er Soldaten, ihm zu folgen, besetzte das Rathaus von Köpenick und ließ sich die Stadtkasse aushändigen. Ganz Europa lachte über die Deutschen.',
    '## Bismarcks Innenpolitik',
    'Reichskanzler **Bismarck** bekämpfte Gruppen, die er für „**Reichsfeinde**“ hielt. Im **Kulturkampf** (ab 1871) ging er gegen die katholische Kirche vor: Geistliche durften nicht politisch predigen, Schulen kamen unter staatliche Aufsicht, die **Zivilehe** wurde Pflicht, Jesuiten wurden ausgewiesen. Mit dem **Sozialistengesetz** (1878–1890) verbot er sozialdemokratische Vereine, Zeitungen und Versammlungen. Doch beides scheiterte: Die katholische **Zentrumspartei** und die **Sozialdemokraten** wurden immer stärker; 1912 war die SPD die stärkste Partei im Reichstag.',
    '## Die Sozialversicherung',
    'Gleichzeitig wollte Bismarck die Arbeiter für den Staat gewinnen – mit „**Zuckerbrot und Peitsche**“. Er schuf die erste staatliche **Sozialversicherung** der Welt: **1883** die **Krankenversicherung**, **1884** die **Unfallversicherung**, **1889** die **Invaliditäts- und Altersversicherung** (Rente ab 70). Arbeiter und Arbeitgeber zahlten Beiträge. Die Leistungen waren anfangs gering, aber das Prinzip – gemeinsame Absicherung gegen Lebensrisiken – ist bis heute die Grundlage unseres **Sozialstaats**.',
    '## Wilhelm II. und der „Platz an der Sonne“',
    '**1888** wurde der junge **Wilhelm II.** Kaiser. Er wollte selbst regieren und entließ **1890** Bismarck. Wilhelm II. liebte Uniformen, Paraden und große Reden. Deutschland sollte eine **Weltmacht** werden, mit Kolonien und einer großen Kriegsflotte („Platz an der Sonne“). Damit verschlechterte sich das Verhältnis zu Großbritannien, Frankreich und Russland. Gleichzeitig blühten Wirtschaft, Wissenschaft (viele Nobelpreise) und Städte auf.',
    '## Jüdische Deutsche im Kaiserreich',
    'Seit 1871 waren **Juden** im ganzen Reich rechtlich gleichgestellt. Viele stiegen als Ärzte, Anwälte, Unternehmer, Wissenschaftler und Künstler auf. Zugleich entstand ein neuer, politischer **Antisemitismus**: Parteien und Vereine hetzten gegen Juden und behaupteten, sie seien eine eigene „Rasse“. Diese Ideen bereiteten den Boden für spätere Verbrechen.'
  ],
  einfach:[
    'Im **Kaiserreich** hatte der **Kaiser** viel Macht.',
    'Männer über 25 durften den **Reichstag** wählen. **Frauen** nicht.',
    'Das **Militär** war sehr angesehen. Man sollte der Obrigkeit **gehorchen**.',
    '**Bismarck** kämpfte gegen die katholische Kirche und gegen die Sozialdemokraten.',
    'Er schuf die **Sozialversicherung**: Kranken-, Unfall- und Rentenversicherung.',
    '**1888** wurde **Wilhelm II.** Kaiser. Er wollte, dass Deutschland eine **Weltmacht** wird.',
    'Juden waren gleichberechtigt, aber es gab auch **Judenhass**.'
  ],
  vertiefung:[
    {titel:'Frauen im Kaiserreich', text:[
      'Frauen hatten im Kaiserreich kaum Rechte: Sie durften nicht wählen, bis 1908 in den meisten Staaten keinen politischen Vereinen beitreten, und verheiratete Frauen brauchten oft die Erlaubnis des Mannes, um zu arbeiten. Zum Studium wurden Frauen erst ab **1900** zugelassen – zuerst in **Baden** (Freiburg und Heidelberg), Württemberg folgte 1904.',
      'Die **Frauenbewegung** kämpfte für Bildung, Berufstätigkeit und das Wahlrecht. Mit **Helene Lange**, **Clara Zetkin** (die übrigens lange in **Stuttgart** lebte) und vielen anderen erreichten sie 1918 das **Frauenwahlrecht**.'
    ]}
  ],
  region:{titel:'Württemberg und Baden im Kaiserreich', text:'Württemberg und Baden behielten ihre Monarchen: König **Wilhelm II. von Württemberg** (1891–1918, nicht zu verwechseln mit dem Kaiser) war volksnah und ging ohne Leibwache mit seinen Hunden in Stuttgart spazieren. Der Südwesten galt als liberaler als Preußen; Baden führte als erster Staat das Frauenstudium ein. In **Sigmaringen** und **Hechingen**, die zu Preußen gehörten, galt dagegen das preußische Dreiklassenwahlrecht für den Landtag.'},
  wusstest:[
    'Die **Rente** gab es ab 70 Jahren – damals erreichten nur wenige Arbeiter dieses Alter.',
    'Der „Hauptmann von Köpenick“ wurde verhaftet, aber vom Kaiser **begnadigt** – angeblich fand der Kaiser die Sache selbst amüsant.',
    'Das **Bürgerliche Gesetzbuch (BGB)** trat am 1. Januar 1900 in Kraft und gilt in überarbeiteter Form bis heute.'
  ],
  quelle:{
    titel:'Der Hauptmann von Köpenick',
    bild:'koepenick',
    einleitung:'Wilhelm Voigt (1849–1922) war ein vorbestrafter Schuster ohne Arbeit und Ausweis. Am 16. Oktober 1906 kaufte er sich eine gebrauchte Hauptmannsuniform, hielt auf der Straße eine Gruppe Soldaten an und befahl ihnen, mit ihm das Rathaus von Köpenick bei Berlin zu besetzen. Er ließ den Bürgermeister festnehmen und nahm die Stadtkasse mit. Niemand fragte nach seinem Befehl.',
    fragen:['Warum folgten die Soldaten und Beamten einem Unbekannten?', 'Was sagt der Vorfall über die Gesellschaft im Kaiserreich?', 'Warum lachte man im Ausland darüber?', 'Könnte so etwas heute passieren? Begründe.'],
    hilfe:'Die Uniform eines Offiziers bedeutete Autorität; Gehorsam gegenüber Militär und Obrigkeit war tief verankert, niemand wagte, nachzufragen. Untertanengeist, Militarismus, blinder Gehorsam. Ausland: Spott über deutsche Uniformgläubigkeit. Heute: Ausweiskontrollen, kritischeres Bewusstsein, aber auch heute gibt es Betrug mit falschen Uniformen (z. B. falsche Polizisten am Telefon).'
  },
  glossar:[
    ['Obrigkeitsstaat','Staat, in dem die Regierung wenig vom Volk kontrolliert wird und Gehorsam erwartet.'],
    ['Militarismus','Übermäßige Bedeutung des Militärs in Staat und Gesellschaft.'],
    ['Kulturkampf','Auseinandersetzung Bismarcks mit der katholischen Kirche (1871–1878/87).'],
    ['Sozialistengesetz','Verbot sozialdemokratischer Vereine und Zeitungen 1878–1890.'],
    ['Sozialversicherung','Staatliche Absicherung gegen Krankheit, Unfall, Invalidität und Alter.']
  ],
  merksatz:'Das Kaiserreich (1871–1918) war ein Obrigkeitsstaat mit starkem Kaiser und hohem Ansehen des Militärs; Männer wählten den Reichstag, Frauen nicht. Bismarck bekämpfte Katholiken (Kulturkampf) und Sozialdemokraten (Sozialistengesetz) und schuf zugleich ab 1883 die Sozialversicherung. Wilhelm II. entließ 1890 Bismarck und strebte nach Weltmacht. Juden waren rechtlich gleichgestellt, doch der Antisemitismus wuchs.',
  quiz:[
    {f:'Wer ernannte den Reichskanzler?', a:['der Reichstag','das Volk','der Kaiser','der Papst'], r:2, e:''},
    {f:'Was wollte Bismarck mit der Sozialversicherung erreichen?', a:['die Arbeiter für den Staat gewinnen','die SPD stärken','die Kirche fördern','Krieg vorbereiten'], r:0, e:''},
    {f:'Was zeigte der „Hauptmann von Köpenick“?', a:['wie gut die Polizei war','wie sehr Uniformen respektiert wurden','wie arm Berlin war','wie mutig Schuster waren'], r:1, e:''},
    {f:'Wann wurde die Krankenversicherung eingeführt?', a:['1871','1883','1900','1918'], r:1, e:''},
    {f:'Wo durften Frauen zuerst in Deutschland studieren?', a:['in Preußen','in Baden','in Bayern','in Sachsen'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Beginn des Kulturkampfs', j:1871.5, jt:'1871'},
    {t:'Sozialistengesetz', j:1878, jt:'1878'},
    {t:'Krankenversicherung', j:1883, jt:'1883'},
    {t:'Wilhelm II. wird Kaiser', j:1888, jt:'1888'},
    {t:'Entlassung Bismarcks', j:1890, jt:'1890'},
    {t:'Hauptmann von Köpenick', j:1906, jt:'1906'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Die Sozialversicherung', anweisung:'Ordne das Jahr zu.', paare:[['Krankenversicherung','1883'],['Unfallversicherung','1884'],['Invaliditäts- und Altersversicherung','1889']]},
    {typ:'kategorien', titel:'Zuckerbrot oder Peitsche?', anweisung:'Wie ging Bismarck mit der Arbeiterbewegung um?', kategorien:['Zuckerbrot (Angebot)','Peitsche (Unterdrückung)'], items:[['Krankenversicherung',0],['Verbot sozialdemokratischer Zeitungen',1],['Unfallversicherung',0],['Auflösung von Arbeitervereinen',1],['Altersrente',0],['Ausweisung von Sozialdemokraten aus Städten',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Im Kaiserreich hatte das {Militär} hohes Ansehen. Bismarck führte gegen die katholische Kirche den {Kulturkampf}. Das {Sozialistengesetz} verbot die Sozialdemokraten. 1883 entstand die {Krankenversicherung}. 1890 entließ {Wilhelm} II. Bismarck. Juden waren gleichberechtigt, aber der {Antisemitismus} wuchs.', extra:['Parlament','Investiturstreit','Rentenversicherung','Ludwig']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Der Reichstag konnte den Kanzler absetzen.', false, ''],
      ['In Preußen galt ein ungleiches Dreiklassenwahlrecht.', true, ''],
      ['Bismarcks Sozialversicherung ist ein Vorläufer unseres Sozialstaats.', true, ''],
      ['Kaiser Wilhelm II. und König Wilhelm II. von Württemberg waren dieselbe Person.', false, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erstelle ein Schaubild: Bismarcks Innenpolitik (Kulturkampf, Sozialistengesetz, Sozialversicherung) mit Ziel und Ergebnis.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Comic: Der Hauptmann von Köpenick', auftrag:'Zeichne einen Comic in sechs Bildern über den Coup von Wilhelm Voigt.', kriterien:['sechs Bilder in richtiger Reihenfolge','Sprechblasen','Pointe: Uniform statt Ausweis']},
    {typ:'textarbeit', stufe:2, titel:'Sozialversicherung damals und heute', auftrag:'Vergleiche Bismarcks Sozialversicherung mit der heutigen.', schritte:['Welche Versicherungen gab es 1883–1889, welche gibt es heute (z. B. Arbeitslosen-, Pflegeversicherung)?','Wer zahlte damals, wer zahlt heute?','Rente ab 70 damals – ab wann heute?','Warum ist ein Sozialstaat wichtig? Schreibe drei Sätze.']},
    {typ:'recherche', stufe:3, titel:'Die erste Studentin', auftrag:'Recherchiere, wie Frauen um 1900 in Baden das Recht zum Studium erkämpften. Wer waren die ersten Studentinnen in Freiburg oder Heidelberg? Gestalte ein Porträt.', fragen:['Seit wann durften Frauen in Baden studieren?','Wer war unter den ersten Studentinnen?','Welche Widerstände gab es?','Wie sieht es heute aus?'], links:[{titel:'Universität Freiburg – Geschichte', url:'https://www.uni-freiburg.de'}, {titel:'Haus der Geschichte BW', url:'https://www.hdgbw.de'}, KLEX('Frauenwahlrecht')]}
  ],
  lehrer:'Gegenwartsbezug Sozialstaat. Köpenick als motivierender Einstieg. Antisemitismus als Vorgeschichte des NS kurz anlegen.',
  quellen:[
    {titel:'Hans-Ulrich Wehler: Das Deutsche Kaiserreich 1871–1918. Göttingen: Vandenhoeck & Ruprecht'},
    {titel:'Deutsche Rentenversicherung: Geschichte', url:'https://www.deutsche-rentenversicherung.de'},
    {titel:'Deutsches Historisches Museum: LeMO Kaiserreich', url:'https://www.dhm.de/lemo'},
    PW('Kaiserreich'),
    KLEX('Deutsches Kaiserreich')
  ]
};

GB.themen['rv-imperialismus'] = {
  mira:'1884 sitzen in Berlin Diplomaten um eine Afrikakarte und legen Regeln fest, wie sie einen Kontinent unter sich aufteilen. Kein einziger Afrikaner ist dabei. Wenig später begeht das Deutsche Reich in seiner Kolonie Deutsch-Südwestafrika den ersten Völkermord des 20. Jahrhunderts. Ein Kapitel, über das in Deutschland lange geschwiegen wurde.',
  miraStimmung:'ernst',
  bilder:['berliner_konferenz','kolonien_karte'],
  text:[
    '## Wettlauf um die Welt',
    'Am Ende des 19. Jahrhunderts wollten die europäischen Großmächte ihre Macht über die ganze Welt ausdehnen. Diese Politik nennt man **Imperialismus** (von lat. imperium = Herrschaft, Reich). Um **1914** beherrschten europäische Staaten und die USA den größten Teil der Erde. Das **Britische Weltreich** war das größte, gefolgt von **Frankreich**. Fast ganz **Afrika** wurde zwischen 1880 und 1914 aufgeteilt („**Wettlauf um Afrika**“).',
    '## Warum Kolonien?',
    'Die Gründe waren vielfältig: **wirtschaftlich** – billige Rohstoffe (Kautschuk, Baumwolle, Gold, Diamanten) und neue Absatzmärkte für die Industrie; **politisch** – Macht und Prestige im Wettstreit der Nationen; **militärisch** – Häfen und Stützpunkte für die Flotte; **ideologisch** – viele Europäer hielten sich für überlegen und glaubten, sie müssten anderen Völkern „Zivilisation“ und Christentum bringen. Dahinter stand ein **Rassismus**, der Menschen in „höhere“ und „niedere Rassen“ einteilte. Diese Vorstellung ist wissenschaftlich falsch.',
    '## Die Berliner Konferenz',
    'Auf Einladung Bismarcks trafen sich 1884/85 Vertreter von 14 Staaten – fast alle aus Europa, dazu die USA und das Osmanische Reich – zur **Berliner Kongokonferenz**. Sie legten fest, unter welchen Bedingungen ein Staat ein Gebiet in Afrika als Kolonie beanspruchen durfte. Afrikanerinnen und Afrikaner wurden nicht gefragt. Grenzen wurden oft mit dem Lineal gezogen, quer durch Völker und Reiche. Viele heutige Grenzen in Afrika stammen aus dieser Zeit.',
    '## Deutsche Kolonien',
    'Deutschland kam spät dazu. Ab **1884** erwarb das Reich Kolonien: **Deutsch-Südwestafrika** (heute Namibia), **Kamerun**, **Togo**, **Deutsch-Ostafrika** (heute vor allem Tansania, Ruanda, Burundi), dazu Gebiete in der Südsee (Neuguinea, Samoa) und **Kiautschou** in China. Die Kolonien brachten wirtschaftlich wenig Gewinn, kosteten aber viel Geld. Für die Menschen dort bedeuteten sie: **Landraub**, **Zwangsarbeit**, Steuern, harte Strafen, Verlust ihrer Selbstbestimmung.',
    '## Der Völkermord an den Herero und Nama',
    'In Deutsch-Südwestafrika nahmen deutsche Siedler den **Herero** und **Nama** immer mehr Land und Vieh weg. **1904** erhoben sich die Herero, später die Nama. General **Lothar von Trotha** ließ die Herero nach der Schlacht am **Waterberg** in die wasserlose **Omaheke-Wüste** treiben und die Wasserstellen abriegeln. In seinem „**Vernichtungsbefehl**“ hieß es, jeder Herero werde erschossen. Zehntausende verdursteten. Überlebende wurden in **Konzentrationslager** gesperrt, wo viele an Hunger, Krankheit und Zwangsarbeit starben. Insgesamt kamen bis 1908 schätzungsweise bis zu **80 % der Herero** und etwa die **Hälfte der Nama** ums Leben.',
    'Historiker sprechen vom **ersten Völkermord des 20. Jahrhunderts**. Die Bundesregierung hat dies **2021** offiziell anerkannt und sich entschuldigt. Auch in **Deutsch-Ostafrika** wurde der **Maji-Maji-Aufstand** (1905–1907) brutal niedergeschlagen; nach Schätzungen starben bis zu 300.000 Menschen, vor allem durch gezielt herbeigeführte Hungersnöte.',
    '## Folgen bis heute',
    'Mit dem Ersten Weltkrieg verlor Deutschland 1919 alle Kolonien. Für die betroffenen Länder wirken die Folgen bis heute nach: willkürliche Grenzen, Armut, Konflikte, Rassismus. In Deutschland wird heute diskutiert, wie man an die Kolonialzeit erinnern soll – zum Beispiel durch **Umbenennung von Straßen**, die nach Kolonialherren benannt sind, und durch die **Rückgabe** von Kulturgütern und menschlichen Gebeinen aus Museen.'
  ],
  einfach:[
    'Um 1900 wollten die europäischen Länder die **ganze Welt** beherrschen. Das nennt man **Imperialismus**.',
    'Sie wollten **Rohstoffe**, **Macht** und **Ansehen**. Viele hielten sich für **besser** als andere Menschen. Das ist **Rassismus**.',
    '**1884/85** teilten sie in **Berlin** Afrika auf. Kein Afrikaner war dabei.',
    'Auch **Deutschland** hatte **Kolonien**, z. B. im heutigen **Namibia**, **Kamerun**, **Togo** und **Tansania**.',
    '**1904** wehrten sich die **Herero** und **Nama** in Namibia. Die deutsche Armee tötete die meisten von ihnen.',
    'Das war ein **Völkermord**. Deutschland hat sich **2021** dafür entschuldigt.',
    'Die Folgen spürt man in Afrika **bis heute**.'
  ],
  vertiefung:[
    {titel:'Völkerschauen und „Menschenzoos“', text:[
      'Um 1900 wurden in Zoos und auf Jahrmärkten Menschen aus Afrika, Asien und der Südsee wie Tiere ausgestellt – in sogenannten **Völkerschauen**. Allein der Hamburger Tierhändler **Carl Hagenbeck** veranstaltete Dutzende davon. Auch in **Stuttgart** und anderen Städten des Südwestens fanden solche Schauen statt.',
      'Die Besucher sollten das Gefühl bekommen, Europäer seien überlegen. Für die ausgestellten Menschen war das demütigend; manche starben an Krankheiten. Heute erinnern Gedenktafeln daran.'
    ]}
  ],
  welt:{titel:'Widerstand weltweit', text:'Überall wehrten sich Menschen gegen die Kolonialherrschaft: die Herero und Nama in Namibia, die Maji-Maji-Kämpfer in Ostafrika, die Äthiopier, die 1896 bei **Adwa** ein italienisches Heer besiegten und ihre Unabhängigkeit bewahrten, oder die **Boxer** in China (1900). Nach den Weltkriegen erkämpften fast alle Kolonien ihre Unabhängigkeit (**Dekolonisation**), viele in Afrika um **1960**. Namibia wurde erst **1990** unabhängig.'},
  wusstest:[
    'In vielen deutschen Städten gab es „Kolonialwarenläden“ für Kaffee, Tee, Zucker und Gewürze – daher der alte Ausdruck „Kolonialwaren“.',
    'Das **Linden-Museum** in Stuttgart besitzt viele Objekte aus der Kolonialzeit und erforscht heute ihre Herkunft. 2019 gab Baden-Württemberg die Bibel und Peitsche des Nama-Anführers **Hendrik Witbooi** an Namibia zurück.',
    'Nur zwei afrikanische Länder blieben ohne Kolonialherrschaft: **Äthiopien** (bis auf die italienische Besatzung 1936–1941) und **Liberia**.'
  ],
  quelle:{
    titel:'Der „Vernichtungsbefehl“ Lothar von Trothas',
    bild:'kolonien_karte',
    text:'Die Herero sind nicht mehr deutsche Untertanen. … Das Volk der Herero muss das Land verlassen. Wenn das Volk es nicht tut, so werde ich es mit dem großen Rohr [Kanone] dazu zwingen. Innerhalb der deutschen Grenze wird jeder Herero mit oder ohne Gewehr, mit oder ohne Vieh erschossen, ich nehme keine Weiber und keine Kinder mehr auf, treibe sie zu ihrem Volke zurück oder lasse auch auf sie schießen.',
    herkunft:'Proklamation des Generals Lothar von Trotha an das Volk der Herero, Osombo-Windimbe, 2. Oktober 1904; gekürzt. Gemeinfrei. Das Bild zeigt eine Karte der Kolonialreiche um 1914.',
    fragen:['Was befiehlt von Trotha?', 'Wen schließt er ausdrücklich ein?', 'Warum ist dieser Text ein wichtiger Beleg für einen Völkermord?', 'Warum hat es über hundert Jahre gedauert, bis Deutschland den Völkermord anerkannt hat? Stelle Vermutungen an.'],
    hilfe:'Vertreibung aller Herero aus dem Land; jeder Herero im Gebiet soll erschossen werden. Auch Frauen und Kinder (sie sollen nicht aufgenommen, sondern vertrieben oder beschossen werden) – also ein ganzes Volk. Völkermord: Absicht, eine Gruppe ganz oder teilweise zu vernichten – hier schriftlich festgehalten. Gründe für späte Anerkennung: Kolonialzeit lange verdrängt, Angst vor Entschädigungsforderungen, Rassismus, geringe Aufmerksamkeit in Deutschland, NS-Verbrechen standen im Vordergrund.'
  },
  glossar:[
    ['Imperialismus','Streben von Staaten, ihre Herrschaft über andere Länder und Völker auszudehnen.'],
    ['Kolonie','Gebiet, das von einem fremden Staat beherrscht und ausgebeutet wird.'],
    ['Rassismus','Abwertung von Menschen wegen ihrer Herkunft oder ihres Aussehens; „Rassen“ beim Menschen gibt es biologisch nicht.'],
    ['Völkermord','Verbrechen mit der Absicht, eine Gruppe ganz oder teilweise zu vernichten.'],
    ['Dekolonisation','Prozess, in dem Kolonien ihre Unabhängigkeit erlangen.']
  ],
  merksatz:'Im Zeitalter des Imperialismus (ca. 1880–1914) teilten die europäischen Großmächte fast ganz Afrika und große Teile Asiens unter sich auf – aus wirtschaftlichen, politischen und rassistischen Gründen. Auf der Berliner Konferenz 1884/85 wurden Regeln dafür festgelegt. Auch Deutschland erwarb Kolonien. In Deutsch-Südwestafrika beging die deutsche Armee 1904–1908 einen Völkermord an den Herero und Nama, den Deutschland 2021 anerkannt hat.',
  quiz:[
    {f:'Was bedeutet Imperialismus?', a:['Handel zwischen gleichberechtigten Staaten','Ausdehnung der Herrschaft über andere Länder','eine Kunstrichtung','ein Kaiserwahlrecht'], r:1, e:''},
    {f:'Wer wurde auf der Berliner Konferenz 1884/85 NICHT beteiligt?', a:['Großbritannien','Frankreich','Afrikanerinnen und Afrikaner','die USA'], r:2, e:''},
    {f:'Welches heutige Land war Deutsch-Südwestafrika?', a:['Kamerun','Namibia','Tansania','Togo'], r:1, e:''},
    {f:'Was geschah 1904–1908 mit den Herero und Nama?', a:['Sie wurden reich.','Ein Völkermord durch die deutsche Armee','Sie wanderten nach Deutschland aus.','Sie gründeten einen Staat.'], r:1, e:''},
    {f:'Wann hat die Bundesregierung den Völkermord offiziell anerkannt?', a:['1919','1960','1990','2021'], r:3, e:''}
  ],
  sortieren:{items:[
    {t:'Erste deutsche Kolonien', j:1884, jt:'1884'},
    {t:'Berliner Kongokonferenz', j:1884.9, jt:'1884/85'},
    {t:'Äthiopien siegt bei Adwa', j:1896, jt:'1896'},
    {t:'Aufstand der Herero, Schlacht am Waterberg', j:1904, jt:'1904'},
    {t:'Maji-Maji-Aufstand in Ostafrika', j:1905, jt:'1905–1907'},
    {t:'Deutschland verliert alle Kolonien', j:1919, jt:'1919'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Deutsche Kolonien – heutige Länder', anweisung:'Ordne zu.', paare:[['Deutsch-Südwestafrika','Namibia'],['Deutsch-Ostafrika','vor allem Tansania, Ruanda, Burundi'],['Kamerun','Kamerun'],['Togo','Togo und Teil von Ghana'],['Kiautschou','Gebiet in China']]},
    {typ:'kategorien', titel:'Motive des Imperialismus', anweisung:'Welches Motiv steckt dahinter?', kategorien:['wirtschaftlich','politisch/militärisch','ideologisch/rassistisch'], items:[['billiger Kautschuk für Fahrradreifen',0],['Flottenstützpunkte',1],['„Wir bringen die Zivilisation“',2],['neue Absatzmärkte für Waren',0],['Ansehen als Weltmacht',1],['Glaube an „höhere Rassen“',2]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Aufteilung Afrikas nennt man auch {Wettlauf} um Afrika. 1884/85 fand die Konferenz in {Berlin} statt. Deutsch-Südwestafrika ist heute {Namibia}. 1904 erhoben sich die {Herero}. General von Trotha trieb sie in die {Omaheke}-Wüste. Das Verbrechen war ein {Völkermord}.', extra:['Paris','Kamerun','Zulu','Sahara']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die deutschen Kolonien brachten dem Reich große Gewinne.', false, 'Sie kosteten mehr, als sie einbrachten.'],
      ['Viele Grenzen in Afrika stammen aus der Kolonialzeit.', true, ''],
      ['Menschliche „Rassen“ sind wissenschaftlich belegt.', false, 'Es gibt beim Menschen keine biologischen Rassen.'],
      ['Baden-Württemberg gab 2019 Gegenstände Hendrik Witboois an Namibia zurück.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Afrikakarte und trage die deutschen Kolonien mit ihren heutigen Namen ein.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Afrika 1914', auftrag:'Zeichne oder klebe eine Afrikakarte und färbe die Kolonialgebiete von Großbritannien, Frankreich, Deutschland, Belgien, Portugal und Italien unterschiedlich ein. Markiere Äthiopien und Liberia.', kriterien:['Legende mit Farben','deutsche Kolonien beschriftet','unabhängige Länder markiert']},
    {typ:'textarbeit', stufe:2, titel:'Der Vernichtungsbefehl', auftrag:'Bearbeite die Quelle (Vernichtungsbefehl) auf einem eigenen Blatt.', text:'Innerhalb der deutschen Grenze wird jeder Herero mit oder ohne Gewehr, mit oder ohne Vieh erschossen, ich nehme keine Weiber und keine Kinder mehr auf, treibe sie zu ihrem Volke zurück oder lasse auch auf sie schießen.', herkunft:'Lothar von Trotha, 2. Oktober 1904, gemeinfrei', schritte:['Wer schreibt, wann, an wen?','Fasse den Inhalt in eigenen Worten zusammen.','Erkläre mit dem Begriff „Völkermord“, warum dieser Text so schwer wiegt.','Recherchiere: Wie hat Deutschland 2021 reagiert, und was fordern Herero- und Nama-Vertreter heute?']},
    {typ:'recherche', stufe:3, titel:'Koloniale Spuren in meiner Umgebung', auftrag:'Suche nach Spuren der Kolonialzeit in deiner Stadt oder Region: Straßennamen, Denkmäler, Museumsobjekte, Firmen. Diskutiere: Sollen Straßen umbenannt werden?', fragen:['Welche Straßen oder Denkmäler erinnern an Kolonialherren?','Welche Museen besitzen Objekte aus Kolonien?','Welche Argumente gibt es für und gegen Umbenennungen?'], links:[{titel:'Linden-Museum Stuttgart', url:'https://www.lindenmuseum.de'}, {titel:'bpb: Deutscher Kolonialismus', url:'https://www.bpb.de'}, {titel:'Deutsches Historisches Museum: Deutscher Kolonialismus', url:'https://www.dhm.de'}]}
  ],
  lehrer:'Sensibles Thema: respektvolle Sprache, Perspektive der Kolonisierten. Regionalbezug Linden-Museum/Witbooi-Rückgabe 2019. Bezug zu heutigem Rassismus.',
  quellen:[
    {titel:'Jürgen Zimmerer, Joachim Zeller (Hg.): Völkermord in Deutsch-Südwestafrika. Berlin: Ch. Links'},
    {titel:'Sebastian Conrad: Deutsche Kolonialgeschichte. München: C. H. Beck (Wissen)'},
    {titel:'bpb: Deutscher Kolonialismus', url:'https://www.bpb.de'},
    {titel:'Linden-Museum Stuttgart', url:'https://www.lindenmuseum.de'},
    KLEX('Kolonialismus')
  ]
};
})();
