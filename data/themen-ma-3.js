/* Epoche 4: Mittelalter – Teil 3 (Canossa, Ritter, Kreuzzüge, Stadt) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['ma-canossa'] = {
  mira:'Januar 1077, eine Burg in den Bergen Norditaliens. Vor dem Tor steht im Schnee der mächtigste Herrscher Europas – barfuß, im Büßergewand – und bittet den Papst um Vergebung. Was war da los?',
  miraStimmung:'staunt',
  bilder:['canossa'],
  text:[
    '## Wer setzt die Bischöfe ein?',
    'Im Reich der deutschen Könige waren **Bischöfe und Äbte** wichtige Helfer des Königs: Sie verwalteten große Gebiete, stellten Soldaten und waren gebildet. Weil sie nicht heiraten durften, konnten sie ihr Amt nicht vererben – das Land fiel nach ihrem Tod an den König zurück. Deshalb setzte der **König** die Bischöfe selbst ein und überreichte ihnen **Ring und Stab**, die Zeichen ihres geistlichen Amtes. Diese Einsetzung heißt **Investitur**.',
    'Im 11. Jahrhundert wollten Reformer in der Kirche das ändern. Sie meinten, Weltliche – auch Könige – dürften nicht über geistliche Ämter bestimmen. Ämter sollten nicht mehr gekauft werden, Priester nicht heiraten. Ihr entschiedenster Vertreter war **Papst Gregor VII.** (1073–1085). Er erklärte 1075, der Papst stehe **über allen Herrschern** und dürfe sogar Kaiser absetzen.',
    '## König gegen Papst',
    'Der junge König **Heinrich IV.** wollte sich das nicht gefallen lassen. Im Januar **1076** ließ er auf einer Versammlung in **Worms** deutsche Bischöfe erklären, Gregor sei kein rechtmäßiger Papst mehr. Gregor antwortete mit der härtesten Strafe, die die Kirche kannte: Er **bannte** Heinrich – schloss ihn aus der Kirche aus – und entband alle Untertanen von ihrem Treueid.',
    'Das war gefährlich für Heinrich. Viele **Fürsten** waren ohnehin unzufrieden mit ihm. Sie stellten ein Ultimatum: Wenn Heinrich nicht innerhalb eines Jahres vom Bann gelöst sei, würden sie einen neuen König wählen.',
    '## Der Gang nach Canossa',
    'Heinrich handelte schnell. Im Winter **1076/77** zog er mit Frau und kleinem Sohn über die verschneiten Alpen. Der Papst war auf dem Weg nach Deutschland und hatte in der Burg **Canossa** in Norditalien Halt gemacht. Dort erschien Heinrich im Januar **1077** als **Büßer**: drei Tage lang, barfuß und im Wollgewand, vor dem Burgtor. Als Priester konnte Gregor einem reuigen Sünder die Vergebung nicht verweigern – er **löste den Bann**.',
    'War das eine Niederlage für Heinrich? Einerseits hatte sich der König vor dem Papst gedemütigt. Andererseits hatte Heinrich seine Krone gerettet und den Fürsten den Grund für eine Neuwahl genommen. Trotzdem wählten einige Fürsten im März 1077 einen **Gegenkönig**: **Rudolf von Rheinfelden**, den **Herzog von Schwaben**. Es folgten Jahre des Bürgerkriegs.',
    '## Ein Kompromiss',
    'Der Streit, den man **Investiturstreit** nennt, wurde erst **1122** im **Wormser Konkordat** beigelegt: Die Kirche wählte die Bischöfe und übergab Ring und Stab; der Kaiser verlieh ihnen danach mit einem **Zepter** ihre weltlichen Rechte und Güter. Damit wurde zum ersten Mal unterschieden zwischen **geistlicher** und **weltlicher** Macht – ein wichtiger Schritt auf dem Weg zur Trennung von Kirche und Staat.'
  ],
  einfach:[
    'Der **König** setzte die Bischöfe ein. Das hieß **Investitur**.',
    '**Papst Gregor VII.** wollte das verbieten. Er sagte: Der Papst steht über allen Königen.',
    'König **Heinrich IV.** wehrte sich. Darauf schloss ihn der Papst aus der Kirche aus (**Bann**).',
    'Die Fürsten drohten: Ohne Lösung vom Bann wählen wir einen neuen König.',
    'Heinrich zog im Winter über die Alpen nach **Canossa**. Drei Tage stand er als Büßer vor der Burg. Dann löste der Papst den Bann.',
    '**1122** gab es einen Kompromiss: das **Wormser Konkordat**.',
    'Heute sagt man „**nach Canossa gehen**“, wenn sich jemand demütig entschuldigen muss.'
  ],
  vertiefung:[
    {titel:'„Nach Canossa gehen wir nicht!“', text:[
      '1872 stritt der deutsche Reichskanzler **Otto von Bismarck** mit der katholischen Kirche (Kulturkampf). Im Reichstag sagte er: **„Nach Canossa gehen wir nicht – weder körperlich noch geistig!“**',
      'Seitdem ist „nach Canossa gehen“ eine Redewendung für eine demütigende Unterwerfung oder Entschuldigung.'
    ]}
  ],
  region:{titel:'Ein Schwabe als Gegenkönig', text:'Der Gegenkönig **Rudolf von Rheinfelden** war Herzog von Schwaben. Er starb 1080 nach einer Schlacht, in der er seine rechte Hand verlor. Heinrich IV. setzte daraufhin einen treuen Gefolgsmann als Herzog von Schwaben ein: **Friedrich von Staufen** – den Stammvater der berühmten Herrscherfamilie der **Staufer**, deren Stammburg auf dem Hohenstaufen bei Göppingen lag.'},
  wusstest:[
    'Die Burg Canossa gehörte der **Markgräfin Mathilde von Tuszien**, einer der mächtigsten Frauen ihrer Zeit. Sie vermittelte zwischen König und Papst.',
    'Heinrich IV. wurde später noch **zweimal** gebannt.',
    'Ein Bann bedeutete: keine Sakramente, kein christliches Begräbnis – im Mittelalter eine furchtbare Strafe.'
  ],
  quelle:{
    titel:'Gregor VII. berichtet über Canossa',
    text:'Dort stand er drei Tage lang vor dem Tor der Burg, ohne jedes königliche Gepränge, in jämmerlicher Haltung, barfuß und in Wolle gekleidet, und hörte nicht auf, unter vielen Tränen um die Hilfe und den Trost des apostolischen Erbarmens zu flehen. … Schließlich lösten wir ihn, besiegt von seiner Reue und von den Bitten aller Anwesenden, von der Fessel des Bannes.',
    herkunft:'Brief Papst Gregors VII. an die deutschen Fürsten, Ende Januar 1077 (Register IV, 12); gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Wie beschreibt Gregor Heinrichs Auftreten?', 'Warum schrieb der Papst diesen Brief an die deutschen Fürsten? Was wollte er erreichen?', 'Wie hätte Heinrich das Ereignis wohl beschrieben?', 'War Canossa ein Sieg oder eine Niederlage für Heinrich? Wäge ab.'],
    hilfe:'Demütig, ohne königliche Zeichen, barfuß, weinend, drei Tage. Absicht: Fürsten erklären, warum er Heinrich vergeben hat (die Fürsten wollten Heinrich loswerden), und seine eigene Macht zeigen. Heinrich hätte wohl betont, dass er seine Krone gerettet hat. Abwägung: Niederlage (Demütigung, Papst steht über König) – Sieg (Bann gelöst, Fürsten ohne Vorwand).'
  },
  glossar:[
    ['Investitur','Einsetzung eines Bischofs oder Abtes in sein Amt.'],
    ['Bann','Ausschluss aus der Kirche (Exkommunikation).'],
    ['Investiturstreit','Streit zwischen Papst und König über die Einsetzung der Bischöfe (1075–1122).'],
    ['Gegenkönig','Von Fürsten gewählter König gegen einen amtierenden König.'],
    ['Konkordat','Vertrag zwischen Papst und Staat.']
  ],
  merksatz:'Im Investiturstreit stritten Papst Gregor VII. und König Heinrich IV. darüber, wer die Bischöfe einsetzen darf. Der Papst bannte Heinrich; 1077 erreichte Heinrich in Canossa als Büßer die Lösung vom Bann. Das Wormser Konkordat (1122) trennte geistliche und weltliche Einsetzung – ein früher Schritt zur Unterscheidung von Kirche und Staat.',
  quiz:[
    {f:'Was bedeutet Investitur?', a:['Krönung des Kaisers','Einsetzung eines Bischofs in sein Amt','Ausschluss aus der Kirche','Bau einer Burg'], r:1, e:''},
    {f:'Mit welcher Strafe reagierte der Papst auf Heinrichs Angriff?', a:['Gefängnis','Bann','Geldstrafe','Verbannung nach Rom'], r:1, e:''},
    {f:'Wie lange stand Heinrich als Büßer vor Canossa?', a:['einen Tag','drei Tage','eine Woche','einen Monat'], r:1, e:''},
    {f:'Wie wurde der Streit 1122 gelöst?', a:['durch einen Krieg','durch das Wormser Konkordat','durch die Absetzung des Papstes','gar nicht'], r:1, e:''},
    {f:'Wer wurde 1077 zum Gegenkönig gewählt?', a:['Friedrich Barbarossa','Rudolf von Rheinfelden','Karl der Große','Otto I.'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Gregor VII. wird Papst', j:1073, jt:'1073'},
    {t:'Bischöfe erklären den Papst in Worms für abgesetzt', j:1076.1, jt:'Januar 1076'},
    {t:'Der Papst bannt Heinrich IV.', j:1076.2, jt:'Februar 1076'},
    {t:'Heinrich in Canossa', j:1077.1, jt:'Januar 1077'},
    {t:'Wahl Rudolfs von Rheinfelden zum Gegenkönig', j:1077.2, jt:'März 1077'},
    {t:'Wormser Konkordat', j:1122, jt:'1122'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Der Streit um die Einsetzung der Bischöfe heißt {Investiturstreit}. Papst {Gregor VII.} wollte den Königen dieses Recht nehmen. König {Heinrich IV.} wurde vom Papst gebannt. Im Januar 1077 stand er als Büßer vor der Burg {Canossa}. 1122 einigte man sich im {Wormser Konkordat}.', extra:['Leo III.','Karl','Aachen']},
    {typ:'kategorien', titel:'Wer wollte was?', anweisung:'Ordne die Forderungen zu.', kategorien:['Papst Gregor VII.','König Heinrich IV.'], items:[['Der Papst steht über allen Herrschern.',0],['Bischöfe sind wichtige Helfer des Königs.',1],['Keine Einsetzung von Bischöfen durch Weltliche.',0],['Der König ist von Gott eingesetzt.',1],['Priester dürfen nicht heiraten.',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Canossa war eine Burg in Norditalien.', true, ''],
      ['Nach Canossa war der Streit endgültig beendet.', false, 'Es folgten Gegenkönig, Bürgerkrieg und weiterer Streit bis 1122.'],
      ['Bismarck sagte: „Nach Canossa gehen wir nicht!“', true, '1872 im Reichstag.'],
      ['Der Gegenkönig Rudolf kam aus Sachsen.', false, 'Er war Herzog von Schwaben.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne den Ablauf des Konflikts als Pfeil-Schaubild (1075 → 1076 → 1077 → 1122).'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Canossa als Comic', auftrag:'Zeichne die Ereignisse von 1076/77 als Comic in sechs Bildern mit Sprechblasen.', kriterien:['Streit in Worms','Bann','Ultimatum der Fürsten','Alpenüberquerung','Canossa','Lösung vom Bann']},
    {typ:'schreiben', stufe:2, titel:'Zwei Tagebücher', auftrag:'Schreibe je einen Tagebucheintrag von Heinrich IV. und Gregor VII. über die drei Tage in Canossa.', kriterien:['beide Sichtweisen','Gefühle und Überlegungen','Bezug zu Macht und Glauben']},
    {typ:'schreiben', stufe:3, titel:'Gewinner oder Verlierer?', auftrag:'Schreibe eine Erörterung: Wer war der eigentliche Gewinner von Canossa – Heinrich oder Gregor? Beziehe die Folgen bis 1122 ein.', kriterien:['Argumente für beide','Kurz- und langfristige Folgen','begründetes Urteil']}
  ],
  lehrer:'Gutes Thema für Perspektivwechsel und Urteilsbildung. Regionalbezug: Herzogtum Schwaben, Aufstieg der Staufer.',
  quellen:[
    {titel:'Das Register Gregors VII. (MGH Epistolae selectae 2)', url:'https://www.dmgh.de'},
    {titel:'Stefan Weinfurter: Canossa. Die Entzauberung der Welt. München: C. H. Beck 2006'},
    PW('Canossa'),
    KLEX('Gang nach Canossa')
  ]
};

GB.themen['ma-ritter'] = {
  mira:'Glänzende Rüstung, edles Pferd, Kampf für das Gute – so stellen wir uns Ritter vor. Die Wirklichkeit war rauer: kalte Burgen, teure Ausrüstung, Fehden. Und auf der Schwäbischen Alb stehen bis heute Dutzende Burgen und Ruinen.',
  bilder:['codex_manesse','hohenzollern'],
  text:[
    '## Panzerreiter',
    'Seit der Karolingerzeit entschieden schwer gerüstete **Reiter** die Schlachten. Ein solcher Krieger brauchte ein starkes **Streitross**, Kettenhemd, Helm, Schild, Lanze und Schwert – das kostete so viel wie eine ganze Herde Rinder. Das konnten sich nur Männer leisten, die genug **Land** (ein Lehen) hatten und von der Arbeit ihrer Bauern lebten. Aus diesen Kriegern wurde ab dem 11. und 12. Jahrhundert ein eigener Stand: die **Ritter**. Viele von ihnen waren ursprünglich unfreie Dienstleute von Fürsten (**Ministerialen**), die durch ihren Dienst aufstiegen.',
    '## Vom Pagen zum Ritter',
    'Ein Adelsjunge kam mit etwa **sieben Jahren** als **Page** an den Hof eines anderen Ritters. Er lernte Benehmen, Reiten, Jagen und ein wenig Lesen. Mit etwa **14 Jahren** wurde er **Knappe**: Er diente einem Ritter, pflegte Pferd und Waffen, übte den Kampf und begleitete seinen Herrn in Turniere und Kriege. Mit etwa **21 Jahren** wurde er in einer feierlichen **Schwertleite** zum Ritter erhoben. (Der berühmte „Ritterschlag“ mit dem Schwert auf die Schulter kam erst später auf.)',
    '## Das Ideal des Ritters',
    'Ein Ritter sollte bestimmte **Tugenden** besitzen: **Treue** zu seinem Herrn, **Tapferkeit**, **Maß** (Selbstbeherrschung), **Großzügigkeit**, Schutz für Kirche, Witwen, Waisen und Arme. Dazu kam die **höfische** Lebensart mit gutem Benehmen, Musik und Dichtung. Sänger trugen **Minnelieder** vor, in denen ein Ritter eine verehrte, oft unerreichbare Dame besang. Berühmte Dichter wie **Walther von der Vogelweide** oder **Hartmann von Aue** (vermutlich aus dem Südwesten) schrieben auf Mittelhochdeutsch. Die prachtvolle Liederhandschrift **Codex Manesse** (um 1300) zeigt viele Minnesänger in bunten Bildern.',
    'Die Wirklichkeit sah oft anders aus. Ritter führten **Fehden** gegeneinander, bei denen sie die Dörfer und Felder des Gegners verwüsteten – leidtragend waren die Bauern. In **Turnieren** übten Ritter den Kampf; dabei gab es auch Tote.',
    '## Leben auf der Burg',
    'Ritter und Adlige wohnten auf **Burgen**. Ab dem 11. Jahrhundert entstanden Tausende davon, oft als **Höhenburgen** auf Bergspornen, im Flachland als **Wasserburgen**. Eine Burg hatte eine **Ringmauer** mit Wehrgang und Zinnen, ein **Tor** (oft mit Zugbrücke), den **Bergfried** (den höchsten, letzten Zufluchtsturm), den **Palas** (das Wohngebäude mit Saal), Ställe, Werkstätten, einen **Brunnen** oder eine Zisterne und manchmal eine Kapelle. Das Leben dort war oft **kalt, dunkel und eng**; nur wenige Räume konnten beheizt werden.',
    '## Das Ende der Ritter',
    'Im Spätmittelalter verloren die Ritter an Bedeutung. **Langbogenschützen**, Fußtruppen mit langen Spießen und später **Feuerwaffen** und **Kanonen** machten Panzerreiter und Burgen verwundbar. Viele kleine Ritter verarmten; manche wurden zu **Raubrittern**, die Kaufleute überfielen.'
  ],
  einfach:[
    '**Ritter** waren Krieger auf Pferden mit Rüstung. Diese Ausrüstung war sehr **teuer**.',
    'Ein Junge wurde mit 7 Jahren **Page**, mit 14 **Knappe** und mit 21 **Ritter**.',
    'Ritter sollten **treu**, **tapfer** und **höflich** sein und Schwache schützen.',
    'Sänger sangen **Minnelieder** über verehrte Damen.',
    'In Wirklichkeit führten Ritter oft **Fehden** und schadeten den Bauern.',
    'Ritter wohnten auf **Burgen** mit Mauer, Tor, **Bergfried** (Turm) und **Palas** (Wohnhaus). Dort war es oft kalt.',
    'Später machten **Kanonen** und Fußsoldaten die Ritter unwichtig.'
  ],
  vertiefung:[
    {titel:'Die Staufer – Schwaben auf dem Kaiserthron', text:[
      'Die **Staufer** stammten vom **Hohenstaufen** bei Göppingen. Sie stellten im 12. und 13. Jahrhundert mehrere Könige und Kaiser. Der berühmteste war **Friedrich I. „Barbarossa“** (Rotbart, regierte 1152–1190). Er ertrank 1190 auf dem Dritten Kreuzzug in einem Fluss in Kleinasien.',
      'Eine Sage erzählt, Barbarossa schlafe im Berg **Kyffhäuser** und werde eines Tages zurückkehren. Unter den Staufern erlebte die höfische Ritterkultur ihre Blüte.'
    ]}
  ],
  region:{titel:'Burgenland Schwäbische Alb', text:'Auf der Schwäbischen Alb und im Oberen Donautal gibt es Hunderte Burgen und Ruinen. Die **Burg Hohenzollern** bei Hechingen ist die Stammburg der Zollern, die später Könige von Preußen und deutsche Kaiser wurden. Sie wird erstmals 1267 erwähnt; die heutige Burg wurde aber erst im 19. Jahrhundert im Stil des Mittelalters neu gebaut. Echte mittelalterliche Anlagen sind zum Beispiel **Burg Wildenstein** und **Burg Werenwag** im Oberen Donautal oder die Ruinen **Hohenneuffen** und **Reußenstein**; in der Burg Hohenzollern ist die gotische **Michaelskapelle** noch aus dem Mittelalter erhalten. Die **Burg Lichtenstein** sieht aus wie ein Märchenschloss – sie stammt aber aus dem Jahr 1842.'},
  wusstest:[
    'Ein Kettenhemd wog etwa **10 bis 15 Kilogramm**, eine spätere Plattenrüstung um 25 Kilogramm – Ritter konnten sich darin gut bewegen und sogar aufs Pferd springen.',
    'Die Toilette einer Burg hieß **Abort** oder **Aborterker**: ein kleiner Erker an der Außenwand mit einem Loch nach unten.',
    'Das Wort **„Kavalier“** kommt vom italienischen *cavaliere* = Reiter, Ritter.'
  ],
  quelle:{
    titel:'Ein Bild aus dem Codex Manesse',
    bild:'codex_manesse',
    einleitung:'Der Codex Manesse ist eine Sammlung von Minneliedern, entstanden um 1300 in Zürich. Zu jedem Dichter gibt es ein ganzseitiges Bild.',
    fragen:['Beschreibe das Bild: Personen, Kleidung, Wappen, Handlung.', 'Welches Ideal vom Rittertum vermittelt das Bild?', 'Die Bilder entstanden oft lange nach dem Leben der Dichter. Was bedeutet das für ihren Wert als Quelle?', 'Was zeigt das Bild NICHT vom Leben der Ritter?'],
    hilfe:'Ritter in Rüstung mit Helmzier und Wappen, Pferde mit Decken, Turnier oder Dame mit Kranz – prächtig und farbig. Ideal: Kampfgeschick, Ehre, höfische Liebe, Prunk. Bilder zeigen eher das Idealbild um 1300 als die echten Personen. Nicht gezeigt: Kälte, Armut, Fehden, Leid der Bauern, Verletzungen.'
  },
  glossar:[
    ['Ritter','Adliger Krieger zu Pferd mit Rüstung; ab dem 12. Jh. ein eigener Stand.'],
    ['Knappe','Junger Adliger in der Ausbildung zum Ritter.'],
    ['Minnesang','Höfische Liebeslieder des Mittelalters.'],
    ['Fehde','Privater Krieg zwischen Adligen.'],
    ['Bergfried','Hauptturm einer Burg, letzte Zuflucht.']
  ],
  merksatz:'Ritter waren schwer gerüstete Reiterkrieger, die ab dem 11./12. Jahrhundert einen eigenen Stand bildeten. Ihre Ausbildung führte vom Pagen über den Knappen zum Ritter. Das Ideal verlangte Treue, Tapferkeit und höfisches Benehmen; die Wirklichkeit war oft von Fehden geprägt. Ritter lebten auf Burgen – auf der Schwäbischen Alb gibt es besonders viele. Fußtruppen und Feuerwaffen beendeten im Spätmittelalter ihre militärische Bedeutung.',
  quiz:[
    {f:'Warum konnten sich nur wenige Männer leisten, Ritter zu sein?', a:['Weil man studieren musste','Weil Pferd und Rüstung sehr teuer waren','Weil der Papst es verbot','Weil es nur zehn Burgen gab'], r:1, e:''},
    {f:'In welcher Reihenfolge verlief die Ausbildung?', a:['Knappe – Page – Ritter','Page – Knappe – Ritter','Ritter – Knappe – Page','Mönch – Knappe – Ritter'], r:1, e:''},
    {f:'Was ist der Bergfried?', a:['der Burggarten','der Hauptturm','die Küche','der Graben'], r:1, e:''},
    {f:'Was ist Minnesang?', a:['Kriegsgeschrei','höfische Liebeslieder','Gebete im Kloster','Marktrufe'], r:1, e:''},
    {f:'Was beendete die militärische Bedeutung der Ritter?', a:['das Christentum','Fußtruppen, Langbögen und Feuerwaffen','die Pest','die Römer'], r:1, e:''}
  ],
  sortieren:{anweisung:'Bringe die Stationen im Leben eines Ritters in die richtige Reihenfolge.', items:[
    {t:'Geburt in einer Adelsfamilie', j:0, jt:'0 Jahre'},
    {t:'Page an einem fremden Hof', j:7, jt:'ca. 7 Jahre'},
    {t:'Knappe eines Ritters', j:14, jt:'ca. 14 Jahre'},
    {t:'Schwertleite: Aufnahme als Ritter', j:21, jt:'ca. 21 Jahre'},
    {t:'Belehnung mit eigenem Land', j:25, jt:'danach'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Teile einer Burg', anweisung:'Ordne zu.', paare:[['Bergfried','höchster Turm, letzte Zuflucht'],['Palas','Wohngebäude mit Saal'],['Zugbrücke','über den Graben, hochziehbar'],['Wehrgang','Laufgang auf der Mauer'],['Zisterne','Sammelbecken für Regenwasser']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Mit sieben Jahren wurde ein Junge {Page}, mit vierzehn {Knappe}. Mit etwa 21 Jahren wurde er in der {Schwertleite} zum Ritter. Ritter sollten {treu} und tapfer sein. Sie lebten auf {Burgen}. Liebeslieder der Ritterzeit heißen {Minnesang}.', extra:['Mönch','Taufe','Klöstern']},
    {typ:'kategorien', titel:'Ideal oder Wirklichkeit?', anweisung:'Gehört das zum Ideal oder zur Wirklichkeit der Ritter?', kategorien:['Ideal','Wirklichkeit'], items:[['Schutz der Witwen und Waisen',0],['Fehden, bei denen Dörfer verwüstet werden',1],['Treue zum Lehnsherrn',0],['kalte, zugige Burgen',1],['Großzügigkeit gegenüber Armen',0],['Raubritter überfallen Kaufleute',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die heutige Burg Hohenzollern stammt aus dem Mittelalter.', false, 'Sie wurde im 19. Jahrhundert neu gebaut.'],
      ['Friedrich Barbarossa stammte aus der Familie der Staufer.', true, ''],
      ['Der Ritterschlag mit dem Schwert war von Anfang an üblich.', false, 'Er kam erst später auf; früher gab es die Schwertleite.'],
      ['Viele Ritter waren ursprünglich unfreie Dienstleute.', true, 'Ministerialen.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Burg und beschrifte mindestens sechs Teile.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Meine Burg', auftrag:'Entwirf eine Höhenburg auf einem Bergsporn der Alb. Beschrifte alle Teile und erkläre, wie sie die Burg schützen.', kriterien:['Lage auf Bergsporn','mind. acht Teile beschriftet','Verteidigung erklärt']},
    {typ:'steckbrief', stufe:2, titel:'Eine Burg in meiner Region', auftrag:'Erstelle einen Steckbrief zu einer Burg oder Ruine in deiner Nähe (z. B. Hohenzollern, Wildenstein, Werenwag, Hohenneuffen, Reußenstein).', vorlageTitel:'Burgen-Steckbrief', felder:['Name, Lage','Erbaut / erstmals erwähnt','Erbauer / Besitzer','Burgtyp','Was ist erhalten?','Eine Sage oder Geschichte'], links:[{titel:'LEO-BW', url:'https://www.leo-bw.de'}, KLEX('Burg')]},
    {typ:'textarbeit', stufe:3, titel:'Ein Minnelied verstehen', auftrag:'Suche das Lied „Under der linden“ von Walther von der Vogelweide (um 1200, gemeinfrei) im Original und in einer Übersetzung.', schritte:['Vergleiche einige Wörter Mittelhochdeutsch – Neuhochdeutsch.', 'Wer spricht in dem Lied, worum geht es?', 'Was unterscheidet dieses Lied vom typischen Minnesang mit unerreichbarer Dame?'], links:[{titel:'Projekt Gutenberg / Wikisource: Walther von der Vogelweide', url:'https://de.wikisource.org/wiki/Walther_von_der_Vogelweide'}]}
  ],
  lehrer:'Starker Regionalbezug (Zollernalb, Donautal, Staufer). Burg Hohenzollern und Lichtenstein als Beispiele für Mittelalter-Bilder des 19. Jh. (Historismus) nutzen.',
  quellen:[
    {titel:'Werner Hechberger: Adel, Ministerialität und Rittertum im Mittelalter. München: Oldenbourg 2004'},
    {titel:'Codex Manesse (Universitätsbibliothek Heidelberg, Cod. Pal. germ. 848) digital', url:'https://digi.ub.uni-heidelberg.de/diglit/cpg848'},
    {titel:'Burg Hohenzollern', url:'https://www.burg-hohenzollern.com'},
    PW('Ritter'),
    KLEX('Ritter')
  ]
};

GB.themen['ma-kreuzzuege'] = {
  mira:'„Gott will es!“ – mit diesem Ruf zogen ab 1096 Zehntausende Europäer in Richtung Jerusalem. Es war ein Krieg im Namen der Religion, mit Gewalt auf allen Seiten. Wir schauen von beiden Seiten darauf: aus Europa und aus der muslimischen Welt.',
  miraStimmung:'ernst',
  bilder:['kreuzzug_jerusalem'],
  text:[
    '## Der Aufruf von Clermont',
    'Im 11. Jahrhundert eroberten die türkischen **Seldschuken** große Teile Kleinasiens vom Byzantinischen Reich. Der Kaiser in Konstantinopel bat den Papst um Hilfe. Am **27. November 1095** rief **Papst Urban II.** in **Clermont** (Frankreich) die Christen auf, den Christen im Osten zu helfen und **Jerusalem** mit dem Grab Christi zu „befreien“. Wer mitzog, dem versprach er den **Erlass aller Sündenstrafen**. Die Menge soll gerufen haben: **„Deus lo vult – Gott will es!“** Die Teilnehmer nähten sich ein **Kreuz** auf die Kleidung – daher der Name **Kreuzzug**.',
    'Die Gründe der Kreuzfahrer waren unterschiedlich: tiefe **Frömmigkeit** und die Hoffnung auf Vergebung, aber auch Abenteuerlust, Hoffnung auf **Land und Beute** (besonders für jüngere Adelssöhne ohne Erbe) und Flucht vor Armut und Schulden.',
    '## Gewalt schon in Europa',
    'Bevor die Heere aufbrachen, zogen ungeordnete Scharen los. Im Frühjahr **1096** ermordeten Kreuzfahrer in **Speyer, Worms, Mainz** und anderen Städten am Rhein Tausende **Juden** – sie sahen in ihnen „Feinde Christi“ vor der eigenen Haustür. Die Bischöfe konnten oder wollten die Gemeinden oft nicht schützen.',
    '## Die Eroberung Jerusalems',
    'Nach drei Jahren mit Kämpfen, Hunger und Seuchen erreichte das Ritterheer Jerusalem. Am **15. Juli 1099** eroberte es die Stadt und richtete ein **Blutbad** an: Muslimische und jüdische Bewohner wurden in großer Zahl getötet. Die Kreuzfahrer gründeten im Nahen Osten mehrere **Kreuzfahrerstaaten**, darunter das Königreich Jerusalem.',
    '## Saladin und die weiteren Kreuzzüge',
    'In den folgenden Jahrzehnten einigten sich muslimische Herrscher gegen die Eindringlinge. **1187** eroberte **Sultan Saladin** Jerusalem zurück – ohne ein Massaker; viele Christen durften gegen Lösegeld abziehen. Daraufhin brach der **Dritte Kreuzzug** auf, an dem auch Kaiser **Friedrich Barbarossa** teilnahm; er ertrank 1190 in Kleinasien. Der König von England, **Richard Löwenherz**, erreichte nur einen Vertrag, der christlichen Pilgern den Besuch Jerusalems erlaubte.',
    'Der **Vierte Kreuzzug** erreichte das Heilige Land gar nicht: **1204** plünderten die Kreuzfahrer stattdessen das christliche **Konstantinopel**. **1291** fiel mit **Akkon** die letzte Festung der Kreuzfahrer.',
    '## Folgen',
    'Militärisch scheiterten die Kreuzzüge. Sie kosteten Hunderttausende Menschen das Leben und vertieften Misstrauen und **Feindschaft** zwischen Christen und Muslimen, zwischen West- und Ostkirche und gegenüber Juden. Gleichzeitig nahmen **Handel** und Austausch zu: Italienische Handelsstädte wie Venedig und Genua wurden reich; Waren wie **Gewürze, Zucker, Seide** und manches Wissen gelangten nach Europa – allerdings kam viel davon auch über Spanien und Sizilien.'
  ],
  einfach:[
    '**1095** rief **Papst Urban II.** zum Krieg auf. Die Christen sollten **Jerusalem** erobern.',
    'Die Kämpfer trugen ein **Kreuz**. Darum heißt der Krieg **Kreuzzug**.',
    'Manche zogen aus Glauben mit, andere wollten **Land und Reichtum**.',
    '**1096** töteten Kreuzfahrer in Städten am Rhein viele **Juden**.',
    '**1099** eroberten die Kreuzfahrer Jerusalem und töteten sehr viele Menschen.',
    '**1187** eroberte **Sultan Saladin** Jerusalem zurück.',
    'Die Kreuzzüge brachten viel **Leid** und Feindschaft. Aber auch der **Handel** mit dem Orient nahm zu.'
  ],
  vertiefung:[
    {titel:'Die Kreuzzüge aus muslimischer Sicht', text:[
      'Für die Muslime waren die Kreuzfahrer **„Franken“** – grausame, aber tapfere Eindringlinge aus einer fremden, weniger entwickelten Welt. Der arabische Ritter **Usama ibn Munqidh** (1095–1188) beschrieb in seinen Erinnerungen, wie fränkische Ärzte einem Kranken mit der Axt das Bein abhackten und er daran starb, während ein arabischer Arzt mit Umschlägen geholfen hätte. Er erzählt aber auch von Freundschaften mit einzelnen Franken.',
      'Lange spielten die Kreuzzüge in der arabischen Erinnerung keine große Rolle. Erst im 19. und 20. Jahrhundert wurden sie dort zum Symbol für die Einmischung Europas – bis heute.'
    ]}
  ],
  wusstest:[
    'Der sogenannte **Kinderkreuzzug** von 1212 ist zum Teil Legende; tatsächlich zogen damals junge Leute und Arme ohne Waffen los – fast alle kamen nie an.',
    'Ritterorden wie die **Templer** und der **Deutsche Orden** entstanden während der Kreuzzüge.',
    'Saladin gilt in Europa schon im Mittelalter als **edler Gegner**; Lessing machte ihn in „Nathan der Weise“ (1779) zum Vorbild der Toleranz.'
  ],
  quelle:{
    titel:'Zwei Berichte über den 15. Juli 1099',
    text:'**Christlicher Bericht:** „Als unsere Leute in die Stadt eindrangen, verfolgten sie die Sarazenen und töteten sie bis zum Tempel Salomos. … Dort war ein solches Gemetzel, dass die Unseren bis zu den Knöcheln im Blut wateten.“<br><br>**Muslimischer Bericht:** „Die Franken nahmen die Stadt ein. Die Bevölkerung wurde eine Woche lang niedergemacht. … In der Al-Aqsa-Moschee töteten die Franken mehr als 70.000 Menschen, darunter viele Imame, Gelehrte und fromme Männer.“',
    herkunft:'Christlich: Gesta Francorum (Taten der Franken), anonymer Kreuzfahrer, um 1100. Muslimisch: Ibn al-Athir (1160–1233), Die vollkommene Geschichte, über 100 Jahre später. Beide gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Was berichten beide Quellen übereinstimmend?', 'Wie bewertet der christliche Autor das Geschehen? Achte auf die Wörter „unsere Leute“ und „die Unseren“.', 'Die Zahl 70.000 halten Historiker für stark übertrieben. Warum könnte Ibn al-Athir sie genannt haben?', 'Was lernst du daraus über den Umgang mit Quellen zu Kriegen?'],
    hilfe:'Übereinstimmung: Eroberung, Massaker an der Bevölkerung, Tempelbezirk/Moschee. Christlicher Autor: stolz, Partei der Sieger, keine Kritik am Gemetzel. Übertriebene Zahl: Grausamkeit der Franken betonen, Anklage, späte Überlieferung. Lehre: Perspektive, Zeitabstand und Absicht prüfen, mehrere Quellen vergleichen.'
  },
  glossar:[
    ['Kreuzzug','Von der Kirche ausgerufener Krieg gegen „Ungläubige“, v. a. um Jerusalem (1096–1291).'],
    ['Seldschuken','Türkische Dynastie, die im 11. Jh. Teile des Nahen Ostens und Kleinasiens eroberte.'],
    ['Kreuzfahrerstaaten','Von Kreuzfahrern gegründete Herrschaften im Nahen Osten.'],
    ['Sultan','Titel eines muslimischen Herrschers.'],
    ['Pogrom','Gewalttätige Ausschreitungen gegen eine Minderheit, oft gegen Juden.']
  ],
  merksatz:'1095 rief Papst Urban II. zum Kreuzzug auf, um Jerusalem zu erobern. 1096 ermordeten Kreuzfahrer Tausende Juden am Rhein; 1099 eroberten sie Jerusalem mit einem Massaker. 1187 nahm Sultan Saladin die Stadt zurück; 1291 fiel die letzte Kreuzfahrerfestung Akkon. Die Kreuzzüge brachten Leid und Feindschaft, förderten aber auch Handel und Austausch.',
  quiz:[
    {f:'Wer rief 1095 zum ersten Kreuzzug auf?', a:['Kaiser Heinrich IV.','Papst Urban II.','Karl der Große','Saladin'], r:1, e:''},
    {f:'Was geschah 1096 in Speyer, Worms und Mainz?', a:['Feste für die Kreuzfahrer','Kreuzfahrer ermordeten viele Juden','Gründung von Universitäten','Krönung eines Kaisers'], r:1, e:''},
    {f:'Wer eroberte Jerusalem 1187 zurück?', a:['Richard Löwenherz','Saladin','Barbarossa','Urban II.'], r:1, e:''},
    {f:'Was geschah 1204?', a:['Kreuzfahrer plünderten Konstantinopel.','Jerusalem wurde befreit.','Der letzte Kreuzzug endete.','Saladin starb.'], r:0, e:''},
    {f:'Welche Folge hatten die Kreuzzüge?', a:['dauerhafter Frieden','mehr Handel, aber auch tiefe Feindschaft','das Ende des Islam','das Ende des Papsttums'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Aufruf von Clermont', j:1095, jt:'1095'},
    {t:'Judenmorde am Rhein', j:1096, jt:'1096'},
    {t:'Eroberung Jerusalems durch Kreuzfahrer', j:1099, jt:'1099'},
    {t:'Saladin erobert Jerusalem zurück', j:1187, jt:'1187'},
    {t:'Barbarossa ertrinkt', j:1190, jt:'1190'},
    {t:'Plünderung Konstantinopels', j:1204, jt:'1204'},
    {t:'Fall von Akkon', j:1291, jt:'1291'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Warum zogen sie mit?', anweisung:'War das ein religiöser oder ein weltlicher Grund?', kategorien:['religiöser Grund','weltlicher Grund'], items:[['Erlass der Sündenstrafen',0],['Hoffnung auf Land',1],['Pilgerfahrt zum Grab Christi',0],['Flucht vor Schulden',1],['Abenteuerlust',1],['„Gott will es“',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'1095 rief Papst {Urban II.} zum Kreuzzug auf. Ziel war die Stadt {Jerusalem}. 1096 wurden in Städten am Rhein viele {Juden} ermordet. 1099 eroberten die Kreuzfahrer Jerusalem. 1187 eroberte Sultan {Saladin} die Stadt zurück. 1291 fiel {Akkon}.', extra:['Gregor VII.','Rom','Barbarossa']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Saladin ließ bei der Rückeroberung 1187 alle Christen töten.', false, 'Viele durften gegen Lösegeld abziehen.'],
      ['Der Vierte Kreuzzug richtete sich gegen ein christliches Reich.', true, 'Plünderung Konstantinopels 1204.'],
      ['Die Kreuzzüge erreichten ihr Ziel dauerhaft.', false, ''],
      ['Venedig und Genua profitierten vom Handel.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Lege eine Tabelle an: Ursachen – Verlauf – Folgen der Kreuzzüge.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Der Weg nach Jerusalem', auftrag:'Zeichne auf einer Karte den Weg des Ersten Kreuzzugs (Clermont – Rhein – Konstantinopel – Antiochia – Jerusalem) mit Jahreszahlen.', kriterien:['Stationen eingezeichnet','Jahreszahlen','Legende']},
    {typ:'schreiben', stufe:2, titel:'Zwei Briefe aus Jerusalem 1099', auftrag:'Schreibe zwei Briefe: von einem Kreuzfahrer an seine Familie und von einem jüdischen oder muslimischen Bewohner Jerusalems an einen Verwandten in Kairo.', kriterien:['beide Perspektiven','Fakten aus Text und Quelle','Gefühle','respektvolle Darstellung']},
    {typ:'recherche', stufe:3, titel:'„Heiliger Krieg“ – damals und heute', auftrag:'Recherchiere, wie das Wort „Kreuzzug“ heute in Politik und Medien verwendet wird, und warum diese Verwendung problematisch sein kann. Schreibe einen Kommentar.', fragen:['Beispiele heutiger Verwendung','Wie wird das Wort in der arabischen Welt wahrgenommen?','Warum ist Vorsicht mit religiöser Kriegsrhetorik geboten?'], links:[{titel:'bpb: Kreuzzüge', url:'https://www.bpb.de'}, PW('Kreuzzüge')]}
  ],
  lehrer:'Multiperspektivität (Quellenvergleich christlich/muslimisch) und Verbindung zu ma-juden (Pogrome 1096). Sensibler Gegenwartsbezug in der Profi-Aufgabe.',
  quellen:[
    {titel:'Nikolas Jaspert: Die Kreuzzüge. Darmstadt: WBG, 7. Aufl. 2020'},
    {titel:'Amin Maalouf: Der Heilige Krieg der Barbaren. Die Kreuzzüge aus der Sicht der Araber. München: dtv'},
    PW('Kreuzzüge'),
    KLEX('Kreuzzug')
  ]
};

GB.themen['ma-stadt'] = {
  mira:'Um 1100 gab es in Deutschland nur wenige Städte. 300 Jahre später waren es Tausende. In den Städten entstand etwas Neues: Menschen, die weder Bauern noch Adlige waren, sondern <b>Bürger</b> – mit eigenen Rechten. Und Freiburg im Breisgau ist eine der ersten geplanten Gründungsstädte.',
  bilder:['ulmer_muenster','freiburg'],
  text:[
    '## Eine Welle von Stadtgründungen',
    'Ab dem 11. Jahrhundert wuchs die Bevölkerung Europas. Die Landwirtschaft brachte mehr Ertrag, Handel und Handwerk nahmen zu. Städte entstanden an **Bischofssitzen**, bei **Burgen** und **Klöstern**, an **Flussübergängen** und **Handelsstraßen** – und viele wurden von Fürsten **gezielt gegründet**, weil Städte Steuern, Zölle und Ansehen brachten. Um 1100 gab es im deutschen Raum nur wenige Dutzend Städte, um 1400 etwa **3000 bis 4000**. Die meisten hatten nur wenige hundert bis einige tausend Einwohner.',
    'Die Herzöge von **Zähringen** gründeten **1120** die Stadt **Freiburg im Breisgau**. Sie gaben ihr einen Marktplatz, ein regelmäßiges Straßennetz und günstige Rechte, um Kaufleute anzulocken. Auch **Villingen** und **Bern** (Schweiz) gehören zu den sogenannten Zähringerstädten.',
    '## Stadtluft macht frei',
    'Eine Stadt hatte eigene Rechte (**Stadtrecht**): Sie durfte einen **Markt** abhalten, eine **Mauer** bauen, eigene Gesetze und ein eigenes **Gericht** haben. Wer als Bürger in der Stadt lebte, war persönlich **frei** – er musste keine Frondienste mehr leisten. Ein Grundsatz lautete später: **„Stadtluft macht frei nach Jahr und Tag.“** Ein abhängiger Bauer, der in die Stadt floh und dort ein Jahr und einen Tag lebte, ohne von seinem Herrn zurückgefordert zu werden, wurde frei. Viele Menschen zogen deshalb vom Land in die Städte.',
    '## Wer regiert die Stadt?',
    'Zunächst bestimmte der **Stadtherr** (ein Fürst oder Bischof). Mit der Zeit erkämpften sich viele Städte Selbstverwaltung. Es regierte der **Rat** mit dem **Bürgermeister**. Im Rat saßen zuerst nur die reichen **Kaufmannsfamilien** (Patrizier). Im 14. Jahrhundert erkämpften die **Handwerker** in vielen Städten in teils blutigen Auseinandersetzungen eine Beteiligung. Städte, die nur dem Kaiser unterstanden, hießen **Reichsstädte**. Davon gab es im Südwesten besonders viele: **Ulm, Esslingen, Reutlingen, Ravensburg, Biberach, Überlingen, Pfullendorf** und andere.',
    '## Zünfte und Gilden',
    'Die Handwerker eines Berufes – Bäcker, Schmiede, Weber, Gerber – schlossen sich zu **Zünften** zusammen, Kaufleute zu **Gilden**. Die Zunft regelte alles: wer ein Handwerk ausüben durfte (Zunftzwang), wie viele Meister es gab, die **Qualität** und die **Preise** der Waren, die Ausbildung vom **Lehrling** über den **Gesellen** zum **Meister**. Sie half Mitgliedern in Not und Witwen. Gesellen gingen oft auf **Wanderschaft** durch andere Städte.',
    '## Leben in der Stadt',
    'Die Häuser standen dicht an dicht, viele aus Fachwerk; **Brände** waren eine große Gefahr. Die Straßen waren eng und oft schmutzig, Abfall und Abwasser landeten auf der Straße oder im Bach. Schweine liefen frei herum. Nicht alle Einwohner waren Bürger mit vollen Rechten: Es gab **Mägde, Knechte, Tagelöhner, Bettler** und die **jüdische Gemeinde**, die eigene, eingeschränkte Rechte hatte. Stolz zeigten die Bürger ihren Reichtum mit **Rathäusern** und riesigen **Kirchen**: Der Grundstein des **Ulmer Münsters** wurde **1377** gelegt – bezahlt von den Ulmer Bürgern. Sein Turm ist mit 161,5 Metern bis heute der höchste Kirchturm der Welt.'
  ],
  einfach:[
    'Ab etwa 1100 entstanden in Deutschland sehr viele **Städte**.',
    'Die Herzöge von Zähringen gründeten **1120** die Stadt **Freiburg**.',
    'In der Stadt waren die Menschen **frei**. Man sagte: „**Stadtluft macht frei.**“',
    'Die Stadt wurde von einem **Rat** und einem **Bürgermeister** regiert.',
    'Handwerker waren in **Zünften** organisiert. Die Zunft bestimmte Preise, Qualität und Ausbildung.',
    'In der Stadt war es eng, schmutzig und es gab oft **Brände**.',
    'Die Ulmer Bürger bauten das **Ulmer Münster**. Es hat den höchsten Kirchturm der Welt.'
  ],
  vertiefung:[
    {titel:'Die Ravensburger Handelsgesellschaft', text:[
      'Von etwa **1380 bis 1530** bestand in Ravensburg die **Große Ravensburger Handelsgesellschaft** – eines der größten Handelsunternehmen Europas. Ihre Kaufleute handelten mit **Leinwand** aus Oberschwaben und dem Bodenseeraum, mit Safran, Zucker und Gewürzen und hatten Niederlassungen in Italien, Spanien, Frankreich und den Niederlanden.',
      'Die Gesellschaft gehörte vielen Familien gemeinsam – ein früher Vorläufer heutiger Unternehmen.'
    ]}
  ],
  region:{titel:'Städte im Südwesten', text:'Viele Städte im Land wurden im Mittelalter gegründet oder erhielten damals ihr Stadtrecht. **Sigmaringen** wird 1077 als Burg erstmals erwähnt und erhielt im 13. Jahrhundert Stadtrecht; **Pfullendorf** wurde 1220 Reichsstadt. In **Biberach**, **Ravensburg** und **Isny** sind die Stadtmauern mit Toren und Türmen teilweise erhalten. Typisch für Gründungsstädte sind breite **Marktstraßen** wie in Rottweil oder Villingen.'},
  wusstest:[
    'In Freiburg fließen bis heute die **Bächle** durch die Altstadt – kleine Wasserläufe, die im Mittelalter Brauchwasser lieferten und zum Löschen dienten.',
    'Die **Elle** als Längenmaß hing oft an der Kirche oder am Rathaus, damit Käufer nachmessen konnten.',
    'Der Spruch „Stadtluft macht frei“ wurde in dieser Form erst im 19. Jahrhundert geprägt – das Rechtsprinzip ist aber mittelalterlich.'
  ],
  quelle:{
    titel:'Aus dem Gründungsrecht von Freiburg',
    text:'Kund sei allen, dass ich, Konrad, auf meinem eigenen Grund Freiburg als Marktort gegründet habe, im Jahr 1120. … Jedem Kaufmann habe ich ein Grundstück zum Bau eines Hauses gegeben. … Ich verspreche allen, die zu meinem Markt kommen, Frieden und Schutz in meinem Gebiet. Wird einer beraubt, so werde ich ihm den Schaden ersetzen, wenn er den Räuber nennt. … Stirbt einer meiner Bürger, so soll seine Frau mit den Kindern alles besitzen, was ihr Mann hinterlassen hat.',
    herkunft:'Gründungsurkunde Freiburgs (Marktrecht Konrads von Zähringen), 1120; in späteren Fassungen überliefert; gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Welche Vorteile verspricht Konrad den Kaufleuten?', 'Warum war es für Konrad wichtig, Kaufleute anzulocken?', 'Was sagt die Regel über Erbschaft über die Stellung der Bürger aus (im Vergleich zu abhängigen Bauern)?', 'Überlege: Mit welchen Vorteilen werben Städte heute um neue Firmen und Einwohner?'],
    hilfe:'Grundstück für ein Haus, Frieden und Schutz, Schadenersatz bei Raub, freies Erbrecht. Kaufleute bringen Handel, Steuern, Zölle, Wohlstand und Macht. Freies Erbrecht: Besitz bleibt in der Familie, kein Herr nimmt etwas (anders als beim „Besthaupt“ der Hörigen). Heute: günstige Grundstücke, Steuervorteile, Infrastruktur, Sicherheit, Schulen.'
  },
  glossar:[
    ['Stadtrecht','Besondere Rechte einer Stadt: Markt, Mauer, eigenes Gericht, Selbstverwaltung.'],
    ['Bürger','Freier Einwohner einer Stadt mit Bürgerrecht.'],
    ['Zunft','Zusammenschluss der Handwerker eines Berufs.'],
    ['Reichsstadt','Stadt, die direkt dem Kaiser unterstand.'],
    ['Patrizier','Reiche, führende Familien einer Stadt.']
  ],
  merksatz:'Ab dem 11./12. Jahrhundert entstanden Tausende Städte, viele als gezielte Gründungen wie Freiburg (1120). Mit dem Stadtrecht erhielten sie Markt, Mauer, Gericht und Selbstverwaltung; die Bürger waren persönlich frei („Stadtluft macht frei“). Rat und Bürgermeister regierten, Handwerker waren in Zünften organisiert. Im Südwesten gab es besonders viele Reichsstädte wie Ulm, Ravensburg oder Biberach.',
  quiz:[
    {f:'Wer gründete 1120 Freiburg im Breisgau?', a:['die Staufer','Konrad von Zähringen','Karl der Große','der Papst'], r:1, e:''},
    {f:'Was bedeutet „Stadtluft macht frei“?', a:['In der Stadt ist die Luft sauber.','Wer ein Jahr und einen Tag in der Stadt lebte, wurde frei.','Steuern sind abgeschafft.','Jeder darf König werden.'], r:1, e:''},
    {f:'Was regelte eine Zunft?', a:['die Wahl des Papstes','Preise, Qualität und Ausbildung im Handwerk','die Ritterturniere','die Kriege'], r:1, e:''},
    {f:'Was ist eine Reichsstadt?', a:['eine Stadt mit reichen Bürgern','eine Stadt, die direkt dem Kaiser unterstand','die Hauptstadt','eine Stadt ohne Mauer'], r:1, e:''},
    {f:'Was gilt für das Ulmer Münster?', a:['Es wurde von Mönchen bezahlt.','Es hat den höchsten Kirchturm der Welt.','Es ist eine Burg.','Es steht in Freiburg.'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Gründung Freiburgs', j:1120, jt:'1120'},
    {t:'Pfullendorf wird Reichsstadt', j:1220, jt:'1220'},
    {t:'Grundsteinlegung des Ulmer Münsters', j:1377, jt:'1377'},
    {t:'Große Ravensburger Handelsgesellschaft entsteht', j:1380, jt:'um 1380'},
    {t:'Der Turm des Ulmer Münsters wird vollendet', j:1890, jt:'1890'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Von der Lehre zum Meister', anweisung:'Ordne zu.', paare:[['Lehrling','lernt das Handwerk beim Meister'],['Geselle','ausgebildet, geht auf Wanderschaft'],['Meister','führt eine eigene Werkstatt'],['Zunft','Vereinigung der Handwerker'],['Gilde','Vereinigung der Kaufleute']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Eine Stadt mit eigenen Rechten hatte das {Stadtrecht}. Die Stadt wurde vom {Rat} und dem Bürgermeister regiert. Wer in der Stadt lebte, war persönlich {frei}. Handwerker schlossen sich zu {Zünften} zusammen. Städte, die direkt dem Kaiser unterstanden, hießen {Reichsstädte}. Freiburg wurde {1120} gegründet.', extra:['Lehnsrecht','Bischof','Klöstern','1077']},
    {typ:'kategorien', titel:'Land oder Stadt?', anweisung:'Wo lebte man eher so?', kategorien:['auf dem Land','in der Stadt'], items:[['Frondienst für den Grundherrn',0],['Markt jede Woche',1],['Zunft regelt die Arbeit',1],['Dreifelderwirtschaft',0],['persönlich frei',1],['Heiratserlaubnis vom Herrn nötig',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Alle Einwohner einer Stadt hatten volle Bürgerrechte.', false, 'Mägde, Knechte, Tagelöhner, Juden u. a. hatten weniger Rechte.'],
      ['Brände waren in mittelalterlichen Städten eine große Gefahr.', true, ''],
      ['Im Rat saßen von Anfang an alle Handwerker.', false, 'Zuerst nur Patrizier; Handwerker erkämpften sich später Sitze.'],
      ['In Ravensburg gab es ein großes Handelsunternehmen.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne den Plan einer mittelalterlichen Stadt mit Mauer, Toren, Markt, Kirche, Rathaus, Zunfthäusern und Gassen.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Zunftzeichen', auftrag:'Gestalte drei Zunftschilder (z. B. Bäcker, Schmied, Schuster) und erkläre die Symbole.', kriterien:['drei Zünfte','passende Symbole','Erklärung']},
    {typ:'plakat', stufe:2, titel:'Unsere Stadt im Mittelalter', auftrag:'Recherchiere die mittelalterliche Geschichte deines Schul- oder Wohnorts (oder einer Stadt in der Nähe). Gestalte ein Plakat.', kriterien:['Gründung / erste Erwähnung','Stadtherr','was aus dem Mittelalter erhalten ist (Mauer, Tor, Kirche, Rathaus)','alter Stadtplan oder Skizze','Quellenangaben'], links:[{titel:'LEO-BW', url:'https://www.leo-bw.de'}]},
    {typ:'schreiben', stufe:3, titel:'Flucht in die Stadt', auftrag:'Schreibe eine Erzählung: Ein höriger Bauer flieht 1250 nach Ravensburg. Was erlebt er im ersten Jahr? Schafft er es, frei zu werden?', kriterien:['Gründe für die Flucht','Leben in der Stadt (Arbeit, Wohnen, Zunft)','Regel „Jahr und Tag“','historisch stimmige Details']}
  ],
  lehrer:'Starker Regionalbezug (Freiburg, Reichsstädte Oberschwabens, Ravensburger Handelsgesellschaft). Quelle Freiburger Gründungsurkunde gut für Gegenwartsbezug (Standortwerbung).',
  quellen:[
    {titel:'Eberhard Isenmann: Die deutsche Stadt im Mittelalter 1150–1550. Köln: Böhlau, 2. Aufl. 2014'},
    {titel:'Stadt Freiburg: Stadtgeschichte', url:'https://www.freiburg.de'},
    {titel:'Ulmer Münster', url:'https://www.ulmer-muenster.de'},
    PW('Stadt im Mittelalter'),
    KLEX('Stadt im Mittelalter')
  ]
};
})();
