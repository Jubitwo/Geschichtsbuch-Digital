/* Epoche 6: 19. Jahrhundert – Teil 3 (Industrialisierung, Soziale Frage) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['rv-industrie'] = {
  mira:'Stell dir vor, deine Urgroßeltern hätten noch nie einen Zug gesehen, kein elektrisches Licht, kein Auto. Innerhalb von gut hundert Jahren ändert sich alles: wie Menschen arbeiten, wohnen, reisen. Und der Südwesten wird zum Land der Tüftler – das Auto wurde hier erfunden.',
  miraStimmung:'staunt',
  bilder:['dampfmaschine','benz_motorwagen'],
  text:[
    '## Was ist die Industrielle Revolution?',
    'Jahrtausendelang hatten Menschen vor allem mit **Muskelkraft** von Mensch und Tier, mit Wasser- und Windkraft gearbeitet. Waren wurden von Hand in Werkstätten hergestellt. Ab etwa **1770** änderte sich das in **England**: **Maschinen**, angetrieben von **Dampfkraft**, übernahmen die Arbeit. Statt in Werkstätten wurde in großen **Fabriken** produziert – schneller, billiger und in riesigen Mengen. Weil diese Veränderung das Leben so grundlegend umwälzte wie eine politische Revolution, spricht man von der **Industriellen Revolution**.',
    '## Warum England?',
    'England hatte viele Voraussetzungen: reiche Vorkommen an **Kohle** und **Eisenerz**, viel Kapital durch Handel und Kolonien, eine wachsende Bevölkerung, gute Verkehrswege (Kanäle, Häfen), eine stabile politische Ordnung und Erfinder, die ihre Ideen durch **Patente** schützen konnten. Ein Schlüssel war die verbesserte **Dampfmaschine** von **James Watt** (Patent 1769). Sie trieb Spinn- und Webmaschinen, Pumpen in Bergwerken und später Lokomotiven und Schiffe an. Zuerst wurde die **Textilherstellung** mechanisiert: Eine Spinnmaschine ersetzte bald Hunderte Spinnerinnen.',
    '## Die Eisenbahn als Motor',
    'In Deutschland begann die Industrialisierung später, etwa ab **1835**. In diesem Jahr fuhr die erste deutsche Eisenbahn von **Nürnberg nach Fürth** (6 km). Die Eisenbahn wurde zum **Motor** der Industrialisierung: Für Schienen, Lokomotiven und Wagen brauchte man Unmengen an **Kohle** und **Eisen**. Dadurch wuchsen Bergbau und Schwerindustrie, vor allem im **Ruhrgebiet**, in Schlesien und im Saarland. Zugleich konnten Waren und Menschen schnell und billig transportiert werden. Der **Zollverein** (1834) erleichterte den Handel.',
    '## Die zweite Welle: Elektrizität, Chemie, Motoren',
    'Ab etwa **1870** folgte eine zweite Welle. Neue Industrien entstanden: **Elektrotechnik** (Werner von Siemens, elektrisches Licht, Straßenbahnen), **Chemie** (Farben, Medikamente, Dünger – z. B. die **BASF** in Ludwigshafen/Mannheim, 1865) und der **Motorenbau**. Deutschland wurde bis 1914 zu einer der führenden Industrienationen der Welt.',
    '## Der Südwesten: Land der Tüftler',
    'Baden und Württemberg hatten kaum Kohle und Eisen. Hier entstanden vor allem kleinere und mittlere Betriebe mit **Feinmechanik**, Textil, Uhren und Maschinenbau. Berühmte Erfinder und Unternehmer stammen von hier: **Gottlieb Daimler** und **Wilhelm Maybach** bauten in **Cannstatt** einen schnelllaufenden Benzinmotor (1883–1885); **Carl Benz** fuhr **1886** in **Mannheim** mit dem ersten **Automobil**. **Robert Bosch** gründete 1886 in Stuttgart seine Werkstatt für Feinmechanik und Elektrotechnik. Auf der Schwäbischen Alb entstanden Textil- und Trikotagenfabriken, etwa in **Albstadt (Ebingen, Tailfingen)**; in **Tuttlingen** wurden medizinische Instrumente gefertigt; im **Schwarzwald** Uhren.',
    '## Folgen',
    'Die Industrialisierung brachte **Wohlstand** und Fortschritt: mehr Güter, bessere Verkehrsmittel, später Elektrizität, Medikamente und eine höhere Lebenserwartung. Aber sie hatte auch Schattenseiten: harte Fabrikarbeit, Kinderarbeit, Elend in schnell wachsenden Städten (siehe „Soziale Frage“), verschmutzte Luft und Flüsse. Mit dem Verbrennen von Kohle begann außerdem der starke Anstieg von **CO₂** in der Atmosphäre – eine Ursache des heutigen **Klimawandels**.'
  ],
  einfach:[
    'Früher arbeiteten Menschen mit der **Hand** oder mit Tieren.',
    'Ab etwa **1770** gab es in **England** Maschinen mit **Dampfkraft**. Waren wurden in **Fabriken** hergestellt.',
    'Das nennt man **Industrielle Revolution**.',
    'In Deutschland fuhr **1835** die erste **Eisenbahn**.',
    'Für Eisenbahnen brauchte man **Kohle** und **Eisen**. Das **Ruhrgebiet** wuchs.',
    'Im Südwesten erfanden **Daimler** und **Benz** das **Auto**. **Robert Bosch** gründete seine Firma.',
    'Die Industrie brachte **Wohlstand**, aber auch **harte Arbeit** und **Umweltverschmutzung**.'
  ],
  vertiefung:[
    {titel:'Bertha Benz – die erste Fernfahrt', text:[
      'Im **August 1888** fuhr **Bertha Benz**, die Ehefrau von Carl Benz, ohne dessen Wissen mit ihren beiden Söhnen im Motorwagen von **Mannheim nach Pforzheim** – etwa 100 Kilometer. Unterwegs reinigte sie eine verstopfte Leitung mit einer Hutnadel, besorgte Benzin (damals „Ligroin“) in einer Apotheke in **Wiesloch** und ließ in einer Schusterwerkstatt neues Leder auf die Bremsen nageln.',
      'Die Fahrt bewies, dass das Auto alltagstauglich war. Heute erinnert die **Bertha Benz Memorial Route** daran. Und Bertha Benz hatte mit ihrer Mitgift die Firma ihres Mannes überhaupt erst möglich gemacht.'
    ]}
  ],
  region:{titel:'Industrie auf der Alb und an der Donau', text:'Auf der **Zollernalb** entstand im 19. Jahrhundert eine bedeutende **Trikotagen- und Textilindustrie**: In Ebingen und Tailfingen (heute **Albstadt**) wurden Unterwäsche und Strickwaren für ganz Deutschland hergestellt. In **Tuttlingen** entwickelte sich die Herstellung medizinischer Instrumente zu einem Weltzentrum. In **Laucherthal** bei Sigmaringen betrieben die Fürsten von Hohenzollern ein **Hüttenwerk** zur Eisenverarbeitung (heute Zollern GmbH). Viele Betriebe begannen als kleine Werkstätten – typisch für den Südwesten.'},
  wusstest:[
    'Die Einheit **Watt** (z. B. bei Glühbirnen) ist nach James Watt benannt.',
    'Die ersten Eisenbahnen fuhren etwa **30 km/h** – manche Ärzte warnten, so hohe Geschwindigkeiten seien gesundheitsschädlich.',
    'Das erste Patent für ein Automobil meldete Carl Benz am **29. Januar 1886** an (DRP 37435).'
  ],
  quelle:{
    titel:'Der Benz Patent-Motorwagen',
    bild:'benz_motorwagen',
    einleitung:'Carl Benz baute 1885/86 in Mannheim ein dreirädriges Fahrzeug mit Benzinmotor. Es hatte etwa 0,75 PS und fuhr bis zu 16 km/h.',
    fragen:['Beschreibe das Fahrzeug: Räder, Sitz, Lenkung, Motor.', 'Was unterscheidet es von einer Kutsche, was von einem heutigen Auto?', 'Warum war die Erfindung so bedeutend?', 'Nenne Vor- und Nachteile, die das Auto bis heute gebracht hat.'],
    hilfe:'Drei Speichenräder, Sitzbank für zwei Personen, Lenkkurbel statt Lenkrad, Motor hinten liegend, großes Schwungrad. Wie eine Kutsche ohne Pferd; heute: vier Räder, Karosserie, Lenkrad, viel stärkerer Motor. Bedeutung: Unabhängigkeit vom Pferd und von Schienen, individuelle Mobilität, neue Industrie. Vorteile: Mobilität, Arbeitsplätze (Südwesten!); Nachteile: Unfälle, Lärm, Abgase, Klimawandel, Flächenverbrauch.'
  },
  glossar:[
    ['Industrialisierung','Übergang von Hand- zu Maschinenarbeit in Fabriken.'],
    ['Fabrik','Großer Betrieb, in dem mit Maschinen in Arbeitsteilung produziert wird.'],
    ['Dampfmaschine','Maschine, die mit Wasserdampf Bewegung erzeugt.'],
    ['Schwerindustrie','Bergbau und Eisen- und Stahlerzeugung.'],
    ['Patent','Rechtlicher Schutz einer Erfindung.']
  ],
  merksatz:'Die Industrielle Revolution begann um 1770 in England mit Dampfmaschine und Fabriken. In Deutschland setzte sie ab 1835 ein; die Eisenbahn wurde zum Motor, Kohle und Eisen ließen das Ruhrgebiet wachsen. Ab 1870 kamen Elektrotechnik, Chemie und Motorenbau dazu. Im Südwesten erfanden Daimler, Maybach und Benz das Automobil (1886), Bosch gründete sein Unternehmen. Die Industrie brachte Wohlstand, aber auch soziale Not und Umweltschäden.',
  quiz:[
    {f:'Wo begann die Industrielle Revolution?', a:['in Deutschland','in England','in Frankreich','in den USA'], r:1, e:''},
    {f:'Wer verbesserte die Dampfmaschine entscheidend?', a:['Carl Benz','James Watt','Robert Bosch','Werner von Siemens'], r:1, e:''},
    {f:'Wo fuhr 1835 die erste deutsche Eisenbahn?', a:['Stuttgart–Ulm','Nürnberg–Fürth','Berlin–Potsdam','Mannheim–Heidelberg'], r:1, e:''},
    {f:'Wer fuhr 1888 als Erste eine lange Strecke mit dem Auto?', a:['Bertha Benz','Carl Benz','Gottlieb Daimler','Robert Bosch'], r:0, e:''},
    {f:'Warum entstanden im Südwesten vor allem kleinere Betriebe?', a:['Es gab kaum Kohle und Eisen.','Es gab keine Menschen.','Die Könige verboten Fabriken.','Es gab zu viel Kohle.'], r:0, e:''}
  ],
  sortieren:{items:[
    {t:'Watts Dampfmaschinen-Patent', j:1769, jt:'1769'},
    {t:'Deutscher Zollverein', j:1834, jt:'1834'},
    {t:'Erste deutsche Eisenbahn', j:1835, jt:'1835'},
    {t:'Gründung der BASF', j:1865, jt:'1865'},
    {t:'Benz-Patent, Bosch gründet Werkstatt', j:1886, jt:'1886'},
    {t:'Fernfahrt von Bertha Benz', j:1888, jt:'1888'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Erfinder und Unternehmer', anweisung:'Ordne zu.', paare:[['James Watt','Dampfmaschine'],['Carl Benz','Patent-Motorwagen in Mannheim'],['Gottlieb Daimler','schnelllaufender Motor in Cannstatt'],['Robert Bosch','Feinmechanik und Elektrotechnik in Stuttgart'],['Werner von Siemens','Elektrotechnik'],['Bertha Benz','erste Fernfahrt mit dem Auto']]},
    {typ:'kategorien', titel:'Vorher – nachher', anweisung:'Typisch vor oder nach der Industrialisierung?', kategorien:['vor der Industrialisierung','nach der Industrialisierung'], items:[['Handweberei zu Hause',0],['Fabrik mit Dampfmaschine',1],['Reisen mit der Postkutsche',0],['Eisenbahn',1],['Licht durch Kerzen und Öllampen',0],['elektrisches Licht',1],['die meisten Menschen arbeiten in der Landwirtschaft',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Industrialisierung begann in {England}. Wichtig war die {Dampfmaschine}. In Deutschland war die {Eisenbahn} der Motor. Kohle und Eisen gab es vor allem im {Ruhrgebiet}. Carl Benz fuhr 1886 in {Mannheim} mit dem ersten Auto. Auf der Zollernalb entstand eine {Textilindustrie}.', extra:['Italien','Windmühle','Postkutsche','Schwarzwald']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Der Südwesten hatte große Kohlevorkommen.', false, 'Kaum; deshalb eher Feinmechanik und Maschinenbau.'],
      ['Die Eisenbahn steigerte die Nachfrage nach Kohle und Eisen.', true, ''],
      ['Das Verbrennen von Kohle trägt zum Klimawandel bei.', true, ''],
      ['Daimler und Benz arbeiteten von Anfang an in einer gemeinsamen Firma.', false, 'Erst 1926 fusionierten ihre Firmen.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Wirkungskette: Eisenbahnbau → … (mindestens fünf Folgen).'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Erfindungen, die die Welt veränderten', auftrag:'Zeichne einen Zeitstrahl von 1769 bis 1900 mit mindestens sechs Erfindungen (z. B. Dampfmaschine, Lokomotive, Telegraf, Glühbirne, Auto, Telefon) und kleinen Skizzen.', kriterien:['richtige Jahreszahlen','mind. sechs Erfindungen','Skizzen','Erfinder genannt']},
    {typ:'steckbrief', stufe:2, titel:'Ein Unternehmer aus dem Südwesten', auftrag:'Wähle Carl Benz, Bertha Benz, Gottlieb Daimler, Robert Bosch, Margarete Steiff (Giengen) oder ein Unternehmen deiner Region und erstelle einen Steckbrief.', vorlageTitel:'Steckbrief', felder:['Name, Lebensdaten','Herkunft','Erfindung / Produkt','Firmengründung','Was ist daraus geworden?','Besonderheit'], links:[{titel:'Mercedes-Benz Museum', url:'https://www.mercedes-benz.com'}, {titel:'Bosch – Geschichte', url:'https://www.bosch.com'}, KLEX('Carl Benz')]},
    {typ:'recherche', stufe:3, titel:'Industriegeschichte vor Ort', auftrag:'Recherchiere ein historisches Industrieunternehmen in deiner Region (z. B. Textil in Albstadt, Instrumente in Tuttlingen, Hüttenwerk Laucherthal, Uhren im Schwarzwald). Gestalte ein Plakat oder eine Präsentation.', fragen:['Wann und von wem gegründet?','Was wurde hergestellt, wie viele Beschäftigte?','Wie war die Arbeit damals?','Was ist heute daraus geworden?'], links:[{titel:'Maschenmuseum Albstadt', url:'https://www.albstadt.de'}, {titel:'LEO-BW', url:'https://www.leo-bw.de'}, {titel:'TECHNOSEUM Mannheim', url:'https://www.technoseum.de'}]}
  ],
  lehrer:'Großer Regionalbezug (Benz, Daimler, Bosch, Albstadt, Tuttlingen, Laucherthal). Exkursion TECHNOSEUM Mannheim / Maschenmuseum Albstadt. Brücke zum Klimawandel.',
  quellen:[
    {titel:'TECHNOSEUM – Landesmuseum für Technik und Arbeit Mannheim', url:'https://www.technoseum.de'},
    {titel:'Toni Pierenkemper: Umstrittene Revolutionen. Die Industrialisierung im 19. Jahrhundert. Frankfurt: Fischer'},
    {titel:'Deutsches Historisches Museum: LeMO Industrialisierung', url:'https://www.dhm.de/lemo'},
    PW('Industrialisierung'),
    KLEX('Industrialisierung')
  ]
};

GB.themen['rv-sozial'] = {
  mira:'Ein zehnjähriges Kind steht zwölf Stunden an einer Spinnmaschine. Eine Familie mit sechs Kindern wohnt in einem einzigen feuchten Kellerraum. Wer krank wird, verliert seine Arbeit – und hat nichts mehr. Wie konnte man diese Not lösen? Das war die große <b>Soziale Frage</b> des 19. Jahrhunderts.',
  miraStimmung:'ernst',
  bilder:['kinderarbeit','arbeiterwohnung'],
  text:[
    '## Vom Land in die Stadt',
    'Im 19. Jahrhundert wuchs die Bevölkerung Deutschlands stark – von etwa 25 Millionen (1815) auf über 60 Millionen (1910). Auf dem Land gab es nicht genug Arbeit. Millionen Menschen zogen deshalb in die Städte, wo neue Fabriken Arbeiter suchten (**Landflucht**, **Verstädterung**). Andere wanderten aus, besonders nach Amerika. Städte wie Berlin, Essen oder Mannheim wuchsen rasant – viel schneller, als Wohnungen, Wasserleitungen und Kanalisation gebaut werden konnten.',
    '## Arbeit in der Fabrik',
    'In den Fabriken arbeiteten Männer, Frauen und Kinder oft **12 bis 16 Stunden** am Tag, sechs Tage die Woche. Die Arbeit war eintönig, laut, schmutzig und gefährlich; Unfälle an Maschinen waren häufig. Strenge **Fabrikordnungen** bestraften Zuspätkommen oder Reden mit Lohnabzug. Die Löhne waren so niedrig, dass oft alle Familienmitglieder mitverdienen mussten. Wer krank, verletzt oder alt wurde, verlor seine Arbeit und hatte **keine Absicherung**. Diese neue soziale Schicht ohne Besitz, die nur ihre Arbeitskraft verkaufen konnte, nannte man **Proletariat** oder **Arbeiterschaft**.',
    '## Kinderarbeit',
    'Kinder waren billige Arbeitskräfte und konnten mit ihren kleinen Händen gut an Maschinen arbeiten. Viele Kinder gingen kaum zur Schule. In **Preußen** wurde 1839 Fabrikarbeit für Kinder unter **neun** Jahren verboten – vor allem, weil das Militär feststellte, dass viele junge Männer zu krank und schwach für den Wehrdienst waren. Erst nach und nach wurde die Kinderarbeit weiter eingeschränkt.',
    '## Wohnen im Elend',
    'In den schnell wachsenden Städten entstanden **Mietskasernen** mit vielen Hinterhöfen. Familien lebten in einem Zimmer, oft feucht und dunkel; viele vermieteten sogar ihr Bett tagsüber an **Schlafgänger**, die nachts arbeiteten. Es gab kaum Toiletten und sauberes Wasser. Krankheiten wie **Cholera** und **Tuberkulose** breiteten sich aus; die Kindersterblichkeit war hoch.',
    '## Lösungsversuche',
    'Auf die Soziale Frage gab es ganz unterschiedliche Antworten:',
    '**Arbeiter** schlossen sich zusammen: in **Gewerkschaften**, die für höhere Löhne und kürzere Arbeitszeiten stritten, notfalls mit **Streiks**, und in Arbeiterparteien – 1863/1875 entstand die spätere **SPD**. **Karl Marx** und **Friedrich Engels** schrieben 1848 im „**Kommunistischen Manifest**“, die Arbeiter müssten die Herrschaft der Fabrikbesitzer durch eine **Revolution** beseitigen und das Privateigentum an Fabriken abschaffen.',
    '**Kirchen** halfen mit Krankenpflege, Waisenhäusern und Wohnheimen: Der katholische Priester **Adolph Kolping** gründete Vereine für wandernde Handwerksgesellen, der evangelische Pfarrer **Johann Hinrich Wichern** die „Innere Mission“ (heute Diakonie). Bischof **Wilhelm Emmanuel von Ketteler** forderte gerechte Löhne. Manche **Unternehmer** sorgten selbst für ihre Arbeiter: **Alfred Krupp** in Essen baute Werkswohnungen, Krankenkassen und Schulen; **Robert Bosch** führte 1906 den **Achtstundentag** ein – damals eine Sensation. Und der **Staat** schuf unter Bismarck ab 1883 die **Sozialversicherungen** (siehe „Leben im Kaiserreich“).'
  ],
  einfach:[
    'Viele Menschen zogen vom Land in die **Städte**, um in **Fabriken** zu arbeiten.',
    'Sie arbeiteten **12 bis 16 Stunden** am Tag für wenig Geld.',
    'Auch **Kinder** mussten arbeiten.',
    'Die Familien wohnten eng in **Mietskasernen**. Es gab Krankheiten.',
    'Wer krank wurde, hatte **kein Geld** mehr.',
    'Arbeiter gründeten **Gewerkschaften** und **Parteien**.',
    'Auch **Kirchen**, manche **Unternehmer** (z. B. Robert Bosch) und der **Staat** halfen.'
  ],
  vertiefung:[
    {titel:'Marx und Engels – Ideen mit großen Folgen', text:[
      'Karl Marx (aus Trier) und Friedrich Engels (aus Wuppertal) meinten: Die Geschichte ist eine Geschichte von **Klassenkämpfen**. Die Fabrikbesitzer (Bourgeoisie) beuten die Arbeiter (Proletariat) aus. Am Ende werde eine Revolution eine **klassenlose Gesellschaft** schaffen, in der alles allen gehört (**Kommunismus**).',
      'Ihre Ideen wurden im 20. Jahrhundert in der Sowjetunion, in China und in der DDR zur Begründung von **Diktaturen**, in denen Millionen Menschen verfolgt wurden. Die SPD dagegen ging einen anderen Weg: soziale Reformen in einer Demokratie.'
    ]}
  ],
  region:{titel:'Robert Bosch – ein sozialer Unternehmer', text:'Robert Bosch (1861–1942) aus **Albeck bei Ulm** zahlte hohe Löhne und führte **1906** in seinem Stuttgarter Werk den **Achtstundentag** ein, später freie Samstagnachmittage. Er sagte sinngemäß: Er zahle nicht gute Löhne, weil er viel Geld habe, sondern er habe viel Geld, weil er gute Löhne zahle. Er gründete ein **Krankenhaus** in Stuttgart und vermachte sein Vermögen einer **Stiftung**, die bis heute soziale Projekte fördert. In Albstadt und anderen Orten der Alb gab es dagegen auch harte Arbeitsbedingungen in Textilfabriken, besonders für Frauen.'},
  wusstest:[
    'Der **1. Mai** ist seit 1890 der internationale Tag der Arbeiterbewegung; in Deutschland ist er seit 1933 gesetzlicher Feiertag.',
    'Der **Achtstundentag** wurde in Deutschland erst **1918** allgemein eingeführt.',
    'Kinderarbeit gibt es heute noch: Nach Schätzungen von UNICEF und der Internationalen Arbeitsorganisation mussten 2024 weltweit rund **138 Millionen** Kinder arbeiten.'
  ],
  quelle:{
    titel:'Fabrikordnung (Beispiel, um 1850)',
    bild:'kinderarbeit',
    text:'§ 1. Die Arbeitszeit dauert von morgens 6 Uhr bis abends 7 Uhr, mit einer Stunde Mittagspause. § 3. Wer zu spät kommt, verliert den Lohn für eine Viertelstunde; wer mehr als eine Viertelstunde zu spät kommt, wird zurückgeschickt und verliert den halben Tageslohn. § 5. Während der Arbeit ist Sprechen, Singen und Pfeifen verboten. § 7. Wer eine Maschine beschädigt, ersetzt den Schaden aus seinem Lohn. § 9. Wer ohne Erlaubnis fehlt, kann sofort entlassen werden.',
    herkunft:'Zusammengestellt aus typischen Bestimmungen von Fabrikordnungen der Mitte des 19. Jahrhunderts, sprachlich angepasst für diese Lernseite. Das Bild zeigt Kinderarbeit in einer Fabrik (Foto von Lewis Hine, USA, frühes 20. Jh.).',
    fragen:['Wie lange dauerte ein Arbeitstag?', 'Welche Strafen werden genannt?', 'Was sagt die Fabrikordnung über die Rechte der Arbeiter?', 'Vergleiche mit heutigen Arbeitszeiten und dem Jugendarbeitsschutz.'],
    hilfe:'13 Stunden mit 1 Stunde Pause = 12 Stunden Arbeit, an 6 Tagen. Lohnabzug, Zurückschicken, Schadenersatz, sofortige Entlassung. Arbeiter hatten fast keine Rechte, nur Pflichten; völlige Abhängigkeit vom Unternehmer. Heute: meist 35–40 Stunden pro Woche, Kündigungsschutz, Urlaub; Jugendliche unter 15 dürfen nur sehr eingeschränkt arbeiten (Jugendarbeitsschutzgesetz).'
  },
  glossar:[
    ['Soziale Frage','Die Not der Arbeiter im 19. Jahrhundert und die Frage, wie man sie lösen kann.'],
    ['Proletariat','Arbeiterschaft ohne Besitz, die nur ihre Arbeitskraft verkaufen kann.'],
    ['Gewerkschaft','Zusammenschluss von Arbeitnehmern zur Vertretung ihrer Interessen.'],
    ['Streik','Gemeinsame Arbeitsniederlegung, um Forderungen durchzusetzen.'],
    ['Mietskaserne','Großes Mietshaus mit vielen kleinen Wohnungen und Hinterhöfen.']
  ],
  merksatz:'Durch Bevölkerungswachstum und Industrialisierung zogen Millionen Menschen in die Städte. Arbeiterinnen, Arbeiter und Kinder arbeiteten 12 bis 16 Stunden für niedrige Löhne, wohnten in engen Mietskasernen und waren bei Krankheit oder Alter nicht abgesichert (Soziale Frage). Lösungen suchten Gewerkschaften und Arbeiterparteien, Marx und Engels mit der Idee einer Revolution, Kirchen, einzelne Unternehmer wie Robert Bosch und der Staat mit den Sozialversicherungen.',
  quiz:[
    {f:'Was versteht man unter der Sozialen Frage?', a:['eine Quizfrage','die Not der Arbeiter und ihre Lösung','eine Frage nach dem Wahlrecht','die Frage nach der Einheit'], r:1, e:''},
    {f:'Wie lange arbeiteten viele Fabrikarbeiter täglich?', a:['6 Stunden','8 Stunden','12 bis 16 Stunden','20 Stunden'], r:2, e:''},
    {f:'Was wollten Marx und Engels?', a:['soziale Reformen durch den Kaiser','eine Revolution der Arbeiter','mehr Kinderarbeit','die Rückkehr zur Landwirtschaft'], r:1, e:''},
    {f:'Welcher Unternehmer führte 1906 den Achtstundentag ein?', a:['Alfred Krupp','Robert Bosch','Carl Benz','Werner von Siemens'], r:1, e:''},
    {f:'Was ist eine Gewerkschaft?', a:['ein Verein von Fabrikbesitzern','ein Zusammenschluss von Arbeitnehmern','eine Kirche','eine Bank'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Preußen verbietet Fabrikarbeit unter 9 Jahren', j:1839, jt:'1839'},
    {t:'Kommunistisches Manifest', j:1848, jt:'1848'},
    {t:'Gründung des Allgemeinen Deutschen Arbeitervereins (Vorläufer der SPD)', j:1863, jt:'1863'},
    {t:'Krankenversicherung unter Bismarck', j:1883, jt:'1883'},
    {t:'1. Mai als Kampftag der Arbeiter', j:1890, jt:'1890'},
    {t:'Achtstundentag bei Bosch', j:1906, jt:'1906'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Wer half wie?', anweisung:'Ordne die Lösungsversuche zu.', kategorien:['Arbeiter selbst','Kirchen','Unternehmer','Staat'], items:[['Gewerkschaften und Streiks',0],['Kolpingvereine für Gesellen',1],['Werkswohnungen bei Krupp',2],['Krankenversicherung 1883',3],['Gründung der SPD',0],['Innere Mission (Wichern)',1],['Achtstundentag bei Bosch',2],['Unfallversicherung 1884',3]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Viele Menschen zogen in die {Städte}. Sie wohnten in engen {Mietskasernen}. Die Arbeiterschaft nannte man auch {Proletariat}. Arbeiter schlossen sich in {Gewerkschaften} zusammen. Marx und Engels schrieben das Kommunistische {Manifest}. Robert Bosch führte den {Achtstundentag} ein.', extra:['Dörfer','Schlössern','Adel','Zünften','Gesetzbuch']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Karl Marx','Kommunistisches Manifest'],['Adolph Kolping','katholische Gesellenvereine'],['Johann Hinrich Wichern','Innere Mission'],['Alfred Krupp','Werkswohnungen in Essen'],['Robert Bosch','Achtstundentag 1906']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Kinderarbeit wurde in Preußen auch aus militärischen Gründen eingeschränkt.', true, 'Viele Rekruten waren zu schwach.'],
      ['Arbeiter waren bei Krankheit von Anfang an gut versichert.', false, 'Erst ab 1883.'],
      ['Kinderarbeit gibt es heute weltweit nicht mehr.', false, 'Weltweit sind es noch über 130 Millionen Kinder.'],
      ['Mietskasernen hatten oft viele Hinterhöfe.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Lege eine Tabelle an: Problem der Arbeiter – Lösungsversuch – von wem.'],
  blatt:[
    {typ:'schreiben', stufe:1, titel:'Ein Tag in der Fabrik', auftrag:'Schreibe einen Tagebucheintrag eines 12-jährigen Kindes, das um 1860 in einer Textilfabrik arbeitet: Aufstehen, Weg, Arbeit, Pause, Strafen, Abend.', kriterien:['Tagesablauf mit Uhrzeiten','Arbeitsbedingungen','Gefühle','Wohnsituation']},
    {typ:'plakat', stufe:2, titel:'Streikplakat', auftrag:'Gestalte ein Plakat für einen Streik im Jahr 1890 mit drei Forderungen. Begründe die Forderungen.', kriterien:['drei realistische Forderungen (z. B. Achtstundentag, höhere Löhne, Unfallschutz)','Begründungen','Aufruf zur Solidarität']},
    {typ:'recherche', stufe:3, titel:'Kinderarbeit heute', auftrag:'Recherchiere, wo und warum heute noch Kinder arbeiten müssen (z. B. Kakao, Kobalt, Textilien). Was kannst du als Verbraucher tun? Gestalte ein Infoblatt.', fragen:['Wie viele Kinder sind betroffen?','In welchen Branchen und Ländern?','Was tun UNICEF und Siegel wie Fairtrade?','Was kann ich tun?'], links:[{titel:'UNICEF Deutschland: Kinderarbeit', url:'https://www.unicef.de'}, {titel:'Fairtrade Deutschland', url:'https://www.fairtrade-deutschland.de'}, KLEX('Kinderarbeit')]}
  ],
  lehrer:'Gegenwartsbezug Kinderarbeit/Lieferketten. Regionalbezug Robert Bosch. Brücke zu Sozialversicherung (rv-kaiserreich) und zum Kommunismus (20. Jh.).',
  quellen:[
    {titel:'Jürgen Kocka: Arbeiterleben und Arbeiterkultur. Bonn: Dietz'},
    {titel:'Robert Bosch Stiftung – Geschichte', url:'https://www.bosch-stiftung.de'},
    {titel:'Deutsches Historisches Museum: LeMO Soziale Frage', url:'https://www.dhm.de/lemo'},
    PW('Soziale Frage'),
    KLEX('Industrielle Revolution')
  ]
};
})();
