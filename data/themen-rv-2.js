/* Epoche 6: 19. Jahrhundert – Teil 2 (Wiener Kongress, Revolution 1848/49, Reichsgründung) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['rv-wien'] = {
  mira:'Nach Napoleons Niederlage tanzen in Wien die Fürsten Europas – und beraten über die neue Ordnung. Ihr Ziel: alles möglichst so wie vor der Revolution. Aber Ideen lassen sich nicht einfach zurückdrehen. Junge Menschen träumen von <b>Einheit und Freiheit</b>.',
  bilder:['wiener_kongress','hambacher_fest'],
  text:[
    '## Der Kongress tanzt',
    'Von **September 1814 bis Juni 1815** trafen sich in **Wien** Kaiser, Könige, Fürsten und Diplomaten aus ganz Europa, um nach den Napoleonischen Kriegen eine neue Ordnung zu schaffen. Den Ton gaben die Großmächte an: **Österreich, Preußen, Russland, Großbritannien** – und bald auch wieder Frankreich. Die Leitung hatte der österreichische Staatskanzler **Fürst Metternich**. Zwischen den Verhandlungen gab es so viele Bälle und Feste, dass man spottete: „**Der Kongress tanzt**.“',
    '## Restauration',
    'Die Fürsten wollten die alte Ordnung möglichst wiederherstellen (**Restauration**, lat. Wiederherstellung). Die Herrschaft der Fürsten sollte gesichert werden (**Legitimität**), und kein Staat sollte so stark werden wie Frankreich unter Napoleon (**Gleichgewicht der Mächte**). Das Heilige Römische Reich wurde aber nicht wiederhergestellt. Stattdessen entstand der **Deutsche Bund**: ein lockerer Zusammenschluss von 39 (später etwas weniger) souveränen Staaten – darunter Österreich, Preußen, Bayern, Württemberg, Baden und Hohenzollern. Ein gemeinsames Organ, der **Bundestag** in Frankfurt, war eine Versammlung von Gesandten der Fürsten, kein gewähltes Parlament.',
    '## Einheit und Freiheit',
    'Viele junge Deutsche waren enttäuscht. Sie hatten in den **Befreiungskriegen** gegen Napoleon gekämpft und gehofft auf einen gemeinsamen deutschen **Nationalstaat** (Einheit) und auf **Verfassungen**, Meinungs- und Pressefreiheit (Freiheit). Studenten gründeten **Burschenschaften**. Ihre Farben **Schwarz-Rot-Gold** gehen auf die Uniformen des Lützowschen Freikorps zurück. 1817 feierten sie auf der **Wartburg** ein Fest für Einheit und Freiheit.',
    '## Unterdrückung',
    'Metternich und die Fürsten sahen in diesen Ideen eine Gefahr. Nach dem Mord an dem Schriftsteller August von Kotzebue durch einen Studenten erließ der Deutsche Bund 1819 die **Karlsbader Beschlüsse**: **Zensur** von Zeitungen und Büchern, Überwachung der Universitäten, Verbot der Burschenschaften, Verfolgung sogenannter „Demagogen“. Viele Liberale wurden verhaftet oder flohen ins Ausland.',
    'Trotzdem wuchs die Bewegung. Im **Mai 1832** versammelten sich etwa **30.000** Menschen auf der Burgruine **Hambach** in der Pfalz – Handwerker, Bauern, Studenten, Frauen. Unter schwarz-rot-goldenen Fahnen forderten sie ein freies und einiges Deutschland. Das **Hambacher Fest** gilt als eine Geburtsstunde der deutschen Demokratie. Die Fürsten reagierten mit noch strengerer Unterdrückung.',
    '## Biedermeier',
    'Viele Bürger zogen sich in dieser Zeit ins **Private** zurück: Hausmusik, Lesen, Spaziergänge, gemütliche Wohnzimmer. Man nennt diese Lebensweise nach einer Spottfigur **Biedermeier**. Gleichzeitig begann – fast unbemerkt – die Industrialisierung.'
  ],
  einfach:[
    '**1814/15** trafen sich die Fürsten Europas in **Wien**. Sie ordneten Europa neu.',
    'Sie wollten die **alte Ordnung** zurück. Das nennt man **Restauration**.',
    'Es entstand der **Deutsche Bund**: viele einzelne Staaten, kein gemeinsamer Staat.',
    'Viele junge Menschen wollten **Einheit** (ein Deutschland) und **Freiheit** (Verfassung, Pressefreiheit).',
    'Die Fürsten verboten das. Es gab **Zensur**.',
    '**1832**: Beim **Hambacher Fest** forderten 30.000 Menschen Einheit und Freiheit. Die Farben waren **Schwarz-Rot-Gold**.'
  ],
  vertiefung:[
    {titel:'Die Göttinger Sieben', text:[
      '1837 hob der König von Hannover die Verfassung seines Landes auf. Sieben Professoren der Universität **Göttingen** protestierten öffentlich – darunter die Brüder **Jacob und Wilhelm Grimm**, die Märchensammler. Alle sieben wurden entlassen, drei mussten das Land verlassen.',
      'Ihr Mut machte sie in ganz Deutschland berühmt. Sie zeigten: Auch einzelne Menschen können gegen Unrecht aufstehen – auch wenn es etwas kostet.'
    ]}
  ],
  region:{titel:'Der Südwesten als Vorreiter', text:'**Baden** und **Württemberg** hatten schon 1818/19 **Verfassungen** mit gewählten Landtagen bekommen – früher als die meisten Staaten. Im **badischen Landtag** in Karlsruhe stritten liberale Abgeordnete wie **Carl von Rotteck** und **Carl Theodor Welcker** aus Freiburg für Pressefreiheit und Bürgerrechte. 1831 setzten sie in Baden ein liberales Pressegesetz durch, das der Deutsche Bund jedoch bald wieder aufheben ließ. Der Südwesten galt als Hochburg der Liberalen.'},
  wusstest:[
    'Metternich nannte Italien 1847 spöttisch nur einen „**geographischen Begriff**“ – kein Staat. Für Deutschland dachte er ähnlich.',
    'Auf dem Wartburgfest 1817 verbrannten Studenten Bücher, die sie für reaktionär hielten. Das ist ein dunkler Aspekt dieser Bewegung.',
    'Die Farben **Schwarz-Rot-Gold** sind seit 1949 die Farben der Bundesrepublik – das Hambacher Schloss ist heute ein Erinnerungsort.'
  ],
  quelle:{
    titel:'Das Hambacher Fest 1832',
    bild:'hambacher_fest',
    einleitung:'Ein zeitgenössischer Druck zeigt den Zug der Teilnehmer zur Burgruine Hambach am 27. Mai 1832.',
    fragen:['Beschreibe, wen du auf dem Bild erkennst (Männer, Frauen, Kleidung, Fahnen).', 'Wohin zieht der Zug? Warum wurde wohl eine Burgruine als Ort gewählt?', 'Was forderten die Teilnehmer?', 'Warum waren die Fürsten über das Fest beunruhigt?'],
    hilfe:'Viele Menschen aus verschiedenen Schichten, Männer und Frauen, schwarz-rot-goldene Fahnen, festliche Kleidung. Zug zur Burgruine auf dem Berg: Symbol vergangener Größe und Gemeinschaft, weithin sichtbar, Gegenbild zu den Schlössern der Fürsten. Forderungen: Einheit, Freiheit, Volkssouveränität, Pressefreiheit, ein vereintes Europa freier Völker. Fürsten fürchteten Revolution und Machtverlust.'
  },
  glossar:[
    ['Restauration','Wiederherstellung der alten Ordnung nach 1815.'],
    ['Deutscher Bund','Lockerer Zusammenschluss deutscher Staaten 1815–1866.'],
    ['Liberalismus','Bewegung für Freiheit des Einzelnen, Verfassung und Bürgerrechte.'],
    ['Nationalismus','Streben nach einem eigenen Staat für die eigene Nation (später oft übersteigert).'],
    ['Zensur','Staatliche Kontrolle und Unterdrückung von Zeitungen, Büchern und Meinungen.']
  ],
  merksatz:'Auf dem Wiener Kongress 1814/15 ordneten die Fürsten Europa unter Metternich neu und wollten die alte Ordnung wiederherstellen (Restauration). Statt eines Nationalstaates entstand der Deutsche Bund. Liberale und nationale Bewegungen forderten Einheit und Freiheit, wurden aber durch die Karlsbader Beschlüsse 1819 unterdrückt. Beim Hambacher Fest 1832 demonstrierten 30.000 Menschen unter Schwarz-Rot-Gold.',
  quiz:[
    {f:'Wer leitete den Wiener Kongress?', a:['Napoleon','Metternich','Bismarck','Hecker'], r:1, e:''},
    {f:'Was bedeutet Restauration?', a:['Neuanfang','Wiederherstellung der alten Ordnung','Revolution','Gasthaus'], r:1, e:''},
    {f:'Was war der Deutsche Bund?', a:['ein Nationalstaat mit Kaiser','ein lockerer Bund souveräner Staaten','eine Partei','ein Studentenverein'], r:1, e:''},
    {f:'Was regelten die Karlsbader Beschlüsse?', a:['Pressefreiheit','Zensur und Überwachung','Wahlen','Zollfreiheit'], r:1, e:''},
    {f:'Welche Farben trugen die Teilnehmer des Hambacher Festes?', a:['Schwarz-Weiß-Rot','Schwarz-Rot-Gold','Blau-Weiß-Rot','Gelb-Rot'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Wiener Kongress beginnt', j:1814, jt:'1814'},
    {t:'Gründung des Deutschen Bundes', j:1815, jt:'1815'},
    {t:'Wartburgfest', j:1817, jt:'1817'},
    {t:'Badische Verfassung', j:1818, jt:'1818'},
    {t:'Karlsbader Beschlüsse', j:1819, jt:'1819'},
    {t:'Hambacher Fest', j:1832, jt:'1832'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Restauration oder Bewegung?', anweisung:'Wer wollte das?', kategorien:['Fürsten / Restauration','Liberale und Nationale'], items:[['Zensur der Presse',0],['ein einiges Deutschland',1],['Verfassung für alle Staaten',1],['Herrschaft der alten Fürstenhäuser sichern',0],['Verbot der Burschenschaften',0],['Pressefreiheit',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'1815 entstand der Deutsche {Bund}. Sein Gremium tagte in {Frankfurt}. Studenten gründeten {Burschenschaften}. 1819 brachten die Karlsbader Beschlüsse die {Zensur}. 1832 fand das {Hambacher} Fest statt. Die Zeit des Rückzugs ins Private nennt man {Biedermeier}.', extra:['Reich','Berlin','Wartburger','Barock']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Metternich','österreichischer Staatskanzler'],['Brüder Grimm','zwei der Göttinger Sieben'],['Carl von Rotteck','liberaler Abgeordneter aus Freiburg'],['Hambach','Burgruine in der Pfalz'],['Wartburg','Studentenfest 1817']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Der Wiener Kongress stellte das Heilige Römische Reich wieder her.', false, 'Es entstand der Deutsche Bund.'],
      ['Der Bundestag des Deutschen Bundes war ein vom Volk gewähltes Parlament.', false, 'Er bestand aus Gesandten der Fürsten.'],
      ['Baden hatte früher als viele andere Staaten eine Verfassung.', true, '1818.'],
      ['Schwarz-Rot-Gold sind heute die Farben der Bundesrepublik.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erkläre die Begriffe „Einheit“ und „Freiheit“ in je zwei Sätzen.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Eine Fahne für Hambach', auftrag:'Gestalte eine Fahne oder ein Transparent für das Hambacher Fest mit einer Forderung. Erkläre, warum die Fürsten dagegen waren.', kriterien:['Schwarz-Rot-Gold','Forderung (Einheit, Freiheit, Pressefreiheit)','Erklärung']},
    {typ:'schreiben', stufe:2, titel:'Zensiert!', auftrag:'Schreibe einen kurzen Zeitungsartikel (1820), in dem ein Journalist Pressefreiheit fordert. Markiere dann mit einem Rotstift, was der Zensor streichen würde, und erkläre warum.', kriterien:['Zeitungsartikel mit Überschrift','Forderung begründet','Zensur-Streichungen begründet']},
    {typ:'recherche', stufe:3, titel:'Schwarz-Rot-Gold', auftrag:'Recherchiere die Geschichte der Farben Schwarz-Rot-Gold von 1813 bis heute. Wann waren sie verboten, wann offizielle Farben? Gestalte eine Zeitleiste.', fragen:['Ursprung (Lützower Freikorps, Burschenschaften)','1832, 1848, 1919, 1933, 1949, 1990','Was bedeuten die Farben heute?'], links:[{titel:'Hambacher Schloss', url:'https://www.hambacher-schloss.de'}, {titel:'bpb', url:'https://www.bpb.de'}, KLEX('Flagge Deutschlands')]}
  ],
  lehrer:'Leitbegriffe Einheit und Freiheit für das gesamte Jahrhundert einführen. Regionalbezug badische Liberale (Rotteck/Welcker).',
  quellen:[
    {titel:'Wolfram Siemann: Metternich. München: C. H. Beck (Wissen)'},
    {titel:'Hambacher Schloss – Stiftung', url:'https://www.hambacher-schloss.de'},
    PW('Wiener Kongress'),
    KLEX('Wiener Kongress')
  ]
};

GB.themen['rv-1848'] = {
  mira:'1848 brennt Europa – diesmal nicht im Krieg, sondern vor Begeisterung. Und der Südwesten ist mittendrin: In Baden ziehen Friedrich Hecker und seine Freischärler los, um eine Republik auszurufen. In Frankfurt tagt das erste frei gewählte deutsche Parlament. Am Ende sitzen Revolutionäre in der Festung Rastatt – oder fliehen nach Amerika.',
  miraStimmung:'staunt',
  bilder:['paulskirche','hecker'],
  text:[
    '## Der Funke springt über',
    'Im **Februar 1848** stürzten Pariser Bürger und Arbeiter ihren König; Frankreich wurde wieder Republik. Die Nachricht verbreitete sich schnell. In den deutschen Staaten herrschte ohnehin Unzufriedenheit: Missernten und Hunger (1846/47), Arbeitslosigkeit, Zensur und fehlende Mitbestimmung. Schon am **27. Februar 1848** forderte eine Volksversammlung in **Mannheim** Pressefreiheit, Schwurgerichte, Volksbewaffnung und ein deutsches Parlament. Diese „**Märzforderungen**“ wurden überall erhoben.',
    'In vielen Staaten gaben die Fürsten erschrocken nach und setzten liberale Minister ein („**Märzminister**“). In **Berlin** und **Wien** kam es zu Straßenkämpfen mit Hunderten Toten; der preußische König verneigte sich vor den gefallenen Revolutionären. Metternich floh aus Wien nach England.',
    '## Das Paulskirchenparlament',
    'Zum ersten Mal wählten die Männer in ganz Deutschland eine **Nationalversammlung**. Am **18. Mai 1848** trat sie in der **Paulskirche** in **Frankfurt** zusammen. Die meisten der rund 585 Abgeordneten waren Juristen, Professoren und Beamte. Sie berieten eine **Verfassung** für ganz Deutschland. Im Dezember 1848 verabschiedeten sie die **Grundrechte des deutschen Volkes**: Gleichheit vor dem Gesetz, Abschaffung der Standesvorrechte, Meinungs-, Presse-, Religions- und Versammlungsfreiheit, Unverletzlichkeit der Wohnung, Abschaffung der Todesstrafe.',
    'Schwierig war die Frage: **Wer gehört zu Deutschland?** Mit Österreich und seinen vielen nichtdeutschen Völkern (**großdeutsche Lösung**) oder ohne Österreich, unter Preußens Führung (**kleindeutsche Lösung**)? Am Ende setzte sich die kleindeutsche Lösung durch. Im **März 1849** war die **Reichsverfassung** fertig: Deutschland sollte eine **konstitutionelle Monarchie** mit einem erblichen Kaiser und einem gewählten Reichstag werden. Die Abgeordneten wählten den preußischen König **Friedrich Wilhelm IV.** zum Kaiser.',
    '## Das Scheitern',
    'Doch der König **lehnte ab**. Er wollte keine Krone „aus der Gosse“, die ihm ein Parlament anbot, sondern nur eine, die ihm die Fürsten von Gottes Gnaden übertrugen. Die großen Staaten Preußen und Österreich erkannten die Verfassung nicht an. Inzwischen hatten die Fürsten wieder Kraft gesammelt und ihre Truppen gestärkt. Das Parlament löste sich auf; ein Rest zog nach **Stuttgart** (**Rumpfparlament**) und wurde dort im Juni 1849 von württembergischen Soldaten auseinandergetrieben.',
    '## Die Revolution in Baden',
    'Nirgendwo war die Revolution so radikal wie in **Baden**. Die Rechtsanwälte **Friedrich Hecker** und **Gustav Struve** wollten keine Monarchie, sondern eine **Republik**. Im **April 1848** zog Hecker mit einigen Tausend Freischärlern vom Bodensee (**Konstanz**) los (**Heckerzug**). Bei **Kandern** im Schwarzwald wurden sie am 20. April von Bundestruppen geschlagen. Hecker floh in die Schweiz und später in die USA.',
    'Im **Mai 1849** erhoben sich in Baden sogar die Soldaten. Der Großherzog floh, und eine **Revolutionsregierung** übernahm das Land. Preußische Truppen unter dem späteren Kaiser Wilhelm I. schlugen den Aufstand nieder. Die letzten Revolutionäre ergaben sich am **23. Juli 1849** in der Festung **Rastatt**. Viele wurden zum Tode verurteilt und erschossen, Tausende kamen ins Gefängnis. Rund **80.000** Menschen wanderten aus Baden aus, viele nach Amerika.',
    '## Was blieb?',
    'Die Revolution war gescheitert – aber nicht umsonst. Die **Grundrechte** der Paulskirche wurden Vorbild für die **Weimarer Verfassung** 1919 und das **Grundgesetz** 1949. Schwarz-Rot-Gold blieb Symbol der Demokratie. Und die Forderung nach einem einigen Deutschland erfüllte sich 1871 – allerdings anders, als die Revolutionäre es gewollt hatten.'
  ],
  einfach:[
    '**1848** gab es in vielen Ländern Europas Revolutionen.',
    'Die Menschen forderten **Pressefreiheit**, ein **Parlament** und ein **einiges Deutschland**.',
    'In der **Paulskirche** in **Frankfurt** tagte das erste gewählte deutsche Parlament.',
    'Es beschloss **Grundrechte** und eine **Verfassung**.',
    'Der preußische König sollte Kaiser werden. Er **lehnte ab**.',
    'In **Baden** kämpften **Hecker** und andere für eine **Republik**.',
    '**1849** wurden sie in der Festung **Rastatt** besiegt. Viele flohen nach **Amerika**.',
    'Die Grundrechte von 1848 sind ein Vorbild für unser **Grundgesetz**.'
  ],
  vertiefung:[
    {titel:'Frauen 1848', text:[
      'Frauen durften nicht wählen und nicht ins Parlament. Trotzdem beteiligten sie sich: Sie nähten Fahnen, sammelten Geld, schrieben Zeitungsartikel und kämpften manchmal sogar mit.',
      '**Amalie Struve** und **Emma Herwegh** ritten mit den badischen Freischaren. **Louise Otto-Peters** gründete 1849 eine „Frauen-Zeitung“ mit dem Motto: „Dem Reich der Freiheit werb’ ich Bürgerinnen.“ Sie gilt als Gründerin der deutschen Frauenbewegung.'
    ]}
  ],
  region:{titel:'Revolution vor der Haustür', text:'**Mannheim** (Märzforderungen), **Konstanz** (Start des Heckerzugs), **Kandern** (Gefecht 1848), **Offenburg** (Volksversammlungen), **Karlsruhe** (Revolutionsregierung 1849), **Rastatt** (Festung, Kapitulation 1849), **Stuttgart** (Rumpfparlament). In der Festung Rastatt erinnert heute die **Erinnerungsstätte für die Freiheitsbewegungen in der deutschen Geschichte** an 1848/49. Auch in Sigmaringen gab es 1848 Unruhen; der Fürst von Hohenzollern-Sigmaringen trat 1849 seine Herrschaft an Preußen ab.'},
  wusstest:[
    'Das „**Heckerlied**“ („Er hängt an keinem Baume, er hängt an keinem Strick …“) war damals ein Gassenhauer.',
    'Hecker kämpfte später als Offizier im amerikanischen Bürgerkrieg auf der Seite der Nordstaaten gegen die Sklaverei.',
    'Viele Auswanderer von 1849 („**Forty-Eighters**“) wurden in den USA bekannte Politiker, Journalisten und Unternehmer.'
  ],
  quelle:{
    titel:'Grundrechte des deutschen Volkes (1848)',
    bild:'paulskirche',
    text:'§ 137: Vor dem Gesetze gilt kein Unterschied der Stände. Der Adel als Stand ist aufgehoben. Alle Standesvorrechte sind abgeschafft. Die Deutschen sind vor dem Gesetze gleich. … § 143: Jeder Deutsche hat das Recht, durch Wort, Schrift, Druck und bildliche Darstellung seine Meinung frei zu äußern. … § 144: Jeder Deutsche hat volle Glaubens- und Gewissensfreiheit. … § 161: Die Deutschen haben das Recht, sich friedlich und ohne Waffen zu versammeln.',
    herkunft:'Verfassung des Deutschen Reiches (Paulskirchenverfassung), 28. März 1849, Abschnitt VI (Grundrechte); gekürzt, Rechtschreibung modernisiert. Gemeinfrei.',
    fragen:['Welche Rechte werden hier garantiert?', 'Gegen welche alte Ordnung richtet sich § 137?', 'Suche die entsprechenden Artikel im Grundgesetz (Art. 3, 4, 5, 8).', 'Warum ist es wichtig, dass Grundrechte in einer Verfassung stehen?'],
    hilfe:'Gleichheit vor dem Gesetz, Meinungsfreiheit, Glaubensfreiheit, Versammlungsfreiheit. § 137 richtet sich gegen die Ständegesellschaft und Adelsprivilegien. GG Art. 3 (Gleichheit), Art. 4 (Glaubensfreiheit), Art. 5 (Meinungsfreiheit), Art. 8 (Versammlungsfreiheit). In der Verfassung sind sie geschützt und einklagbar, der Staat ist an sie gebunden; nicht vom Willen eines Herrschers abhängig.'
  },
  glossar:[
    ['Märzforderungen','Forderungen der Revolution 1848: Pressefreiheit, Parlament, Volksbewaffnung u. a.'],
    ['Paulskirche','Kirche in Frankfurt, Tagungsort der Nationalversammlung 1848/49.'],
    ['kleindeutsche Lösung','Deutscher Nationalstaat ohne Österreich unter Führung Preußens.'],
    ['Freischärler','Freiwillige Kämpfer, die keiner regulären Armee angehören.'],
    ['Grundrechte','Grundlegende Rechte jedes Menschen gegenüber dem Staat.']
  ],
  merksatz:'1848 forderten Menschen in ganz Deutschland Einheit und Freiheit. Die gewählte Nationalversammlung in der Frankfurter Paulskirche beschloss Grundrechte und eine Verfassung; der preußische König lehnte die Kaiserkrone aber 1849 ab. In Baden kämpften Hecker, Struve und andere für eine Republik; die Revolution endete im Juli 1849 mit der Kapitulation der Festung Rastatt. Die Grundrechte von 1848 wurden Vorbild für das Grundgesetz.',
  quiz:[
    {f:'Wo tagte die Nationalversammlung 1848?', a:['im Berliner Schloss','in der Paulskirche in Frankfurt','im Reichstag','in Rastatt'], r:1, e:''},
    {f:'Was wollte Friedrich Hecker?', a:['eine absolute Monarchie','eine Republik','die Rückkehr Napoleons','ein Großherzogtum'], r:1, e:''},
    {f:'Warum scheiterte die Verfassung von 1849 vor allem?', a:['Weil das Volk dagegen war','Weil der preußische König die Krone ablehnte','Weil Napoleon angriff','Weil es zu wenig Abgeordnete gab'], r:1, e:''},
    {f:'Wo endete die Revolution in Baden 1849?', a:['in Konstanz','in der Festung Rastatt','in Mannheim','in Kandern'], r:1, e:''},
    {f:'Was ist die kleindeutsche Lösung?', a:['Deutschland mit Österreich','Deutschland ohne Österreich unter Preußen','nur Baden und Württemberg','gar kein Nationalstaat'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Mannheimer Volksversammlung', j:1848.1, jt:'27. Feb. 1848'},
    {t:'Heckerzug, Gefecht bei Kandern', j:1848.3, jt:'April 1848'},
    {t:'Nationalversammlung tritt zusammen', j:1848.4, jt:'18. Mai 1848'},
    {t:'Reichsverfassung verabschiedet', j:1849.2, jt:'März 1849'},
    {t:'Rumpfparlament in Stuttgart aufgelöst', j:1849.45, jt:'Juni 1849'},
    {t:'Kapitulation der Festung Rastatt', j:1849.55, jt:'23. Juli 1849'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Orte der Revolution im Südwesten', anweisung:'Ordne zu.', paare:[['Mannheim','Märzforderungen'],['Konstanz','Start des Heckerzugs'],['Kandern','Niederlage der Freischärler 1848'],['Stuttgart','Ende des Rumpfparlaments'],['Rastatt','Kapitulation der Revolutionäre 1849'],['Frankfurt','Paulskirche']]},
    {typ:'kategorien', titel:'Liberale oder Demokraten?', anweisung:'Wer wollte was? (vereinfacht)', kategorien:['Liberale (Mehrheit der Paulskirche)','Radikale Demokraten (Hecker, Struve)'], items:[['konstitutionelle Monarchie mit Kaiser',0],['Republik ohne Fürsten',1],['Reformen gemeinsam mit den Fürsten',0],['bewaffneter Aufstand',1],['Wahlrecht für alle Männer, Volksherrschaft',1],['Verfassung mit erblichem Kaiser',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Nationalversammlung tagte in der {Paulskirche}. Sie beschloss die {Grundrechte} des deutschen Volkes. Der preußische König {lehnte} die Kaiserkrone ab. In Baden kämpfte {Hecker} für eine Republik. Die Revolution endete in der Festung {Rastatt}. Viele Revolutionäre wanderten nach {Amerika} aus.', extra:['Wartburg','Gebote','nahm','Metternich','Russland']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['1848 durften Männer und Frauen die Nationalversammlung wählen.', false, 'Nur Männer.'],
      ['Die Paulskirchenverfassung sah die Abschaffung der Todesstrafe vor.', true, ''],
      ['Preußische Truppen schlugen den badischen Aufstand 1849 nieder.', true, ''],
      ['Die Revolution hatte keinerlei Folgen.', false, 'Grundrechte wurden Vorbild für Weimar und das Grundgesetz.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Vergleiche in einer Tabelle drei Grundrechte von 1848 mit dem Grundgesetz.'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Friedrich Hecker', auftrag:'Erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Friedrich Hecker', felder:['Lebensdaten','Beruf','Ziele','Heckerzug 1848','Leben in Amerika','Warum er bis heute bekannt ist'], links:[KLEX('Friedrich Hecker'), {titel:'LEO-BW', url:'https://www.leo-bw.de'}]},
    {typ:'plakat', stufe:2, titel:'Wahlplakat 1848', auftrag:'Gestalte ein Plakat, mit dem ein Kandidat für die Nationalversammlung wirbt. Er kann liberal oder radikal-demokratisch sein. Nenne seine Ziele.', kriterien:['klare Position (Monarchie oder Republik)','mind. drei Forderungen','Schwarz-Rot-Gold','passende Sprache']},
    {typ:'recherche', stufe:3, titel:'Erinnerungsorte 1848/49 in Baden', auftrag:'Recherchiere die Erinnerungsstätte in Rastatt oder einen anderen Erinnerungsort an 1848/49 im Südwesten. Plane einen Besuch oder erstelle eine digitale Präsentation.', fragen:['Was wird dort gezeigt?','Welche Personen und Orte?','Warum ist die Erinnerung an 1848 heute wichtig?'], links:[{titel:'Erinnerungsstätte für die Freiheitsbewegungen (Bundesarchiv)', url:'https://www.bundesarchiv.de'}, {titel:'Haus der Geschichte BW', url:'https://www.hdgbw.de'}, PW('Revolution 1848')]}
  ],
  lehrer:'Herausragender Regionalbezug Baden. Vergleich Grundrechte 1848 – Grundgesetz als Methodenschwerpunkt. Exkursion Rastatt möglich.',
  quellen:[
    {titel:'Verfassung des Deutschen Reiches vom 28. März 1849 (documentArchiv.de)', url:'http://www.documentarchiv.de'},
    {titel:'Wolfram Siemann: Die deutsche Revolution von 1848/49. Frankfurt: Suhrkamp'},
    {titel:'Landeszentrale für politische Bildung BW: Revolution 1848/49', url:'https://www.lpb-bw.de'},
    PW('Revolution 1848'),
    KLEX('Deutsche Revolution 1848/1849')
  ]
};

GB.themen['rv-reich'] = {
  mira:'Was 1848 die Bürger mit einem Parlament nicht geschafft haben, setzt 1871 ein preußischer Ministerpräsident mit drei Kriegen durch: ein deutscher Nationalstaat. Er wird ausgerufen – ausgerechnet im Spiegelsaal von Versailles. <b>Otto von Bismarck</b> nannte das Politik mit „Eisen und Blut“.',
  bilder:['kaiserproklamation','bismarck'],
  text:[
    '## Preußen wird stärker',
    'Nach 1849 bestand der Deutsche Bund weiter. **Preußen** wurde wirtschaftlich immer stärker: Es hatte Kohle, Eisen und viele Fabriken, und es führte den **Deutschen Zollverein** (ab 1834) an, in dem Waren ohne Zölle gehandelt wurden – Österreich war nicht dabei. 1862 ernannte der preußische König **Wilhelm I.** den Adligen **Otto von Bismarck** zum Ministerpräsidenten. Bismarck sagte vor dem Parlament: Die großen Fragen der Zeit würden nicht durch Reden und Mehrheitsbeschlüsse entschieden – „das ist der große Fehler von 1848 und 1849 gewesen –, sondern durch **Eisen und Blut**“.',
    '## Drei Kriege',
    '**1864** kämpften Preußen und Österreich gemeinsam gegen **Dänemark** um Schleswig und Holstein. **1866** kam es zum Krieg zwischen **Preußen und Österreich** um die Vorherrschaft in Deutschland. **Württemberg**, **Baden** und **Bayern** standen auf Österreichs Seite. Preußen siegte bei **Königgrätz**. Der Deutsche Bund wurde aufgelöst, Österreich schied aus Deutschland aus. Norddeutschland wurde im **Norddeutschen Bund** unter Preußens Führung vereint. Die süddeutschen Staaten blieben selbstständig, mussten aber geheime **Schutz- und Trutzbündnisse** mit Preußen schließen.',
    '**1870** stritten Preußen und Frankreich um die Thronfolge in Spanien – ein Kandidat stammte übrigens aus dem Haus **Hohenzollern-Sigmaringen**. Bismarck verschärfte eine Nachricht (die „**Emser Depesche**“) so, dass Frankreich sich beleidigt fühlte und den Krieg erklärte. Nun kämpften auch die süddeutschen Staaten an der Seite Preußens. Bei **Sedan** wurde die französische Armee geschlagen, Kaiser Napoleon III. geriet in Gefangenschaft. Deutsche Truppen belagerten **Paris**.',
    '## Die Kaiserproklamation',
    'Noch während des Krieges, am **18. Januar 1871**, wurde im **Spiegelsaal von Versailles** – dem Schloss Ludwigs XIV. – der preußische König Wilhelm I. zum **Deutschen Kaiser** ausgerufen. Anwesend waren Fürsten, Generäle und Offiziere – aber keine gewählten Volksvertreter. Das Deutsche Reich war eine Gründung „**von oben**“: Die Fürsten schlossen sich zusammen, nicht das Volk. Frankreich musste **Elsass und Lothringen** abtreten und hohe Entschädigungen zahlen. Diese Demütigung belastete das Verhältnis beider Länder für Jahrzehnte.',
    '## Das neue Reich',
    'Das **Deutsche Kaiserreich** war ein **Bundesstaat** aus 25 Staaten – darunter das Königreich Württemberg und das Großherzogtum Baden, die ihre Könige und Großherzöge behielten. Hohenzollern gehörte als Teil Preußens dazu. An der Spitze standen der **Kaiser** (zugleich König von Preußen) und der von ihm ernannte **Reichskanzler** – zuerst Bismarck. Der **Reichstag** wurde von allen Männern über 25 Jahren gewählt; er beschloss Gesetze und den Haushalt, konnte den Kanzler aber nicht absetzen. Die **Einheit** war erreicht, die **Freiheit** nur teilweise.'
  ],
  einfach:[
    '**Preußen** wurde im 19. Jahrhundert immer stärker.',
    '**Bismarck** wollte Deutschland mit **Kriegen** einigen („Eisen und Blut“).',
    '**1864** Krieg gegen Dänemark, **1866** gegen Österreich, **1870/71** gegen Frankreich.',
    'Am **18. Januar 1871** wurde im Schloss **Versailles** der preußische König **Wilhelm I.** zum **Deutschen Kaiser** ausgerufen.',
    'Das Reich entstand **von oben**: Die Fürsten bestimmten, nicht das Volk.',
    'Frankreich musste **Elsass-Lothringen** abgeben.',
    'Es gab einen **Reichstag**, aber der Kaiser und der Kanzler hatten die meiste Macht.'
  ],
  vertiefung:[
    {titel:'Die Emser Depesche', text:[
      'Im Juli 1870 forderte der französische Botschafter in Bad Ems vom preußischen König eine Garantie, dass nie wieder ein Hohenzoller für den spanischen Thron kandidieren werde. Der König lehnte höflich ab und ließ Bismarck telegrafieren.',
      'Bismarck **kürzte** das Telegramm so, dass es klang, als habe der König den Botschafter schroff abgewiesen, und gab es an die Presse. In Frankreich war die Empörung groß – wie von Bismarck beabsichtigt. Ein Beispiel dafür, wie man mit gezielt veränderten Nachrichten Politik macht.'
    ]}
  ],
  region:{titel:'Der Südwesten 1866 und 1871', text:'1866 kämpften **württembergische** und **badische** Truppen gegen Preußen und verloren (z. B. bei Tauberbischofsheim). Nur vier Jahre später zogen sie mit Preußen gegen Frankreich. Viele Württemberger waren skeptisch gegenüber den „Preußen“. Der badische Großherzog **Friedrich I.** war dagegen ein Schwiegersohn Wilhelms I. und einer der eifrigsten Befürworter der Einheit; in Versailles rief er das erste „Hoch“ auf den Kaiser aus. Der spanische Thronkandidat von 1870 war **Erbprinz Leopold von Hohenzollern-Sigmaringen**.'},
  wusstest:[
    'Das berühmte Gemälde der Kaiserproklamation von **Anton von Werner** gibt es in mehreren Fassungen; in einer späteren steht Bismarck in einer weißen Uniform, die er an diesem Tag gar nicht trug.',
    'Der **18. Januar** war bewusst gewählt: An diesem Tag hatte sich 1701 der erste preußische König gekrönt.',
    'Elsass-Lothringen wurde nach dem Ersten Weltkrieg 1919 wieder französisch.'
  ],
  quelle:{
    titel:'Die Kaiserproklamation in Versailles',
    bild:'kaiserproklamation',
    einleitung:'Anton von Werner war bei der Proklamation dabei und malte sie später mehrfach. Diese Fassung (1885) schenkten die Hohenzollern Bismarck zum 70. Geburtstag.',
    fragen:['Wer steht auf der Bühne, wer davor? Beschreibe Kleidung und Haltung.', 'Welche Gruppe fehlt auf dem Bild (Tipp: Volk, Parlament)?', 'Warum ist der Ort Versailles bedeutsam – für Deutsche und für Franzosen?', 'Bismarck steht in der Mitte in weißer Uniform. Was will der Maler damit ausdrücken?'],
    hilfe:'Auf der Bühne: Kaiser Wilhelm I., Fürsten (u. a. Großherzog von Baden ruft das Hoch aus); davor Offiziere mit erhobenen Säbeln und Helmen; Bismarck in heller Uniform in der Mitte. Es fehlen Zivilisten, gewählte Abgeordnete, Frauen → Reich als Gründung von Fürsten und Militär. Versailles: Symbol französischer Macht; Demütigung Frankreichs, Triumph Deutschlands. Bismarck als eigentlicher Reichsgründer hervorgehoben (Bild war ein Geschenk an ihn).'
  },
  glossar:[
    ['Zollverein','Zusammenschluss deutscher Staaten ab 1834 zu einem gemeinsamen Wirtschaftsraum ohne Binnenzölle.'],
    ['Reichsgründung „von oben“','Entstehung des Reiches durch Fürsten und Militär statt durch das Volk.'],
    ['Reichskanzler','Leiter der Reichsregierung, vom Kaiser ernannt.'],
    ['Reichstag','Gewähltes Parlament des Kaiserreichs.'],
    ['Emser Depesche','Von Bismarck verschärfte Nachricht, die 1870 zum Krieg mit Frankreich führte.']
  ],
  merksatz:'Unter Ministerpräsident Bismarck einigte Preußen Deutschland durch drei Kriege: gegen Dänemark (1864), Österreich (1866) und Frankreich (1870/71). Am 18. Januar 1871 wurde der preußische König Wilhelm I. in Versailles zum Deutschen Kaiser ausgerufen. Das Kaiserreich war eine Gründung „von oben“ ohne Österreich; Frankreich musste Elsass-Lothringen abtreten. Die Einheit war erreicht, die Freiheit nur teilweise.',
  quiz:[
    {f:'Was meinte Bismarck mit „Eisen und Blut“?', a:['Bergbau','Einigung durch Krieg und Militär','Medizin','Eisenbahnbau'], r:1, e:''},
    {f:'Gegen wen kämpfte Preußen 1866?', a:['Frankreich','Dänemark','Österreich','Russland'], r:2, e:''},
    {f:'Wo wurde Wilhelm I. zum Kaiser ausgerufen?', a:['Berlin','Frankfurt','Versailles','Wien'], r:2, e:''},
    {f:'Warum spricht man von einer Reichsgründung „von oben“?', a:['Sie fand auf einem Berg statt.','Fürsten und Militär gründeten das Reich, nicht das Volk.','Der Kaiser kam aus dem Norden.','Es gab einen Ballon.'], r:1, e:''},
    {f:'Welche Gebiete musste Frankreich abtreten?', a:['Bretagne','Elsass und Lothringen','Savoyen','Korsika'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Gründung des Deutschen Zollvereins', j:1834, jt:'1834'},
    {t:'Bismarck wird Ministerpräsident', j:1862, jt:'1862'},
    {t:'Krieg gegen Dänemark', j:1864, jt:'1864'},
    {t:'Schlacht bei Königgrätz', j:1866, jt:'1866'},
    {t:'Schlacht bei Sedan', j:1870, jt:'1870'},
    {t:'Kaiserproklamation in Versailles', j:1871, jt:'18. Jan. 1871'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Drei Kriege', anweisung:'Ordne zu.', paare:[['1864','Krieg gegen Dänemark'],['1866','Krieg gegen Österreich'],['1870/71','Krieg gegen Frankreich']]},
    {typ:'kategorien', titel:'1848 oder 1871?', anweisung:'Passt die Aussage zur Einigung 1848/49 oder zur Reichsgründung 1871?', kategorien:['1848/49','1871'], items:[['gewähltes Parlament schreibt Verfassung',0],['Fürsten und Generäle rufen den Kaiser aus',1],['Grundrechte für alle Deutschen',0],['Einigung durch Krieg',1],['König lehnt Krone ab',0],['Elsass-Lothringen wird deutsch',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'1862 wurde {Bismarck} preußischer Ministerpräsident. 1866 siegte Preußen bei {Königgrätz}. Die {Emser} Depesche führte 1870 zum Krieg mit Frankreich. Am 18. Januar 1871 wurde Wilhelm I. in {Versailles} zum Kaiser ausgerufen. Das Parlament des Reiches hieß {Reichstag}.', extra:['Metternich','Leipzig','Berliner','Paulskirche']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Österreich gehörte zum Deutschen Kaiserreich.', false, 'Kleindeutsche Lösung ohne Österreich.'],
      ['Württemberg und Baden kämpften 1866 auf der Seite Österreichs.', true, ''],
      ['Der Reichstag konnte den Reichskanzler absetzen.', false, 'Der Kanzler war nur dem Kaiser verantwortlich.'],
      ['Württemberg behielt im Kaiserreich seinen König.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne ein Schaubild der Verfassung des Kaiserreichs (Kaiser, Kanzler, Bundesrat, Reichstag, Wähler).'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Otto von Bismarck', auftrag:'Erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Otto von Bismarck', felder:['Lebensdaten','Herkunft','Ämter','Berühmte Aussage','Wichtigste Taten','Kritik']},
    {typ:'textarbeit', stufe:2, titel:'Einheit ohne Freiheit?', auftrag:'Vergleiche die Paulskirchenverfassung (1849) und die Reichsverfassung (1871).', schritte:['Wer sollte 1849 / 1871 Staatsoberhaupt sein und wie kam er ins Amt?','Welche Rechte hatte das Parlament jeweils?','Gab es Grundrechte?','Beurteile: Was wurde 1871 erreicht, was nicht?']},
    {typ:'recherche', stufe:3, titel:'Gemälde als Quelle', auftrag:'Recherchiere die verschiedenen Fassungen der Kaiserproklamation von Anton von Werner (1877, 1882, 1885). Was ist jeweils anders? Warum? Schreibe eine kurze Bildanalyse.', fragen:['Für wen wurden die Fassungen gemalt?','Welche Personen sind jeweils hervorgehoben?','Was sagt das über Erinnerungspolitik?'], links:[{titel:'Bismarck-Museum Friedrichsruh / Otto-von-Bismarck-Stiftung', url:'https://www.bismarck-stiftung.de'}, PW('Bismarck'), KLEX('Otto von Bismarck')]}
  ],
  lehrer:'Gegenüberstellung 1848 und 1871 (Einheit mit/ohne Freiheit). Bildquelle Werner als Erinnerungspolitik. Hohenzollern-Sigmaringen als Regionalbezug (Leopold).',
  quellen:[
    {titel:'Christoph Nonn: Bismarck. Ein Preuße und sein Jahrhundert. München: C. H. Beck'},
    {titel:'Otto-von-Bismarck-Stiftung', url:'https://www.bismarck-stiftung.de'},
    {titel:'Deutsches Historisches Museum: LeMO Kaiserreich', url:'https://www.dhm.de/lemo'},
    PW('Bismarck'),
    KLEX('Deutsches Kaiserreich')
  ]
};
})();
