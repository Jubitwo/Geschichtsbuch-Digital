/* Epoche 2: Frühe Hochkulturen – Teil 2 (Ägypten) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };
var TUE = {titel:'Museum der Universität Tübingen MUT (Ägyptische Sammlung, Schloss Hohentübingen)', url:'https://www.unimuseum.uni-tuebingen.de'};

GB.themen['hk-nil'] = {
  mira:'Stell dir eine Landkarte vor: links und rechts nur Wüste, gelb und rot. Und mitten hindurch ein schmales, grünes Band. Dieses Band ist <b>Ägypten</b>. Ohne den Nil gäbe es hier fast nur Sand.',
  bilder:['nil_satellit','schaduf'],
  text:[
    '## Ein Geschenk des Nils',
    'Der griechische Geschichtsschreiber **Herodot** besuchte Ägypten um 450 v. Chr. und schrieb, Ägypten sei **„ein Geschenk des Nils“**. Der Nil ist mit rund **6650 Kilometern** einer der längsten Flüsse der Erde. Er fließt von Süden nach Norden durch die Wüste und mündet in einem breiten **Delta** ins Mittelmeer. Nur entlang seiner Ufer konnten Menschen Ackerbau treiben.',
    '## Die Nilschwemme',
    'Jedes Jahr im Sommer schwoll der Nil stark an, weil es im Hochland von **Äthiopien** heftig regnete. Von etwa Juli bis Oktober überflutete er das Land. Wenn das Wasser zurückging, blieb fruchtbarer, schwarzer **Schlamm** auf den Feldern liegen. Die Ägypter nannten ihr Land deshalb **Kemet – „das schwarze Land“** –, im Gegensatz zur Wüste, dem „roten Land“.',
    'Nach dem Nil richteten sie ihr ganzes Jahr aus. Es hatte **drei Jahreszeiten**: **Achet** (Überschwemmung), **Peret** (Aussaat und Wachstum) und **Schemu** (Ernte). Ihr Kalender hatte **365 Tage**. Den Beginn der Flut kündigte das Wiedererscheinen des hellen Sterns **Sirius** am Morgenhimmel an.',
    '## Arbeit am Fluss',
    'Die Bauern legten **Kanäle, Dämme und Becken** an, um das Wasser zu halten und auf die Felder zu leiten. Mit dem **Schaduf**, einem Hebebalken mit Eimer, hoben sie Wasser auf höher gelegene Felder. An **Nilometern** (Treppen mit Markierungen) maßen Beamte die Höhe der Flut. So konnten sie vorhersagen, wie gut die Ernte wird – und wie viele **Abgaben** die Bauern leisten mussten.',
    'Hohe Fluten brachten Überfluss, zu niedrige **Hunger**. Deshalb legte der Staat **Speicher** für Getreide an. Der Nil war außerdem die wichtigste **Verkehrsstraße**: Schiffe transportierten Getreide, Steine für Bauten und Menschen. Mit der Strömung fuhr man nach Norden, mit dem Wind (der meist von Norden weht) unter Segel nach Süden.',
    '## Ein Reich entsteht',
    'Zunächst gab es **Oberägypten** im Süden und **Unterägypten** im Norden. Um **3100/3000 v. Chr.** wurden beide zu einem Reich vereinigt. Der König trug seitdem eine **Doppelkrone**. Die Geschichte des alten Ägypten dauerte rund **3000 Jahre**, bis zum Tod der letzten Königin **Kleopatra** 30 v. Chr., als Ägypten römisch wurde. Historiker teilen sie in das **Alte, Mittlere und Neue Reich** ein, mit Zeiten des Zerfalls dazwischen.'
  ],
  einfach:[
    'Ägypten liegt in der **Wüste**. Nur am **Nil** kann man Felder anlegen.',
    'Jedes Jahr im Sommer gab es eine **Überschwemmung**. Danach lag fruchtbarer schwarzer **Schlamm** auf den Feldern.',
    'Das Jahr hatte drei Jahreszeiten: **Überschwemmung, Aussaat, Ernte**. Der Kalender hatte 365 Tage.',
    'Die Bauern bauten **Kanäle** und Dämme. Mit dem **Schaduf** hoben sie Wasser auf die Felder.',
    'Der Nil war auch die wichtigste **Straße**. Schiffe brachten Getreide und Steine.',
    'Um 3000 v. Chr. wurden Ober- und Unterägypten ein Reich. Der König hieß **Pharao**.'
  ],
  vertiefung:[
    {titel:'Der Nil heute', text:[
      '1970 wurde bei **Assuan** ein riesiger Staudamm fertig. Seitdem gibt es keine jährliche Überschwemmung mehr. Ägypten gewinnt Strom und kann ganzjährig bewässern. Aber der fruchtbare Schlamm bleibt im Stausee, die Bauern müssen **Kunstdünger** einsetzen, und das Delta wird kleiner.',
      'Heute baut Äthiopien am Blauen Nil einen eigenen großen Damm. Zwischen den Staaten gibt es Streit um das Wasser – der Nil ist bis heute eine **Lebensader**.'
    ]}
  ],
  wusstest:[
    'Über **90 Prozent** der Ägypter leben bis heute in dem schmalen Streifen entlang des Nils und im Delta.',
    'Unser Kalender mit 365 Tagen geht über die Römer auf den **ägyptischen Kalender** zurück.',
    'Die Ägypter maßen Felder nach jeder Flut **neu** aus, weil der Schlamm die Grenzsteine verschob – das förderte die Geometrie.'
  ],
  quelle:{
    titel:'Ein Lied an den Nil',
    text:'Gegrüßt seist du, Nil, der aus der Erde hervorkommt, um Ägypten am Leben zu erhalten! … Der die Felder bewässert, … der Gerste wachsen lässt und Emmer, … Ist er träge, dann verkümmern die Nasen und jedermann verarmt. … Kommt er, dann ist das Land voller Jubel.',
    herkunft:'Aus einem ägyptischen Nil-Hymnus, überliefert auf Papyri des Neuen Reiches (um 1200 v. Chr.); gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Wie wird der Nil in dem Lied dargestellt? Achte auf die Wörter.', 'Was passiert, wenn der Nil „träge“ ist? Erkläre mit dem Sachtext.', 'Warum verehrten die Ägypter den Nil wie einen Gott?'],
    hilfe:'Der Nil wird wie eine Person/ein Gott angesprochen, der Leben spendet. „Träge“ = zu niedrige Flut → Missernte, Hunger, Armut („Nasen verkümmern“ = Menschen leiden). Verehrung: Alles Leben hing von der Flut ab; man wollte sie durch Gebete und Opfer günstig stimmen (Flutgott Hapi).'
  },
  glossar:[
    ['Nilschwemme','Jährliche Überschwemmung des Nils im Sommer, die fruchtbaren Schlamm brachte.'],
    ['Delta','Mündungsgebiet eines Flusses, das sich in viele Arme verzweigt.'],
    ['Schaduf','Hebebalken mit Eimer und Gegengewicht zum Wasserschöpfen.'],
    ['Nilometer','Messstelle, an der die Höhe des Nilwassers abgelesen wurde.'],
    ['Pharao','Titel des ägyptischen Königs.']
  ],
  merksatz:'Ägypten verdankt seine Existenz dem Nil. Die jährliche Nilschwemme brachte Wasser und fruchtbaren Schlamm. Für Kanäle, Vorräte und Abgaben war Organisation nötig. Um 3000 v. Chr. wurden Ober- und Unterägypten zu einem Reich vereinigt, das rund 3000 Jahre bestand.',
  quiz:[
    {f:'Warum nannte Herodot Ägypten ein „Geschenk des Nils“?', a:['Weil der Nil Gold brachte','Weil ohne den Nil in der Wüste kein Ackerbau möglich wäre','Weil der Nil eine Grenze war','Weil der Pharao den Nil verschenkte'], r:1, e:''},
    {f:'Was blieb nach der Überschwemmung auf den Feldern zurück?', a:['Salz','Sand','fruchtbarer Schlamm','Steine'], r:2, e:'Daher der Name Kemet, „schwarzes Land“.'},
    {f:'Wozu diente ein Schaduf?', a:['zum Wasserschöpfen','zum Fischen','zum Messen der Zeit','zum Pflügen'], r:0, e:'Ein Hebebalken mit Eimer und Gegengewicht.'},
    {f:'Was kündigte den Beginn der Flut an?', a:['ein Erdbeben','der Stern Sirius am Morgenhimmel','ein Vollmond','Schnee'], r:1, e:'Die Ägypter beobachteten den Himmel genau.'}
  ],
  sortieren:{anweisung:'Bringe die drei Jahreszeiten und ihre Arbeiten in die richtige Reihenfolge – beginne mit der Flut.', items:[
    {t:'Achet: Der Nil überflutet das Land', j:1, jt:'ca. Juli–Oktober'},
    {t:'Peret: Aussaat im feuchten Schlamm', j:2, jt:'ca. November–Februar'},
    {t:'Schemu: Ernte und Abgaben', j:3, jt:'ca. März–Juni'},
    {t:'Der Sirius erscheint wieder – die nächste Flut kommt', j:4, jt:'Juli'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Der {Nil} fließt durch die Wüste ins Mittelmeer. Jedes Jahr im Sommer gab es eine {Überschwemmung}. Sie brachte fruchtbaren {Schlamm}. Die Ägypter nannten ihr Land {Kemet}. Mit dem {Schaduf} hoben sie Wasser. Um 3000 v. Chr. wurden Ober- und Unterägypten zu einem {Reich} vereinigt.', extra:['Euphrat','Sand','Pflug']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Achet','Zeit der Überschwemmung'],['Peret','Zeit der Aussaat'],['Schemu','Zeit der Ernte'],['Nilometer','Messen der Flut'],['Delta','Mündungsgebiet']]},
    {typ:'kategorien', titel:'Hohe oder niedrige Flut?', anweisung:'Was ist die Folge?', kategorien:['zu niedrige Flut','gute Flut'], items:[['volle Speicher',1],['Hunger und Armut',0],['viele Abgaben an den Pharao',1],['vertrocknete Felder',0],['Jubel im Land',1],['Unruhe im Volk',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Der Nil fließt von Norden nach Süden.', false, 'Er fließt von Süden nach Norden ins Mittelmeer.'],
      ['Die Flut kam durch Regen im Hochland von Äthiopien.', true, ''],
      ['Auch heute überflutet der Nil jedes Jahr das Land.', false, 'Seit dem Assuan-Staudamm (1970) nicht mehr.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne einen Jahreskreis mit den drei Jahreszeiten des Nils und den Arbeiten der Bauern.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Ein Schaduf bauen', auftrag:'Zeichne einen Schaduf und beschrifte: Stütze, Balken, Eimer, Gegengewicht. Erkläre in zwei Sätzen, warum man damit Kraft spart. Profis bauen ein Modell aus Stöcken und Schnur.', kriterien:['vier Teile beschriftet','Hebelprinzip erklärt']},
    {typ:'plakat', stufe:2, titel:'Der Nil – Lebensader Ägyptens', auftrag:'Gestalte ein Plakat mit Karte (Nil, Delta, Ober-/Unterägypten, Wüste) und den wichtigsten Infos.', kriterien:['Karte mit Farben (schwarzes/rotes Land)','Nilschwemme erklärt','drei Jahreszeiten','Nil als Verkehrsweg','ein Zitat (Herodot)']},
    {typ:'recherche', stufe:3, titel:'Streit ums Nilwasser heute', auftrag:'Recherchiere den Konflikt um den äthiopischen Staudamm (GERD) am Blauen Nil. Schreibe einen kurzen Bericht (ca. 150 Wörter) mit den Positionen Äthiopiens und Ägyptens.', fragen:['Was ist der GERD-Staudamm?', 'Warum will Äthiopien ihn?', 'Warum hat Ägypten Angst?', 'Welche Lösungen werden diskutiert?'], links:[{titel:'Bundeszentrale für politische Bildung', url:'https://www.bpb.de', info:'Suchbegriff „Nil Staudamm“'}, {titel:'Tagesschau', url:'https://www.tagesschau.de', info:'Suchbegriff „Nil Staudamm Äthiopien“'}, KLEX('Nil')]}
  ],
  lehrer:'Raumbezug stark machen (Atlas/Satellitenbild). Gegenwartsbezug Wasserkonflikt in der Recherche-Aufgabe (Stufe E).',
  quellen:[
    PW('Nil'),
    {titel:'Herodot: Historien, Buch II (z. B. Reclam oder Kröner)'},
    {titel:'Jan Assmann: Ägypten. Eine Sinngeschichte. München: Hanser 1996'},
    KLEX('Nil')
  ]
};

GB.themen['hk-pharao'] = {
  mira:'Die Pyramiden von Gizeh sind über 4500 Jahre alt – und stehen noch. Wer hat sie gebaut? Sklaven, wie man oft hört? Die Archäologie hat darauf eine überraschende Antwort.',
  miraStimmung:'staunt',
  bilder:['pyramiden','sphinx'],
  text:[
    '## Der Pharao: ein Gott auf Erden',
    'An der Spitze Ägyptens stand der **Pharao**. Das Wort bedeutet ursprünglich „großes Haus“ (gemeint war der Palast). Die Ägypter glaubten, der Pharao sei ein **Gott in Menschengestalt** – der Sohn des Sonnengottes **Re** und die Verkörperung des Himmelsgottes **Horus**. Er sollte die göttliche Ordnung (**Maat**) bewahren, die Feinde abwehren und für eine gute Nilflut sorgen. Ihm gehörte theoretisch das ganze Land.',
    '## Die Gesellschaft als Pyramide',
    'Die Gesellschaft war wie eine Pyramide aufgebaut. Oben stand der Pharao. Unter ihm regierte der **Wesir** (höchster Beamter) mit vielen **Beamten**, dazu die **Priester** und hohe Offiziere. Darunter kamen die **Schreiber**, die Abgaben zählten und Briefe schrieben, dann **Handwerker** und Händler. Die große Mehrheit, etwa neun von zehn Menschen, waren **Bauern**. Sie mussten einen Teil der Ernte abgeben und für den Staat arbeiten (**Frondienst**). Ganz unten standen **Sklaven**, meist Kriegsgefangene; sie waren aber vergleichsweise wenige.',
    'Frauen hatten in Ägypten mehr Rechte als in vielen anderen alten Kulturen: Sie konnten **Besitz** haben, vor Gericht klagen und sich scheiden lassen. Eine Frau, **Hatschepsut**, regierte um 1470 v. Chr. sogar selbst als Pharao.',
    '## Die Pyramiden',
    'Die Pharaonen des **Alten Reiches** ließen sich riesige Gräber bauen. Die erste Pyramide, die **Stufenpyramide des Djoser** (um 2650 v. Chr.), plante der Baumeister **Imhotep**. Die größte ist die **Cheops-Pyramide** in **Gizeh** (um 2580 v. Chr.). Sie war ursprünglich rund **146 Meter** hoch und bestand aus über zwei Millionen Steinblöcken. Über 3800 Jahre lang war sie das höchste Bauwerk der Welt. Vor ihr wacht die **Sphinx**, ein Löwe mit Menschenkopf.',
    '## Wer baute die Pyramiden?',
    'Lange glaubte man, Zehntausende **Sklaven** hätten die Pyramiden unter Peitschenhieben gebaut. Archäologen fanden in Gizeh aber eine **Arbeitersiedlung** mit Bäckereien, Brauereien und Schlafräumen sowie **Friedhöfe der Arbeiter**. Die Skelette zeigen, dass Verletzte **medizinisch versorgt** wurden. Die Arbeiter waren **bezahlte Handwerker** und **Bauern**, die vor allem während der Überschwemmung, wenn auf den Feldern nichts zu tun war, für den Staat arbeiteten – vermutlich einige tausend bis zehntausend gleichzeitig. Bezahlt wurde mit **Brot, Bier** und anderen Lebensmitteln. Leicht war die Arbeit trotzdem nicht.',
    'Aus dem **Neuen Reich** kennen wir sogar den ältesten bekannten **Streik**: Um 1157 v. Chr. legten die Grabbauer von **Deir el-Medina** die Arbeit nieder, weil ihre Lebensmittel nicht geliefert wurden.',
    '## Gräber im Tal der Könige',
    'Im **Neuen Reich** (ab etwa 1550 v. Chr.) ließen sich die Pharaonen nicht mehr in Pyramiden, sondern in versteckten Felsgräbern im **Tal der Könige** bei Theben bestatten. Trotzdem wurden fast alle Gräber schon im Altertum ausgeraubt. Eine Ausnahme ist das Grab des jungen Königs **Tutanchamun**, das **Howard Carter** 1922 fast unberührt entdeckte.'
  ],
  einfach:[
    'Der König von Ägypten hieß **Pharao**. Die Menschen glaubten, er sei ein **Gott**.',
    'Die Gesellschaft war wie eine **Pyramide**: oben der Pharao, dann Beamte und Priester, dann Schreiber, dann Handwerker. Die meisten Menschen waren **Bauern**. Ganz unten waren wenige **Sklaven**.',
    'Frauen hatten viele Rechte. **Hatschepsut** war sogar Pharao.',
    'Die Pharaonen bauten **Pyramiden** als Gräber. Die größte ist die **Cheops-Pyramide** in Gizeh. Sie ist über 4500 Jahre alt.',
    'Die Pyramiden bauten **keine Sklaven**, sondern **bezahlte Arbeiter** und Bauern. Sie bekamen Brot und Bier.',
    'Später lagen die Gräber im **Tal der Könige**. 1922 wurde das Grab von **Tutanchamun** gefunden.'
  ],
  vertiefung:[
    {titel:'Wie bewegte man die Steine?', text:[
      'Die Blöcke wurden in Steinbrüchen mit Kupfermeißeln und Holzkeilen gebrochen, auf **Schlitten** gezogen und auf dem Nil mit Booten transportiert. Eine Wandmalerei zeigt, wie Arbeiter **Wasser vor den Schlitten gießen**: Nasser Sand verringert die Reibung stark.',
      'Wie die Blöcke nach oben kamen, ist nicht ganz geklärt. Wahrscheinlich nutzte man **Rampen** aus Lehmziegeln und Schutt. 2013 fand man am Roten Meer das **Tagebuch des Beamten Merer**, das den Transport von Kalksteinblöcken für die Cheops-Pyramide beschreibt – der älteste beschriftete Papyrus Ägyptens.'
    ]},
    {titel:'Gehört Nofretete nach Berlin?', text:[
      'Die berühmte Büste der Königin **Nofretete** (um 1340 v. Chr.) fand der deutsche Archäologe Ludwig Borchardt 1912. Sie kam bei einer Fundteilung nach Deutschland und steht heute im **Neuen Museum in Berlin**. Ägypten fordert seit Langem ihre **Rückgabe**. Die Frage, wem solche Kulturgüter gehören, wird heute in vielen Ländern diskutiert.'
    ]}
  ],
  region:{titel:'Ein ägyptisches Grab in Tübingen', text:'Im **Museum der Universität Tübingen** (Schloss Hohentübingen) steht eine echte, über 4400 Jahre alte **Grabkammer aus Gizeh**: die Opferkammer des Beamten **Seschemnofer III.** Ihre Wände sind mit Reliefs bedeckt, die Speisen, Arbeiter und Opfergaben zeigen. Auch das **Badische Landesmuseum in Karlsruhe** besitzt eine große Ägypten-Sammlung.'},
  wusstest:[
    'Die Cheops-Pyramide ist heute etwa **139 Meter** hoch – die glatte Außenverkleidung wurde im Mittelalter als Baumaterial abgetragen.',
    'Kleopatra lebte zeitlich **näher an der Mondlandung** als am Bau der Cheops-Pyramide.',
    'Pharaonen trugen oft einen **künstlichen Bart** als Zeichen ihrer Würde – auch Hatschepsut.'
  ],
  quelle:{
    titel:'Ein Schreiber über die Berufe',
    text:'Ich sah den Schmied bei der Arbeit an seinem Ofen. Seine Finger sind wie Krokodilhaut, er stinkt mehr als Fischlaich. … Der Bauer klagt immer. … Die Steuerbeamten kommen, um die Ernte zu verzeichnen; wenn kein Getreide da ist, schlagen sie ihn. … Siehe, es gibt keinen Beruf ohne einen Vorgesetzten – außer dem des Schreibers: Er ist selbst der Vorgesetzte. Darum werde Schreiber!',
    herkunft:'Aus der „Lehre des Cheti“ (auch „Berufssatire“), ägyptischer Schultext, um 1900 v. Chr., stark gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Wie beschreibt der Text die Arbeit des Schmieds und des Bauern?', 'Welchen Beruf lobt der Text – und warum?', 'Der Text wurde in Schreiberschulen abgeschrieben. Welche Absicht verfolgt er? Ist er eine neutrale Quelle?', 'Was erfährst du trotzdem über die Gesellschaft Ägyptens?'],
    hilfe:'Schmied und Bauer: schmutzig, hart, schlecht behandelt; der Bauer wird von Steuerbeamten geschlagen. Schreiber: angesehen, frei von Vorgesetzten, Macht. Absicht: Schüler motivieren, fleißig zu lernen → übertrieben, einseitig (Satire). Trotzdem: Hinweise auf Abgaben/Steuern, harte Bestrafung, hohes Ansehen der Schreiber, Gesellschaftsschichten.'
  },
  glossar:[
    ['Pharao','Ägyptischer König, der als Gott galt.'],
    ['Wesir','Höchster Beamter Ägyptens, Stellvertreter des Pharao.'],
    ['Frondienst','Pflichtarbeit für den Staat oder den Herrscher.'],
    ['Pyramide','Grabbau mit quadratischer Grundfläche und spitz zulaufenden Seiten.'],
    ['Gesellschaftspyramide','Darstellung der Gesellschaftsschichten: wenige oben, viele unten.']
  ],
  merksatz:'Der Pharao galt als Gott und stand an der Spitze einer streng gegliederten Gesellschaft; die meisten Menschen waren Bauern. Im Alten Reich ließen sich die Pharaonen Pyramiden als Gräber bauen, die größte ist die Cheops-Pyramide (um 2580 v. Chr.). Gebaut wurden sie nicht von Sklaven, sondern von bezahlten Arbeitern und dienstverpflichteten Bauern.',
  quiz:[
    {f:'Was glaubten die Ägypter über den Pharao?', a:['Er war ein gewählter Anführer.','Er war ein Gott in Menschengestalt.','Er war ein Priester ohne Macht.','Er war ein Sklave der Götter.'], r:1, e:''},
    {f:'Welche Gruppe war die größte in Ägypten?', a:['Priester','Schreiber','Bauern','Sklaven'], r:2, e:'Etwa neun von zehn Menschen waren Bauern.'},
    {f:'Wer baute nach heutigem Wissen die Pyramiden?', a:['Außerirdische','Zehntausende Sklaven','bezahlte Arbeiter und dienstverpflichtete Bauern','Griechen'], r:2, e:'Das zeigen Arbeitersiedlung und Arbeitergräber in Gizeh.'},
    {f:'Wessen Grab fand Howard Carter 1922?', a:['Cheops','Tutanchamun','Kleopatra','Hatschepsut'], r:1, e:'Im Tal der Könige.'},
    {f:'Warum war der Beruf des Schreibers so angesehen?', a:['Er war sehr gefährlich.','Nur wenige konnten schreiben; Schreiber verwalteten Abgaben.','Schreiber waren immer Könige.','Weil sie Pyramiden bauten.'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Vereinigung von Ober- und Unterägypten', j:-3000, jt:'um 3100/3000 v. Chr.'},
    {t:'Stufenpyramide des Djoser', j:-2650, jt:'um 2650 v. Chr.'},
    {t:'Cheops-Pyramide in Gizeh', j:-2580, jt:'um 2580 v. Chr.'},
    {t:'Hatschepsut regiert als Pharao', j:-1470, jt:'um 1470 v. Chr.'},
    {t:'Tutanchamun stirbt jung', j:-1323, jt:'um 1323 v. Chr.'},
    {t:'Streik der Grabbauer von Deir el-Medina', j:-1157, jt:'um 1157 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Der König Ägyptens hieß {Pharao}. Sein höchster Beamter war der {Wesir}. Die meisten Menschen waren {Bauern}. Sie mussten {Abgaben} leisten und für den Staat arbeiten. Die größte Pyramide ist die {Cheops-Pyramide}. Gebaut haben sie {bezahlte Arbeiter}.', extra:['Konsul','Sklaven','Händler']},
    {typ:'kategorien', titel:'Oben oder unten?', anweisung:'Ordne die Gruppen in der Gesellschaftspyramide ein.', kategorien:['obere Schichten','untere Schichten'], items:[['Wesir',0],['Bauern',1],['Hohepriester',0],['Kriegsgefangene Sklaven',1],['hohe Beamte',0],['Tagelöhner',1]]},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Imhotep','Baumeister der Stufenpyramide'],['Hatschepsut','Frau als Pharao'],['Howard Carter','fand Tutanchamuns Grab'],['Merer','Beamter mit Transport-Tagebuch'],['Deir el-Medina','Dorf der Grabbauer']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Frauen konnten in Ägypten Besitz haben und sich scheiden lassen.', true, ''],
      ['Die Pyramiden wurden im Neuen Reich gebaut.', false, 'Die großen Pyramiden stammen aus dem Alten Reich.'],
      ['Die Arbeiter in Gizeh wurden bei Verletzungen versorgt.', true, 'Das zeigen verheilte Knochenbrüche.'],
      ['Die Büste der Nofretete steht in Kairo.', false, 'Sie steht im Neuen Museum in Berlin.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne die Gesellschaftspyramide Ägyptens mit sechs Stufen und beschrifte sie.'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Die Cheops-Pyramide', auftrag:'Erstelle einen Steckbrief. Vergleiche die Höhe mit einem bekannten Gebäude in deiner Nähe (z. B. Ulmer Münster, 161,5 m).', vorlageTitel:'Steckbrief: Cheops-Pyramide', felder:['Ort','Bauzeit','Bauherr','Höhe früher/heute','Anzahl der Steine','Wer baute sie?','Vergleich mit einem Gebäude']},
    {typ:'schreiben', stufe:2, titel:'Brief eines Pyramidenarbeiters', auftrag:'Du bist ein Bauer, der während der Nilflut auf der Baustelle in Gizeh arbeitet. Schreibe einen Brief an deine Familie: Arbeit, Essen, Unterkunft, Gefahren, Gefühle.', kriterien:['Briefform','mind. fünf Fakten aus dem Text','nichts Falsches (z. B. keine Peitschen-Sklaven)','Gefühle und Gedanken der Person']},
    {typ:'recherche', stufe:3, titel:'Wem gehört Nofretete?', auftrag:'Recherchiere die Debatte um die Rückgabe der Nofretete-Büste. Erstelle eine Pro-und-Contra-Tabelle und formuliere ein begründetes Urteil.', fragen:['Wie kam die Büste nach Berlin?', 'Mit welchen Argumenten fordert Ägypten sie zurück?', 'Was sagen die Berliner Museen?', 'Wie gehen andere Länder mit ähnlichen Fällen um (z. B. Benin-Bronzen)?'], links:[{titel:'Staatliche Museen zu Berlin – Neues Museum', url:'https://www.smb.museum'}, {titel:'Bundeszentrale für politische Bildung', url:'https://www.bpb.de', info:'Suchbegriff „Raubkunst Rückgabe“'}, KLEX('Nofretete')]}
  ],
  lehrer:'Mythos „Sklaven bauten Pyramiden“ aktiv aufgreifen. Quelle Berufssatire: Quellenkritik (Absicht, Übertreibung). Regionalbezug: Exkursion MUT Tübingen.',
  quellen:[
    TUE,
    {titel:'Badisches Landesmuseum Karlsruhe', url:'https://www.landesmuseum.de'},
    {titel:'Mark Lehner, Zahi Hawass: Giza and the Pyramids. London: Thames & Hudson 2017'},
    {titel:'Pierre Tallet: Les papyrus de la mer Rouge I. Le journal de Merer. Kairo: IFAO 2017'},
    PW('Pyramiden')
  ]
};

GB.themen['hk-religion'] = {
  mira:'Die Ägypter haben enorm viel Zeit, Arbeit und Reichtum in ein einziges Ziel gesteckt: ein <b>ewiges Leben nach dem Tod</b>. Dafür musste man allerdings eine Prüfung bestehen – vor einem Gericht der Götter.',
  miraStimmung:'ernst',
  bilder:['totengericht','kanopen'],
  text:[
    '## Viele Götter',
    'Die Ägypter glaubten an **viele Götter** (Polytheismus). Sie wurden oft als Menschen mit **Tierköpfen** dargestellt, denn Tiere standen für bestimmte Eigenschaften. Die wichtigsten waren: **Re**, der Sonnengott, der jeden Tag mit seiner Barke über den Himmel fährt; **Osiris**, der Herrscher über das Totenreich; seine Frau **Isis**, Göttin der Magie und Mutter; ihr Sohn **Horus** mit dem Falkenkopf, Schutzgott des Königs; **Anubis** mit dem Schakalkopf, Gott der Mumifizierung; **Thot** mit dem Ibiskopf, Gott der Schreiber und der Weisheit, und **Maat**, Göttin der Wahrheit, Gerechtigkeit und Ordnung, erkennbar an einer **Feder**.',
    'Die Götter wohnten in **Tempeln**, zum Beispiel im riesigen Tempelbezirk von **Karnak** bei Theben. Normale Menschen durften das Innerste nicht betreten; nur **Priester** versorgten dort täglich das Götterbild mit Speisen, Kleidung und Gebeten.',
    '## Das Leben nach dem Tod',
    'Die Ägypter glaubten, dass ein Mensch nach dem Tod **weiterleben** kann. Dafür musste der **Körper erhalten** bleiben, denn die Seelenkräfte (**Ka** und **Ba**) brauchten ihn als Heimat. Deshalb wurden die Toten **mumifiziert**.',
    'Die Mumifizierung dauerte etwa **70 Tage**. Die Balsamierer entfernten das Gehirn (durch die Nase) und die inneren Organe. Lunge, Leber, Magen und Darm kamen getrocknet in vier **Kanopenkrüge**. Nur das **Herz** blieb im Körper, denn es galt als Sitz des Verstandes und wurde beim Totengericht gebraucht. Dann wurde der Körper etwa 40 Tage in **Natron** (einem Salz) getrocknet, mit Ölen und Harzen behandelt und in Leinenbinden gewickelt. Zwischen die Binden legte man **Amulette**.',
    'Ins Grab kamen alle Dinge, die der Tote im Jenseits brauchen würde: Speisen, Möbel, Kleidung, Schmuck und kleine Figuren (**Uschebtis**), die für ihn arbeiten sollten. Mumifizieren und reiche Gräber konnten sich allerdings vor allem **Wohlhabende** leisten. Arme Menschen wurden einfacher im Wüstensand bestattet, der ihre Körper oft auf natürliche Weise austrocknete.',
    '## Das Totengericht',
    'Vor dem Eintritt ins Jenseits musste sich der Tote dem **Totengericht** stellen. **Anubis** führte ihn zu einer Waage. Auf der einen Seite lag sein **Herz**, auf der anderen die **Feder der Maat**. Der Tote musste versichern, dass er keine Verbrechen begangen hatte (zum Beispiel: „Ich habe nicht getötet, nicht gestohlen, nicht gelogen“). **Thot** schrieb das Ergebnis auf. War das Herz schwer von bösen Taten, fraß es die Monster-Göttin **Ammit** – der Tote war für immer vernichtet. War es leicht, durfte er zu **Osiris** in die paradiesischen **„Binsengefilde“**.',
    'Damit das gelang, gab man den Toten Papyrusrollen mit Zaubersprüchen mit: das **Totenbuch**.',
    '## Ein Pharao mit nur einem Gott',
    'Um 1350 v. Chr. versuchte Pharao **Echnaton**, die Verehrung vieler Götter abzuschaffen und nur noch den Sonnengott **Aton** anbeten zu lassen. Er gründete dafür eine neue Hauptstadt. Nach seinem Tod kehrte Ägypten aber schnell zu den alten Göttern zurück.'
  ],
  einfach:[
    'Die Ägypter glaubten an **viele Götter**. Viele hatten **Tierköpfe**.',
    'Wichtige Götter: **Re** (Sonne), **Osiris** (Totenreich), **Anubis** (Mumien, Schakalkopf), **Horus** (Falkenkopf), **Maat** (Gerechtigkeit, Feder).',
    'Die Ägypter glaubten an ein **Leben nach dem Tod**. Dafür musste der Körper erhalten bleiben. Darum machten sie **Mumien**.',
    'Die Organe kamen in **Krüge**. Das **Herz** blieb im Körper. Der Körper wurde getrocknet und in Binden gewickelt.',
    'Beim **Totengericht** wurde das Herz gegen eine **Feder** gewogen. War das Herz schwer, fraß es ein Monster. War es leicht, durfte der Tote ins **Paradies**.'
  ],
  vertiefung:[
    {titel:'Warum Tiere?', text:[
      'Tiere hatten Eigenschaften, die die Ägypter bewunderten oder fürchteten: Der **Falke** fliegt hoch und sieht alles (Horus), der **Schakal** streifte um Friedhöfe (Anubis, deshalb wurde er zum Beschützer der Toten), die **Katze** schützt vor Mäusen und Schlangen (Göttin Bastet). Die Götter waren aber nicht die Tiere selbst – die Tiere waren Zeichen für ihre Kräfte.',
      'Manche Tiere wurden sogar **mumifiziert**: Man hat Millionen Katzen-, Ibis- und Krokodilmumien gefunden, die Pilger den Göttern opferten.'
    ]}
  ],
  region:{titel:'Mumien und Särge in Baden-Württemberg', text:'Ägyptische Särge, Mumienporträts und Grabbeigaben zeigen das **Badische Landesmuseum Karlsruhe**, das **Museum der Universität Tübingen** und die Ägyptologische Sammlung der **Universität Heidelberg**. Viele Museen diskutieren heute, ob und wie man menschliche **Mumien respektvoll** ausstellt – manche zeigen sie nicht mehr offen.'},
  wusstest:[
    'Das Gehirn hielten die Ägypter für unwichtig – sie **warfen es weg**.',
    'Natron ist ein Salz, das es in Ägypten in ausgetrockneten Seen gab – es entzieht dem Körper das **Wasser**.',
    'Ein Totenbuch konnte über **20 Meter** lang sein. Reiche ließen es mit bunten Bildern ausmalen.'
  ],
  quelle:{
    titel:'Das Totengericht im Totenbuch',
    bild:'totengericht',
    einleitung:'Das Bild stammt aus dem Totenbuch des Schreibers **Hunefer** (um 1300 v. Chr., heute im British Museum). Es wird von links nach rechts gelesen.',
    fragen:['Beschreibe das Bild von links nach rechts: Welche Figuren erkennst du? (Tipp: Schakalkopf, Ibiskopf, Waage, Feder, Monster, Thron)', 'Erkläre, was in der Szene passiert.', 'Warum ließ Hunefer dieses Bild in sein Totenbuch malen?', 'Welche Regeln für ein gutes Leben lassen sich aus dem Totengericht ableiten?'],
    hilfe:'Links: Hunefer in weißem Gewand wird von Anubis (Schakalkopf) zur Waage geführt; Anubis prüft die Waage: Herz (Gefäß) gegen Feder der Maat; daneben Ammit (Krokodilkopf, Löwen- und Nilpferdkörper); Thot (Ibiskopf) schreibt; rechts führt Horus (Falkenkopf) Hunefer zu Osiris auf dem Thron. Zweck: magische Sicherung, dass die Prüfung gelingt. Regeln: nicht töten, stehlen, lügen, Maat (Gerechtigkeit) achten.'
  },
  glossar:[
    ['Polytheismus','Glaube an viele Götter.'],
    ['Mumifizierung','Haltbarmachen eines toten Körpers durch Austrocknen und Einbalsamieren.'],
    ['Kanopen','Krüge für die getrockneten inneren Organe eines Toten.'],
    ['Totengericht','Prüfung im Jenseits: Das Herz wird gegen die Feder der Maat gewogen.'],
    ['Totenbuch','Papyrusrolle mit Zaubersprüchen, die dem Toten im Jenseits helfen sollten.']
  ],
  merksatz:'Die Ägypter verehrten viele Götter, oft mit Tierköpfen. Sie glaubten an ein Leben nach dem Tod, für das der Körper erhalten bleiben musste; deshalb wurden die Toten mumifiziert und mit Grabbeigaben bestattet. Im Totengericht wurde das Herz gegen die Feder der Maat gewogen – nur wer gerecht gelebt hatte, durfte ins Jenseits.',
  quiz:[
    {f:'Welcher Gott war für die Mumifizierung zuständig?', a:['Re','Anubis','Thot','Horus'], r:1, e:'Er wird mit Schakalkopf dargestellt.'},
    {f:'Welches Organ blieb bei der Mumifizierung im Körper?', a:['das Gehirn','die Leber','das Herz','der Magen'], r:2, e:'Es wurde beim Totengericht gebraucht.'},
    {f:'Wogegen wurde beim Totengericht das Herz gewogen?', a:['gegen Gold','gegen eine Feder der Maat','gegen einen Stein','gegen das Gehirn'], r:1, e:'Die Feder steht für Wahrheit und Gerechtigkeit.'},
    {f:'Was versuchte Pharao Echnaton?', a:['die Pyramiden abzureißen','nur noch einen Gott (Aton) verehren zu lassen','Ägypten zu verlassen','die Schrift abzuschaffen'], r:1, e:'Nach seinem Tod kehrte man zu den alten Göttern zurück.'}
  ],
  sortieren:{anweisung:'Bringe die Schritte der Mumifizierung in die richtige Reihenfolge.', items:[
    {t:'Gehirn und innere Organe entfernen', j:1, jt:'Schritt 1'},
    {t:'Organe getrocknet in Kanopenkrüge legen', j:2, jt:'Schritt 2'},
    {t:'Körper ca. 40 Tage in Natron trocknen', j:3, jt:'Schritt 3'},
    {t:'Mit Ölen und Harzen behandeln', j:4, jt:'Schritt 4'},
    {t:'In Leinenbinden wickeln, Amulette einlegen', j:5, jt:'Schritt 5'},
    {t:'Bestattung mit Totenbuch und Grabbeigaben', j:6, jt:'Schritt 6'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Götter erkennen', anweisung:'Ordne jedem Gott sein Erkennungszeichen zu.', paare:[['Anubis','Schakalkopf'],['Horus','Falkenkopf'],['Thot','Ibiskopf'],['Maat','Feder'],['Re','Sonnenscheibe']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Beim Totengericht führte {Anubis} den Toten zur Waage. Sein {Herz} wurde gegen die {Feder} der Maat gewogen. {Thot} schrieb das Ergebnis auf. Ein schweres Herz fraß {Ammit}. Wer bestand, durfte zu {Osiris} ins Jenseits.', extra:['Gehirn','Re','Horus']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Alle Ägypter wurden aufwendig mumifiziert.', false, 'Das konnten sich vor allem Wohlhabende leisten.'],
      ['Die Götter waren für die Ägypter die Tiere selbst.', false, 'Tiere waren Zeichen für die Kräfte der Götter.'],
      ['Uschebtis sollten im Jenseits für den Toten arbeiten.', true, ''],
      ['Normale Menschen durften das Innerste der Tempel nicht betreten.', true, 'Nur Priester.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne das Totengericht als Comic in drei Bildern (Waage, Urteil, Jenseits oder Ammit).'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Ein ägyptischer Gott', auftrag:'Wähle einen Gott (Re, Osiris, Isis, Horus, Anubis, Thot, Bastet, Maat). Erstelle einen Steckbrief mit Zeichnung.', vorlageTitel:'Götter-Steckbrief', felder:['Name','Aussehen / Tier','Zuständig für','Familie','Wo verehrt?','Warum wichtig?'], links:[KLEX('Ägyptische Mythologie'), {titel:'Kinderzeitmaschine', url:'https://www.kinderzeitmaschine.de'}]},
    {typ:'textarbeit', stufe:2, titel:'Das negative Bekenntnis', auftrag:'Lies die Sätze aus dem Totenbuch (Spruch 125) und bearbeite die Aufgaben.', text:['„Ich habe kein Unrecht gegen Menschen getan. Ich habe keine Tiere misshandelt. Ich habe nicht getötet und nicht töten lassen. Ich habe niemandem Leid zugefügt. Ich habe die Waage nicht verfälscht. Ich habe dem Säugling nicht die Milch weggenommen. Ich habe das Wasser nicht zurückgehalten, wenn es fließen sollte. Ich bin rein, ich bin rein, ich bin rein.“'], herkunft:'Totenbuch, Spruch 125, Neues Reich; Auswahl, vereinfacht übersetzt für diese Lernseite.', schritte:['Formuliere die Sätze als Gebote um (z. B. „Du sollst nicht …“).', 'Ordne die Gebote: Was betrifft Mitmenschen, Tiere, Handel, Landwirtschaft?', 'Vergleiche mit den Zehn Geboten oder heutigen Gesetzen: Was ist ähnlich?', 'Warum ist „Wasser zurückhalten“ in Ägypten ein Verbrechen?'], erwartung:'„Waage verfälschen“ = Betrug im Handel; Wasser zurückhalten = Nachbarn die Bewässerung stehlen → Hunger. Ähnlichkeiten: Tötungsverbot, Diebstahl, Lüge.'},
    {typ:'schreiben', stufe:3, titel:'Mumien im Museum – ja oder nein?', auftrag:'Schreibe eine Erörterung: Sollen Museen Mumien ausstellen? Berücksichtige Wissenschaft, Bildung, Würde der Toten und die Sicht Ägyptens.', kriterien:['Einleitung mit Fragestellung','mind. drei Argumente pro Seite','Beispiele','begründetes Fazit']}
  ],
  lehrer:'Die Totengericht-Bildquelle (Papyrus Hunefer) ist ideal für Bildbeschreibung nach Schema. Respektvoller Umgang mit Mumien thematisieren.',
  quellen:[
    {titel:'British Museum: Book of the Dead of Hunefer', url:'https://www.britishmuseum.org', info:'englisch, Suche „Hunefer“'},
    {titel:'Badisches Landesmuseum Karlsruhe', url:'https://www.landesmuseum.de'},
    {titel:'Erik Hornung: Das Totenbuch der Ägypter. Düsseldorf: Artemis & Winkler 1997'},
    PW('Mumien')
  ]
};

GB.themen['hk-hieroglyphen'] = {
  mira:'Über 1400 Jahre lang konnte niemand auf der Welt die Hieroglyphen lesen. Dann fanden französische Soldaten einen Stein – und ein junger Franzose knackte den Code. Eine echte Detektivgeschichte!',
  miraStimmung:'staunt',
  bilder:['rosetta','hieroglyphen'],
  text:[
    '## Heilige Zeichen',
    'Etwa gleichzeitig mit den Sumerern entwickelten auch die Ägypter um **3200 v. Chr.** eine Schrift. Die Griechen nannten die Zeichen später **Hieroglyphen** – „heilige eingeritzte Zeichen“, weil sie diese vor allem an Tempeln und Gräbern sahen.',
    '## Bilder, die man hören kann',
    'Hieroglyphen sehen aus wie kleine Bilder, sind aber mehr als eine Bilderschrift. Es gab drei Arten von Zeichen: **Bildzeichen**, die ein Wort darstellen (eine Sonne für „Sonne“); **Lautzeichen**, die für einen oder mehrere Laute stehen (ein Mund für „r“) – ähnlich wie unsere Buchstaben; und **Deutzeichen**, die man nicht spricht, sondern die zeigen, zu welchem Bereich ein Wort gehört (zum Beispiel ein sitzender Mann bei Wörtern für Personen). **Vokale** wurden meist nicht geschrieben.',
    'Insgesamt gab es mehrere hundert Zeichen. Man konnte von links nach rechts, von rechts nach links oder von oben nach unten schreiben. Die Tiere und Menschen schauen immer zum **Anfang der Zeile**. Die Namen von Königen wurden in ein Oval eingerahmt, die **Kartusche**.',
    'Für den Alltag waren Hieroglyphen zu umständlich. Die Schreiber benutzten deshalb eine schnelle **Schreibschrift**, das **Hieratische**, später das noch einfachere **Demotische**. Geschrieben wurde mit Binsenpinsel und Tinte auf **Papyrus**, einem papierähnlichen Material aus den Stängeln der Papyruspflanze. Unser Wort „Papier“ kommt davon.',
    '## Eine Schrift wird vergessen',
    'Nachdem Ägypten römisch und christlich geworden war, wurden die Hieroglyphen immer seltener benutzt. Die letzte bekannte Inschrift stammt aus dem Jahr **394 n. Chr.** aus dem Tempel von Philae. Danach konnte niemand mehr die Zeichen lesen. Gelehrte glaubten jahrhundertelang, jedes Zeichen sei ein geheimnisvolles Symbol.',
    '## Der Stein von Rosette',
    '**1799** fanden französische Soldaten während Napoleons Feldzug in Ägypten bei der Stadt **Rosette** (Raschid) einen schwarzen Steinblock. Darauf stand **derselbe Text in drei Schriften**: in Hieroglyphen, in Demotisch und in **Griechisch**. Es war ein Beschluss von Priestern zu Ehren des Königs Ptolemaios V. aus dem Jahr **196 v. Chr.** Weil man Griechisch lesen konnte, hatte man endlich einen **Schlüssel**. Den Stein bekamen nach einem Sieg über Frankreich die Briten; er steht heute im **British Museum** in London.',
    '## Champollion knackt den Code',
    'Der Engländer **Thomas Young** erkannte, dass die Kartuschen Königsnamen enthielten. Der Franzose **Jean-François Champollion** (1790–1832), der schon als Jugendlicher viele alte Sprachen gelernt hatte, ging weiter. Er verglich die Namen **Ptolemaios** und **Kleopatra** in Kartuschen und fand gleiche Zeichen für gleiche Laute. Er erkannte, dass Hieroglyphen **Lautzeichen und Bildzeichen gemischt** enthalten und dass die alte ägyptische Sprache mit dem **Koptischen** verwandt ist, das er beherrschte. **1822** gab er seine Entdeckung bekannt. Damit begann die **Ägyptologie**, die Wissenschaft vom alten Ägypten.'
  ],
  einfach:[
    'Die Ägypter erfanden um 3200 v. Chr. eine Schrift: die **Hieroglyphen**.',
    'Hieroglyphen sehen aus wie Bilder. Manche Zeichen stehen für ein **Wort**, manche für einen **Laut** wie unsere Buchstaben.',
    'Königsnamen standen in einem Oval, der **Kartusche**.',
    'Man schrieb auf **Papyrus**. Davon kommt unser Wort „Papier“.',
    'Später konnte niemand mehr die Hieroglyphen lesen.',
    '1799 fand man den **Stein von Rosette**. Darauf steht derselbe Text in drei Schriften, auch auf **Griechisch**.',
    'Der Franzose **Champollion** verglich die Schriften. **1822** konnte er die Hieroglyphen lesen.'
  ],
  vertiefung:[
    {titel:'Wie entsteht Papyrus?', text:[
      'Die Stängel der Papyruspflanze wurden geschält und in dünne Streifen geschnitten. Diese legte man in zwei Lagen kreuzweise übereinander und klopfte sie mit einem Hammer flach. Der Pflanzensaft verklebte die Streifen. Nach dem Trocknen glättete man die Oberfläche mit einem Stein.',
      'Einzelne Blätter wurden zu langen **Rollen** zusammengeklebt. Papyrus war so begehrt, dass Ägypten ihn in den ganzen Mittelmeerraum exportierte.'
    ]}
  ],
  wusstest:[
    'Der Stein von Rosette ist eines der **meistbesuchten Objekte** im British Museum.',
    'Champollion soll nach seiner Entdeckung gerufen haben: **„Ich hab’s!“** – und dann vor Aufregung ohnmächtig geworden sein.',
    'Ägypten fordert auch den Stein von Rosette **zurück**.'
  ],
  quelle:{
    titel:'Der Stein von Rosette',
    bild:'rosetta',
    fragen:['Beschreibe den Stein: Wie viele Textteile erkennst du? Wie unterscheiden sie sich?', 'Warum war der griechische Text der Schlüssel zur Entzifferung?', 'Der obere Teil mit den Hieroglyphen ist abgebrochen. Welches Problem ergab sich daraus?', 'Erkläre, warum der Stein in London und nicht in Ägypten steht.'],
    hilfe:'Drei Abschnitte: oben Hieroglyphen (Bilder), Mitte Demotisch (Schreibschrift), unten Griechisch (Buchstaben). Griechisch war bekannt → Inhalt verständlich → man konnte vergleichen. Hieroglyphentext unvollständig → nicht alle Stellen vergleichbar. Franzosen fanden den Stein 1799; nach ihrer Niederlage mussten sie ihn 1801 an die Briten abgeben (Vertrag von Alexandria), seit 1802 im British Museum.'
  },
  glossar:[
    ['Hieroglyphen','Bildhafte Schrift des alten Ägypten aus Wort-, Laut- und Deutzeichen.'],
    ['Kartusche','Oval um den Namen eines Königs in Hieroglyphen.'],
    ['Papyrus','Schreibmaterial aus den Stängeln der Papyruspflanze.'],
    ['Stein von Rosette','Steinblock mit demselben Text in drei Schriften (196 v. Chr.), Schlüssel zur Entzifferung.'],
    ['Ägyptologie','Wissenschaft vom alten Ägypten.']
  ],
  merksatz:'Die Ägypter schrieben ab etwa 3200 v. Chr. mit Hieroglyphen, die Wort-, Laut- und Deutzeichen kombinieren. Nach dem Ende des alten Ägypten konnte niemand mehr die Schrift lesen. Mithilfe des dreisprachigen Steins von Rosette entzifferte Jean-François Champollion sie 1822.',
  quiz:[
    {f:'Was bedeutet „Hieroglyphen“?', a:['Bilder der Pharaonen','heilige eingeritzte Zeichen','Schrift der Händler','Zeichen in Ton'], r:1, e:'Der Name ist griechisch.'},
    {f:'Was ist eine Kartusche?', a:['ein Pinsel','ein Oval um einen Königsnamen','eine Papyrusrolle','ein Grab'], r:1, e:''},
    {f:'Warum war der Stein von Rosette so wichtig?', a:['Er war aus Gold.','Er enthielt denselben Text auch auf Griechisch.','Er war das Grab Champollions.','Er zeigt eine Landkarte.'], r:1, e:''},
    {f:'Wann entzifferte Champollion die Hieroglyphen?', a:['1799','1822','1922','394'], r:1, e:'1799 wurde der Stein gefunden.'}
  ],
  sortieren:{items:[
    {t:'Erste Hieroglyphen', j:-3200, jt:'um 3200 v. Chr.'},
    {t:'Priesterbeschluss auf dem Stein von Rosette', j:-196, jt:'196 v. Chr.'},
    {t:'Letzte bekannte Hieroglypheninschrift (Philae)', j:394, jt:'394 n. Chr.'},
    {t:'Fund des Steins von Rosette', j:1799, jt:'1799'},
    {t:'Champollion entziffert die Hieroglyphen', j:1822, jt:'1822'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die ägyptische Schrift heißt {Hieroglyphen}. Königsnamen stehen in einer {Kartusche}. Im Alltag schrieb man auf {Papyrus}. 1799 fanden Soldaten den Stein von {Rosette}. Darauf stand derselbe Text auch auf {Griechisch}. {Champollion} entzifferte die Schrift 1822.', extra:['Keilschrift','Ton','Latein','Carter']},
    {typ:'zuordnen', titel:'Drei Arten von Zeichen', anweisung:'Ordne die Beschreibung der Zeichenart zu.', paare:[['Bildzeichen','Das Zeichen zeigt das gemeinte Wort.'],['Lautzeichen','Das Zeichen steht für einen Laut.'],['Deutzeichen','Wird nicht gesprochen, zeigt die Wortgruppe.'],['Kartusche','Rahmen um einen Königsnamen']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Hieroglyphen sind eine reine Bilderschrift.', false, 'Sie enthalten auch Lautzeichen.'],
      ['Man schrieb Hieroglyphen immer von links nach rechts.', false, 'Auch von rechts nach links oder von oben nach unten.'],
      ['Der Stein von Rosette steht heute in London.', true, 'Im British Museum.'],
      ['Champollion kannte das Koptische, das mit dem Altägyptischen verwandt ist.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erkläre in drei Sätzen, wie Champollion vorging.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Dein Name in Hieroglyphen', auftrag:'Schreibe deinen Namen mit einem Hieroglyphen-Alphabet (Lautzeichen) in eine Kartusche. Gestalte ein Namensschild. Hinweis: Die Ägypter hatten nicht für jeden unserer Buchstaben ein Zeichen – suche ähnliche Laute.', kriterien:['Kartusche','richtige Lautzeichen (Vorlage aus Recherche)','Blickrichtung der Zeichen beachtet'], links:[KLEX('Hieroglyphen')]},
    {typ:'steckbrief', stufe:2, titel:'Jean-François Champollion', auftrag:'Recherchiere und erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Champollion', felder:['Lebensdaten','Herkunft','Sprachkenntnisse','Wichtigste Entdeckung (Jahr)','Wie er vorging','Was er danach machte'], links:[KLEX('Champollion'), PW('Hieroglyphen')]},
    {typ:'textarbeit', stufe:3, titel:'Den Code knacken – selbst ausprobieren', auftrag:'Lies die Anleitung und löse das Rätsel auf deinem Blatt.', text:['Zwei Kartuschen enthalten die Namen PTOLMYS (Ptolemaios) und KLIOPATRA (Kleopatra). In beiden kommen die Laute P, T, O und L vor. Champollion suchte in beiden Kartuschen nach gleichen Zeichen an den passenden Stellen. In PTOLMYS steht das P an 1. Stelle, das L an 4. Stelle. In KLIOPATRA steht das L an 2. Stelle, das P an 5. Stelle.'], herkunft:'Vereinfachte Darstellung der Methode Champollions, für diese Lernseite.', schritte:['Schreibe beide Namen Buchstabe für Buchstabe untereinander und nummeriere die Stellen.', 'Markiere, an welchen Stellen in beiden Namen P, T, O und L stehen.', 'Erkläre: Warum bewies die Übereinstimmung, dass die Zeichen für Laute stehen?', 'Entwirf ein eigenes Geheimalphabet aus 10 Bildzeichen und lass deine Nachbarin / deinen Nachbarn einen Namen entschlüsseln.'], erwartung:'Gleiche Zeichen an den Stellen der gleichen Laute in zwei verschiedenen Namen → die Zeichen haben Lautwert; wären es reine Symbole, gäbe es keine Übereinstimmung nach Lauten.'}
  ],
  lehrer:'Motivierendes „Detektiv“-Thema; die Profi-Aufgabe vermittelt das Prinzip der Entzifferung. Vergleich mit Keilschrift (Mesopotamien) anbieten.',
  quellen:[
    {titel:'British Museum: The Rosetta Stone', url:'https://www.britishmuseum.org', info:'englisch'},
    {titel:'Jean-François Champollion: Lettre à M. Dacier (Paris 1822) – der Brief, in dem er seine Entdeckung bekannt gab'},
    KLEX('Hieroglyphen'),
    PW('Hieroglyphen')
  ]
};
})();
