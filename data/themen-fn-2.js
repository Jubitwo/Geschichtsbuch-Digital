/* Epoche 5: Frühe Neuzeit – Teil 2 (Reformation, Bauernkrieg) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['fn-reformation'] = {
  mira:'Ein Mönch und Professor schreibt 95 Sätze gegen einen Missstand in der Kirche. Dank Buchdruck lesen sie in wenigen Wochen Tausende. Am Ende ist die Christenheit im Westen gespalten. Übrigens: Warum es bei uns im Land evangelische und katholische Gegenden gibt, hat genau hier seinen Ursprung.',
  bilder:['luther','ablassbrief'],
  text:[
    '## Kritik an der Kirche',
    'Um 1500 war die Kirche reich und mächtig. Viele Menschen kritisierten aber Missstände: Manche Bischöfe und Päpste lebten wie weltliche Fürsten, kirchliche Ämter wurden **gekauft**, viele Priester waren schlecht ausgebildet. Besonders umstritten war der **Ablass**: Gegen Geld bekamen Gläubige eine Urkunde, die ihnen Strafen für ihre Sünden im **Fegefeuer** erlassen sollte. Mit dem Geld wurde unter anderem der Neubau des **Petersdoms** in Rom bezahlt. Der Ablassprediger **Johann Tetzel** soll geworben haben: „Sobald das Geld im Kasten klingt, die Seele aus dem Fegefeuer springt.“',
    '## Martin Luther',
    '**Martin Luther** (1483–1546) war Mönch und Professor für Bibelauslegung in **Wittenberg**. Er hatte große Angst vor Gottes Strafe. Beim Studium der Bibel kam er zu der Überzeugung: Der Mensch kann sich die Gnade Gottes nicht durch gute Werke oder Geld verdienen. Gott schenkt sie allein aus Gnade dem, der **glaubt**. Am **31. Oktober 1517** veröffentlichte Luther **95 Thesen** gegen den Ablasshandel. Ob er sie wirklich an die Tür der Schlosskirche nagelte, ist nicht sicher – sicher ist, dass sie sich dank des **Buchdrucks** in wenigen Wochen in ganz Deutschland verbreiteten.',
    '## Bruch mit Rom',
    'Luther ging immer weiter: Nur die **Bibel** sei die Grundlage des Glaubens, nicht der Papst oder Konzile. Alle Gläubigen seien vor Gott gleich („**Priestertum aller Gläubigen**“). Der Papst verhängte 1521 den **Bann** über ihn. Auf dem **Reichstag zu Worms** 1521 sollte Luther vor Kaiser **Karl V.** widerrufen. Er weigerte sich. Der Kaiser verhängte die **Reichsacht**: Luther war vogelfrei – jeder durfte ihn töten.',
    'Sein Landesherr, Kurfürst Friedrich der Weise von Sachsen, ließ ihn zum Schein entführen und auf der **Wartburg** verstecken. Dort übersetzte Luther in nur elf Wochen das **Neue Testament** aus dem Griechischen ins Deutsche (1522). Seine Bibelübersetzung prägte die **deutsche Sprache** bis heute. Luthers Anhänger nannte man später **Protestanten**, ihre Kirche **evangelisch**.',
    '## Spaltung und Religionsfrieden',
    'Auch andere Reformatoren wie **Ulrich Zwingli** in Zürich und **Johannes Calvin** in Genf gründeten Kirchen. Viele Fürsten und Städte schlossen sich der Reformation an – aus Überzeugung, aber auch, weil sie dadurch Kirchenbesitz bekamen und unabhängiger vom Kaiser wurden. Es kam zu Kriegen. **1555** schlossen Kaiser und Fürsten den **Augsburger Religionsfrieden**: Jeder Landesherr durfte die Konfession seines Gebiets bestimmen – die Untertanen mussten seiner Konfession folgen oder auswandern. Später fasste man das in der Formel zusammen: **„Wessen das Land, dessen die Religion.“**',
    'Die katholische Kirche reagierte mit Reformen (**Konzil von Trient**, 1545–1563) und dem neuen Orden der **Jesuiten**, der Schulen gründete und Menschen für den katholischen Glauben zurückgewinnen wollte (**Gegenreformation**). Die Spaltung der westlichen Christenheit in katholisch und evangelisch besteht bis heute.'
  ],
  einfach:[
    'Um 1500 gab es viel Kritik an der **Kirche**. Man konnte sich mit Geld von Sündenstrafen freikaufen. Das hieß **Ablass**.',
    'Der Mönch **Martin Luther** sagte: Gott vergibt nicht für Geld, sondern wenn man **glaubt**.',
    'Am **31. Oktober 1517** veröffentlichte er **95 Thesen**. Durch den **Buchdruck** verbreiteten sie sich schnell.',
    '1521 sollte Luther in **Worms** widerrufen. Er tat es nicht. Danach war er in Lebensgefahr.',
    'Auf der **Wartburg** übersetzte er die Bibel ins **Deutsche**.',
    'Die Kirche spaltete sich in **katholisch** und **evangelisch**.',
    '**1555**: Jeder Fürst durfte die Religion in seinem Land bestimmen.'
  ],
  vertiefung:[
    {titel:'Luther und die Juden', text:[
      'Luther hoffte anfangs, Juden würden sich seiner Lehre anschließen. Als das nicht geschah, schrieb er 1543 die Hetzschrift **„Von den Juden und ihren Lügen“**. Darin forderte er, Synagogen anzuzünden und Juden zu vertreiben.',
      'Die Nationalsozialisten beriefen sich später auf diese Schrift. Die evangelische Kirche in Deutschland hat sich ausdrücklich davon distanziert. Auch eine bedeutende Person der Geschichte muss man **kritisch** betrachten.'
    ]}
  ],
  region:{titel:'Warum der Südwesten konfessionell gemischt ist', text:'Das **Herzogtum Württemberg** wurde **1534** unter Herzog Ulrich evangelisch; der Reformator **Johannes Brenz** prägte die württembergische Kirche. Auch **Baden-Durlach** wurde evangelisch. Dagegen blieben **Vorderösterreich** (z. B. Freiburg, Teile Oberschwabens), die **Hohenzollerischen Lande** um Sigmaringen und Hechingen und viele geistliche Herrschaften wie die Klöster Oberschwabens **katholisch**. Deshalb gibt es bis heute vor allem evangelische Gegenden (z. B. um Stuttgart und Tübingen) und vor allem katholische (z. B. Oberschwaben und das Gebiet um Sigmaringen).'},
  wusstest:[
    'Viele Redewendungen stammen aus Luthers Bibel: **„ein Buch mit sieben Siegeln“**, **„sein Licht unter den Scheffel stellen“**, **„Perlen vor die Säue werfen“**.',
    'Der **31. Oktober** ist in vielen Bundesländern als **Reformationstag** ein Feiertag.',
    'Luther heiratete 1525 die ehemalige Nonne **Katharina von Bora**. Sie führte den großen Haushalt und das Familienunternehmen.'
  ],
  quelle:{
    titel:'Aus Luthers 95 Thesen',
    bild:'luther',
    text:'1. Als unser Herr und Meister Jesus Christus sagte: „Tut Buße“, wollte er, dass das ganze Leben der Gläubigen Buße sein soll. … 21. Deshalb irren die Ablassprediger, die sagen, dass der Mensch durch die Ablässe des Papstes von jeder Strafe frei und erlöst wird. … 27. Menschenlehre predigen die, die sagen, dass die Seele aus dem Fegefeuer fliegt, sobald das Geld im Kasten klingt. … 43. Man soll die Christen lehren: Wer einem Armen gibt oder einem Bedürftigen leiht, tut besser, als wenn er Ablass kauft.',
    herkunft:'Martin Luther, 95 Thesen, Wittenberg, 31. Oktober 1517; Auswahl, vereinfacht übersetzt für diese Lernseite.',
    fragen:['Was kritisiert Luther in den Thesen 21 und 27?', 'Was sollen Christen nach These 43 stattdessen tun?', 'Warum waren diese Thesen für die Kirche so gefährlich?', 'Warum verbreiteten sie sich so schnell?'],
    hilfe:'Kritik: Ablass befreit nicht von Strafe; die Aussage „sobald das Geld klingt …“ ist menschliche Erfindung, nicht Gottes Wort. Statt Ablass: Armen helfen, Nächstenliebe. Gefahr: Einnahmen der Kirche, Autorität des Papstes infrage gestellt. Verbreitung: Buchdruck, Übersetzung ins Deutsche, große Unzufriedenheit vieler Menschen.'
  },
  glossar:[
    ['Ablass','Erlass von Sündenstrafen durch die Kirche, im Spätmittelalter oft gegen Geld.'],
    ['Reformation','Bewegung zur Erneuerung der Kirche im 16. Jh., die zur Spaltung führte.'],
    ['Protestanten','Anhänger der Reformation (evangelische Christen).'],
    ['Reichsacht','Ächtung durch den Kaiser: Der Geächtete verlor alle Rechte und durfte getötet werden.'],
    ['Augsburger Religionsfrieden','Vertrag von 1555: Der Landesherr bestimmt die Konfession seines Gebiets.']
  ],
  merksatz:'Martin Luther kritisierte 1517 mit seinen 95 Thesen den Ablasshandel. Er lehrte, dass der Mensch allein durch Glauben und Gottes Gnade gerettet wird und nur die Bibel Grundlage des Glaubens ist. Trotz Bann und Reichsacht (1521) verbreitete sich die Reformation durch den Buchdruck schnell. Der Augsburger Religionsfrieden (1555) ließ die Landesherren über die Konfession entscheiden – die Christenheit war gespalten.',
  quiz:[
    {f:'Was ist ein Ablass?', a:['ein Gebet','ein Erlass von Sündenstrafen, oft gegen Geld','eine Steuer für den Kaiser','eine Bibelübersetzung'], r:1, e:''},
    {f:'Wann veröffentlichte Luther seine Thesen?', a:['1492','31. Oktober 1517','1521','1555'], r:1, e:''},
    {f:'Was übersetzte Luther auf der Wartburg?', a:['den Koran','das Neue Testament','die Thesen ins Latein','die Gesetze Hammurapis'], r:1, e:''},
    {f:'Was regelte der Augsburger Religionsfrieden?', a:['Jeder darf frei seinen Glauben wählen.','Der Landesherr bestimmt die Konfession.','Alle müssen katholisch werden.','Luther wird Papst.'], r:1, e:''},
    {f:'Warum ist Oberschwaben bis heute überwiegend katholisch?', a:['Weil Luther nie dort war','Weil die Herrschaften dort katholisch blieben','Weil es dort keine Kirchen gab','Weil der Bodensee im Weg war'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Luthers 95 Thesen', j:1517, jt:'1517'},
    {t:'Reichstag zu Worms', j:1521, jt:'1521'},
    {t:'Neues Testament auf Deutsch', j:1522, jt:'1522'},
    {t:'Württemberg wird evangelisch', j:1534, jt:'1534'},
    {t:'Beginn des Konzils von Trient', j:1545, jt:'1545'},
    {t:'Augsburger Religionsfrieden', j:1555, jt:'1555'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Katholisch oder evangelisch?', anweisung:'Was gehört (nach der Lehre des 16. Jahrhunderts) eher wozu?', kategorien:['katholische Kirche','Luther / evangelisch'], items:[['Der Papst ist das Oberhaupt der Kirche.',0],['Nur die Bibel zählt.',1],['Gute Werke und Ablass helfen zum Heil.',0],['Allein der Glaube rettet.',1],['Gottesdienst auf Latein',0],['Bibel und Gottesdienst auf Deutsch',1],['Priester dürfen nicht heiraten.',0],['Pfarrer dürfen heiraten.',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Luther kritisierte den {Ablass}. 1517 veröffentlichte er {95} Thesen. 1521 sollte er auf dem Reichstag in {Worms} widerrufen. Auf der {Wartburg} übersetzte er das Neue Testament. 1555 wurde der Augsburger {Religionsfrieden} geschlossen. Württemberg wurde {1534} evangelisch.', extra:['Zehnt','12','Speyer','1555']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Johann Tetzel','Ablassprediger'],['Karl V.','Kaiser beim Reichstag in Worms'],['Ulrich Zwingli','Reformator in Zürich'],['Johannes Calvin','Reformator in Genf'],['Johannes Brenz','Reformator in Württemberg'],['Katharina von Bora','Luthers Ehefrau']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Es ist sicher belegt, dass Luther die Thesen an die Kirchentür nagelte.', false, 'Das ist nicht sicher belegt.'],
      ['Ohne den Buchdruck hätte sich die Reformation kaum so schnell verbreitet.', true, ''],
      ['Nach 1555 durften die Untertanen ihre Konfession frei wählen.', false, 'Der Landesherr bestimmte; Untertanen mussten folgen oder auswandern.'],
      ['Luther schrieb auch eine judenfeindliche Hetzschrift.', true, '1543.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erstelle eine Tabelle: Luthers Lehre – Lehre der katholischen Kirche um 1500 (mind. vier Punkte).'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Martin Luther', auftrag:'Erstelle einen Steckbrief – mit Licht und Schatten.', vorlageTitel:'Steckbrief: Martin Luther', felder:['Lebensdaten','Beruf','Die 95 Thesen','Worms 1521','Bibelübersetzung','Familie','Kritische Seite']},
    {typ:'zeichnen', stufe:2, titel:'Ein Flugblatt der Reformation', auftrag:'Gestalte ein Flugblatt (DIN A4) aus dem Jahr 1520, das für oder gegen Luther wirbt: mit Holzschnitt-Bild (Zeichnung), Überschrift und kurzem Text. Erkläre auf der Rückseite, welche Mittel du benutzt hast.', kriterien:['klare Botschaft','Bild und Text','typische Mittel der Zeit (Spott, Gegensätze, Bibelbezug)','Erklärung auf der Rückseite']},
    {typ:'recherche', stufe:3, titel:'Die Reformation in meinem Ort', auftrag:'Finde heraus, ob dein Wohn- oder Schulort nach der Reformation evangelisch oder katholisch war und warum. Wer war damals der Landesherr? Wie sieht die Konfessionsverteilung heute aus?', fragen:['Wer herrschte um 1550 über deinen Ort?','Welche Konfession hatte der Herrscher?','Was hat sich bis heute erhalten?'], links:[{titel:'LEO-BW', url:'https://www.leo-bw.de'}, {titel:'Haus der Geschichte Baden-Württemberg', url:'https://www.hdgbw.de'}]}
  ],
  lehrer:'Regionalbezug Konfessionskarte BW (evangelisches Altwürttemberg vs. katholisches Oberschwaben/Hohenzollern). Ambivalenz Luthers (Judenschrift) thematisieren.',
  quellen:[
    {titel:'Martin Luther: Die 95 Thesen (z. B. Reclam)'},
    {titel:'Thomas Kaufmann: Geschichte der Reformation in Deutschland (Insel/Suhrkamp)'},
    {titel:'Luther-Gedenkstätten in Sachsen-Anhalt', url:'https://www.martinluther.de'},
    PW('Reformation'),
    KLEX('Reformation')
  ]
};

GB.themen['fn-bauernkrieg'] = {
  mira:'Frühjahr 1525, Oberschwaben: Tausende Bauern versammeln sich auf Feldern bei Baltringen, am Bodensee und im Allgäu. Sie schreiben ihre Forderungen auf – die <b>Zwölf Artikel</b>. Für viele Historiker sind sie eine der ersten Erklärungen von Freiheitsrechten in Europa. Und das alles geschah direkt bei uns.',
  bilder:['zwoelf_artikel'],
  text:[
    '## Die Not der Bauern',
    'Um 1500 ging es vielen Bauern im Südwesten schlecht. Die Grundherren – Adlige, Klöster, Städte – verlangten immer **höhere Abgaben** und **Frondienste**. Viele Bauern waren **Leibeigene**: Sie durften ohne Erlaubnis nicht wegziehen und mussten beim Tod das beste Stück Vieh abgeben. Die Herren beanspruchten die **Allmende** – Wälder, Wiesen und Gewässer, die früher alle nutzen durften – für sich. Bauern durften nicht mehr **jagen, fischen** oder Holz schlagen. Wer es trotzdem tat, wurde hart bestraft. Schon vorher hatte es Aufstände gegeben, zum Beispiel den „**Armen Konrad**“ 1514 in Württemberg.',
    'Die Reformation gab den Bauern neue Hoffnung. Luther hatte von der „**Freiheit eines Christenmenschen**“ geschrieben. Viele Bauern verstanden das so: Wenn vor Gott alle gleich sind und die Bibel gilt, dann ist auch die Leibeigenschaft gegen Gottes Willen.',
    '## Die Zwölf Artikel',
    'Im Winter 1524/25 sammelten sich in Oberschwaben große Bauernhaufen: der **Baltringer Haufen** (bei Biberach), der **Seehaufen** am Bodensee und der **Allgäuer Haufen**. Im März 1525 trafen sich ihre Vertreter in der Reichsstadt **Memmingen**. Dort schrieben der Kürschnergeselle **Sebastian Lotzer** und der Prediger **Christoph Schappeler** die **Zwölf Artikel**. Darin forderten die Bauern unter anderem: Jede Gemeinde soll ihren **Pfarrer selbst wählen**; die **Leibeigenschaft** soll abgeschafft werden, „weil uns Christus alle erlöst hat“; **Jagd, Fischfang** und Holz sollen allen erlaubt sein; Frondienste und Abgaben sollen gerecht begrenzt werden; Strafen sollen nach festem Recht und nicht nach Willkür verhängt werden. Jede Forderung begründeten sie mit der **Bibel**. Die Zwölf Artikel wurden in wenigen Wochen in rund 25.000 Exemplaren gedruckt.',
    '## Der Krieg',
    'Die Fürsten und Herren lehnten ab. Der **Schwäbische Bund**, ein Bündnis von Fürsten und Städten, schickte ein Heer unter **Georg Truchsess von Waldburg**, den die Bauern „Bauernjörg“ nannten. Im **April 1525** schloss er mit dem großen Seehaufen und Allgäuer Haufen den **Weingartener Vertrag**, weil er die Übermacht der Bauern fürchtete. Andernorts aber wurde gekämpft. Der Aufstand breitete sich nach **Württemberg, Franken, Thüringen** und ins **Elsass** aus. Manche Bauernhaufen plünderten Klöster und zerstörten Burgen; bei **Weinsberg** ermordeten Bauern Adlige.',
    'Die gut ausgerüsteten Heere der Fürsten siegten. Bei **Böblingen** (12. Mai 1525) und bei **Frankenhausen** in Thüringen (15. Mai 1525) wurden Tausende Bauern getötet. Der Prediger **Thomas Müntzer**, der die Bauern in Thüringen anführte, wurde hingerichtet. **Luther** stellte sich gegen die Aufständischen und schrieb, man solle sie „erschlagen, würgen, stechen“. Insgesamt starben im Bauernkrieg etwa **70.000 Menschen**.',
    '## Folgen',
    'Die Bauern hatten verloren. Ihre Lage blieb oft schwierig, manche Gemeinden mussten hohe Strafen zahlen. Aber in einigen Gebieten, besonders in Oberschwaben, schlossen Herren und Bauern danach **Verträge**, die die Rechte der Bauern etwas sicherten. Die Ideen der Zwölf Artikel – **Freiheit, Gleichheit vor Gott und dem Recht, Mitbestimmung** – gingen nicht verloren. **2025** erinnerte eine große Landesausstellung in **Bad Schussenried** an den Bauernkrieg vor 500 Jahren.'
  ],
  einfach:[
    'Um 1500 ging es vielen **Bauern** schlecht. Sie mussten viel **abgeben** und für die Herren arbeiten. Viele waren **Leibeigene**.',
    'Die Herren verboten ihnen zu **jagen** und zu **fischen** und Holz zu holen.',
    '**1525** taten sich in **Oberschwaben** viele Bauern zusammen.',
    'In **Memmingen** schrieben sie die **Zwölf Artikel**. Sie forderten: Abschaffung der **Leibeigenschaft**, freie Wahl des Pfarrers, Jagd und Fischfang für alle, gerechte Strafen.',
    'Die Fürsten schickten Heere. Die Bauern **verloren**. Etwa **70.000** Menschen starben.',
    '**Luther** war gegen die aufständischen Bauern.',
    'Die Ideen von **Freiheit** und **Gleichheit** blieben aber lebendig.'
  ],
  vertiefung:[
    {titel:'Die Zwölf Artikel – eine frühe Menschenrechtserklärung?', text:[
      'Manche Historiker nennen die Zwölf Artikel eine der **ersten schriftlichen Forderungen nach Freiheitsrechten** in Europa. Denn sie verlangten Freiheit für alle Menschen und begründeten das mit der Gleichheit vor Gott.',
      'Andere geben zu bedenken: Die Bauern wollten keine Demokratie im heutigen Sinn und keine Gleichheit aller in jeder Hinsicht. Sie beriefen sich auf das „**göttliche Recht**“ der Bibel, nicht auf Vernunft wie später die Aufklärer. Trotzdem: Der Gedanke, dass Herrschaft Grenzen hat und alle Menschen frei sein sollen, war revolutionär.'
    ]}
  ],
  region:{titel:'Bauernkrieg vor der Haustür', text:'Der Bauernkrieg begann in **Oberschwaben** und am **Bodensee**. Der **Baltringer Haufen** sammelte sich bei Baltringen (Landkreis Biberach), der **Seehaufen** am Bodensee. Der Weingartener Vertrag wurde in **Weingarten** geschlossen. Auch im heutigen Landkreis **Sigmaringen** und in **Hohenzollern** kam es zu Unruhen. In vielen Orten erinnern heute Gedenksteine und Bauernkriegspfade an 1525.'},
  wusstest:[
    'Das Zeichen vieler aufständischer Bauern war der **Bundschuh** – ein einfacher Bauernschuh mit Riemen.',
    'Die Zwölf Artikel waren ein „**Bestseller**“: Sie wurden in über 20 Städten nachgedruckt.',
    'Der „Bauernjörg“ Georg Truchsess von Waldburg stammte aus Oberschwaben; Schloss **Waldburg** bei Ravensburg ist bis heute zu besichtigen.'
  ],
  quelle:{
    titel:'Aus den Zwölf Artikeln',
    bild:'zwoelf_artikel',
    text:'Erstens ist es unsere demütige Bitte und Begehr, … dass wir künftig Gewalt und Macht haben wollen, dass eine ganze Gemeinde einen Pfarrer selbst wählen und erküren soll. … Zum Dritten ist es bisher Brauch gewesen, dass man uns für Leibeigene gehalten hat, was zum Erbarmen ist, da uns Christus alle mit seinem kostbaren Blut erlöst und erkauft hat, den Hirten ebenso wie den Höchsten, keinen ausgenommen. Darum ergibt sich aus der Schrift, dass wir frei sind und frei sein wollen. … Zum Vierten ist es bisher Brauch gewesen, dass kein armer Mann Macht gehabt hat, Wildbret, Geflügel oder Fische im fließenden Wasser zu fangen, was uns ganz unziemlich und unbrüderlich dünkt.',
    herkunft:'Die Zwölf Artikel der Bauernschaft in Schwaben, Memmingen, März 1525; gekürzt und in heutiges Deutsch übertragen für diese Lernseite.',
    fragen:['Welche drei Forderungen enthält der Auszug?', 'Wie begründen die Bauern ihre Forderung nach Freiheit?', 'Warum war das Argument mit der Bibel für die Herren schwer zu widerlegen?', 'Welche dieser Forderungen sind heute selbstverständlich?'],
    hilfe:'Pfarrerwahl durch die Gemeinde; Abschaffung der Leibeigenschaft; freie Jagd und Fischerei. Begründung: Christus hat alle Menschen erlöst – Hirten wie Hohe, alle sind gleich, also frei. Bibel galt als höchste Autorität (Reformation!), die Herren waren selbst Christen. Heute: persönliche Freiheit (Art. 2 GG), Gleichheit vor dem Gesetz, Religionsfreiheit, freie Wahl.'
  },
  glossar:[
    ['Leibeigenschaft','Persönliche Abhängigkeit eines Bauern von seinem Herrn, ohne Freizügigkeit.'],
    ['Allmende','Gemeinschaftlich genutztes Land: Wald, Weide, Gewässer.'],
    ['Zwölf Artikel','Forderungen der Bauern, 1525 in Memmingen verfasst.'],
    ['Haufen','Bewaffnete Bauernschar im Bauernkrieg.'],
    ['Schwäbischer Bund','Bündnis von Fürsten und Städten in Süddeutschland, das die Bauern bekämpfte.']
  ],
  merksatz:'Hohe Abgaben, Leibeigenschaft und der Entzug alter Rechte führten 1524/25 zum Bauernkrieg, der in Oberschwaben begann. In den Zwölf Artikeln von Memmingen forderten die Bauern mit Berufung auf die Bibel Freiheit, Pfarrerwahl und gerechte Abgaben. Die Heere der Fürsten schlugen den Aufstand nieder; etwa 70.000 Menschen starben. Die Forderungen gelten als frühes Zeugnis für Freiheitsrechte.',
  quiz:[
    {f:'Wo begann der Bauernkrieg?', a:['in Sachsen','in Oberschwaben und am Bodensee','in Bayern','in Frankreich'], r:1, e:''},
    {f:'Wo wurden die Zwölf Artikel verfasst?', a:['in Wittenberg','in Memmingen','in Worms','in Ulm'], r:1, e:''},
    {f:'Womit begründeten die Bauern ihre Forderungen?', a:['mit römischem Recht','mit der Bibel','mit Gesetzen des Kaisers','mit Philosophie'], r:1, e:''},
    {f:'Wie stand Luther zum Aufstand?', a:['Er führte die Bauern an.','Er stellte sich gegen die Aufständischen.','Er war neutral.','Er war schon tot.'], r:1, e:''},
    {f:'Wie viele Menschen starben etwa im Bauernkrieg?', a:['700','7000','70.000','700.000'], r:2, e:''}
  ],
  sortieren:{items:[
    {t:'Aufstand des „Armen Konrad“ in Württemberg', j:1514, jt:'1514'},
    {t:'Luthers Schrift „Von der Freiheit eines Christenmenschen“', j:1520, jt:'1520'},
    {t:'Bildung der Bauernhaufen in Oberschwaben', j:1524, jt:'Winter 1524/25'},
    {t:'Zwölf Artikel in Memmingen', j:1525.2, jt:'März 1525'},
    {t:'Weingartener Vertrag', j:1525.3, jt:'April 1525'},
    {t:'Schlachten bei Böblingen und Frankenhausen', j:1525.4, jt:'Mai 1525'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Wer war wer?', anweisung:'Ordne zu.', paare:[['Sebastian Lotzer','Mitverfasser der Zwölf Artikel'],['Georg Truchsess von Waldburg','Feldherr des Schwäbischen Bundes'],['Thomas Müntzer','Prediger und Anführer in Thüringen'],['Baltringer Haufen','Bauernschar bei Biberach'],['Martin Luther','schrieb gegen die aufständischen Bauern']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Viele Bauern waren {Leibeigene}. Die Herren nahmen ihnen die {Allmende} weg. 1525 schrieben Vertreter der Bauern in {Memmingen} die Zwölf Artikel. Sie begründeten ihre Forderungen mit der {Bibel}. Gegen die Bauern kämpfte der {Schwäbische Bund}. Das Zeichen der Bauern war der {Bundschuh}.', extra:['Bürger','Wittenberg','Hanse','Koran']},
    {typ:'kategorien', titel:'Forderung oder Antwort?', anweisung:'Stammt das von den Bauern oder von den Herren?', kategorien:['Forderung der Bauern','Haltung der Herren'], items:[['Abschaffung der Leibeigenschaft',0],['Aufstand wird mit Gewalt niedergeschlagen',1],['freie Pfarrerwahl',0],['Jagd bleibt Vorrecht des Adels',1],['Strafen nur nach festem Recht',0],['Bauern müssen Entschädigung zahlen',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Bauern forderten eine Demokratie wie heute.', false, 'Sie forderten Freiheit und Recht, aber keine Demokratie im heutigen Sinn.'],
      ['Die Zwölf Artikel wurden viele Tausend Mal gedruckt.', true, ''],
      ['Im Weingartener Vertrag einigten sich Bauern und Schwäbischer Bund ohne Schlacht.', true, ''],
      ['Die Bauern gewannen den Krieg.', false, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Lege eine Tabelle an: Ursachen – Forderungen – Verlauf – Folgen des Bauernkriegs.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Eine Bauernfahne', auftrag:'Gestalte eine Fahne für einen Bauernhaufen mit dem Bundschuh und einem Spruch, der eine Forderung der Zwölf Artikel ausdrückt. Erkläre deine Gestaltung.', kriterien:['Bundschuh-Symbol','Spruch mit Bezug zu den Zwölf Artikeln','Erklärung']},
    {typ:'schreiben', stufe:2, titel:'Die Zwölf Artikel heute', auftrag:'Schreibe „Zwölf Artikel“ für deine Schule: zwölf Wünsche oder Forderungen, jeweils mit Begründung. Vergleiche danach: Was ist anders, wenn man heute Forderungen stellt (SMV, Schulkonferenz, Petition)?', kriterien:['zwölf nummerierte Forderungen','je eine Begründung','Vergleich mit 1525','realistisch und respektvoll']},
    {typ:'recherche', stufe:3, titel:'Bauernkrieg in meiner Region', auftrag:'Recherchiere, was 1525 in deiner Region (Oberschwaben, Bodensee, Hohenzollern, Alb) geschah. Erstelle eine Karte mit den Orten und eine Zeitleiste.', fragen:['Welche Haufen gab es in der Nähe?','Was geschah mit Klöstern und Burgen?','Wie endete der Aufstand vor Ort?','Wo gibt es heute Erinnerungsorte?'], links:[{titel:'Landeszentrale für politische Bildung BW', url:'https://www.lpb-bw.de'}, {titel:'LEO-BW', url:'https://www.leo-bw.de'}, PW('Bauernkrieg')]}
  ],
  lehrer:'Herausragender Regionalbezug (Oberschwaben, Bodensee). Zwölf Artikel als Schlüsselquelle; Bezug zu Grundrechten. Verbindung zur Reformation (Luthers Haltung).',
  quellen:[
    {titel:'Die Zwölf Artikel (1525), Faksimile und Text: Stadtarchiv Memmingen'},
    {titel:'Peter Blickle: Der Bauernkrieg. Die Revolution des Gemeinen Mannes. München: C. H. Beck (Wissen)'},
    {titel:'Landeszentrale für politische Bildung BW', url:'https://www.lpb-bw.de'},
    PW('Bauernkrieg'),
    KLEX('Deutscher Bauernkrieg')
  ]
};
})();
