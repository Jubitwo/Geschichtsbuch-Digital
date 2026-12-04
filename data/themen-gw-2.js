/* Epoche 10: Gegenwart – Teil 2 (Globalisierung, Terror, Migration) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['gw-global'] = {
  mira:'Dein Smartphone wurde vielleicht in China zusammengebaut, mit Teilen aus Südkorea, Taiwan und den USA, mit Rohstoffen aus Afrika und Südamerika – und eine Software darin stammt vielleicht aus Walldorf in Baden. So vernetzt war die Welt noch nie. Man nennt das Globalisierung.',
  bilder:['containerschiff','www_server'],
  text:[
    '## Was ist Globalisierung?',
    'Mit **Globalisierung** meint man, dass Länder, Menschen und Unternehmen auf der ganzen Welt immer enger miteinander verbunden sind – durch **Handel**, **Reisen**, **Kommunikation** und **Kultur**. Nach dem Ende des Kalten Krieges 1990 öffneten sich viele Länder für den Welthandel, etwa China und die Staaten Osteuropa. Die **Welthandelsorganisation** (WTO, 1995) senkte Zölle.',
    '## Container und Lieferketten',
    'Ein wichtiger Motor war der **Container**: genormte Stahlkisten, die man vom Schiff direkt auf Lkw oder Bahn laden kann. Riesige Containerschiffe transportieren heute über 20.000 Container auf einmal. Waren werden dort hergestellt, wo es am billigsten ist; die Produktion verteilt sich auf viele Länder (**globale Lieferketten**). Das macht viele Produkte billiger. Es führt aber auch zu Problemen: Arbeitsplätze wandern ab, in manchen Ländern arbeiten Menschen unter sehr schlechten Bedingungen, der Transport schadet der Umwelt. Wenn eine Lieferkette reißt – wie in der Corona-Pandemie –, fehlen plötzlich Bauteile.',
    '## Die digitale Revolution',
    '**1989/91** entwickelte der Brite **Tim Berners-Lee** am Forschungszentrum **CERN** in Genf das **World Wide Web**. Ab Mitte der 1990er-Jahre verbreitete sich das **Internet** in Haushalten. **2007** stellte Apple das erste iPhone vor; Smartphones machten das Internet mobil. Soziale Netzwerke, Videoplattformen und Messenger veränderten, wie Menschen kommunizieren, lernen, einkaufen und sich informieren. Seit den 2020er-Jahren verändert **Künstliche Intelligenz** (KI) viele Bereiche.',
    '## Chancen und Risiken',
    'Das Internet ermöglicht Wissen für alle, weltweite Freundschaften und neue Berufe. Es bringt aber auch Gefahren: **Fake News** und Verschwörungserzählungen verbreiten sich schnell, Hass und Mobbing im Netz, Datensammeln durch große Konzerne, Abhängigkeit vom Bildschirm. Manche Staaten nutzen das Internet zur Überwachung und **Zensur**. Deshalb ist **Medienkompetenz** heute so wichtig wie Lesen und Schreiben.'
  ],
  einfach:[
    '**Globalisierung** heißt: Die Welt ist eng verbunden – durch Handel, Reisen und Internet.',
    'Waren werden in vielen Ländern hergestellt und mit **Containerschiffen** transportiert.',
    'Viele Produkte wurden **billiger**. Aber manche Menschen arbeiten unter **schlechten Bedingungen**.',
    'Seit den **1990er-Jahren** gibt es das **Internet** für alle, seit **2007** das **Smartphone**.',
    'Das Internet bringt **Chancen** (Wissen, Kontakte) und **Risiken** (Fake News, Hass, Datensammeln).'
  ],
  vertiefung:[
    {titel:'Gewinner und Verlierer der Globalisierung', text:[
      'Durch die Globalisierung sind Hunderte Millionen Menschen, vor allem in **China**, **Indien** und Südostasien, aus extremer Armut aufgestiegen. Exportländer wie Deutschland profitieren stark.',
      'Gleichzeitig verloren in alten Industrieregionen viele Menschen ihre Arbeit, weil Fabriken ins Ausland verlagert wurden. In manchen Ländern – etwa bei der Textilproduktion in Bangladesch – arbeiten Menschen für Hungerlöhne; 2013 starben beim Einsturz der Textilfabrik **Rana Plaza** über 1.100 Menschen. Seit 2023 verpflichtet ein deutsches **Lieferkettengesetz** große Firmen, auf Menschenrechte bei ihren Zulieferern zu achten.'
    ]}
  ],
  region:{titel:'Weltmarktführer aus dem Südwesten', text:'Baden-Württemberg ist stark vom Export abhängig: Autos, Maschinen und Medizintechnik gehen in die ganze Welt. Viele mittelständische „**Hidden Champions**“ sind Weltmarktführer – etwa in **Tuttlingen** bei medizinischen Instrumenten oder auf der **Zollernalb** bei Textil- und Maschinentechnik. Das Softwareunternehmen **SAP** aus **Walldorf** ist eines der größten der Welt. In **Tübingen** und Stuttgart entstand das „**Cyber Valley**“, eines der wichtigsten Forschungszentren für Künstliche Intelligenz in Europa. Gleichzeitig spüren Firmen im Südwesten Krisen besonders stark, wenn der Welthandel stockt.'},
  wusstest:[
    'Die erste Website der Welt (info.cern.ch) ging am **6. August 1991** online – man kann sie heute noch aufrufen.',
    'Die erste E-Mail nach Deutschland kam am 3. August **1984** an der Universität **Karlsruhe** an.',
    'Etwa **90 %** des Welthandels werden mit Schiffen transportiert.'
  ],
  quelle:{
    titel:'Internetnutzung weltweit',
    bild:'www_server',
    einleitung:'Anteil der Weltbevölkerung, der das Internet nutzt (gerundet, nach Angaben der Internationalen Fernmeldeunion ITU): 1995: unter 1 % · 2000: 7 % · 2005: 16 % · 2010: 29 % · 2015: 40 % · 2020: 60 % · 2024: 68 %. In Deutschland nutzen heute über 90 % der Menschen das Internet.',
    fragen:['Beschreibe die Entwicklung.', 'Wie viele Menschen weltweit sind 2024 noch offline? (Weltbevölkerung ca. 8 Milliarden)', 'Warum ist der Zugang zum Internet ungleich verteilt?', 'Was bedeutet das für Bildung und Chancen?'],
    hilfe:'Sehr schneller Anstieg, besonders seit 2005 (Smartphones). Rund ein Drittel, also etwa 2,6 Milliarden Menschen, sind offline. Gründe: Armut, fehlende Infrastruktur auf dem Land, Kosten, Bildung, staatliche Zensur. Ohne Internet fehlen Zugang zu Wissen, Arbeit, Bankgeschäften – die „digitale Kluft“ verstärkt Ungleichheit.'
  },
  glossar:[
    ['Globalisierung','Zunehmende weltweite Verflechtung von Wirtschaft, Politik, Kultur und Kommunikation.'],
    ['Lieferkette','Weg eines Produkts vom Rohstoff bis zum Kunden über viele Länder.'],
    ['World Wide Web','System von Internetseiten, 1989/91 von Tim Berners-Lee entwickelt.'],
    ['Fake News','Absichtlich falsche Nachrichten.'],
    ['Medienkompetenz','Fähigkeit, Medien kritisch und verantwortungsvoll zu nutzen.']
  ],
  merksatz:'Seit 1990 hat sich die Welt durch Globalisierung stark vernetzt: Containerschiffe und Lieferketten verbinden die Produktion weltweit, viele Länder sind wirtschaftlich aufgestiegen, aber es gibt auch Verlierer und Ausbeutung. Das World Wide Web (1991) und das Smartphone (2007) haben eine digitale Revolution ausgelöst. Das Internet bietet Wissen und Kontakte, birgt aber Risiken wie Fake News, Hass und Datensammeln. Baden-Württemberg ist als Exportland stark von der Globalisierung abhängig.',
  quiz:[
    {f:'Was bedeutet Globalisierung?', a:['Weltreise','weltweite Vernetzung von Wirtschaft, Kultur und Kommunikation','Abschottung','Kolonialismus'], r:1, e:''},
    {f:'Wer erfand das World Wide Web?', a:['Steve Jobs','Tim Berners-Lee','Bill Gates','Konrad Zuse'], r:1, e:''},
    {f:'Wann kam das erste iPhone?', a:['1995','2001','2007','2015'], r:2, e:''},
    {f:'Wo kam 1984 die erste E-Mail in Deutschland an?', a:['Berlin','Karlsruhe','München','Hamburg'], r:1, e:''},
    {f:'Was ist ein Risiko des Internets?', a:['mehr Wissen','Fake News und Hass','schnelle Kommunikation','Online-Lernen'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Erste E-Mail in Deutschland (Karlsruhe)', j:1984.6, jt:'1984'},
    {t:'Erste Website online', j:1991.6, jt:'1991'},
    {t:'Gründung der Welthandelsorganisation', j:1995, jt:'1995'},
    {t:'Erstes iPhone', j:2007.05, jt:'2007'},
    {t:'Einsturz von Rana Plaza', j:2013.3, jt:'2013'},
    {t:'Deutsches Lieferkettengesetz', j:2023, jt:'2023'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Chancen und Risiken', anweisung:'Chance oder Risiko der Globalisierung und Digitalisierung?', kategorien:['Chance','Risiko'], items:[['günstige Produkte',0],['Ausbeutung in Textilfabriken',1],['weltweiter Austausch',0],['Fake News',1],['neue Berufe',0],['Abhängigkeit von Lieferketten',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Waren werden heute oft in {Containern} transportiert. Das World Wide Web entstand am {CERN}. 2007 kam das erste {Smartphone} von Apple. Falsche Nachrichten nennt man {Fake} News. Das Softwareunternehmen SAP sitzt in {Walldorf}. In Tübingen forscht man im Cyber {Valley}.', extra:['Kisten','MIT','Tablet','Real','Mannheim','Park']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Tim Berners-Lee','World Wide Web'],['WTO','Welthandelsorganisation'],['Rana Plaza','Fabrikeinsturz in Bangladesch'],['Tuttlingen','medizinische Instrumente'],['Cyber Valley','KI-Forschung in Tübingen und Stuttgart']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Alle Menschen auf der Welt nutzen das Internet.', false, 'Etwa ein Drittel ist offline.'],
      ['Etwa 90 % des Welthandels laufen über Schiffe.', true, ''],
      ['Baden-Württemberg ist stark vom Export abhängig.', true, ''],
      ['Fake News verbreiten sich im Netz langsamer als echte Nachrichten.', false, 'Studien zeigen oft das Gegenteil.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne die Lieferkette eines Smartphones mit Pfeilen auf einer Weltkarte.'],
  blatt:[
    {typ:'recherche', stufe:1, titel:'Woher kommen meine Sachen?', auftrag:'Untersuche fünf Gegenstände bei dir zu Hause (Kleidung, Elektronik, Lebensmittel): Wo wurden sie hergestellt? Trage sie auf einer Weltkarte ein.', fragen:['Produkt und Herstellungsland','Entfernung','Gibt es Siegel (Fairtrade usw.)?'], links:[{titel:'Siegelklarheit (Bundesregierung)', url:'https://www.siegelklarheit.de'}]},
    {typ:'plakat', stufe:2, titel:'Fake News erkennen', auftrag:'Gestalte ein Plakat mit einer Checkliste „So prüfe ich eine Nachricht“ und einem Beispiel für eine widerlegte Falschmeldung.', kriterien:['mind. sechs Prüfschritte','Beispiel','Quellen'], links:[{titel:'klicksafe', url:'https://www.klicksafe.de'}, {titel:'CORRECTIV Faktencheck', url:'https://correctiv.org/faktencheck'}]},
    {typ:'schreiben', stufe:3, titel:'Ein Tag ohne Internet', auftrag:'Schreibe einen Erfahrungsbericht über einen Tag ohne Smartphone und Internet (probiere es aus!). Was fehlte dir, was war besser? Ziehe ein Fazit zur Rolle digitaler Medien in deinem Leben.', kriterien:['konkrete Erfahrungen','Vor- und Nachteile','ehrliches Fazit']}
  ],
  lehrer:'Medienkompetenz (Bildungsplan Leitperspektive). Regionalbezug Hidden Champions (Tuttlingen, Zollernalb), SAP, Cyber Valley, erste E-Mail Karlsruhe.',
  quellen:[
    {titel:'ITU: Facts and Figures – Internet use', url:'https://www.itu.int', info:'englisch'},
    {titel:'bpb: Globalisierung', url:'https://www.bpb.de'},
    {titel:'CERN: The birth of the Web', url:'https://home.cern', info:'englisch'},
    PW('Globalisierung'),
    KLEX('Globalisierung')
  ]
};

GB.themen['gw-terror'] = {
  mira:'11. September 2001: Zwei Flugzeuge rasen in die Türme des World Trade Centers in New York. Fast 3.000 Menschen sterben. Viele Erwachsene wissen noch genau, wo sie waren, als sie die Bilder sahen. Danach führen die USA und ihre Verbündeten – auch Deutschland – zwanzig Jahre Krieg in Afghanistan. Und Terror gab es auch in Deutschland selbst, von verschiedenen Seiten.',
  miraStimmung:'ernst',
  bilder:['wtc_memorial','afghanistan_bundeswehr'],
  text:[
    '## Die Anschläge vom 11. September',
    'Am **11. September 2001** entführten 19 Terroristen der islamistischen Organisation **al-Qaida** vier Passagierflugzeuge in den USA. Zwei steuerten sie in die Türme des **World Trade Centers** in New York, die einstürzten, eines in das Verteidigungsministerium (**Pentagon**) bei Washington. Im vierten Flugzeug wehrten sich die Passagiere; es stürzte in Pennsylvania ab. Fast **3.000 Menschen** starben. Drei der Attentäter hatten zuvor in **Hamburg** studiert.',
    '## Krieg in Afghanistan',
    'Anführer von al-Qaida war **Osama bin Laden**, der sich in **Afghanistan** unter dem Schutz der radikalislamischen **Taliban** aufhielt. Die USA erklärten den „**Krieg gegen den Terror**“ und griffen mit Verbündeten im Oktober 2001 Afghanistan an; die Taliban wurden gestürzt. Die NATO rief zum ersten Mal in ihrer Geschichte den **Bündnisfall** aus. Auch die **Bundeswehr** war fast 20 Jahre in Afghanistan; 59 deutsche Soldatinnen und Soldaten kamen ums Leben. Man baute Schulen, Straßen und eine Armee auf. Doch als die westlichen Truppen 2021 abzogen, übernahmen die **Taliban** in wenigen Tagen wieder die Macht. Heute dürfen Mädchen in Afghanistan nach der Grundschule nicht mehr zur Schule gehen.',
    '## Der Irakkrieg',
    '**2003** griffen die USA und Großbritannien den **Irak** an und stürzten den Diktator **Saddam Hussein**. Begründet wurde das mit angeblichen Massenvernichtungswaffen, die es nicht gab. Deutschland und Frankreich beteiligten sich nicht. Nach dem Krieg versank das Land im Chaos; aus Terrorgruppen entstand später der „**Islamische Staat**“ (IS), der ab 2014 große Gebiete in Irak und Syrien beherrschte, grausame Verbrechen beging – etwa einen Völkermord an den **Jesiden** – und Anschläge in Europa verübte, etwa in Paris 2015 und auf dem Berliner Breitscheidplatz 2016.',
    '## Terror von rechts',
    'Terror kommt nicht nur von Islamisten. Die rechtsextreme Terrorgruppe „**Nationalsozialistischer Untergrund**“ (**NSU**) ermordete zwischen 2000 und 2007 neun Menschen mit Einwanderungsgeschichte und eine Polizistin. Jahrelang ermittelte die Polizei falsch und verdächtigte die Familien der Opfer. 2019 ermordete ein Rechtsextremist den Politiker **Walter Lübcke**; im selben Jahr griff ein Rechtsextremist die Synagoge in **Halle** an, 2020 ermordete ein Rassist in **Hanau** neun Menschen mit Migrationsgeschichte. Der Verfassungsschutz sieht im Rechtsextremismus heute die größte Gefahr für die Demokratie.',
    '## Sicherheit und Freiheit',
    'Nach dem 11. September führten viele Staaten strengere Sicherheitsgesetze ein: Kontrollen an Flughäfen, Speicherung von Daten, Überwachung. Ständig muss abgewogen werden: Wie viel **Sicherheit** brauchen wir – und wie viel **Freiheit** und **Privatsphäre** dürfen dafür eingeschränkt werden?'
  ],
  einfach:[
    'Am **11. September 2001** steuerten Terroristen Flugzeuge in Gebäude in den USA. Fast **3.000** Menschen starben.',
    'Die Täter gehörten zu **al-Qaida**.',
    'Danach gab es **Krieg in Afghanistan**. Auch die **Bundeswehr** war dort. 2021 kamen die **Taliban** zurück an die Macht.',
    '**2003** griffen die USA den **Irak** an.',
    'Später verübte der „**Islamische Staat**“ Anschläge, auch in Europa.',
    'Es gibt auch **rechtsextremen Terror** in Deutschland, zum Beispiel den **NSU**.',
    'Man muss abwägen zwischen **Sicherheit** und **Freiheit**.'
  ],
  vertiefung:[
    {titel:'Der NSU und das Versagen der Behörden', text:[
      'Die Mitglieder des NSU lebten jahrelang unentdeckt im Untergrund. Bei den Morden an Kleinunternehmern verdächtigte die Polizei immer wieder die Familien der Opfer und sprach abwertend von „Döner-Morden“ – rassistische Vorurteile verhinderten, dass man in Richtung Rechtsextremismus ermittelte.',
      'Erst 2011 flog die Gruppe auf. Mehrere Untersuchungsausschüsse – auch im Landtag von Baden-Württemberg – haben die Fehler aufgearbeitet. Die Hinterbliebenen fordern bis heute vollständige Aufklärung.'
    ]}
  ],
  region:{titel:'Terror im Südwesten', text:'Am **25. April 2007** erschossen NSU-Terroristen auf der Theresienwiese in **Heilbronn** die junge Polizistin **Michèle Kiesewetter** aus Thüringen; ihr Kollege überlebte schwer verletzt. Es war die letzte Mordtat des NSU. Der Landtag von Baden-Württemberg setzte zwei **Untersuchungsausschüsse** ein. In Heilbronn erinnert heute ein Gedenkstein an sie. Auch Islamisten planten Anschläge im Südwesten; 2007 nahm die Polizei im Sauerland eine Terrorzelle fest, deren Mitglieder teils aus Baden-Württemberg stammten (Ulm/Neu-Ulm).'},
  wusstest:[
    'Am Ort des World Trade Centers steht heute das **9/11 Memorial** mit den Namen aller Opfer und das neue **One World Trade Center**.',
    'Wegen der Anschläge dürfen Flüssigkeiten im Handgepäck nur in kleinen Mengen mitgenommen werden – eine Regel, die seit 2006 gilt.',
    'Osama bin Laden wurde 2011 in Pakistan von einer US-Spezialeinheit getötet.'
  ],
  quelle:{
    titel:'Der Bundeswehreinsatz in Afghanistan in Zahlen',
    bild:'afghanistan_bundeswehr',
    einleitung:'Dauer: Dezember 2001 bis Juni 2021 · eingesetzte deutsche Soldatinnen und Soldaten insgesamt: über 90.000 (mehrere Einsätze pro Person möglich) · Gefallene und Verstorbene: 59 · Kosten für Deutschland: über 17 Milliarden Euro (Schätzung) · Ergebnis: Machtübernahme der Taliban im August 2021, Evakuierung von Ortskräften aus Kabul.',
    fragen:['Was sagen die Zahlen über den Einsatz aus?', 'Welche Ziele hatte der Einsatz (Kampf gegen Terror, Aufbau, Schulen, Frauenrechte)?', 'Warum übernahmen die Taliban trotzdem 2021 wieder die Macht?', 'War der Einsatz ein Erfolg oder ein Misserfolg? Begründe differenziert.'],
    hilfe:'Sehr langer, teurer Einsatz mit Toten auf deutscher Seite – und viel mehr afghanischen Opfern. Ziele: al-Qaida bekämpfen, Sicherheit, staatliche Strukturen, Schulen, Frauenrechte. Gründe für das Scheitern: korrupte Regierung, schwache Armee, Unterstützung der Taliban auf dem Land und aus Pakistan, fehlende Strategie, Abzugsvereinbarung der USA. Differenziert: Terrornetz al-Qaida geschwächt, Millionen Mädchen gingen 20 Jahre lang zur Schule; aber Staatsaufbau gescheitert.'
  },
  glossar:[
    ['Terrorismus','Gewalt gegen Menschen, um Angst zu verbreiten und politische Ziele durchzusetzen.'],
    ['al-Qaida','Islamistische Terrororganisation, verantwortlich für den 11. September.'],
    ['Taliban','Radikalislamische Bewegung, die Afghanistan beherrscht.'],
    ['NSU','Rechtsextreme Terrorgruppe, die 2000–2007 zehn Menschen ermordete.'],
    ['Bündnisfall','Ein Angriff auf ein NATO-Mitglied gilt als Angriff auf alle.']
  ],
  merksatz:'Am 11. September 2001 ermordeten Terroristen von al-Qaida in den USA fast 3.000 Menschen. Daraufhin griffen die USA und Verbündete Afghanistan an; die Bundeswehr war fast 20 Jahre dort, doch 2021 übernahmen die Taliban wieder die Macht. Der Irakkrieg 2003 trug zum Entstehen des „Islamischen Staats“ bei, der auch in Europa Anschläge verübte. In Deutschland verübten Rechtsextremisten Morde, etwa der NSU (u. a. in Heilbronn 2007), in Halle und Hanau. Staaten müssen Sicherheit und Freiheit abwägen.',
  quiz:[
    {f:'Welche Organisation verübte die Anschläge vom 11. September?', a:['IS','al-Qaida','NSU','RAF'], r:1, e:''},
    {f:'Wie lange war die Bundeswehr in Afghanistan?', a:['2 Jahre','fast 20 Jahre','50 Jahre','gar nicht'], r:1, e:''},
    {f:'Wer übernahm 2021 wieder die Macht in Afghanistan?', a:['die Taliban','die NATO','die UNO','die USA'], r:0, e:''},
    {f:'Was war der NSU?', a:['eine Partei','eine rechtsextreme Terrorgruppe','ein Geheimdienst','eine Hilfsorganisation'], r:1, e:''},
    {f:'Wo wurde 2007 die Polizistin Michèle Kiesewetter ermordet?', a:['Stuttgart','Heilbronn','Ulm','Freiburg'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Beginn der NSU-Mordserie', j:2000.7, jt:'2000'},
    {t:'Anschläge vom 11. September', j:2001.7, jt:'2001'},
    {t:'Irakkrieg', j:2003.2, jt:'2003'},
    {t:'Mord an Michèle Kiesewetter in Heilbronn', j:2007.31, jt:'2007'},
    {t:'Anschlag auf den Berliner Breitscheidplatz', j:2016.97, jt:'2016'},
    {t:'Machtübernahme der Taliban', j:2021.62, jt:'2021'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Formen des Terrors', anweisung:'Welche Form des Terrors war das?', kategorien:['islamistisch','rechtsextrem'], items:[['11. September 2001',0],['NSU-Morde',1],['Anschlag Breitscheidplatz 2016',0],['Anschlag auf die Synagoge in Halle 2019',1],['Anschläge in Paris 2015',0],['Morde in Hanau 2020',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Am 11. September 2001 wurde das World Trade {Center} in New York zerstört. Anführer von al-Qaida war Osama bin {Laden}. In Afghanistan herrschten die {Taliban}. 2003 griffen die USA den {Irak} an. Die rechtsextreme Gruppe {NSU} ermordete zehn Menschen. In Heilbronn erinnert ein Gedenkstein an Michèle {Kiesewetter}.', extra:['Tower','Hussein','Kurden','Iran','RAF','Merkel']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['New York 2001','Anschlag auf das World Trade Center'],['Afghanistan 2001–2021','Einsatz der Bundeswehr'],['Irak 2003','Krieg ohne deutsche Beteiligung'],['Heilbronn 2007','letzter Mord des NSU'],['Hanau 2020','rassistischer Anschlag']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Im Irak wurden große Massenvernichtungswaffen gefunden.', false, 'Es gab sie nicht.'],
      ['Drei der Attentäter vom 11. September hatten in Hamburg studiert.', true, ''],
      ['Die Polizei ermittelte bei den NSU-Morden von Anfang an richtig.', false, 'Sie verdächtigte jahrelang die Familien.'],
      ['Deutschland beteiligte sich nicht am Irakkrieg 2003.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erstelle eine Tabelle: Anschlag – Jahr – Ort – Täter – Opfer.'],
  blatt:[
    {typ:'recherche', stufe:1, titel:'Erinnern an die Opfer', auftrag:'Recherchiere die Namen und Geschichten der Opfer des NSU oder des Anschlags in Hanau. Gestalte eine würdige Gedenkseite.', fragen:['Wer waren die Menschen?','Was erinnert heute an sie?','Was fordern die Angehörigen?'], links:[{titel:'bpb: NSU', url:'https://www.bpb.de'}, {titel:'Initiative 19. Februar Hanau', url:'https://19feb-hanau.org'}]},
    {typ:'plakat', stufe:2, titel:'Radikalisierung verhindern', auftrag:'Gestalte ein Plakat: Wie radikalisieren sich Menschen (online, in Gruppen)? Woran erkennt man es? Wo gibt es Hilfe?', kriterien:['Warnzeichen','Hilfsangebote','neutral gegenüber Religion und Herkunft'], links:[{titel:'Beratungsstelle Radikalisierung (BAMF)', url:'https://www.bamf.de'}, {titel:'konex – Kompetenzzentrum gegen Extremismus BW', url:'https://www.konex.landbw.de'}]},
    {typ:'schreiben', stufe:3, titel:'Sicherheit gegen Freiheit?', auftrag:'Schreibe eine Erörterung: „Sollte der Staat mehr überwachen dürfen, um Terror zu verhindern?“ (z. B. Videoüberwachung, Speicherung von Handydaten).', kriterien:['Argumente beider Seiten','konkrete Beispiele','Grundrechte einbezogen','eigene Position']}
  ],
  lehrer:'Sensibel: keine Pauschalisierung von Religion; Muslime als häufige Opfer islamistischen Terrors. Rechtsextremismus deutlich benennen. Regionalbezug Heilbronn, NSU-Ausschüsse Landtag BW.',
  quellen:[
    {titel:'bpb: Dossier Islamismus / Rechtsextremismus', url:'https://www.bpb.de'},
    {titel:'Landtag BW: NSU-Untersuchungsausschüsse', url:'https://www.landtag-bw.de'},
    {titel:'Bundeswehr: Afghanistan-Einsatz', url:'https://www.bundeswehr.de'},
    {titel:'9/11 Memorial & Museum', url:'https://www.911memorial.org', info:'englisch'},
    KLEX('Terroranschläge am 11. September 2001')
  ]
};

GB.themen['gw-migration'] = {
  mira:'Im Sommer 2015 kommen innerhalb weniger Monate Hunderttausende Menschen nach Deutschland, die vor Krieg in Syrien, Afghanistan und dem Irak fliehen. In Sigmaringen wird eine Kaserne zur Erstaufnahmestelle. Viele Freiwillige helfen. Seitdem wird heftig diskutiert: Wie viele Menschen kann ein Land aufnehmen – und wie gelingt Integration? Klar ist: Migration gehörte schon immer zur Geschichte.',
  bilder:['fluechtlinge_2015','lea_sigmaringen'],
  text:[
    '## Menschen in Bewegung',
    '**Migration** – das Wandern von Menschen – gibt es, seit es Menschen gibt. Du hast in diesem Geschichtsbuch viele Beispiele kennengelernt: von den ersten Menschen aus Afrika über die Völkerwanderung, Hugenotten und Waldenser, Auswanderer nach Amerika, Vertriebene nach 1945 bis zu den Gastarbeitern. Menschen verlassen ihre Heimat aus vielen Gründen: wegen **Krieg** und **Verfolgung** (Flucht), aus **Armut**, für **Arbeit** oder **Ausbildung**, wegen **Familie** – und zunehmend wegen **Klimaveränderungen**.',
    '## 2015: Der „Sommer der Migration“',
    'Der **Bürgerkrieg in Syrien** (seit 2011) und Kriege in Afghanistan und im Irak trieben Millionen Menschen in die Flucht. 2015 kamen über die Balkanroute rund **890.000** Schutzsuchende nach Deutschland. Bundeskanzlerin **Angela Merkel** sagte: „**Wir schaffen das.**“ Tausende Freiwillige halfen in Turnhallen, an Bahnhöfen, beim Deutschlernen („**Willkommenskultur**“). Gleichzeitig wuchs Kritik: Kommunen waren überlastet, es gab Streit in der EU über die Verteilung, und rechtspopulistische Parteien gewannen an Zustimmung. Seit 2016 schränkten Deutschland und die EU die Zuwanderung wieder stärker ein.',
    '## Flucht aus der Ukraine',
    'Nach dem russischen Angriff auf die **Ukraine** 2022 flohen Millionen Menschen, vor allem Frauen und Kinder, in die EU. Deutschland nahm über eine Million Geflüchtete aus der Ukraine auf. Sie erhielten sofort Schutz und durften arbeiten.',
    '## Integration',
    'Heute hat in Deutschland mehr als jede vierte Person eine **Einwanderungsgeschichte** – sie selbst oder beide Eltern sind eingewandert. Integration bedeutet: Sprache lernen, Arbeit finden, Teil der Gemeinschaft werden – und von der Gesellschaft angenommen werden. Das ist eine Aufgabe für beide Seiten. Deutschland braucht wegen des **Fachkräftemangels** auch gezielt Zuwanderung, zum Beispiel in der Pflege und im Handwerk. Diskussionen über Begrenzung, Abschiebung, Asylrecht und Integration gehören zu den wichtigsten politischen Streitfragen der Gegenwart.'
  ],
  einfach:[
    '**Migration** gab es schon immer – du kennst viele Beispiele aus der Geschichte.',
    'Menschen fliehen vor **Krieg** und **Verfolgung** oder suchen **Arbeit**.',
    '**2015** kamen rund **890.000** Geflüchtete nach Deutschland, vor allem aus **Syrien**.',
    'In **Sigmaringen** wurde eine Kaserne zur **Erstaufnahmestelle**.',
    '**2022** flohen viele Menschen aus der **Ukraine** zu uns.',
    'Mehr als jede vierte Person in Deutschland hat eine **Einwanderungsgeschichte**.',
    '**Integration** ist eine Aufgabe für alle.'
  ],
  vertiefung:[
    {titel:'Das Asylrecht – eine Lehre aus der Geschichte', text:[
      'Artikel 16a des Grundgesetzes sagt: „**Politisch Verfolgte genießen Asylrecht.**“ Die Mütter und Väter des Grundgesetzes hatten erlebt, dass während der NS-Zeit viele Verfolgte nur überlebten, weil andere Länder sie aufnahmen – und viele starben, weil Länder ihre Grenzen schlossen.',
      'Dazu kommen der Schutz nach der **Genfer Flüchtlingskonvention** (1951) und Regeln der EU. Wie diese Rechte heute umgesetzt werden sollen, ist politisch umstritten – das Recht auf Asyl selbst steht aber im Grundgesetz.'
    ]}
  ],
  region:{titel:'Erstaufnahme in Sigmaringen', text:'Im Frühjahr **2015** wurde in der früheren **Graf-Stauffenberg-Kaserne** in **Sigmaringen** eine **Landeserstaufnahmeeinrichtung (LEA)** für Geflüchtete eröffnet. In Spitzenzeiten lebten dort mehrere Tausend Menschen – fast so viele wie in manchen Stadtteilen. Viele Ehrenamtliche aus der Region halfen mit Kleiderspenden, Sprachkursen und Freizeitangeboten; es gab aber auch Konflikte und Sorgen in der Stadt. Auch in den Gemeinden des Landkreises und auf der Zollernalb wurden Geflüchtete untergebracht. Viele von ihnen leben, arbeiten oder lernen heute hier.'},
  wusstest:[
    'Weltweit waren nach Angaben des UN-Flüchtlingshilfswerks UNHCR Mitte der 2020er-Jahre über **120 Millionen** Menschen auf der Flucht – die meisten davon im eigenen Land oder in Nachbarländern.',
    'Die meisten Geflüchteten weltweit leben nicht in Europa, sondern in Ländern wie der **Türkei**, dem **Iran**, **Kolumbien** oder **Uganda**.',
    'Der **20. Juni** ist der Weltflüchtlingstag.'
  ],
  quelle:{
    titel:'Asylanträge in Deutschland',
    bild:'fluechtlinge_2015',
    einleitung:'Erstanträge auf Asyl in Deutschland (gerundet, Bundesamt für Migration und Flüchtlinge): 2010: 41.000 · 2014: 173.000 · 2015: 442.000 · 2016: 722.000 · 2019: 142.000 · 2023: 329.000 · 2024: 230.000. Hinweis: Geflüchtete aus der Ukraine stellen meist keinen Asylantrag, weil sie direkt Schutz erhalten; sie sind hier nicht enthalten. 2015 wurden viele Menschen erst 2016 als Antragsteller erfasst.',
    fragen:['Beschreibe die Entwicklung.', 'Warum ist die Zahl der Anträge 2016 höher als 2015, obwohl die meisten Menschen 2015 kamen?', 'Welche Ereignisse in der Welt spiegeln sich in den Zahlen?', 'Warum sind solche Zahlen allein nicht genug, um die Situation zu verstehen?'],
    hilfe:'Starker Anstieg 2014–2016, dann Rückgang, erneuter Anstieg 2023, 2024 wieder weniger. Viele konnten ihren Antrag wegen Überlastung der Behörden erst 2016 stellen. Kriege in Syrien, Afghanistan, Irak; später Türkei, Afghanistan (2021), andere Krisen. Zahlen sagen nichts über Schicksale, Gründe, Integration, Bleiberecht, Arbeit; man braucht Hintergründe und Einzelgeschichten.'
  },
  glossar:[
    ['Migration','Dauerhafte Wanderung von Menschen in ein anderes Gebiet oder Land.'],
    ['Flucht','Verlassen der Heimat wegen Krieg, Gewalt oder Verfolgung.'],
    ['Asyl','Schutz für politisch Verfolgte (Art. 16a GG).'],
    ['Integration','Eingliederung in die Gesellschaft – Aufgabe für Zugewanderte und Aufnehmende.'],
    ['Fachkräftemangel','Mangel an ausgebildeten Arbeitskräften.']
  ],
  merksatz:'Migration gehört seit jeher zur Geschichte. Menschen verlassen ihre Heimat wegen Krieg, Verfolgung, Armut oder für Arbeit. 2015 kamen rund 890.000 Schutzsuchende, vor allem aus Syrien, nach Deutschland; in Sigmaringen entstand eine Landeserstaufnahmeeinrichtung. 2022 flohen über eine Million Menschen aus der Ukraine nach Deutschland. Heute hat mehr als jede vierte Person in Deutschland eine Einwanderungsgeschichte; Integration und Zuwanderung sind zentrale politische Streitfragen.',
  quiz:[
    {f:'Aus welchem Land kamen 2015 besonders viele Geflüchtete?', a:['Frankreich','Syrien','Kanada','Japan'], r:1, e:''},
    {f:'Was sagte Angela Merkel 2015?', a:['„Wir sind das Volk.“','„Wir schaffen das.“','„Ich bin ein Berliner.“','„Mehr Demokratie wagen.“'], r:1, e:''},
    {f:'Wo im Landkreis wurde 2015 eine Erstaufnahmeeinrichtung eröffnet?', a:['Sigmaringen','Meßkirch','Pfullendorf','Bad Saulgau'], r:0, e:''},
    {f:'Was steht in Artikel 16a des Grundgesetzes?', a:['Recht auf Arbeit','Politisch Verfolgte genießen Asylrecht.','Wahlrecht ab 16','Schulpflicht'], r:1, e:''},
    {f:'Wie viele Menschen in Deutschland haben etwa eine Einwanderungsgeschichte?', a:['jede hundertste','jede zehnte','mehr als jede vierte','alle'], r:2, e:''}
  ],
  sortieren:{items:[
    {t:'Genfer Flüchtlingskonvention', j:1951.5, jt:'1951'},
    {t:'Anwerbeabkommen mit der Türkei', j:1961.8, jt:'1961'},
    {t:'Beginn des Bürgerkriegs in Syrien', j:2011.2, jt:'2011'},
    {t:'Eröffnung der LEA Sigmaringen', j:2015.3, jt:'2015'},
    {t:'„Wir schaffen das“', j:2015.66, jt:'Aug. 2015'},
    {t:'Flucht aus der Ukraine', j:2022.15, jt:'2022'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Gründe für Migration', anweisung:'Ist das eher Flucht oder freiwillige Migration?', kategorien:['Flucht (erzwungen)','freiwillige Migration'], items:[['Krieg in Syrien',0],['Studium im Ausland',1],['politische Verfolgung',0],['Arbeitsstelle in der Pflege',1],['Dürre zerstört die Lebensgrundlage',0],['Heirat mit Partner im Ausland',1]]},
    {typ:'zuordnen', titel:'Migration in der Geschichte', anweisung:'Ordne zu (alles aus diesem Geschichtsbuch).', paare:[['Waldenser 1699','Glaubensflüchtlinge in Württemberg'],['1849','Auswanderung badischer Revolutionäre nach Amerika'],['1945–1950','Vertriebene aus dem Osten'],['1955–1973','Anwerbung von Gastarbeitern'],['1990er','Bürgerkriegsflüchtlinge aus Bosnien']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'2015 kamen rund 890.000 {Schutzsuchende} nach Deutschland. Viele flohen vor dem Bürgerkrieg in {Syrien}. Viele Freiwillige zeigten eine {Willkommenskultur}. Das Recht auf {Asyl} steht in Artikel 16a. 2022 flohen viele Menschen aus der {Ukraine}. Deutschland braucht auch Zuwanderung wegen des {Fachkräftemangels}.', extra:['Touristen','Spanien','Leitkultur','Arbeit','Schweiz','Geburtenüberschusses']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die meisten Geflüchteten weltweit leben in Europa.', false, 'Die meisten in Nachbarländern ihrer Heimat.'],
      ['Migration ist ein neues Phänomen.', false, 'Es gibt sie seit Beginn der Menschheit.'],
      ['Geflüchtete aus der Ukraine erhielten in der EU sofort Schutz.', true, ''],
      ['Integration ist eine Aufgabe für Zugewanderte und Aufnehmende.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erstelle eine Zeitleiste „Migration in der Geschichte“ mit mindestens acht Beispielen aus diesem Geschichtsbuch.'],
  blatt:[
    {typ:'recherche', stufe:1, titel:'Migration in meiner Klasse', auftrag:'Erstellt (freiwillig und anonym!) eine Klassenkarte: Woher kommen eure Familien – auch über mehrere Generationen (z. B. Vertriebene, Gastarbeiter, Zugezogene aus anderen Bundesländern)?', fragen:['Welche Herkunftsorte gibt es?','Aus welchen Gründen zogen die Familien?','Was fällt auf?'], links:[{titel:'DOMiD – Migrationsgeschichte', url:'https://domid.org'}]},
    {typ:'steckbrief', stufe:2, titel:'Ein Mensch, der neu ankam', auftrag:'Erstelle einen Steckbrief zu einer bekannten Person mit Einwanderungsgeschichte in Deutschland (Sport, Wissenschaft, Politik, Kunst) – z. B. Cem Özdemir, Ministerpräsident von Baden-Württemberg, oder die Gründer von BioNTech, Özlem Türeci und Uğur Şahin.', vorlageTitel:'Steckbrief', felder:['Name','Familiengeschichte','Weg in Deutschland','Erfolge','Herausforderungen','Was mich beeindruckt']},
    {typ:'schreiben', stufe:3, titel:'Migration – eine Streitfrage', auftrag:'Schreibe eine Erörterung zu einer Streitfrage der Migrationspolitik (z. B. „Sollte Deutschland mehr Fachkräfte aus dem Ausland anwerben?“ oder „Wie gelingt Integration in der Schule?“). Bleibe sachlich und respektvoll.', kriterien:['Fakten mit Quellen','mehrere Perspektiven','respektvolle Sprache','eigene begründete Meinung']}
  ],
  lehrer:'Sehr sensibel: Schülerinnen und Schüler mit Fluchterfahrung schützen (Freiwilligkeit!). Kontroversitätsgebot (Beutelsbacher Konsens). Regionalbezug LEA Sigmaringen. Bogen über die gesamte Migrationsgeschichte des Buches.',
  quellen:[
    {titel:'Bundesamt für Migration und Flüchtlinge: Aktuelle Zahlen', url:'https://www.bamf.de'},
    {titel:'UNHCR: Global Trends', url:'https://www.unhcr.org/de', info:'deutsch/englisch'},
    {titel:'Statistisches Bundesamt: Bevölkerung mit Einwanderungsgeschichte', url:'https://www.destatis.de'},
    {titel:'bpb: Migration', url:'https://www.bpb.de'},
    KLEX('Flüchtling')
  ]
};
})();
