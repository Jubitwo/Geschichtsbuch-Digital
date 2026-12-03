/* Epoche 9: Geteilte Welt – Teil 1 (Besatzung, Kalter Krieg, zwei Staaten) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['gt-besatzung'] = {
  mira:'1945: Deutschland ist ein Land in Trümmern. Kein eigener Staat, keine Regierung – die Siegermächte bestimmen alles. Der Südwesten ist sogar zweigeteilt: Stuttgart gehört zur amerikanischen Zone, Tübingen und Sigmaringen zur französischen. Und doch wird hier 1946 eine Rede gehalten, die vielen Deutschen zum ersten Mal wieder Hoffnung gibt.',
  bilder:['potsdam_1945','truemmerfrauen'],
  text:[
    '## Vier Zonen',
    'Nach der Kapitulation übernahmen die vier Siegermächte – **USA**, **Sowjetunion**, **Großbritannien** und **Frankreich** – die Regierungsgewalt in Deutschland. Sie teilten das Land in vier **Besatzungszonen** und Berlin in vier **Sektoren**. Die Gebiete östlich von **Oder und Neiße** kamen unter polnische und sowjetische Verwaltung. Ein **Alliierter Kontrollrat** in Berlin sollte gemeinsame Entscheidungen für ganz Deutschland treffen.',
    '## Die Potsdamer Konferenz',
    'Im **Juli/August 1945** trafen sich **Truman** (USA), **Stalin** (Sowjetunion) und **Churchill**, später **Attlee** (Großbritannien) in **Potsdam**. Sie beschlossen die „**vier D**“: **Demilitarisierung** (Abschaffung der Armee und Rüstung), **Denazifizierung** (Beseitigung des Nationalsozialismus), **Demokratisierung** und **Dezentralisierung**. Dazu kamen Reparationen, vor allem durch **Demontage**: Fabriken wurden abgebaut und in die Länder der Sieger gebracht. Außerdem stimmten sie der „Überführung“ der Deutschen aus Polen, der Tschechoslowakei und Ungarn zu – also der Vertreibung.',
    '## Entnazifizierung',
    'Die Deutschen mussten Fragebögen ausfüllen; **Spruchkammern** teilten sie in fünf Gruppen ein: von „Hauptschuldigen“ bis „Entlasteten“. Bei Millionen von Verfahren wurden viele Täter nur als „Mitläufer“ eingestuft. Man spottete über „**Persilscheine**“ – gegenseitige Entlastungsschreiben, mit denen sich Belastete „reinwaschen“ ließen. Die Entnazifizierung wurde ab 1948 bald beendet; viele frühere Nationalsozialisten kehrten in Ämter zurück.',
    '## Hunger und Neuanfang',
    'Das Leben war hart: Wohnungen waren zerstört, Millionen Flüchtlinge und Vertriebene mussten untergebracht werden, Lebensmittel waren knapp. Im „**Hungerwinter**“ 1946/47 gab es oft weniger als 1.000 Kalorien am Tag. Auf dem **Schwarzmarkt** wurde getauscht; Zigaretten waren eine Art Ersatzwährung. **Trümmerfrauen** räumten Schutt. Gleichzeitig bildeten sich wieder **Parteien** (SPD, CDU, FDP, KPD) und Gewerkschaften, es erschienen neue Zeitungen mit Lizenz der Besatzer, und in den Ländern wurden Parlamente gewählt.',
    '## Ost und West entfernen sich',
    'Bald zeigte sich: Die Sieger hatten sehr unterschiedliche Vorstellungen. In der **sowjetischen Zone** wurden Großgrundbesitzer und Industrielle enteignet; 1946 wurden SPD und KPD zwangsweise zur **SED** vereinigt. In den Westzonen setzten die USA und Großbritannien auf Wiederaufbau und Demokratie nach westlichem Vorbild. 1947 schlossen sie ihre Zonen zur „**Bizone**“ zusammen, 1948 kam die französische Zone dazu.'
  ],
  einfach:[
    '1945 teilten die vier Sieger Deutschland in **vier Besatzungszonen**.',
    'In **Potsdam** beschlossen sie: Deutschland soll **entmilitarisiert**, **entnazifiziert** und **demokratisiert** werden.',
    'Viele Menschen hatten **Hunger** und keine Wohnung. **Trümmerfrauen** räumten den Schutt weg.',
    'Der Südwesten war geteilt: Der Norden war **amerikanisch**, der Süden **französisch**.',
    'Im Osten bestimmte die **Sowjetunion**, im Westen die **USA, Großbritannien und Frankreich**. Sie wurden sich immer weniger einig.'
  ],
  vertiefung:[
    {titel:'Die „Rede der Hoffnung“ in Stuttgart', text:[
      'Am **6. September 1946** sprach US-Außenminister **James F. Byrnes** im Stuttgarter **Staatstheater**. Er kündigte an, die USA wollten den Deutschen helfen, wieder ein freies, friedliches Leben zu führen und selbst eine Regierung zu bilden. Die Besatzung sollte nicht ewig dauern.',
      'Für viele Deutsche war das nach Krieg und Niederlage das erste Zeichen, dass es eine Zukunft geben könnte. Die Rede gilt als Wende in der amerikanischen Deutschlandpolitik – weg von Strafe, hin zu Wiederaufbau und Partnerschaft.'
    ]}
  ],
  region:{titel:'Der Südwesten in zwei Zonen', text:'Die Amerikaner zogen die Grenze ihrer Zone entlang der Autobahn **Karlsruhe–Stuttgart–Ulm**: Nördlich davon entstand das Land **Württemberg-Baden** (Hauptstadt Stuttgart), in der amerikanischen Zone. Der Süden kam zur **französischen** Zone: **Württemberg-Hohenzollern** mit der Hauptstadt **Tübingen** – dazu gehörten auch **Sigmaringen** und die Alb – und **(Süd-)Baden** mit der Hauptstadt **Freiburg**. Die französische Besatzung war besonders streng: Frankreich war selbst von Deutschland besetzt und ausgeplündert worden und verlangte hohe Entschädigungen, auch durch Holzeinschlag im Schwarzwald und Demontagen.'},
  wusstest:[
    'Am Grenzübergang zwischen amerikanischer und französischer Zone brauchte man zeitweise einen **Passierschein** – mitten im heutigen Baden-Württemberg.',
    'Die **CARE-Pakete** aus den USA mit Lebensmitteln halfen Millionen Deutschen in der Hungerzeit.',
    'Der Stuttgarter **Birkenkopf** besteht aus etwa 1,5 Millionen Kubikmetern Trümmerschutt.'
  ],
  quelle:{
    titel:'Die „vier D“ – aus dem Potsdamer Abkommen',
    bild:'potsdam_1945',
    text:'Völlige Abrüstung und Entmilitarisierung Deutschlands … Die Nationalsozialistische Partei mit ihren angeschlossenen Gliederungen und untergeordneten Organisationen ist zu vernichten … Alle Mitglieder der nazistischen Partei, welche mehr als nominell an ihrer Tätigkeit teilgenommen haben, … sind aus den öffentlichen oder halböffentlichen Ämtern … zu entfernen. … Die Vorbereitung der endgültigen Umgestaltung des deutschen politischen Lebens auf demokratischer Grundlage … In kürzester Frist ist das deutsche Wirtschaftsleben zu dezentralisieren.',
    herkunft:'Mitteilung über die Dreimächtekonferenz von Berlin (Potsdamer Abkommen), 2. August 1945; gekürzt, nach der amtlichen deutschen Übersetzung. Gemeinfrei.',
    fragen:['Ordne die Textstellen den „vier D“ zu.', 'Warum hielten die Alliierten diese Maßnahmen für notwendig?', 'Was bedeutet „mehr als nominell“ teilgenommen? Warum war das schwer festzustellen?', 'Welche der vier Ziele wurden im Westen, welche im Osten verwirklicht?'],
    hilfe:'Abrüstung = Demilitarisierung; Partei vernichten, Nazis aus Ämtern = Denazifizierung; demokratische Grundlage = Demokratisierung; Wirtschaft dezentralisieren = Dezentralisierung. Notwendig: Deutschland sollte nie wieder einen Krieg beginnen können, Verantwortliche sollten keine Macht mehr haben. „Mehr als nominell“ = mehr als nur auf dem Papier Mitglied; schwer festzustellen: Akten fehlten, Zeugen logen, Persilscheine. Westen: Demokratie, Entmilitarisierung, teils Entnazifizierung; Osten: Entnazifizierung oft zur Ausschaltung von Gegnern genutzt, keine freie Demokratie.'
  },
  glossar:[
    ['Besatzungszone','Gebiet, das von einer der vier Siegermächte verwaltet wurde.'],
    ['Potsdamer Konferenz','Treffen der Siegermächte im Sommer 1945 über die Zukunft Deutschlands.'],
    ['Entnazifizierung','Maßnahmen, um den Nationalsozialismus zu beseitigen und Belastete zu bestrafen.'],
    ['Demontage','Abbau von Fabriken als Reparation.'],
    ['Schwarzmarkt','Verbotener Handel mit knappen Waren.']
  ],
  merksatz:'Nach 1945 teilten die vier Siegermächte Deutschland in Besatzungszonen und Berlin in Sektoren. Auf der Potsdamer Konferenz beschlossen sie Demilitarisierung, Denazifizierung, Demokratisierung und Dezentralisierung. Hunger, Wohnungsnot und Flüchtlinge prägten den Alltag. Der Südwesten war in eine amerikanische (Württemberg-Baden) und eine französische Zone (Württemberg-Hohenzollern, Südbaden) geteilt. Ost und West entwickelten sich bald auseinander.',
  quiz:[
    {f:'Wie viele Besatzungszonen gab es?', a:['zwei','drei','vier','fünf'], r:2, e:''},
    {f:'Was bedeuten die „vier D“?', a:['Demilitarisierung, Denazifizierung, Demokratisierung, Dezentralisierung','Deutschland, Dänemark, Dresden, Düsseldorf','vier Parteien','vier Hauptstädte'], r:0, e:''},
    {f:'Welche Besatzungsmacht war in Tübingen und Sigmaringen?', a:['USA','Frankreich','Großbritannien','Sowjetunion'], r:1, e:''},
    {f:'Wo hielt US-Außenminister Byrnes 1946 seine „Rede der Hoffnung“?', a:['Berlin','Stuttgart','Frankfurt','Potsdam'], r:1, e:''},
    {f:'Welche Partei entstand 1946 in der sowjetischen Zone durch Zwangsvereinigung?', a:['CDU','SED','FDP','SPD'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Kapitulation', j:1945.35, jt:'Mai 1945'},
    {t:'Potsdamer Konferenz', j:1945.55, jt:'Juli/Aug. 1945'},
    {t:'Zwangsvereinigung von SPD und KPD zur SED', j:1946.3, jt:'April 1946'},
    {t:'Byrnes-Rede in Stuttgart', j:1946.68, jt:'Sept. 1946'},
    {t:'Hungerwinter', j:1946.95, jt:'1946/47'},
    {t:'Bildung der Bizone', j:1947.0, jt:'1947'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Die vier Besatzungsmächte', anweisung:'Welche Macht verwaltete welches Gebiet?', paare:[['USA','Bayern, Hessen, Württemberg-Baden'],['Frankreich','Württemberg-Hohenzollern, Südbaden, Rheinland-Pfalz'],['Großbritannien','Nordrhein-Westfalen, Niedersachsen, Schleswig-Holstein, Hamburg'],['Sowjetunion','Sachsen, Thüringen, Brandenburg, Mecklenburg, Sachsen-Anhalt']]},
    {typ:'kategorien', titel:'Die vier D', anweisung:'Welches Ziel steckt dahinter?', kategorien:['Demilitarisierung','Denazifizierung','Demokratisierung','Dezentralisierung'], items:[['Auflösung der Wehrmacht',0],['Spruchkammerverfahren',1],['Gründung von Parteien und Landtagen',2],['Zerschlagung großer Konzerne',3],['Verbot der NSDAP',1],['Zerstörung von Rüstungsfabriken',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Deutschland wurde in vier {Zonen} geteilt. In {Potsdam} trafen sich die Sieger 1945. Belastete wurden vor {Spruchkammern} eingestuft. Fabriken wurden als Reparation {demontiert}. Württemberg-Hohenzollern hatte die Hauptstadt {Tübingen}. 1946/47 gab es einen {Hungerwinter}.', extra:['Länder','Jalta','Schwurgerichten','verkauft','Stuttgart','Steckrübenwinter']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Entnazifizierung bestrafte fast alle Täter hart.', false, 'Viele wurden als Mitläufer eingestuft.'],
      ['Der Südwesten war zwischen amerikanischer und französischer Zone geteilt.', true, ''],
      ['Die Byrnes-Rede gab vielen Deutschen Hoffnung.', true, ''],
      ['Die Siegermächte blieben sich über die Zukunft Deutschlands einig.', false, 'Ost und West entfernten sich.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Karte der vier Besatzungszonen und markiere Baden-Württemberg.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Karte der Besatzungszonen', auftrag:'Zeichne Deutschland 1945–1949 mit den vier Zonen, den Sektoren Berlins und den drei Ländern im Südwesten. Trage Stuttgart, Tübingen, Freiburg und Sigmaringen ein.', kriterien:['vier Zonen farbig mit Legende','Berlin mit vier Sektoren','drei Südwest-Länder','vier Städte']},
    {typ:'recherche', stufe:2, titel:'Zeitzeugen der Nachkriegszeit', auftrag:'Recherchiere im Zeitzeugenportal oder frage ältere Menschen, wie der Alltag 1945–1948 aussah (Essen, Wohnen, Schule, Schwarzmarkt). Schreibe einen Bericht.', fragen:['Was gab es zu essen?','Wie wohnten die Menschen?','Wie wurde gehandelt?','Wie war die Besatzung im Alltag?'], links:[{titel:'Zeitzeugenportal', url:'https://www.zeitzeugen-portal.de'}, {titel:'Haus der Geschichte BW', url:'https://www.hdgbw.de'}]},
    {typ:'textarbeit', stufe:3, titel:'Entnazifizierung kritisch', auftrag:'Untersuche einen Entnazifizierungs-Fragebogen (online im Archiv oder im Schulbuch).', schritte:['Welche Fragen wurden gestellt?','Welche fünf Gruppen gab es?','Warum war die Entnazifizierung schwierig?','Beurteile: Erfolg oder Misserfolg?']}
  ],
  lehrer:'Regionalbezug Zonengrenze an der Autobahn, Tübingen als Hauptstadt, Byrnes-Rede in Stuttgart. Übergang zur Gründung BW.',
  quellen:[
    {titel:'Haus der Geschichte Baden-Württemberg', url:'https://www.hdgbw.de'},
    {titel:'Landeszentrale für politische Bildung BW: Nachkriegszeit', url:'https://www.lpb-bw.de'},
    {titel:'Deutsches Historisches Museum: LeMO Nachkriegsjahre', url:'https://www.dhm.de/lemo'},
    PW('Nachkriegszeit'),
    KLEX('Besatzungszonen')
  ]
};

GB.themen['gt-kalterkrieg'] = {
  mira:'Zwei Supermächte, die USA und die Sowjetunion, stehen sich über 40 Jahre gegenüber. Sie führen keinen direkten Krieg gegeneinander – aber sie bauen so viele Atombomben, dass sie die Welt mehrfach zerstören könnten. Und die Grenze zwischen ihren Welten verläuft mitten durch Deutschland. In Mutlangen auf der Ostalb standen sogar Atomraketen.',
  bilder:['eiserner_vorhang','kuba_krise'],
  text:[
    '## Zwei Supermächte, zwei Systeme',
    'Nach 1945 gab es zwei **Supermächte**: die **USA** und die **Sowjetunion**. Sie vertraten gegensätzliche Systeme. Die USA standen für **Demokratie** und **Marktwirtschaft**: freie Wahlen, Meinungsfreiheit, privates Eigentum. Die Sowjetunion stand für den **Kommunismus**: Herrschaft einer Partei, Planwirtschaft, staatliches Eigentum, Unterdrückung von Gegnern. Beide wollten ihr System verbreiten und misstrauten einander zutiefst.',
    '## Der Eiserne Vorhang',
    'In Osteuropa setzte die Sowjetunion kommunistische Regierungen ein (Polen, Tschechoslowakei, Ungarn, Rumänien, Bulgarien …). Der britische Politiker **Winston Churchill** sprach 1946 von einem „**Eisernen Vorhang**“, der Europa teile. 1947 verkündete US-Präsident **Truman**, die USA würden alle freien Völker gegen kommunistische Bedrohung unterstützen (**Truman-Doktrin**). Mit dem **Marshallplan** halfen die USA den westeuropäischen Ländern beim Wiederaufbau – auch Westdeutschland. Die Sowjetunion verbot ihren Satellitenstaaten, die Hilfe anzunehmen.',
    '## Bündnisse und Wettrüsten',
    '**1949** gründeten die USA, Kanada und westeuropäische Staaten die **NATO**, ein Verteidigungsbündnis. 1955 trat die Bundesrepublik bei. Im selben Jahr gründete die Sowjetunion mit den Ostblockstaaten den **Warschauer Pakt**; die DDR war dabei. 1949 testete auch die Sowjetunion eine **Atombombe**. Es begann ein **Wettrüsten**: Beide Seiten bauten Zehntausende Atomwaffen. Ein Atomkrieg hätte beide vernichtet („Gleichgewicht des Schreckens“). Gerade deshalb führten die Supermächte keinen direkten Krieg gegeneinander – daher der Name „**Kalter Krieg**“.',
    '## Heiße Kriege und Krisen',
    'In anderen Teilen der Welt wurde aber heiß gekämpft – in **Stellvertreterkriegen**: in **Korea** (1950–1953), in **Vietnam** (bis 1975), in **Afghanistan** (1979–1989) und in vielen Ländern Afrikas und Lateinamerikas. Im Oktober **1962** stand die Welt am Rand eines Atomkriegs: Die Sowjetunion hatte Atomraketen auf **Kuba** stationiert, nur 150 km von den USA entfernt. Nach 13 Tagen höchster Spannung zogen sie sie zurück; die USA zogen im Gegenzug Raketen aus der Türkei ab (**Kubakrise**). Danach richteten beide Seiten ein „**Rotes Telefon**“ ein.',
    '## Wettlauf ins All',
    'Auch im Weltraum wetteiferten die Supermächte. **1957** schoss die Sowjetunion den ersten Satelliten **Sputnik** ins All, **1961** flog **Juri Gagarin** als erster Mensch um die Erde. Die USA antworteten mit dem Apollo-Programm: Am **20./21. Juli 1969** betraten **Neil Armstrong** und Buzz Aldrin als erste Menschen den **Mond**.',
    'Der Kalte Krieg endete erst mit den Revolutionen in Osteuropa 1989 und dem Zerfall der **Sowjetunion 1991**.'
  ],
  einfach:[
    'Nach 1945 gab es zwei **Supermächte**: die **USA** (Demokratie) und die **Sowjetunion** (Kommunismus).',
    'Europa war durch einen „**Eisernen Vorhang**“ geteilt.',
    'Es entstanden zwei Bündnisse: die **NATO** im Westen und der **Warschauer Pakt** im Osten.',
    'Beide bauten viele **Atombomben**. Sie kämpften aber nicht direkt gegeneinander. Deshalb heißt das „**Kalter Krieg**“.',
    '**1962** gab es fast einen Atomkrieg wegen Raketen auf **Kuba**.',
    '**1969** landeten Amerikaner auf dem **Mond**.',
    'Der Kalte Krieg endete **1989–1991**.'
  ],
  vertiefung:[
    {titel:'Raketen in Mutlangen', text:[
      'Ende der 1970er-Jahre stellte die Sowjetunion neue Mittelstreckenraketen (SS-20) auf, die Westeuropa erreichen konnten. Die NATO beschloss 1979 den **Doppelbeschluss**: Verhandlungen anbieten – und wenn sie scheitern, eigene Raketen stationieren. Ab Ende **1983** wurden amerikanische **Pershing-II**-Raketen auf der **Mutlanger Heide** bei Schwäbisch Gmünd stationiert.',
      'Dagegen protestierte die **Friedensbewegung** mit Hunderttausenden Menschen. In Mutlangen blockierten Demonstranten jahrelang die Zufahrt – darunter der Schriftsteller Heinrich Böll. 1987 einigten sich USA und Sowjetunion im **INF-Vertrag** auf die Abschaffung dieser Raketen; 1990 wurden die letzten Pershings aus Mutlangen abgezogen.'
    ]}
  ],
  region:{titel:'Kalter Krieg im Südwesten', text:'In Baden-Württemberg waren Zehntausende amerikanische und französische Soldaten stationiert. In **Stuttgart-Vaihingen** befindet sich seit 1967 das Hauptquartier der US-Streitkräfte in Europa (**EUCOM**), seit 2008 auch das Afrika-Kommando. Auf der **Mutlanger Heide** standen 1983–1990 atomare Pershing-II-Raketen. Viele Orte hatten französische Garnisonen, etwa **Tübingen**, **Reutlingen**, **Sigmaringen**, **Freiburg** und **Donaueschingen**; die Franzosen zogen bis Anfang der 2010er-Jahre ab.'},
  wusstest:[
    'Den Begriff „Kalter Krieg“ machte 1947 der amerikanische Journalist Walter Lippmann bekannt.',
    'In den 1980er-Jahren gab es weltweit etwa **70.000 Atomsprengköpfe**; heute sind es noch rund 12.000.',
    'Das „Rote Telefon“ war eigentlich ein **Fernschreiber**, kein Telefon.'
  ],
  quelle:{
    titel:'Churchill: Der „Eiserne Vorhang“',
    bild:'eiserner_vorhang',
    text:'Von Stettin an der Ostsee bis Triest an der Adria hat sich ein eiserner Vorhang über den Kontinent gesenkt. Hinter dieser Linie liegen alle Hauptstädte der alten Staaten Mittel- und Osteuropas: Warschau, Berlin, Prag, Wien, Budapest, Belgrad, Bukarest und Sofia. All diese berühmten Städte und die Bevölkerungen um sie herum liegen in dem, was ich die sowjetische Sphäre nennen muss.',
    herkunft:'Winston Churchill, Rede in Fulton (Missouri, USA), 5. März 1946; Auszug, übersetzt für diese Lernseite.',
    fragen:['Wo verläuft nach Churchill der „Eiserne Vorhang“?', 'Was meint er mit „sowjetischer Sphäre“?', 'Warum wählte er das Bild eines „Vorhangs“?', 'Suche die genannten Städte auf einer Karte.'],
    hilfe:'Von Stettin (Ostsee) bis Triest (Adria), quer durch Europa. Gebiet unter sowjetischem Einfluss und Kontrolle. Vorhang: trennt, verbirgt, man kann nicht hindurchsehen oder -gehen; „eisern“ = undurchdringlich, hart. Die Städte liegen in Polen, Deutschland (Ost-Berlin), Tschechoslowakei, Österreich (damals besetzt), Ungarn, Jugoslawien, Rumänien, Bulgarien.'
  },
  glossar:[
    ['Kalter Krieg','Konflikt zwischen den USA und der Sowjetunion 1947–1991 ohne direkten Krieg.'],
    ['NATO','Westliches Verteidigungsbündnis (seit 1949).'],
    ['Warschauer Pakt','Militärbündnis der Ostblockstaaten (1955–1991).'],
    ['Wettrüsten','Gegenseitiges Aufrüsten, vor allem mit Atomwaffen.'],
    ['Stellvertreterkrieg','Krieg, in dem Großmächte indirekt über andere Staaten kämpfen.']
  ],
  merksatz:'Nach 1945 standen sich die USA mit Demokratie und Marktwirtschaft und die Sowjetunion mit dem Kommunismus gegenüber. Europa wurde durch den „Eisernen Vorhang“ geteilt; es entstanden NATO (1949) und Warschauer Pakt (1955). Die Supermächte rüsteten mit Atomwaffen auf, führten aber keinen direkten Krieg („Kalter Krieg“), sondern Stellvertreterkriege. Die Kubakrise 1962 brachte die Welt an den Rand eines Atomkriegs. Der Kalte Krieg endete 1989–1991.',
  quiz:[
    {f:'Welche beiden Supermächte standen sich gegenüber?', a:['USA und Sowjetunion','Deutschland und Frankreich','China und Japan','Großbritannien und USA'], r:0, e:''},
    {f:'Warum heißt der Konflikt „Kalter Krieg“?', a:['Er fand im Winter statt.','Die Supermächte kämpften nicht direkt gegeneinander.','Es gab keine Waffen.','Er fand in Sibirien statt.'], r:1, e:''},
    {f:'Was geschah 1962?', a:['Mondlandung','Kubakrise','Gründung der NATO','Mauerfall'], r:1, e:''},
    {f:'Was war der Marshallplan?', a:['ein Militärplan','Wirtschaftshilfe der USA für Westeuropa','ein Plan zur Mondlandung','ein Friedensvertrag'], r:1, e:''},
    {f:'Wo standen in den 1980er-Jahren Pershing-II-Raketen in Baden-Württemberg?', a:['in Mutlangen','in Sigmaringen','in Freiburg','in Heidelberg'], r:0, e:''}
  ],
  sortieren:{items:[
    {t:'Churchills Rede vom „Eisernen Vorhang“', j:1946.2, jt:'1946'},
    {t:'Truman-Doktrin und Marshallplan', j:1947.4, jt:'1947'},
    {t:'Gründung der NATO', j:1949.3, jt:'1949'},
    {t:'Gründung des Warschauer Pakts', j:1955.4, jt:'1955'},
    {t:'Kubakrise', j:1962.8, jt:'1962'},
    {t:'Mondlandung', j:1969.55, jt:'1969'},
    {t:'Pershing-II-Raketen in Mutlangen', j:1983.9, jt:'1983'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Zwei Systeme', anweisung:'Westen oder Osten?', kategorien:['Westen (USA)','Osten (Sowjetunion)'], items:[['freie Wahlen mit mehreren Parteien',0],['Planwirtschaft',1],['Marktwirtschaft',0],['Herrschaft einer Partei',1],['Pressefreiheit',0],['Zensur und Geheimpolizei',1],['NATO',0],['Warschauer Pakt',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Churchill sprach von einem eisernen {Vorhang}. Die USA halfen Westeuropa mit dem {Marshallplan}. Das westliche Bündnis heißt {NATO}. Das östliche Bündnis heißt Warschauer {Pakt}. 1962 gab es die Krise um {Kuba}. 1957 flog der erste Satellit {Sputnik}.', extra:['Zaun','Morgenthauplan','UNO','Bund','Korea','Apollo']},
    {typ:'zuordnen', titel:'Krisen und Kriege', anweisung:'Ordne zu.', paare:[['Korea 1950–1953','Stellvertreterkrieg in Asien'],['Kuba 1962','Atomraketen vor der US-Küste'],['Vietnam bis 1975','Krieg mit Beteiligung der USA'],['Afghanistan 1979–1989','Krieg mit Beteiligung der Sowjetunion'],['Mutlangen 1983','Proteste gegen Atomraketen']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['USA und Sowjetunion führten einen direkten Krieg gegeneinander.', false, ''],
      ['Die Bundesrepublik trat 1955 der NATO bei.', true, ''],
      ['In Stuttgart befindet sich ein Hauptquartier der US-Streitkräfte.', true, 'EUCOM und AFRICOM.'],
      ['Der Kalte Krieg endete 1962.', false, '1989–1991.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Lege eine Tabelle an: Westen und Osten im Vergleich (Politik, Wirtschaft, Bündnis, Führungsmacht).'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Europa im Kalten Krieg', auftrag:'Zeichne eine Europakarte um 1960 und färbe NATO-Staaten, Warschauer-Pakt-Staaten und neutrale Staaten unterschiedlich. Zeichne den Eisernen Vorhang ein.', kriterien:['drei Farben mit Legende','Eiserner Vorhang','Deutschland zweigeteilt','Berlin markiert']},
    {typ:'recherche', stufe:2, titel:'Mutlangen und die Friedensbewegung', auftrag:'Recherchiere die Proteste gegen die Pershing-II-Raketen in Mutlangen. Gestalte eine Zeitleiste und eine kurze Erklärung zum NATO-Doppelbeschluss.', fragen:['Was war der NATO-Doppelbeschluss?','Wer protestierte, wie?','Wie endete die Geschichte (INF-Vertrag 1987)?','Was erinnert heute in Mutlangen daran?'], links:[{titel:'Haus der Geschichte BW', url:'https://www.hdgbw.de'}, {titel:'LEO-BW', url:'https://www.leo-bw.de'}]},
    {typ:'schreiben', stufe:3, titel:'Gleichgewicht des Schreckens', auftrag:'Schreibe eine Erörterung: „Haben Atomwaffen im Kalten Krieg den Frieden gesichert oder die Welt gefährdet?“ Beziehe die Kubakrise ein.', kriterien:['Argumente beider Seiten','Kubakrise als Beispiel','Bezug zu heute','eigenes Fazit']}
  ],
  lehrer:'Weltblick. Regionalbezug Mutlangen (Ostalb), EUCOM Stuttgart, französische Garnisonen (Sigmaringen, Tübingen). Brücke zu Ukraine-Krieg und Atomwaffen heute.',
  quellen:[
    {titel:'Bernd Stöver: Der Kalte Krieg. München: C. H. Beck (Wissen)'},
    {titel:'bpb: Kalter Krieg', url:'https://www.bpb.de'},
    {titel:'Deutsches Historisches Museum: LeMO Kalter Krieg', url:'https://www.dhm.de/lemo'},
    PW('Kalter Krieg'),
    KLEX('Kalter Krieg')
  ]
};

GB.themen['gt-zweistaaten'] = {
  mira:'1948 kann man in den Westsektoren Berlins nur noch mit dem Flugzeug Lebensmittel bringen – die Sowjetunion hat alle Wege abgeriegelt. Ein Jahr später gibt es zwei deutsche Staaten. Und zwei Männer aus dem Südwesten schreiben am Grundgesetz mit: Carlo Schmid aus Tübingen und Theodor Heuss aus Brackenheim, der erste Bundespräsident.',
  bilder:['luftbruecke','grundgesetz'],
  text:[
    '## Die Währungsreform',
    'Die Reichsmark war nach dem Krieg kaum noch etwas wert. In den Westzonen wurde am **20. Juni 1948** die **D-Mark** eingeführt. Jeder bekam zunächst 40 DM „Kopfgeld“. Fast über Nacht waren die Schaufenster wieder voll – Händler hatten Waren zurückgehalten, bis es gutes Geld gab. Gleichzeitig hob **Ludwig Erhard** viele Preisvorschriften auf. Die Sowjetunion reagierte mit einer eigenen Währungsreform in ihrer Zone.',
    '## Die Berlin-Blockade',
    'Am **24. Juni 1948** sperrte die Sowjetunion alle Land- und Wasserwege nach **West-Berlin**. Sie wollte die Westmächte aus Berlin verdrängen. Die rund zwei Millionen West-Berliner sollten ausgehungert werden. Die USA und Großbritannien antworteten mit der **Luftbrücke**: Fast ein Jahr lang flogen ihre Flugzeuge Lebensmittel, Kohle und Medikamente nach Berlin – zeitweise landete alle paar Minuten eine Maschine. Die Berliner nannten sie „**Rosinenbomber**“, weil manche Piloten Süßigkeiten für Kinder abwarfen. Am **12. Mai 1949** beendete die Sowjetunion die Blockade. Aus Besatzern waren Beschützer geworden.',
    '## Das Grundgesetz',
    'Die Westmächte forderten die Ministerpräsidenten der westdeutschen Länder auf, eine Verfassung auszuarbeiten. Ab September 1948 beriet der **Parlamentarische Rat** in **Bonn**: 65 Abgeordnete aus den Landtagen, darunter vier Frauen. Vorsitzender war **Konrad Adenauer** (CDU). Sie nannten die Verfassung bewusst „**Grundgesetz**“, weil sie nur für eine Übergangszeit bis zur Wiedervereinigung gelten sollte. Am **23. Mai 1949** trat das Grundgesetz in Kraft: Die **Bundesrepublik Deutschland** war gegründet. Aus den Fehlern von Weimar wurde gelernt: Die **Grundrechte** stehen am Anfang und sind unantastbar; der Bundespräsident hat wenig Macht; der Kanzler kann nur durch ein **konstruktives Misstrauensvotum** gestürzt werden; Feinde der Demokratie können verboten werden (**wehrhafte Demokratie**). Die Abgeordnete **Elisabeth Selbert** setzte den Satz durch: „**Männer und Frauen sind gleichberechtigt.**“',
    '## Die DDR',
    'In der sowjetischen Zone wurde am **7. Oktober 1949** die **Deutsche Demokratische Republik (DDR)** gegründet. Ihre Verfassung klang demokratisch, doch die Macht lag bei der **SED** und der Sowjetunion. Wahlen fanden mit Einheitslisten statt, bei denen das Ergebnis vorher feststand. Nun gab es zwei deutsche Staaten – und die Grenze zwischen ihnen war zugleich die Grenze zwischen den Blöcken im Kalten Krieg.',
    '## Bonn und die ersten Wahlen',
    'Am **14. August 1949** wählten die Westdeutschen den ersten **Bundestag**. **Konrad Adenauer** wurde mit einer Stimme Mehrheit – seiner eigenen – zum ersten **Bundeskanzler** gewählt. Erster **Bundespräsident** wurde **Theodor Heuss** (FDP) aus Württemberg. **Bonn** wurde „vorläufige“ Hauptstadt.'
  ],
  einfach:[
    '**1948**: Im Westen gab es neues Geld, die **D-Mark**.',
    'Die Sowjetunion sperrte alle Wege nach **West-Berlin** (**Blockade**).',
    'Die Amerikaner und Briten versorgten die Stadt mit Flugzeugen: die **Luftbrücke**.',
    'Am **23. Mai 1949** trat das **Grundgesetz** in Kraft. So entstand die **Bundesrepublik Deutschland**.',
    'Am **7. Oktober 1949** wurde im Osten die **DDR** gegründet.',
    'Jetzt gab es **zwei deutsche Staaten**.',
    'Erster Bundeskanzler war **Konrad Adenauer**, erster Bundespräsident **Theodor Heuss** aus Württemberg.'
  ],
  vertiefung:[
    {titel:'Die „Mütter des Grundgesetzes“', text:[
      'Im Parlamentarischen Rat saßen 61 Männer und nur **vier Frauen**: Elisabeth Selbert (SPD), Friederike Nadig (SPD), Helene Weber (CDU) und Helene Wessel (Zentrum).',
      '**Elisabeth Selbert** kämpfte für den Satz „Männer und Frauen sind gleichberechtigt“ (Art. 3 Abs. 2). Zunächst wurde er abgelehnt. Sie rief daraufhin Frauen in ganz Deutschland zum Protest auf; waschkörbeweise kamen Briefe nach Bonn. Am Ende wurde der Satz einstimmig angenommen. Viele Gesetze mussten danach geändert werden – das dauerte aber noch Jahrzehnte.'
    ]}
  ],
  region:{titel:'Väter des Grundgesetzes aus dem Südwesten', text:'**Carlo Schmid** (SPD) war Staatsrat und Justizminister im Land **Württemberg-Hohenzollern** in **Tübingen**. Im Parlamentarischen Rat leitete er den wichtigen Hauptausschuss und prägte das Grundgesetz entscheidend. **Theodor Heuss** stammte aus **Brackenheim** (Landkreis Heilbronn); er war ebenfalls im Parlamentarischen Rat und wurde 1949 erster Bundespräsident. In Stuttgart erinnert das **Theodor-Heuss-Haus** an ihn. Auch die Ministerpräsidenten der drei Südwest-Länder nahmen an den Beratungen über die Gründung des Weststaats teil.'},
  wusstest:[
    'Während der Luftbrücke flogen die Alliierten in rund **278.000 Flügen** über 2,3 Millionen Tonnen Güter nach Berlin.',
    'Das Grundgesetz wurde nie in einer Volksabstimmung angenommen; es wurde von den Landtagen ratifiziert. Nur **Bayern** stimmte dagegen – erkannte es aber trotzdem an.',
    'Der **23. Mai** ist der „Tag des Grundgesetzes“.'
  ],
  quelle:{
    titel:'Aus dem Grundgesetz (1949)',
    bild:'grundgesetz',
    text:'Art. 1 (1): Die Würde des Menschen ist unantastbar. Sie zu achten und zu schützen ist Verpflichtung aller staatlichen Gewalt. … Art. 3 (2): Männer und Frauen sind gleichberechtigt. … Art. 20 (1): Die Bundesrepublik Deutschland ist ein demokratischer und sozialer Bundesstaat. (2): Alle Staatsgewalt geht vom Volke aus. … Art. 79 (3): Eine Änderung dieses Grundgesetzes, durch welche … die in den Artikeln 1 und 20 niedergelegten Grundsätze berührt werden, ist unzulässig.',
    herkunft:'Grundgesetz für die Bundesrepublik Deutschland vom 23. Mai 1949; Auszüge. Amtliches Werk, gemeinfrei.',
    fragen:['Warum steht die Menschenwürde ganz am Anfang?', 'Was bedeutet Art. 79 Abs. 3 („Ewigkeitsklausel“)?', 'Welche Lehren aus Weimar und der NS-Zeit erkennst du?', 'Vergleiche Art. 3 Abs. 2 mit der Weimarer Verfassung (Art. 109).'],
    hilfe:'Antwort auf die NS-Verbrechen: Der Staat ist für den Menschen da, nicht umgekehrt. Ewigkeitsklausel: Menschenwürde, Demokratie, Rechtsstaat, Sozialstaat, Bundesstaat dürfen nie abgeschafft werden – auch nicht mit Zweidrittelmehrheit (anders als 1933 mit dem Ermächtigungsgesetz). Lehren: Grundrechte zuerst und unantastbar, wehrhafte Demokratie. Weimar: „grundsätzlich dieselben staatsbürgerlichen Rechte“ – das GG geht weiter: volle Gleichberechtigung in allen Bereichen.'
  },
  glossar:[
    ['Währungsreform','Einführung der D-Mark im Westen am 20. Juni 1948.'],
    ['Luftbrücke','Versorgung West-Berlins aus der Luft 1948/49.'],
    ['Parlamentarischer Rat','Versammlung, die 1948/49 das Grundgesetz ausarbeitete.'],
    ['Grundgesetz','Verfassung der Bundesrepublik Deutschland seit 1949.'],
    ['konstruktives Misstrauensvotum','Ein Kanzler kann nur abgewählt werden, wenn zugleich ein Nachfolger gewählt wird.']
  ],
  merksatz:'Nach der Währungsreform im Westen (20. Juni 1948) blockierte die Sowjetunion West-Berlin; die Westmächte versorgten die Stadt fast ein Jahr über die Luftbrücke. Der Parlamentarische Rat erarbeitete das Grundgesetz, das am 23. Mai 1949 in Kraft trat – mit Lehren aus Weimar und der NS-Zeit. Am 7. Oktober 1949 wurde die DDR gegründet. Erster Bundeskanzler wurde Konrad Adenauer, erster Bundespräsident Theodor Heuss aus Brackenheim.',
  quiz:[
    {f:'Wann wurde im Westen die D-Mark eingeführt?', a:['20. Juni 1948','23. Mai 1949','7. Oktober 1949','3. Oktober 1990'], r:0, e:''},
    {f:'Was war die Luftbrücke?', a:['eine Brücke in Berlin','Versorgung West-Berlins mit Flugzeugen','ein Flughafen','ein Vertrag'], r:1, e:''},
    {f:'Wann trat das Grundgesetz in Kraft?', a:['8. Mai 1945','23. Mai 1949','7. Oktober 1949','1952'], r:1, e:''},
    {f:'Wer setzte den Satz „Männer und Frauen sind gleichberechtigt“ durch?', a:['Konrad Adenauer','Elisabeth Selbert','Theodor Heuss','Carlo Schmid'], r:1, e:''},
    {f:'Woher stammte Theodor Heuss?', a:['aus Bonn','aus Brackenheim','aus Berlin','aus Tübingen'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Währungsreform', j:1948.47, jt:'20. Juni 1948'},
    {t:'Beginn der Berlin-Blockade', j:1948.48, jt:'24. Juni 1948'},
    {t:'Parlamentarischer Rat beginnt', j:1948.68, jt:'Sept. 1948'},
    {t:'Ende der Blockade', j:1949.36, jt:'12. Mai 1949'},
    {t:'Grundgesetz tritt in Kraft', j:1949.39, jt:'23. Mai 1949'},
    {t:'Gründung der DDR', j:1949.77, jt:'7. Okt. 1949'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Lehren aus Weimar', anweisung:'Welche Regel im Grundgesetz antwortet auf welches Weimarer Problem?', paare:[['Notverordnungen nach Art. 48','Bundespräsident ohne Notstandsmacht'],['Kanzler durch Mehrheit von Gegnern gestürzt','konstruktives Misstrauensvotum'],['Grundrechte konnten aufgehoben werden','Ewigkeitsklausel Art. 79 Abs. 3'],['viele Splitterparteien','Fünf-Prozent-Hürde (Wahlgesetz)'],['Feinde der Demokratie ungehindert','Parteiverbot, wehrhafte Demokratie']]},
    {typ:'kategorien', titel:'BRD oder DDR?', anweisung:'Ordne zu (Stand 1949).', kategorien:['Bundesrepublik','DDR'], items:[['Grundgesetz',0],['SED',1],['Hauptstadt Bonn',0],['Einheitslisten bei Wahlen',1],['Bundeskanzler Adenauer',0],['enge Bindung an die Sowjetunion',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'1948 wurde im Westen die {D-Mark} eingeführt. Die Sowjetunion blockierte {West-Berlin}. Die Versorgung aus der Luft hieß {Luftbrücke}. Das Grundgesetz wurde vom Parlamentarischen {Rat} ausgearbeitet. Erster Bundeskanzler wurde Konrad {Adenauer}. Die DDR wurde am 7. {Oktober} 1949 gegründet.', extra:['Rentenmark','Bonn','Seebrücke','Bundestag','Erhard','November']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Das Grundgesetz wurde durch eine Volksabstimmung angenommen.', false, 'Die Landtage stimmten zu.'],
      ['Carlo Schmid aus Tübingen prägte das Grundgesetz mit.', true, ''],
      ['Im Parlamentarischen Rat saßen gleich viele Männer und Frauen.', false, 'Nur vier Frauen.'],
      ['Wahlen in der DDR waren frei und geheim.', false, 'Einheitslisten, Ergebnis stand vorher fest.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Schreibe Art. 1 und Art. 20 des Grundgesetzes ab und erkläre sie mit eigenen Worten.'],
  blatt:[
    {typ:'plakat', stufe:1, titel:'Mein Lieblingsgrundrecht', auftrag:'Wähle ein Grundrecht (Art. 1–19) und gestalte ein Plakat: Wortlaut, Erklärung, Beispiel aus deinem Alltag, und was in der NS-Zeit oder der DDR anders war.', kriterien:['Wortlaut','Erklärung','Alltagsbeispiel','historischer Vergleich']},
    {typ:'steckbrief', stufe:2, titel:'Mütter und Väter des Grundgesetzes', auftrag:'Erstelle einen Steckbrief zu Elisabeth Selbert, Carlo Schmid oder Theodor Heuss.', vorlageTitel:'Steckbrief', felder:['Name, Lebensdaten','Herkunft','Partei','Was er/sie vor 1945 erlebte','Beitrag zum Grundgesetz','späteres Amt'], links:[{titel:'Stiftung Bundespräsident-Theodor-Heuss-Haus', url:'https://www.theodor-heuss-haus.de'}, {titel:'bpb: Parlamentarischer Rat', url:'https://www.bpb.de'}]},
    {typ:'textarbeit', stufe:3, titel:'Grundgesetz – Weimar – heute', auftrag:'Vergleiche drei Verfassungen: Paulskirche 1849, Weimar 1919, Grundgesetz 1949.', schritte:['Staatsoberhaupt und seine Macht','Stellung der Grundrechte','Schutz der Demokratie','Was hat das Grundgesetz von früher übernommen, was neu gemacht?']}
  ],
  lehrer:'GG-Bezug zentral (Gemeinschaftskunde). Regionalbezug Carlo Schmid (Tübingen), Heuss (Brackenheim). Verfassungsvergleich über drei Epochen.',
  quellen:[
    {titel:'Grundgesetz (Deutscher Bundestag)', url:'https://www.bundestag.de/gg'},
    {titel:'Stiftung Bundespräsident-Theodor-Heuss-Haus, Stuttgart', url:'https://www.theodor-heuss-haus.de'},
    {titel:'bpb: 70 Jahre Grundgesetz / Parlamentarischer Rat', url:'https://www.bpb.de'},
    {titel:'Deutsches Historisches Museum: LeMO Gründung zweier Staaten', url:'https://www.dhm.de/lemo'},
    KLEX('Grundgesetz')
  ]
};
})();
