/* Epoche 7: Erster Weltkrieg und Weimarer Republik – Teil 2 (Revolution 1918/19, Verfassung und Versailles, 1923) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['wr-revolution'] = {
  mira:'9. November 1918, Berlin: Von einem Fenster des Reichstags ruft ein Politiker die Republik aus. Der Kaiser flieht in die Niederlande. Auch der König von Württemberg und der Großherzog von Baden danken ab. Wenige Wochen später gehen zum ersten Mal in Deutschland auch Frauen wählen. Deutschland wird eine Demokratie – mitten in Chaos und Not.',
  miraStimmung:'staunt',
  bilder:['scheidemann','frauenwahlrecht'],
  text:[
    '## Matrosen meutern',
    'Ende Oktober 1918 – der Krieg war längst verloren – wollte die Marineleitung die Flotte noch zu einer letzten Schlacht gegen die Briten auslaufen lassen. In **Kiel** und Wilhelmshaven weigerten sich die **Matrosen**. Sie wollten nicht sinnlos sterben. Ihre Meuterei weitete sich Anfang November zum Aufstand aus. In vielen Städten bildeten Arbeiter und Soldaten **Räte** und übernahmen die Macht. Die Monarchie brach in wenigen Tagen zusammen (**Novemberrevolution**).',
    '## Die Republik wird ausgerufen',
    'Am **9. November 1918** verkündete Reichskanzler Max von Baden eigenmächtig die Abdankung des Kaisers und übergab das Amt an den SPD-Vorsitzenden **Friedrich Ebert**. Am selben Tag rief der SPD-Politiker **Philipp Scheidemann** von einem Fenster des Reichstags die „**deutsche Republik**“ aus. Zwei Stunden später rief **Karl Liebknecht** vom Berliner Schloss eine „**freie sozialistische Republik**“ aus. **Wilhelm II.** floh in die Niederlande. Auch alle anderen Fürsten mussten gehen: Der württembergische König **Wilhelm II.** verzichtete am 30. November auf den Thron, der badische Großherzog **Friedrich II.** am 22. November.',
    '## Räterepublik oder Parlament?',
    'Nun wurde gestritten, wie es weitergehen sollte. Die radikale Linke (Spartakusbund, später **KPD**, mit **Karl Liebknecht** und **Rosa Luxemburg**) wollte eine **Räterepublik** nach russischem Vorbild. Die Mehrheitssozialdemokraten um Ebert wollten eine **parlamentarische Demokratie** mit freien Wahlen. Ebert vereinbarte mit General Groener, dass das Militär die neue Regierung unterstützt (**Ebert-Groener-Pakt**). Im **Januar 1919** schlugen Regierungstruppen und rechte **Freikorps** einen Aufstand der Spartakisten in Berlin blutig nieder. Liebknecht und Luxemburg wurden von Freikorps-Offizieren ermordet.',
    '## Frauen wählen zum ersten Mal',
    'Am **19. Januar 1919** wählten die Deutschen eine **Nationalversammlung**. Zum ersten Mal durften auch **Frauen** wählen und gewählt werden – und das Wahlalter sank auf 20 Jahre. Über 80 % der Frauen gingen wählen. **37 Frauen** zogen in die Nationalversammlung ein. Als erste Frau sprach am 19. Februar 1919 die SPD-Abgeordnete **Marie Juchacz** in einem deutschen Parlament. Weil es in Berlin noch unruhig war, tagte die Versammlung in **Weimar**, der Stadt Goethes und Schillers. Daher der Name **Weimarer Republik**. Friedrich Ebert wurde zum ersten **Reichspräsidenten** gewählt.'
  ],
  einfach:[
    'Ende 1918 war der Krieg verloren. **Matrosen** in Kiel wollten nicht mehr kämpfen.',
    'Überall bildeten Arbeiter und Soldaten **Räte**. Das war die **Novemberrevolution**.',
    'Am **9. November 1918** wurde die **Republik** ausgerufen. Der **Kaiser** floh.',
    'Auch der König von **Württemberg** und der Großherzog von **Baden** dankten ab.',
    'Am **19. Januar 1919** durften **Frauen** zum ersten Mal wählen.',
    'Das Parlament tagte in **Weimar**. Deshalb heißt die Republik **Weimarer Republik**.',
    '**Friedrich Ebert** wurde der erste **Reichspräsident**.'
  ],
  vertiefung:[
    {titel:'Der 9. November – ein deutscher Schicksalstag', text:[
      'Der 9. November ist in der deutschen Geschichte ein besonderer Tag: **1918** Ausrufung der Republik, **1923** Hitlerputsch in München, **1938** Novemberpogrome gegen Juden, **1989** Fall der Berliner Mauer.',
      'Deshalb wurde der 9. November nicht Nationalfeiertag – an ihm erinnert man an Glück und an Verbrechen zugleich. Der Nationalfeiertag ist stattdessen der 3. Oktober.'
    ]}
  ],
  region:{titel:'Revolution in Stuttgart und Karlsruhe', text:'Am **9. November 1918** zogen in **Stuttgart** Tausende Demonstranten zum Wilhelmspalast und hissten eine rote Fahne. König **Wilhelm II. von Württemberg** verließ die Stadt und verzichtete am 30. November auf den Thron. Er galt als beliebt; es gab keinen Hass auf ihn. In **Karlsruhe** bildete sich eine vorläufige Volksregierung; der Großherzog dankte ab. Württemberg und Baden wurden **Freie Volksstaaten** mit eigenen demokratischen Verfassungen (1919). Der erste Reichspräsident **Friedrich Ebert** stammte aus **Heidelberg**; sein Geburtshaus ist heute eine Gedenkstätte.'},
  wusstest:[
    'Scheidemann rief die Republik aus, ohne mit Ebert gesprochen zu haben. Ebert soll wütend gewesen sein, weil über die Staatsform eine gewählte Versammlung entscheiden sollte.',
    'Marie Juchacz gründete 1919 die **Arbeiterwohlfahrt (AWO)**.',
    'Deutschland gehörte 1918 zu den ersten großen Staaten mit Frauenwahlrecht – in Frankreich durften Frauen erst 1944 wählen, in der Schweiz auf Bundesebene erst 1971.'
  ],
  quelle:{
    titel:'Die Ausrufung der Republik',
    bild:'scheidemann',
    text:'Das deutsche Volk hat auf der ganzen Linie gesiegt. Das Alte und Morsche, die Monarchie ist zusammengebrochen. … Es lebe das Neue; es lebe die deutsche Republik!',
    herkunft:'Philipp Scheidemann, Rede vom Westbalkon des Reichstags, 9. November 1918; überliefert nach Scheidemanns Erinnerungen (1928). Der genaue Wortlaut ist nicht sicher belegt.',
    fragen:['Was verkündet Scheidemann?', 'Wie bewertet er die Monarchie?', 'Warum ist der genaue Wortlaut nicht sicher? Was bedeutet das für die Quelle?', 'Am selben Tag rief Liebknecht eine „sozialistische Republik“ aus. Worin unterscheiden sich die beiden Vorstellungen?'],
    hilfe:'Ende der Monarchie, Ausrufung der Republik, Sieg des Volkes. Monarchie als „alt und morsch“, überholt. Die Rede wurde nicht aufgezeichnet; Scheidemann gab sie zehn Jahre später aus der Erinnerung wieder – vielleicht geglättet; Quelle mit Vorsicht nutzen. Scheidemann: parlamentarische Demokratie mit Wahlen; Liebknecht: Räterepublik nach russischem Vorbild mit Enteignungen.'
  },
  glossar:[
    ['Novemberrevolution','Umsturz im November 1918, der die Monarchie in Deutschland beendete.'],
    ['Räte','Von Arbeitern und Soldaten gewählte Gremien, die 1918/19 die Macht beanspruchten.'],
    ['Republik','Staat ohne Monarchen; das Staatsoberhaupt wird gewählt.'],
    ['Freikorps','Freiwillige, meist rechtsgerichtete militärische Verbände nach 1918.'],
    ['Nationalversammlung','1919 gewählte Versammlung, die die Verfassung beschloss.']
  ],
  merksatz:'Nach der Meuterei der Matrosen in Kiel brach im November 1918 die Monarchie zusammen. Am 9. November rief Philipp Scheidemann die Republik aus, der Kaiser floh; auch die Fürsten in Württemberg und Baden dankten ab. Statt einer Räterepublik setzte sich die parlamentarische Demokratie durch. Am 19. Januar 1919 durften Frauen zum ersten Mal wählen; die Nationalversammlung tagte in Weimar.',
  quiz:[
    {f:'Wo begann die Novemberrevolution?', a:['in München','bei den Matrosen in Kiel','in Weimar','in Stuttgart'], r:1, e:''},
    {f:'Wer rief am 9. November 1918 die „deutsche Republik“ aus?', a:['Friedrich Ebert','Philipp Scheidemann','Karl Liebknecht','Wilhelm II.'], r:1, e:''},
    {f:'Was wollten Liebknecht und Luxemburg?', a:['eine Monarchie','eine Räterepublik','eine parlamentarische Demokratie','Rückkehr des Kaisers'], r:1, e:''},
    {f:'Wann durften Frauen in Deutschland erstmals wählen?', a:['1848','1871','19. Januar 1919','1949'], r:2, e:''},
    {f:'Woher stammte Friedrich Ebert?', a:['aus Berlin','aus Heidelberg','aus Weimar','aus Kiel'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Matrosenaufstand in Kiel', j:1918.83, jt:'Anfang Nov. 1918'},
    {t:'Ausrufung der Republik', j:1918.86, jt:'9. Nov. 1918'},
    {t:'Waffenstillstand von Compiègne', j:1918.862, jt:'11. Nov. 1918'},
    {t:'Württembergs König verzichtet auf den Thron', j:1918.91, jt:'30. Nov. 1918'},
    {t:'Spartakusaufstand in Berlin', j:1919.02, jt:'Jan. 1919'},
    {t:'Wahl zur Nationalversammlung', j:1919.05, jt:'19. Jan. 1919'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Räterepublik oder Parlament?', anweisung:'Wer wollte was?', kategorien:['Mehrheits-SPD (Ebert)','Spartakus/KPD (Liebknecht, Luxemburg)'], items:[['Wahlen zu einer Nationalversammlung',0],['Alle Macht den Arbeiter- und Soldatenräten',1],['Zusammenarbeit mit dem alten Militär',0],['Enteignung der Großindustrie sofort',1],['Vorbild Russland',1],['parlamentarische Demokratie',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Revolution begann mit einem Aufstand der {Matrosen}. Am 9. November rief {Scheidemann} die Republik aus. Der Kaiser floh in die {Niederlande}. Am 19. Januar 1919 durften erstmals {Frauen} wählen. Die Nationalversammlung tagte in {Weimar}. Erster Reichspräsident wurde {Ebert}.', extra:['Bauern','Bismarck','Schweiz','Kinder','Potsdam']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Friedrich Ebert','erster Reichspräsident'],['Philipp Scheidemann','rief die deutsche Republik aus'],['Rosa Luxemburg','Mitgründerin der KPD, 1919 ermordet'],['Marie Juchacz','erste Frau mit Rede im Parlament'],['Wilhelm II. von Württemberg','letzter König Württembergs']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Novemberrevolution begann in Berlin.', false, 'In Kiel (Matrosen).'],
      ['Liebknecht und Luxemburg wurden von Freikorps-Offizieren ermordet.', true, ''],
      ['1919 wurden 37 Frauen in die Nationalversammlung gewählt.', true, ''],
      ['Der 9. November ist der deutsche Nationalfeiertag.', false, 'Der 3. Oktober.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne einen Zeitstrahl vom 3. November 1918 bis zum 6. Februar 1919 (Eröffnung der Nationalversammlung).'],
  blatt:[
    {typ:'plakat', stufe:1, titel:'Frauen, wählt!', auftrag:'Gestalte ein Wahlplakat von 1919, das Frauen zur ersten Wahl aufruft.', kriterien:['Aufruf','Datum 19. Januar 1919','Bild','Begründung, warum Frauen wählen sollen']},
    {typ:'steckbrief', stufe:2, titel:'Friedrich Ebert oder Marie Juchacz', auftrag:'Erstelle einen Steckbrief zu einer der beiden Personen.', vorlageTitel:'Steckbrief', felder:['Lebensdaten','Herkunft','Beruf','Rolle 1918/19','Was bis heute bleibt'], links:[{titel:'Reichspräsident-Friedrich-Ebert-Gedenkstätte Heidelberg', url:'https://www.ebert-gedenkstaette.de'}, {titel:'AWO: Marie Juchacz', url:'https://www.awo.org'}, KLEX('Friedrich Ebert')]},
    {typ:'recherche', stufe:3, titel:'Revolution in meiner Stadt', auftrag:'Recherchiere, was im November 1918 in Stuttgart, Karlsruhe, Sigmaringen oder deinem Wohnort geschah. Gab es einen Arbeiter- und Soldatenrat? Wie reagierten die Menschen?', fragen:['Wer übernahm die Macht?','Gab es Gewalt?','Was geschah mit dem Fürsten/König?','Welche Spuren gibt es heute?'], links:[{titel:'Haus der Geschichte BW', url:'https://www.hdgbw.de'}, {titel:'LEO-BW', url:'https://www.leo-bw.de'}]}
  ],
  lehrer:'Regionalbezug Ebert (Heidelberg), Abdankung in Stuttgart/Karlsruhe. Frauenwahlrecht als Meilenstein. 9. November als Schicksalstag.',
  quellen:[
    {titel:'Reichspräsident-Friedrich-Ebert-Gedenkstätte Heidelberg', url:'https://www.ebert-gedenkstaette.de'},
    {titel:'Ursula Büttner: Weimar. Die überforderte Republik. Stuttgart: Klett-Cotta'},
    {titel:'Deutsches Historisches Museum: LeMO Weimarer Republik', url:'https://www.dhm.de/lemo'},
    PW('Novemberrevolution'),
    KLEX('Weimarer Republik')
  ]
};

GB.themen['wr-versailles'] = {
  mira:'1919 bekommt Deutschland eine der modernsten Verfassungen der Welt. Im gleichen Jahr muss es einen Friedensvertrag unterschreiben, den fast alle Deutschen als „Schanddiktat“ empfinden. Beides zusammen – eine neue Demokratie und eine tiefe Kränkung – prägt die Weimarer Republik von Anfang an.',
  bilder:['versailles_1919','erzberger'],
  text:[
    '## Die Weimarer Verfassung',
    'Im **August 1919** trat die neue **Verfassung** in Kraft. Deutschland wurde eine **parlamentarische Demokratie**: „Das Deutsche Reich ist eine Republik. Die Staatsgewalt geht vom Volke aus.“ Alle Männer und Frauen ab 20 Jahren wählten den **Reichstag**. Er beschloss die Gesetze; die Regierung mit dem **Reichskanzler** brauchte sein Vertrauen. Die Verfassung enthielt umfangreiche **Grundrechte** – etwa Gleichheit vor dem Gesetz, Meinungs- und Religionsfreiheit – und gleiche Rechte für Männer und Frauen.',
    'Sehr stark war die Stellung des **Reichspräsidenten**: Er wurde direkt vom Volk für **sieben Jahre** gewählt, ernannte und entließ den Reichskanzler, konnte den Reichstag **auflösen** und war Oberbefehlshaber. Nach **Artikel 48** durfte er im Notfall Grundrechte außer Kraft setzen und **Notverordnungen** mit Gesetzeskraft erlassen. Das sollte die Demokratie in Krisen schützen – wurde aber am Ende missbraucht. Außerdem gab es keine Sperrklausel: Schon sehr kleine Parteien kamen in den Reichstag, was Regierungsbildungen erschwerte.',
    '## Der Versailler Vertrag',
    'Die Siegermächte verhandelten in Paris ohne Deutschland über die Friedensbedingungen. Im **Juni 1919** musste Deutschland den **Versailler Vertrag** unterschreiben – sonst drohte der erneute Einmarsch. Die wichtigsten Bestimmungen: **Gebietsverluste** (Elsass-Lothringen an Frankreich, große Teile Posens und Westpreußens an Polen, alle **Kolonien**), etwa 13 % des Gebiets; ein **Heer** von höchstens **100.000** Mann, keine Luftwaffe, keine Panzer, keine U-Boote; das Rheinland wurde **entmilitarisiert** und besetzt; hohe **Reparationen** (Entschädigungszahlungen), deren Höhe 1921 auf 132 Milliarden Goldmark festgelegt wurde. **Artikel 231** machte Deutschland und seine Verbündeten für alle Kriegsschäden verantwortlich (**Kriegsschuldartikel**).',
    '## Die Dolchstoßlegende',
    'Fast alle Deutschen lehnten den Vertrag als „**Diktat**“ ab. Rechte Kreise behaupteten, das deutsche Heer sei „**im Felde unbesiegt**“ gewesen und nur durch Sozialdemokraten, Juden und Revolutionäre in der Heimat verraten worden – wie durch einen „Dolchstoß“ von hinten. Das war eine **Lüge**: Die Oberste Heeresleitung selbst hatte den Waffenstillstand gefordert. Doch die **Dolchstoßlegende** vergiftete das politische Klima. Politiker, die den Waffenstillstand und den Vertrag unterschrieben hatten, wurden als „**Novemberverbrecher**“ beschimpft.',
    '## Gewalt gegen die Republik',
    'Die junge Demokratie hatte viele Feinde. **1920** versuchten rechte Militärs im **Kapp-Putsch**, die Regierung zu stürzen. Die Regierung floh nach Dresden und dann nach **Stuttgart**, wo die Nationalversammlung tagte; ein **Generalstreik** brachte den Putsch nach wenigen Tagen zum Scheitern. Rechtsextreme ermordeten zahlreiche Politiker, darunter **Matthias Erzberger** (1921) und Außenminister **Walther Rathenau** (1922). Gleichzeitig gab es kommunistische Aufstände. Viele Richter, Beamte und Offiziere standen der Republik feindlich gegenüber – man sprach von einer „**Republik ohne Republikaner**“.'
  ],
  einfach:[
    '**1919** bekam Deutschland eine **Verfassung**: Deutschland war jetzt eine **Demokratie**.',
    'Alle Männer und Frauen ab 20 wählten den **Reichstag**. Es gab **Grundrechte**.',
    'Der **Reichspräsident** hatte sehr viel Macht (**Artikel 48**).',
    'Im **Versailler Vertrag** musste Deutschland **Land abgeben**, sein Heer verkleinern und viel Geld zahlen (**Reparationen**).',
    'Viele Deutsche fanden den Vertrag **ungerecht**.',
    'Rechte erfanden die **Dolchstoßlegende**: Das Heer sei nicht besiegt, sondern verraten worden. Das war gelogen.',
    'Feinde der Republik ermordeten Politiker wie **Matthias Erzberger**.'
  ],
  vertiefung:[
    {titel:'War Versailles zu hart?', text:[
      'Der britische Ökonom **John Maynard Keynes** warnte schon 1919, die Reparationen würden Deutschland ruinieren und neuen Hass erzeugen. Viele Historiker sehen im Vertrag eine Belastung der Republik.',
      'Andere betonen: Deutschland blieb ein großer, wirtschaftlich starker Staat; der Frieden von Brest-Litowsk, den Deutschland 1918 Russland aufgezwungen hatte, war viel härter. Die Reparationen wurden später stark verringert und 1932 praktisch gestrichen. Das Problem war weniger der Vertrag selbst als die Art, wie in Deutschland mit Lügen dagegen Stimmung gemacht wurde.'
    ]}
  ],
  region:{titel:'Matthias Erzberger von der Alb', text:'**Matthias Erzberger** (1875–1921) wurde in **Buttenhausen** bei Münsingen geboren. Der Zentrumspolitiker unterzeichnete 1918 den Waffenstillstand und war 1919/20 Finanzminister. Seine Steuerreform schuf die Grundlage des modernen Steuersystems. Rechte Hetzer beschimpften ihn als „Erfüllungspolitiker“ und „Novemberverbrecher“. Am **26. August 1921** wurde er bei einem Spaziergang in **Bad Griesbach** im Schwarzwald von zwei Mitgliedern einer rechtsextremen Geheimorganisation erschossen. In Buttenhausen erinnert heute eine Gedenkstätte an ihn. Und 1920 war **Stuttgart** für einige Tage Sitz der Reichsregierung, die vor dem Kapp-Putsch geflohen war.'},
  wusstest:[
    'Der Versailler Vertrag wurde am **28. Juni 1919** unterzeichnet – genau fünf Jahre nach dem Attentat von Sarajevo, im Spiegelsaal, wo 1871 das Kaiserreich ausgerufen worden war.',
    'Deutschland zahlte die letzten Zinsen für Anleihen aus der Zeit der Reparationen erst am **3. Oktober 2010**.',
    'Die Farben der Weimarer Republik waren **Schwarz-Rot-Gold** – die Gegner der Republik hielten an Schwarz-Weiß-Rot fest.'
  ],
  quelle:{
    titel:'Aus der Weimarer Reichsverfassung (1919)',
    bild:'versailles_1919',
    text:'Art. 1: Das Deutsche Reich ist eine Republik. Die Staatsgewalt geht vom Volke aus. … Art. 22: Die Abgeordneten werden in allgemeiner, gleicher, unmittelbarer und geheimer Wahl von den über zwanzig Jahre alten Männern und Frauen … gewählt. … Art. 48: Der Reichspräsident kann, wenn im Deutschen Reiche die öffentliche Sicherheit und Ordnung erheblich gestört oder gefährdet wird, die zur Wiederherstellung … nötigen Maßnahmen treffen … Zu diesem Zwecke darf er vorübergehend die … Grundrechte ganz oder zum Teil außer Kraft setzen. … Art. 109: Alle Deutschen sind vor dem Gesetze gleich. Männer und Frauen haben grundsätzlich dieselben staatsbürgerlichen Rechte und Pflichten.',
    herkunft:'Verfassung des Deutschen Reiches vom 11. August 1919 (gemeinfrei); gekürzt. Das Bild zeigt die Unterzeichnung des Versailler Vertrags (Gemälde von William Orpen, 1919).',
    fragen:['Welche demokratischen Grundsätze enthalten Art. 1, 22 und 109?', 'Was erlaubt Art. 48 dem Reichspräsidenten?', 'Warum ist Art. 48 gefährlich?', 'Wie hat das Grundgesetz 1949 aus Art. 48 gelernt?'],
    hilfe:'Republik, Volkssouveränität, allgemeine, gleiche, geheime Wahl für Männer und Frauen ab 20, Gleichberechtigung. Art. 48: Notmaßnahmen, Grundrechte aussetzen, Militär einsetzen – ohne Parlament. Gefahr: Ein Präsident kann am Parlament vorbei regieren und die Demokratie aushebeln (so 1930–1933). Grundgesetz: schwacher Bundespräsident, keine Notverordnungen, konstruktives Misstrauensvotum, 5-%-Hürde, unantastbare Grundrechte (Art. 1, 19, 79).'
  },
  glossar:[
    ['Verfassung','Grundgesetz eines Staates.'],
    ['Artikel 48','Notverordnungsrecht des Reichspräsidenten.'],
    ['Reparationen','Entschädigungszahlungen eines Kriegsverlierers.'],
    ['Dolchstoßlegende','Lüge, das deutsche Heer sei 1918 nicht besiegt, sondern von der Heimat verraten worden.'],
    ['Putsch','Gewaltsamer Versuch einer kleinen Gruppe, die Regierung zu stürzen.']
  ],
  merksatz:'Die Weimarer Verfassung von 1919 machte Deutschland zur parlamentarischen Demokratie mit Grundrechten und Frauenwahlrecht, gab dem Reichspräsidenten aber mit Artikel 48 große Notstandsrechte. Im Versailler Vertrag musste Deutschland Gebiete abtreten, abrüsten, Reparationen zahlen und die Kriegsschuld anerkennen. Die Dolchstoßlegende und politische Morde wie an Erzberger und Rathenau belasteten die junge Republik.',
  quiz:[
    {f:'Was steht in Artikel 1 der Weimarer Verfassung?', a:['Der Kaiser regiert.','Die Staatsgewalt geht vom Volke aus.','Nur Männer wählen.','Die Kirche bestimmt.'], r:1, e:''},
    {f:'Was erlaubte Artikel 48?', a:['Kriege zu erklären','Notverordnungen des Reichspräsidenten','Wahlen für Kinder','Steuersenkungen'], r:1, e:''},
    {f:'Wie groß durfte das deutsche Heer nach dem Versailler Vertrag höchstens sein?', a:['10.000','100.000','1 Million','unbegrenzt'], r:1, e:''},
    {f:'Was behauptete die Dolchstoßlegende?', a:['Deutschland habe den Krieg gewonnen.','Das Heer sei von der Heimat verraten worden.','Frankreich sei schuld.','Der Kaiser sei ermordet worden.'], r:1, e:''},
    {f:'Wo wurde Matthias Erzberger ermordet?', a:['in Berlin','in Bad Griesbach im Schwarzwald','in Weimar','in Buttenhausen'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Unterzeichnung des Versailler Vertrags', j:1919.49, jt:'28. Juni 1919'},
    {t:'Weimarer Verfassung tritt in Kraft', j:1919.62, jt:'Aug. 1919'},
    {t:'Kapp-Putsch, Regierung in Stuttgart', j:1920.2, jt:'März 1920'},
    {t:'Festlegung der Reparationen (132 Mrd. Goldmark)', j:1921.3, jt:'1921'},
    {t:'Ermordung Erzbergers', j:1921.65, jt:'Aug. 1921'},
    {t:'Ermordung Rathenaus', j:1922.5, jt:'Juni 1922'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Versailler Vertrag', anweisung:'Welche Art von Bestimmung ist das?', kategorien:['Gebiet','Militär','Geld/Schuld'], items:[['Elsass-Lothringen an Frankreich',0],['Heer höchstens 100.000 Mann',1],['Reparationen',2],['Verlust aller Kolonien',0],['keine Luftwaffe',1],['Kriegsschuldartikel 231',2]]},
    {typ:'zuordnen', titel:'Weimarer Verfassung', anweisung:'Wer hatte welche Aufgabe?', paare:[['Wahlvolk','wählt Reichstag und Reichspräsidenten'],['Reichstag','beschließt Gesetze'],['Reichspräsident','ernennt den Reichskanzler, Notverordnungen'],['Reichskanzler','leitet die Regierung'],['Reichsrat','Vertretung der Länder']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die neue Verfassung trat {1919} in Kraft. Der Reichspräsident wurde für {sieben} Jahre gewählt. Mit Artikel {48} konnte er Notverordnungen erlassen. Den Friedensvertrag nannten viele ein „{Diktat}“. Die Lüge vom verratenen Heer heißt {Dolchstoßlegende}. 1920 floh die Regierung vor dem Kapp-Putsch nach {Stuttgart}.', extra:['1918','vier','231','Geschenk','München']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Deutschland durfte über den Versailler Vertrag mitverhandeln.', false, 'Die Sieger verhandelten ohne Deutschland.'],
      ['Die Oberste Heeresleitung hatte 1918 selbst den Waffenstillstand gefordert.', true, 'Deshalb war die Dolchstoßlegende eine Lüge.'],
      ['In der Weimarer Republik gab es eine 5-%-Hürde.', false, 'Die gibt es erst in der Bundesrepublik.'],
      ['Ein Generalstreik brachte den Kapp-Putsch zum Scheitern.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne ein Verfassungsschaubild der Weimarer Republik.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Verfassungsschaubild', auftrag:'Zeichne ein großes Schaubild der Weimarer Verfassung mit Pfeilen (Wahl, Ernennung, Auflösung, Art. 48). Markiere die Schwachstellen rot.', kriterien:['Wahlvolk, Reichstag, Reichspräsident, Reichskanzler, Reichsrat','Pfeile beschriftet','mind. zwei Schwachstellen rot']},
    {typ:'textarbeit', stufe:2, titel:'Weimar und Grundgesetz', auftrag:'Vergleiche die Weimarer Verfassung mit dem Grundgesetz.', schritte:['Wie wird das Staatsoberhaupt gewählt, welche Macht hat es?','Wie kann der Regierungschef abgesetzt werden (konstruktives Misstrauensvotum)?','Gibt es Notverordnungen, eine Sperrklausel?','Welche Lehren hat das Grundgesetz gezogen? Fasse in drei Sätzen zusammen.']},
    {typ:'recherche', stufe:3, titel:'Matthias Erzberger', auftrag:'Recherchiere Leben und Tod Matthias Erzbergers. Gestalte eine Gedenktafel für Buttenhausen oder Bad Griesbach.', fragen:['Herkunft und Weg in die Politik','Rolle 1918/19','Warum wurde er gehasst?','Wer waren die Mörder, wie wurden sie bestraft?'], links:[{titel:'Erinnerungsstätte Matthias Erzberger (Haus der Geschichte BW)', url:'https://www.hdgbw.de'}, {titel:'LEO-BW', url:'https://www.leo-bw.de'}]}
  ],
  lehrer:'Verfassungsvergleich Weimar–GG als Kernkompetenz (Gemeinschaftskunde). Regionalbezug Erzberger (Buttenhausen/Bad Griesbach), Stuttgart 1920.',
  quellen:[
    {titel:'Weimarer Reichsverfassung (documentArchiv.de)', url:'http://www.documentarchiv.de'},
    {titel:'Eberhard Kolb, Dirk Schumann: Die Weimarer Republik. München: Oldenbourg'},
    {titel:'Haus der Geschichte BW: Erinnerungsstätte Matthias Erzberger', url:'https://www.hdgbw.de'},
    PW('Versailler Vertrag'),
    KLEX('Versailler Vertrag')
  ]
};

GB.themen['wr-1923'] = {
  mira:'Herbst 1923: Ein Brot kostet am Morgen eine Milliarde Mark und am Abend schon mehr. Arbeiter lassen sich zweimal am Tag bezahlen und rennen sofort einkaufen. Kinder bauen Drachen aus Geldscheinen. Gleichzeitig besetzen französische Truppen das Ruhrgebiet, und in München versucht ein gewisser Adolf Hitler zu putschen. 1923 ist das Krisenjahr der Republik.',
  miraStimmung:'staunt',
  bilder:['inflation','hitlerputsch'],
  text:[
    '## Woher kam die Inflation?',
    'Deutschland hatte den Krieg vor allem mit **Krediten** bezahlt, nicht mit Steuern. Man hoffte, die Schulden nach einem Sieg den Besiegten aufzubürden. Nach der Niederlage hatte der Staat riesige Schulden und musste zusätzlich **Reparationen** zahlen. Die Regierung ließ deshalb immer mehr Geld **drucken**. Wenn aber die Menge an Geld schneller wächst als die Menge an Waren, steigen die Preise: Das Geld verliert an Wert. Das nennt man **Inflation**.',
    '## Die Ruhrbesetzung',
    'Als Deutschland 1922/23 mit Lieferungen von Holz und Kohle in Rückstand geriet, besetzten **französische und belgische Truppen** im **Januar 1923** das **Ruhrgebiet**, um sich die Kohle selbst zu holen. Die Reichsregierung rief zum **passiven Widerstand** auf: Arbeiter streikten, Beamte verweigerten Befehle. Die Streikenden bekamen weiter ihren Lohn – vom Staat, der dafür noch mehr Geld drucken ließ.',
    '## Hyperinflation',
    'Nun geriet die Inflation völlig außer Kontrolle (**Hyperinflation**). Ein Kilo Brot kostete in Berlin im Januar 1923 etwa 250 Mark, im Juli 3.465 Mark, im September 1,5 Millionen und Mitte November rund 200 **Milliarden** Mark. Ein US-Dollar war am 15. November 1923 **4,2 Billionen** Mark wert. Löhne wurden täglich ausgezahlt; man brachte das Geld in Wäschekörben nach Hause und kaufte sofort ein. Viele Städte und Firmen druckten eigenes **Notgeld**.',
    'Verlierer waren alle, die **Ersparnisse** hatten – vor allem der **Mittelstand**, Rentner und Menschen, die dem Staat Kriegsanleihen geliehen hatten: Ihr Geld war wertlos. Gewinner waren alle mit **Schulden** und **Sachwerten** (Häuser, Fabriken, Land): Ihre Schulden lösten sich auf. Viele Menschen verloren das Vertrauen in die Republik.',
    '## Der Hitlerputsch',
    'Die Krise nutzten Feinde der Republik. In **München** versuchte der Anführer der kleinen **NSDAP**, **Adolf Hitler**, am **8./9. November 1923** gemeinsam mit dem ehemaligen General Ludendorff, die bayerische Regierung zu stürzen und dann nach Berlin zu marschieren („Marsch auf Berlin“ nach dem Vorbild Mussolinis). Die bayerische Polizei stoppte den Zug an der **Feldherrnhalle**; es gab Tote. Hitler wurde wegen Hochverrats angeklagt, aber von nachsichtigen Richtern nur zu fünf Jahren **Festungshaft** verurteilt; nach neun Monaten kam er frei. In der Haft schrieb er „**Mein Kampf**“.',
    '## Die Wende',
    'Im Herbst 1923 handelte Reichskanzler **Gustav Stresemann**: Er brach den passiven Widerstand ab und führte am **15. November 1923** eine neue Währung ein, die **Rentenmark**. Eine Rentenmark entsprach einer Billion Papiermark. Das Geld war wieder stabil. 1924 wurden die Reparationen mit dem **Dawes-Plan** neu geregelt, amerikanische Kredite flossen nach Deutschland. Die Republik hatte das Krisenjahr überlebt.'
  ],
  einfach:[
    'Nach dem Krieg hatte der Staat viele **Schulden**. Er druckte immer mehr **Geld**.',
    'Wenn es zu viel Geld gibt, steigen die Preise. Das nennt man **Inflation**.',
    '**1923** besetzte Frankreich das **Ruhrgebiet**. Die Arbeiter streikten.',
    'Das Geld wurde fast **wertlos**: Im November 1923 kostete ein Brot rund 200 **Milliarden** Mark.',
    'Wer gespart hatte, verlor alles.',
    'Am **9. November 1923** versuchte **Hitler** in **München** einen Putsch. Er scheiterte.',
    'Mit der **Rentenmark** wurde das Geld wieder stabil.'
  ],
  vertiefung:[
    {titel:'Notgeld aus dem Südwesten', text:[
      'Weil die Reichsbank mit dem Drucken nicht nachkam, gaben viele Städte, Gemeinden und Firmen eigenes **Notgeld** heraus – auch in Württemberg, Baden und Hohenzollern. Manche Scheine waren aufwendig gestaltet, mit Stadtwappen und Sprüchen. Heute sind sie begehrte Sammlerstücke.',
      'Vielleicht findest du in deinem Ort im Museum oder im Archiv noch Notgeld aus dem Jahr 1923 – eine spannende Quelle zur Regionalgeschichte.'
    ]}
  ],
  region:{titel:'1923 im Südwesten', text:'Auch in Baden und Württemberg verloren Sparer ihr Vermögen. In Industriestädten wie **Mannheim** kam es zu Hungerunruhen und Plünderungen von Lebensmittelgeschäften. Zahlreiche Städte, Gemeinden und Firmen in Württemberg, Baden und Hohenzollern druckten eigenes **Notgeld**. In Württemberg und Baden blieb die NSDAP 1923 aber noch eine sehr kleine Splitterpartei.'},
  wusstest:[
    'Der höchste Geldschein der Inflationszeit hatte einen Nennwert von **100 Billionen Mark** (1924).',
    'Ein Brief zu verschicken kostete im November 1923 bis zu **100 Milliarden Mark** Porto.',
    'Die Erfahrung von 1923 erklärt, warum viele Deutsche bis heute großen Wert auf **stabiles Geld** legen.'
  ],
  quelle:{
    titel:'Brotpreise in Berlin 1914–1923',
    bild:'inflation',
    einleitung:'Preis für 1 kg Roggenbrot in Mark (gerundet, nach Angaben des Statistischen Reichsamts): 1914: 0,32 · Dezember 1919: 0,80 · Dezember 1921: 3,90 · Dezember 1922: 163 · Januar 1923: 250 · Juli 1923: 3.465 · September 1923: 1.512.000 · Mitte November 1923: rund 200.000.000.000.',
    fragen:['Beschreibe die Entwicklung der Preise.', 'Ab wann steigen die Preise besonders schnell? Warum gerade dann?', 'Rechne: Um das Wievielfache stieg der Preis von Januar bis Juli 1923?', 'Wer war Gewinner, wer Verlierer der Inflation?'],
    hilfe:'Zuerst langsamer Anstieg, ab 1922 immer schneller, 1923 explosionsartig (Hyperinflation). Ab 1923: Ruhrbesetzung und passiver Widerstand, Staat druckt massenhaft Geld. 3.465 : 250 ≈ 14-fach. Verlierer: Sparer, Rentner, Mittelstand, Kriegsanleihe-Besitzer; Gewinner: Schuldner, Besitzer von Sachwerten (Häuser, Land, Fabriken), der Staat (Schulden entwertet).'
  },
  glossar:[
    ['Inflation','Geldentwertung: Preise steigen, Geld verliert an Kaufkraft.'],
    ['Hyperinflation','Extreme Inflation mit Preissteigerungen von über 50 % im Monat.'],
    ['passiver Widerstand','Gewaltloser Widerstand durch Streik und Verweigerung.'],
    ['Rentenmark','Neue Währung ab 15. November 1923.'],
    ['Putsch','Gewaltsamer Umsturzversuch einer kleinen Gruppe.']
  ],
  merksatz:'1923 war das Krisenjahr der Weimarer Republik: Wegen Kriegsschulden, Reparationen und dem Gelddrucken für den passiven Widerstand gegen die französische Ruhrbesetzung kam es zur Hyperinflation. Sparer verloren ihr Vermögen, das Vertrauen in die Republik sank. Am 9. November 1923 scheiterte Hitlers Putsch in München. Mit der Rentenmark (November 1923) und dem Dawes-Plan (1924) stabilisierte sich die Lage.',
  quiz:[
    {f:'Was ist Inflation?', a:['Geld wird mehr wert.','Geld verliert an Wert, Preise steigen.','Löhne sinken.','Es gibt keine Waren.'], r:1, e:''},
    {f:'Wer besetzte 1923 das Ruhrgebiet?', a:['Großbritannien','Frankreich und Belgien','die USA','Russland'], r:1, e:''},
    {f:'Wer verlor durch die Inflation am meisten?', a:['Hausbesitzer','Sparer','Schuldner','Fabrikbesitzer'], r:1, e:''},
    {f:'Wo fand der Hitlerputsch statt?', a:['Berlin','Stuttgart','München','Weimar'], r:2, e:''},
    {f:'Was beendete die Inflation?', a:['die Rentenmark','der Euro','der Versailler Vertrag','der Putsch'], r:0, e:''}
  ],
  sortieren:{items:[
    {t:'Beginn der Ruhrbesetzung', j:1923.05, jt:'Jan. 1923'},
    {t:'Stresemann wird Reichskanzler', j:1923.6, jt:'Aug. 1923'},
    {t:'Ende des passiven Widerstands', j:1923.73, jt:'Sept. 1923'},
    {t:'Hitlerputsch in München', j:1923.86, jt:'9. Nov. 1923'},
    {t:'Einführung der Rentenmark', j:1923.87, jt:'15. Nov. 1923'},
    {t:'Dawes-Plan', j:1924.6, jt:'1924'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Gewinner und Verlierer', anweisung:'Wer gewann, wer verlor durch die Inflation?', kategorien:['Gewinner','Verlierer'], items:[['Rentnerin mit Sparbuch',1],['Bauer mit verschuldetem Hof',0],['Fabrikbesitzer mit Krediten',0],['Beamter mit festem Gehalt',1],['Bürger mit Kriegsanleihen',1],['Hausbesitzer',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Um seine Schulden zu bezahlen, ließ der Staat {Geld} drucken. 1923 besetzten französische Truppen das {Ruhrgebiet}. Die Arbeiter leisteten {passiven} Widerstand. Am 9. November versuchte Hitler in {München} einen Putsch. Am 15. November wurde die {Rentenmark} eingeführt. Reichskanzler war damals {Stresemann}.', extra:['Gold','Saarland','bewaffneten','Berlin','D-Mark']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Januar 1923','1 kg Brot etwa 250 Mark'],['Juli 1923','1 kg Brot etwa 3.465 Mark'],['September 1923','1 kg Brot etwa 1,5 Millionen Mark'],['November 1923','1 kg Brot etwa 200 Milliarden Mark']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Wer Schulden hatte, profitierte von der Inflation.', true, 'Die Schulden wurden wertlos.'],
      ['Hitler wurde nach dem Putsch zu lebenslanger Haft verurteilt.', false, 'Fünf Jahre Festungshaft, nach neun Monaten frei.'],
      ['Eine Rentenmark entsprach einer Billion Papiermark.', true, ''],
      ['Auch Städte im Südwesten druckten Notgeld.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne ein Diagramm der Brotpreise 1923 (Tipp: Die Zahlen werden so groß, dass du Zehnerpotenzen nutzen musst).'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Notgeld gestalten', auftrag:'Entwirf einen Notgeldschein für deinen Heimatort im Jahr 1923 mit Wappen, Wert (z. B. 1 Milliarde Mark) und einem Spruch.', kriterien:['Ortsbezug','Wert in Milliarden','Datum 1923','Gestaltung wie ein Geldschein']},
    {typ:'schreiben', stufe:2, titel:'Ein Tag im Herbst 1923', auftrag:'Schreibe einen Tagebucheintrag einer Familie im Oktober 1923: Lohnauszahlung, Einkauf, Preise, Sorgen, Gespräche über Politik.', kriterien:['Zahlen aus der Quelle','Alltag konkret','Gefühle und Misstrauen gegenüber der Republik']},
    {typ:'recherche', stufe:3, titel:'Inflation heute', auftrag:'Recherchiere, wie hoch die Inflation in Deutschland in den letzten Jahren war und was die Europäische Zentralbank dagegen tut. Vergleiche mit 1923.', fragen:['Inflationsraten seit 2020','Ursachen (z. B. Energiepreise)','Aufgabe der EZB','Warum ist 1923 nicht vergleichbar, was ist ähnlich?'], links:[{titel:'Statistisches Bundesamt: Inflationsrate', url:'https://www.destatis.de'}, {titel:'Deutsche Bundesbank: Schule und Bildung', url:'https://www.bundesbank.de'}, KLEX('Inflation')]}
  ],
  lehrer:'Mathematischer Zugang (Zehnerpotenzen, Prozent). Regionalbezug Notgeld. Hitlerputsch als Vorgeschichte des NS; milde Justiz als Problem der Republik.',
  quellen:[
    {titel:'Deutsches Historisches Museum: LeMO Inflation 1923', url:'https://www.dhm.de/lemo'},
    {titel:'Volker Ullrich: Deutschland 1923. Das Jahr am Abgrund. München: C. H. Beck 2022'},
    {titel:'Deutsche Bundesbank: Geldmuseum', url:'https://www.bundesbank.de'},
    PW('Inflation 1923'),
    KLEX('Inflation')
  ]
};
})();
