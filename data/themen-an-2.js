/* Epoche 3: Antike – Teil 2 (Sparta, Perserkriege, Alexander) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['an-sparta'] = {
  mira:'Kennst du das Wort <b>„spartanisch“</b>? Es bedeutet: einfach, karg, ohne Luxus. Es stammt von einer Polis, die ganz anders war als Athen. Dort wurde fast alles einem einzigen Ziel untergeordnet: dem <b>Krieg</b>.',
  miraStimmung:'ernst',
  bilder:['hoplit'],
  text:[
    '## Eine kleine Minderheit herrscht',
    '**Sparta** lag auf der Halbinsel **Peloponnes** im Süden Griechenlands. Im 8. und 7. Jahrhundert v. Chr. eroberten die Spartaner das fruchtbare Nachbarland **Messenien** und machten dessen Bewohner zu Unfreien. Daraus entstand eine Gesellschaft mit drei Gruppen:',
    'Die **Spartiaten** waren die Vollbürger. Sie waren nur eine kleine Minderheit – im Jahr 480 v. Chr. etwa **8000 Männer**, später immer weniger. Sie durften kein Handwerk und keinen Handel treiben, sondern waren **Berufssoldaten**. Die **Periöken** („Umwohner“) waren frei, betrieben Handwerk und Handel, hatten aber keine politischen Rechte. Die **Heloten** waren die große Mehrheit. Sie gehörten dem Staat, bewirtschafteten das Land der Spartiaten und mussten ihnen einen großen Teil der Ernte abgeben. Weil die Spartiaten ständig **Aufstände der Heloten** fürchteten, wurde Sparta zu einem Militärstaat.',
    '## Erziehung zum Krieger',
    'Nach antiken Berichten prüfte ein Ältestenrat jedes neugeborene Kind; schwache Kinder sollen ausgesetzt worden sein. (Ob das wirklich so oft geschah, ist umstritten – an der Schlucht, wo es passiert sein soll, fand man bisher keine Knochen von Säuglingen.) Mit **sieben Jahren** kamen die Jungen aus ihren Familien in **Gruppen**, in denen sie bis zum 20. Lebensjahr hart erzogen wurden (**Agoge**): wenig Essen, ein Umhang für das ganze Jahr, barfuß laufen, Kampfsport, strenger Gehorsam. Sie sollten Schmerzen ertragen und kurz und knapp sprechen – nach der Landschaft Lakonien nennt man das bis heute **„lakonisch“**. Bis zum 30. Lebensjahr lebten die Männer in Gemeinschaftsunterkünften und aßen in **Speisegemeinschaften**.',
    '## Frauen in Sparta',
    'Spartanische Frauen hatten deutlich **mehr Freiheiten** als die Frauen in Athen. Auch Mädchen trieben Sport, damit sie gesunde Kinder bekamen. Frauen konnten **Land besitzen** und führten den Haushalt und den Besitz, während die Männer im Krieg waren. Politische Rechte hatten aber auch sie nicht.',
    '## Wie wurde Sparta regiert?',
    'Sparta hatte gleichzeitig **zwei Könige**, die vor allem das Heer führten. Der **Ältestenrat** (Gerusia) bestand aus 28 Männern über 60 Jahren und den beiden Königen. Die **Volksversammlung** der Spartiaten konnte über Vorschläge nur mit Zuruf abstimmen. Fünf jährlich gewählte **Ephoren** („Aufseher“) überwachten Könige und Bürger. Man nennt diese Verfassung eine Mischung aus Monarchie, Oligarchie (Herrschaft weniger) und ein bisschen Demokratie.',
    '## Stärke und Ende',
    'Sparta hatte das beste Landheer Griechenlands. Im **Peloponnesischen Krieg** (431–404 v. Chr.) besiegte es Athen. Doch weil die Zahl der Spartiaten immer weiter sank, verlor Sparta an Kraft. **371 v. Chr.** wurde es von **Theben** bei Leuktra geschlagen; Messenien wurde befreit. Danach war Sparta keine Großmacht mehr.',
    'Wichtig: Fast alles, was wir über Sparta wissen, stammt von **Nicht-Spartanern** wie dem Athener Xenophon oder dem viel später lebenden Plutarch. Sie haben Sparta oft **bewundert und idealisiert** – oder abgelehnt.'
  ],
  einfach:[
    '**Sparta** war eine Polis im Süden Griechenlands.',
    'Nur wenige Männer waren **Vollbürger** (Spartiaten). Sie waren Soldaten.',
    'Die meisten Menschen waren **Heloten**. Sie gehörten dem Staat und mussten auf den Feldern arbeiten.',
    'Jungen kamen mit **sieben Jahren** in Gruppen. Dort wurden sie hart zu Kriegern erzogen.',
    '**Frauen** hatten in Sparta mehr Freiheiten als in Athen. Sie trieben Sport und konnten Land besitzen.',
    'Sparta hatte **zwei Könige**.',
    '„**Spartanisch**“ heißt heute: einfach und ohne Luxus.'
  ],
  vertiefung:[
    {titel:'Die 300 an den Thermopylen', text:[
      '480 v. Chr. versuchte ein kleines griechisches Heer unter dem spartanischen König **Leonidas**, die Perser an dem engen Pass der **Thermopylen** aufzuhalten. Als die Perser über einen Bergpfad in den Rücken der Griechen gelangten, blieben Leonidas, seine **300 Spartiaten** und einige hundert Verbündete und kämpften bis zum Tod.',
      'Die Geschichte wurde zum Mythos – bis hin zu Comics und Kinofilmen. Oft wird dabei vergessen, dass auch Tausende andere Griechen dabei waren und dass die Darstellung der Perser in solchen Filmen voller **Klischees** ist.'
    ]}
  ],
  wusstest:[
    'Sparta hatte jahrhundertelang **keine Stadtmauer** – die Krieger sollten die Mauer sein.',
    'Als Geld benutzten die Spartaner schwere **Eisenstäbe** statt Silbermünzen, damit niemand reich werden konnte.',
    'Auf die Drohung eines Feindes, er werde Sparta vernichten, „wenn“ er siege, sollen die Spartaner nur geantwortet haben: **„Wenn.“**'
  ],
  quelle:{
    titel:'Xenophon über die Erziehung',
    text:'Lykurg (der sagenhafte Gesetzgeber Spartas) bestimmte, dass die Knaben nicht durch Sandalen verweichlicht werden, sondern barfuß gehen sollten, um bergauf und bergab sicherer zu laufen. Statt verschiedene Kleider zu tragen, sollten sie sich an einen einzigen Umhang für das ganze Jahr gewöhnen. Auch das Essen sollte so knapp bemessen sein, dass sie nie zu satt wurden und das Hungern lernten. … Damit sie den Hunger nicht zu sehr spürten, erlaubte er ihnen, manches zu stehlen. Wer dabei erwischt wurde, bekam Schläge – weil er sich ungeschickt angestellt hatte.',
    herkunft:'Xenophon (um 430–355 v. Chr.), Die Verfassung der Spartaner, Kap. 2; gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Welche Erziehungsregeln nennt Xenophon? Liste sie auf.', 'Welches Ziel hatte diese Erziehung?', 'Warum wurde ein Dieb bestraft – und warum nicht wegen des Diebstahls?', 'Xenophon war ein Athener, der Sparta bewunderte. Wie beeinflusst das seinen Bericht?'],
    hilfe:'Barfuß, ein Umhang, wenig Essen, Stehlen erlaubt. Ziel: abgehärtete, ausdauernde, listige Soldaten. Bestraft wurde das Erwischtwerden (Ungeschicklichkeit), nicht das Stehlen – List galt als Kriegstugend. Xenophon idealisiert Sparta und kritisiert damit indirekt Athen; seine Darstellung ist einseitig positiv.'
  },
  glossar:[
    ['Spartiaten','Vollbürger Spartas, Berufssoldaten.'],
    ['Heloten','Unfreie in Sparta, die das Land bewirtschafteten und dem Staat gehörten.'],
    ['Periöken','Freie Bewohner im Umland Spartas ohne politische Rechte.'],
    ['Agoge','Harte staatliche Erziehung der spartanischen Jungen.'],
    ['Oligarchie','Herrschaft einer kleinen Gruppe.']
  ],
  merksatz:'Sparta war ein Militärstaat: Eine kleine Minderheit von Vollbürgern (Spartiaten) beherrschte die Periöken und die vielen Heloten. Jungen wurden ab sieben Jahren hart zu Kriegern erzogen; Frauen hatten mehr Freiheiten als in Athen. Sparta besiegte Athen im Peloponnesischen Krieg (404 v. Chr.), verlor aber 371 v. Chr. seine Vormacht. Unser Wissen stammt meist von Nicht-Spartanern.',
  quiz:[
    {f:'Wer bewirtschaftete in Sparta das Land?', a:['die Spartiaten','die Heloten','die Könige','die Ephoren'], r:1, e:''},
    {f:'Ab welchem Alter kamen spartanische Jungen in die staatliche Erziehung?', a:['ab 3 Jahren','ab 7 Jahren','ab 14 Jahren','ab 18 Jahren'], r:1, e:''},
    {f:'Was unterschied Frauen in Sparta von Frauen in Athen?', a:['Sie durften wählen.','Sie trieben Sport und konnten Land besitzen.','Sie waren Soldatinnen.','Sie durften die Stadt nie verlassen.'], r:1, e:''},
    {f:'Wie viele Könige hatte Sparta gleichzeitig?', a:['einen','zwei','fünf','keinen'], r:1, e:''},
    {f:'Warum muss man Berichte über Sparta kritisch lesen?', a:['Weil sie gefälscht sind','Weil sie meist von bewundernden oder feindlichen Nicht-Spartanern stammen','Weil sie auf Latein sind','Weil es keine gibt'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Sparta erobert Messenien', j:-700, jt:'8./7. Jh. v. Chr.'},
    {t:'Schlacht an den Thermopylen', j:-480, jt:'480 v. Chr.'},
    {t:'Beginn des Peloponnesischen Krieges', j:-431, jt:'431 v. Chr.'},
    {t:'Sparta besiegt Athen', j:-404, jt:'404 v. Chr.'},
    {t:'Niederlage gegen Theben bei Leuktra', j:-371, jt:'371 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Athen oder Sparta?', anweisung:'Ordne zu.', kategorien:['Athen','Sparta'], items:[['Volksversammlung mit Losverfahren',0],['zwei Könige',1],['Heloten bewirtschaften das Land',1],['Scherbengericht',0],['Jungen ab 7 in staatlicher Erziehung',1],['große Flotte und Seehandel',0],['Frauen dürfen Land besitzen',1],['Theater und Philosophie blühen',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Vollbürger Spartas hießen {Spartiaten}. Die unfreien Bauern hießen {Heloten}. Die harte Erziehung der Jungen hieß {Agoge}. Sparta hatte zwei {Könige}. Kurz und knapp zu sprechen nennt man {lakonisch}.', extra:['Metöken','Strategen','Pharaonen']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Spartiaten durften Handel treiben und reich werden.', false, 'Sie waren Berufssoldaten; Handel trieben die Periöken.'],
      ['Die Heloten waren die größte Gruppe.', true, ''],
      ['Archäologen haben die Aussetzung schwacher Säuglinge eindeutig bewiesen.', false, 'Das ist umstritten; Funde fehlen.'],
      ['Sparta gewann den Peloponnesischen Krieg.', true, '404 v. Chr.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne die Gesellschaftspyramide Spartas mit den drei Gruppen und ihren Rechten und Pflichten.'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Ein Junge in Sparta', auftrag:'Fülle den Steckbrief für einen erfundenen spartanischen Jungen aus. Nutze Text und Quelle.', vorlageTitel:'Steckbrief: Leben eines Spartiaten', felder:['Name, Alter','Wo er lebt','Was er isst und anzieht','Was er lernt','Wie sein Tag aussieht','Was mit 20 und mit 30 passiert']},
    {typ:'schreiben', stufe:2, titel:'Zwei Briefe', auftrag:'Schreibe zwei kurze Briefe: einen von einem Jungen aus Athen, einen von einem Jungen aus Sparta, die einander von ihrem Alltag erzählen.', kriterien:['jeweils Erziehung, Alltag, Familie, Zukunft','Unterschiede deutlich','passende Fachbegriffe']},
    {typ:'textarbeit', stufe:3, titel:'Sparta im Film', auftrag:'Untersuche, wie Sparta heute in Filmen, Spielen oder Comics dargestellt wird (z. B. Trailer oder Cover recherchieren).', schritte:['Beschreibe die Darstellung der Spartaner und der Perser.', 'Vergleiche mit dem, was du über Sparta weißt (Heloten, Erziehung, Quellenlage).', 'Was wird weggelassen oder übertrieben? Warum?', 'Schreibe ein Fazit: Was sollte man beim Anschauen solcher Filme wissen?'], erwartung:'Heldenhafte, muskulöse Krieger; Perser als monströse Fremde → Klischees. Weggelassen: Unterdrückung der Heloten, Verbündete, persische Kultur. Grund: Unterhaltung, Heldenmythos. Fazit: Geschichtsdarstellungen in Medien kritisch prüfen.'}
  ],
  lehrer:'Vergleich Athen–Sparta ist klassisches Unterrichtsthema; die Kategorien-Übung kann als Sicherung dienen. Quellenkritik (Xenophon) betonen.',
  quellen:[
    {titel:'Xenophon: Die Verfassung der Spartaner (zweisprachig, z. B. Reclam/Tusculum)'},
    {titel:'Karl-Wilhelm Welwei: Sparta. Aufstieg und Niedergang einer antiken Großmacht. Stuttgart: Klett-Cotta 2004'},
    PW('Sparta'),
    KLEX('Sparta')
  ]
};

GB.themen['an-perser'] = {
  mira:'Ein Weltreich gegen ein paar zerstrittene Stadtstaaten – das klingt nach einem klaren Ausgang. Doch es kam anders. Nach dem Sieg über die Perser erlebte Athen eine <b>Blütezeit</b>, von der wir bis heute zehren: Theater, Philosophie, Geschichtsschreibung.',
  bilder:['parthenon','trireme'],
  text:[
    '## Das größte Reich der Welt',
    'Im 6. Jahrhundert v. Chr. hatten die **Perser** unter König **Kyros II.** und seinen Nachfolgern ein riesiges Reich erobert: von Ägypten und Kleinasien (heute Türkei) bis nach Indien. Es war das größte Reich, das die Welt bis dahin gesehen hatte. Die Perser ließen den unterworfenen Völkern oft ihre Religion und Sprache, verlangten aber **Tribut** und Gehorsam. Ein Netz von **Königsstraßen** mit Poststationen verband das Reich.',
    '## Der Weg zum Krieg',
    'Auch die griechischen Städte an der Westküste Kleinasiens (**Ionien**) gehörten zum Perserreich. **500 v. Chr.** erhoben sie sich in einem **Aufstand**; Athen schickte ihnen Schiffe zur Hilfe. Der Aufstand scheiterte. Der Perserkönig **Dareios I.** wollte die Griechen bestrafen.',
    '## Marathon, Thermopylen, Salamis',
    '**490 v. Chr.** landete ein persisches Heer bei **Marathon**, rund 40 Kilometer von Athen entfernt. Die Athener und ihre Verbündeten aus Plataiai siegten überraschend. Der Legende nach lief ein Bote nach Athen, rief „Wir haben gesiegt!“ und brach tot zusammen. Daran erinnert der **Marathonlauf**.',
    '**480 v. Chr.** kam Dareios’ Sohn **Xerxes** mit einem gewaltigen Heer und einer großen Flotte. Diesmal schlossen sich viele griechische Poleis, auch **Sparta**, zusammen. An den **Thermopylen** hielten die Spartaner unter Leonidas die Perser einige Tage auf. Athen wurde evakuiert und von den Persern zerstört. Doch der Athener **Themistokles** hatte zuvor dafür gesorgt, dass Athen eine große **Flotte** aus schnellen Kriegsschiffen (**Trieren**) baute. In der engen Meerenge bei **Salamis** besiegte die griechische Flotte die persische. **479 v. Chr.** wurde das persische Landheer bei **Plataiai** geschlagen.',
    '## Athens Aufstieg',
    'Um sich weiter gegen Persien zu schützen, gründeten viele Poleis 478/477 v. Chr. den **Attisch-Delischen Seebund**. Athen führte ihn an. Die Mitglieder zahlten Beiträge in eine gemeinsame Kasse – doch Athen nutzte das Geld bald auch für sich selbst und behandelte die Verbündeten wie Untertanen. Athen wurde reich und mächtig.',
    'Unter **Perikles** ließ Athen die zerstörte **Akropolis** prachtvoll neu bauen. Der **Parthenon**, der Tempel der Göttin Athene, entstand 447–432 v. Chr. Im **Theater** wurden Tragödien (z. B. von Sophokles) und Komödien (von Aristophanes) aufgeführt. Der Philosoph **Sokrates** diskutierte auf der Agora über Gerechtigkeit und das gute Leben. **Herodot** schrieb die Geschichte der Perserkriege auf – man nennt ihn den **„Vater der Geschichtsschreibung“**.',
    'Athens Macht machte Sparta misstrauisch. **431 v. Chr.** begann der **Peloponnesische Krieg**, den Athen 404 v. Chr. verlor.',
    '## Ein Blick von der anderen Seite',
    'Fast alles über die Perserkriege wissen wir aus **griechischer** Sicht, vor allem von Herodot. Für die Perser waren die Kämpfe in Griechenland eher Grenzkonflikte am Rand eines riesigen Reiches. Und das Perserreich war keineswegs „barbarisch“: Es war gut verwaltet, religiös vergleichsweise tolerant und eine Hochkultur mit prächtigen Palästen wie in **Persepolis**.'
  ],
  einfach:[
    'Die **Perser** hatten ein riesiges Reich – das größte der Welt.',
    'Griechische Städte in Kleinasien wehrten sich gegen die Perser. Athen half ihnen. Darum griffen die Perser Griechenland an.',
    '**490 v. Chr.** siegten die Athener bei **Marathon**.',
    '**480 v. Chr.** kamen die Perser wieder. Athen hatte eine große **Flotte** gebaut. Bei **Salamis** siegten die Griechen auf dem Meer.',
    'Danach wurde **Athen** sehr mächtig und reich. Es baute den **Parthenon** auf der Akropolis.',
    'Es gab **Theater**, Philosophen wie **Sokrates** und den Geschichtsschreiber **Herodot**.',
    'Wir kennen die Perserkriege fast nur aus **griechischer Sicht**.'
  ],
  vertiefung:[
    {titel:'Die Triere – das Wunderschiff', text:[
      'Eine Triere war ein schnelles, schlankes Kriegsschiff, etwa 35 Meter lang, mit **170 Ruderern** auf drei Ebenen übereinander. Vorne hatte sie einen bronzenen **Rammsporn**, mit dem sie feindliche Schiffe rammte.',
      'Die Ruderer waren **freie, arme Bürger** Athens. Weil der Sieg bei Salamis von ihnen abhing, bekamen sie mehr politisches Gewicht – das stärkte die Demokratie.',
      '1987 bauten Forscher eine Triere nach, die **„Olympias“**. Mit freiwilligen Ruderern erreichte sie bis zu 9 Knoten (etwa 17 km/h).'
    ]}
  ],
  wusstest:[
    'Die heutige Marathonstrecke von **42,195 km** wurde erst 1908 bei den Spielen in London festgelegt.',
    'Den Bau der Flotte bezahlte Athen mit Silber aus den neu entdeckten Minen von **Laureion** – in denen Sklaven unter schlimmen Bedingungen arbeiteten.',
    'Sokrates schrieb selbst **kein einziges Buch**. Wir kennen seine Gedanken vor allem aus den Werken seines Schülers Platon.'
  ],
  quelle:{
    titel:'Herodot erklärt, warum er schreibt',
    text:'Herodot aus Halikarnassos legt hier seine Erkundung vor, damit nicht in Vergessenheit gerät, was Menschen getan haben, und damit die großen und erstaunlichen Taten – die einen von Griechen, die anderen von Barbaren vollbracht – nicht ohne Ruhm bleiben; vor allem aber, aus welchem Grund sie gegeneinander Krieg führten.',
    herkunft:'Herodot (um 484–425 v. Chr.), Historien, Buch I, Vorwort; vereinfacht übersetzt für diese Lernseite.',
    fragen:['Welche Gründe nennt Herodot für sein Werk?', 'Herodot nennt die Perser „Barbaren“, lobt aber auch ihre Taten. Was bedeutet das Wort hier?', 'Das griechische Wort für „Erkundung“ heißt „historia“. Was hat das mit unserem Fach zu tun?', 'Warum muss man Herodot trotzdem kritisch lesen?'],
    hilfe:'Erinnerung bewahren, Ruhm für große Taten (beider Seiten), Ursachen des Krieges erklären. „Barbaren“ = Nicht-Griechen, hier nicht abwertend gemeint. „Historia“ → Historie, Geschichte: Erforschung durch Fragen und Prüfen. Kritisch: griechische Perspektive, Zahlen oft übertrieben (z. B. Heeresgrößen), Anekdoten und Legenden.'
  },
  glossar:[
    ['Perserreich','Großreich der Perser (6.–4. Jh. v. Chr.) von Ägypten bis Indien.'],
    ['Triere','Schnelles griechisches Kriegsschiff mit drei Ruderreihen übereinander.'],
    ['Attisch-Delischer Seebund','Bündnis griechischer Poleis unter Führung Athens gegen Persien (ab 478/477 v. Chr.).'],
    ['Parthenon','Tempel der Göttin Athene auf der Akropolis von Athen.'],
    ['Philosophie','„Liebe zur Weisheit“: Nachdenken über die Welt, den Menschen und das richtige Handeln.']
  ],
  merksatz:'In den Perserkriegen siegten die Griechen bei Marathon (490 v. Chr.) und mit ihrer Flotte bei Salamis (480 v. Chr.) über das persische Weltreich. Danach wurde Athen als Führer des Seebunds reich und mächtig: Unter Perikles entstanden der Parthenon, Theater, Philosophie und Geschichtsschreibung. Unser Wissen stammt vor allem aus griechischer Sicht (Herodot).',
  quiz:[
    {f:'Wo siegten die Athener 490 v. Chr.?', a:['bei Salamis','bei Marathon','bei den Thermopylen','bei Issos'], r:1, e:''},
    {f:'Was war entscheidend für den Sieg bei Salamis?', a:['die Elefanten','die Flotte aus Trieren','eine Mauer','die Reiterei Spartas'], r:1, e:'Themistokles hatte den Flottenbau durchgesetzt.'},
    {f:'Wem war der Parthenon geweiht?', a:['Zeus','Athene','Apollon','Poseidon'], r:1, e:''},
    {f:'Wer gilt als „Vater der Geschichtsschreibung“?', a:['Sokrates','Perikles','Herodot','Homer'], r:2, e:''},
    {f:'Wie nutzte Athen die Kasse des Seebunds?', a:['nur für die Verteidigung','auch für eigene Bauten und Macht','gar nicht','für die Spartaner'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Ionischer Aufstand beginnt', j:-500, jt:'500 v. Chr.'},
    {t:'Schlacht bei Marathon', j:-490, jt:'490 v. Chr.'},
    {t:'Thermopylen und Salamis', j:-480, jt:'480 v. Chr.'},
    {t:'Gründung des Seebunds', j:-478, jt:'478/477 v. Chr.'},
    {t:'Bau des Parthenon beginnt', j:-447, jt:'447 v. Chr.'},
    {t:'Beginn des Peloponnesischen Krieges', j:-431, jt:'431 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Wer war wer?', anweisung:'Ordne zu.', paare:[['Dareios I.','Perserkönig, Niederlage bei Marathon'],['Xerxes','Perserkönig, Feldzug 480 v. Chr.'],['Themistokles','setzte den Flottenbau durch'],['Leonidas','spartanischer König an den Thermopylen'],['Perikles','führender Politiker Athens nach den Perserkriegen'],['Sokrates','Philosoph auf der Agora']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'490 v. Chr. siegten die Athener bei {Marathon}. 480 v. Chr. besiegte die griechische Flotte die Perser bei {Salamis}. Danach führte Athen den {Seebund}. Auf der Akropolis entstand der {Parthenon}. {Herodot} schrieb die Geschichte der Kriege auf.', extra:['Issos','Kolosseum','Homer']},
    {typ:'kategorien', titel:'Ursache oder Folge?', anweisung:'Ordne zu.', kategorien:['Ursache der Kriege','Folge der Kriege'], items:[['Aufstand der ionischen Griechen',0],['Athen unterstützt die Aufständischen',0],['Athen wird Führungsmacht des Seebunds',1],['Neubau der Akropolis',1],['Dareios will die Griechen bestrafen',0],['Spannungen zwischen Athen und Sparta',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Das Perserreich war eine unzivilisierte Barbarenwelt.', false, 'Es war ein gut verwaltetes Großreich und eine Hochkultur.'],
      ['Die Ruderer der Trieren waren meist Sklaven.', false, 'Meist arme freie Bürger Athens.'],
      ['Die Marathonstrecke von 42,195 km gibt es seit 1908.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne einen Zeitstrahl der Perserkriege von 500 bis 479 v. Chr. mit vier Ereignissen.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Die Triere', auftrag:'Zeichne eine Triere im Querschnitt mit den drei Ruderreihen und beschrifte: Rammsporn, Ruderer, Segel, Steuer. Rechne: Wie viele Ruderer brauchte eine Flotte von 200 Trieren?', kriterien:['Querschnitt mit drei Ebenen','vier Beschriftungen','Rechnung: 200 × 170 = 34.000 Ruderer']},
    {typ:'plakat', stufe:2, titel:'Die Akropolis von Athen', auftrag:'Gestalte ein Plakat zur Akropolis: Lage, Bauten (Parthenon, Erechtheion, Propyläen), Bauzeit, wer sie bezahlte, was heute davon steht.', kriterien:['Grundriss-Skizze','drei Bauwerke mit Erklärung','Finanzierung (Seebund-Kasse)','heutiger Zustand und Welterbe'], links:[KLEX('Akropolis'), PW('Akropolis')]},
    {typ:'recherche', stufe:3, titel:'Die Perser aus eigener Sicht', auftrag:'Recherchiere das Perserreich aus persischer Perspektive: Kyros-Zylinder, Persepolis, Königsstraße, Umgang mit unterworfenen Völkern. Schreibe einen Bericht, der das Bild der „Barbaren“ überprüft.', fragen:['Was steht auf dem Kyros-Zylinder?', 'Wie wurde das Reich verwaltet?', 'Wie ging Persien mit Religionen der Unterworfenen um?', 'Warum kennen wir vor allem die griechische Sicht?'], links:[{titel:'British Museum: Cyrus Cylinder', url:'https://www.britishmuseum.org', info:'englisch'}, PW('Perserreich')]}
  ],
  lehrer:'Multiperspektivität: Das Bild der Perser als „Barbaren“ hinterfragen. Verbindung zu Sparta (Thermopylen) und Athen (Flotte stärkt Demokratie).',
  quellen:[
    {titel:'Herodot: Historien (z. B. Kröner, Reclam)'},
    {titel:'Josef Wiesehöfer: Das antike Persien. Düsseldorf: Albatros 2005'},
    PW('Perserkriege'),
    KLEX('Perserkriege')
  ]
};

GB.themen['an-alexander'] = {
  mira:'Mit 20 Jahren König, mit 25 Herrscher über das größte Reich der Welt, mit 32 tot. Alexander wird bis heute „der Große“ genannt. Aber war er ein Held – oder ein Eroberer, der für seinen Ruhm über Leichen ging? Mach dir am Ende selbst ein Urteil.',
  bilder:['alexandermosaik'],
  text:[
    '## Makedonien steigt auf',
    'Nördlich von Griechenland lag das Königreich **Makedonien**. Die Griechen hielten die Makedonen lange für halbe Barbaren. Doch König **Philipp II.** machte sein Land zur stärksten Militärmacht: Er schuf ein Heer mit langen Lanzen (die **Phalanx**) und einer starken Reiterei. **338 v. Chr.** besiegte er Athen und Theben bei **Chaironeia**. Die griechischen Poleis mussten sich ihm unterordnen.',
    '## Ein junger König',
    'Philipps Sohn **Alexander** (geboren 356 v. Chr.) war von dem berühmten Philosophen **Aristoteles** unterrichtet worden. Als Philipp 336 v. Chr. ermordet wurde, wurde Alexander mit **20 Jahren** König. Als sich die Stadt Theben gegen ihn erhob, ließ er sie **zerstören** und die Bewohner versklaven – eine Warnung an alle anderen.',
    '## Der Zug nach Osten',
    '**334 v. Chr.** zog Alexander mit etwa 40.000 Soldaten nach Asien, um das **Perserreich** zu erobern – offiziell als Rache für die Perserkriege. In der Schlacht bei **Issos** (333 v. Chr.) schlug er den Perserkönig **Dareios III.** Dann eroberte er die Küsten, darunter **Ägypten**, wo man ihn als Pharao begrüßte. Dort gründete er die Stadt **Alexandria**. Nach dem Sieg bei **Gaugamela** (331 v. Chr.) gehörte ihm das Perserreich. Die Palaststadt **Persepolis** ließ er niederbrennen.',
    'Alexander zog weiter bis nach **Indien**. Dort weigerten sich seine erschöpften Soldaten 326 v. Chr., noch weiterzugehen. Auf dem Rückweg starben viele in der Wüste. **323 v. Chr.** starb Alexander mit **32 Jahren** in **Babylon**, vermutlich an einem Fieber.',
    '## Alexanders Herrschaft',
    'Alexander wollte Griechen, Makedonen und Perser verbinden. Er übernahm persische Bräuche, heiratete eine Fürstentochter aus dem Osten und ließ bei einer Massenhochzeit in Susa 324 v. Chr. Tausende seiner Soldaten persische Frauen heiraten. Er gründete über 20 Städte, von denen viele **Alexandria** hießen. Viele seiner makedonischen Gefährten lehnten diese Politik ab. Wer ihn kritisierte, musste um sein Leben fürchten.',
    '## Die Welt des Hellenismus',
    'Nach Alexanders Tod stritten seine Generäle, die **Diadochen** („Nachfolger“), um das Reich und teilten es auf. In Ägypten herrschte nun die Familie des Generals Ptolemaios – die letzte Königin dieser Familie war **Kleopatra**.',
    'In den neuen Reichen verbreitete sich die **griechische Sprache und Kultur** bis nach Indien. Diese Zeit nennt man **Hellenismus** (ca. 336–30 v. Chr.). Griechisch wurde die gemeinsame Sprache für Handel und Wissenschaft. Alexandria in Ägypten wurde zur größten Stadt der Welt, mit einem riesigen **Leuchtturm** (einem der sieben Weltwunder) und der berühmten **Bibliothek**, die vielleicht Hunderttausende Schriftrollen besaß. Dort forschten Gelehrte wie **Euklid** (Geometrie) und **Eratosthenes**, der den Umfang der Erde erstaunlich genau berechnete.',
    'Im 2. Jahrhundert v. Chr. eroberte **Rom** nach und nach die hellenistischen Reiche. **146 v. Chr.** wurde Griechenland römisch. Die griechische Kultur aber lebte bei den Römern weiter.'
  ],
  einfach:[
    '**Alexander** war König von **Makedonien**. Sein Lehrer war der Philosoph **Aristoteles**.',
    'Er wurde mit **20 Jahren** König.',
    'Ab **334 v. Chr.** eroberte er das riesige **Perserreich**, auch **Ägypten**. Er zog bis nach **Indien**.',
    'Er gründete viele Städte. Die wichtigste ist **Alexandria** in Ägypten.',
    'Alexander starb **323 v. Chr.** mit nur **32 Jahren**.',
    'Danach wurde sein Reich aufgeteilt. Die **griechische Sprache und Kultur** verbreitete sich in vielen Ländern. Diese Zeit heißt **Hellenismus**.'
  ],
  vertiefung:[
    {titel:'Eratosthenes misst die Erde', text:[
      'Eratosthenes wusste: Am Mittag des Sommeranfangs steht die Sonne in Syene (Assuan) genau senkrecht – sie scheint bis auf den Grund eines Brunnens. Im 800 km nördlicheren Alexandria warf ein Stab zur selben Zeit einen Schatten. Der Winkel betrug etwa ein Fünfzigstel eines Kreises.',
      'Also musste der Erdumfang etwa **50 × 800 km = 40.000 km** sein – fast genau der richtige Wert! Und das um 240 v. Chr., nur mit Stab, Schatten und Mathematik.'
    ]}
  ],
  wusstest:[
    'Alexanders Pferd hieß **Bukephalos** („Ochsenkopf“). Nach seinem Tod gründete Alexander eine Stadt mit dem Namen des Pferdes.',
    'Das **Alexandermosaik** aus Pompeji besteht aus über einer Million kleiner Steinchen.',
    'Die Bibliothek von Alexandria brannte nicht an einem Tag ab: Sie verfiel wohl über Jahrhunderte durch Kriege und Geldmangel.'
  ],
  quelle:{
    titel:'Das Alexandermosaik',
    bild:'alexandermosaik',
    einleitung:'Das Mosaik wurde um 100 v. Chr. für ein Haus in **Pompeji** gelegt und ist vermutlich die Kopie eines griechischen Gemäldes. Es zeigt eine Schlacht zwischen Alexander (links, ohne Helm) und dem Perserkönig Dareios III. (rechts, im Streitwagen) – wahrscheinlich bei Issos.',
    fragen:['Beschreibe Alexander und Dareios: Haltung, Blick, Bewegung.', 'Wie stellt der Künstler den Ausgang der Schlacht dar?', 'Wer hat das Bild wohl in Auftrag gegeben, und welche Sicht auf Alexander vermittelt es?', 'Das Mosaik entstand über 200 Jahre nach der Schlacht. Was bedeutet das für seinen Wert als Quelle?'],
    hilfe:'Alexander stürmt entschlossen nach vorn, Blick fest auf Dareios; Dareios wendet sich im Wagen zur Flucht, die Hand ausgestreckt, erschrocken; Perser in Unordnung. Ausgang: Alexanders Sieg, persische Flucht. Auftrag: reicher Römer/Grieche, der Alexander bewunderte → Heldendarstellung. Quelle eher für das spätere Alexander-Bild als für die genaue Schlacht.'
  },
  glossar:[
    ['Makedonien','Königreich nördlich von Griechenland, Heimat Philipps II. und Alexanders.'],
    ['Phalanx','Schlachtreihe dicht gestaffelter Fußsoldaten mit langen Lanzen.'],
    ['Diadochen','Die Generäle Alexanders, die nach seinem Tod sein Reich aufteilten.'],
    ['Hellenismus','Zeit nach Alexander (ca. 336–30 v. Chr.), in der sich die griechische Kultur im Osten verbreitete.'],
    ['Alexandria','Von Alexander gegründete Stadt in Ägypten, Zentrum von Handel und Wissenschaft.']
  ],
  merksatz:'Alexander von Makedonien eroberte ab 334 v. Chr. das Perserreich und Ägypten und zog bis nach Indien; er starb 323 v. Chr. mit 32 Jahren. Nach seinem Tod teilten die Diadochen das Reich auf. Im Hellenismus verbreiteten sich griechische Sprache, Kultur und Wissenschaft im ganzen Osten, mit Alexandria als Zentrum. Ab 146 v. Chr. wurde Griechenland römisch.',
  quiz:[
    {f:'Wer war Alexanders Lehrer?', a:['Sokrates','Aristoteles','Herodot','Perikles'], r:1, e:''},
    {f:'Wo besiegte Alexander 333 v. Chr. den Perserkönig?', a:['bei Marathon','bei Issos','bei Salamis','bei Rom'], r:1, e:''},
    {f:'Wie alt wurde Alexander?', a:['20 Jahre','32 Jahre','56 Jahre','80 Jahre'], r:1, e:''},
    {f:'Was bedeutet Hellenismus?', a:['Herrschaft der Perser','Ausbreitung griechischer Kultur im Osten','Gründung Roms','Ende der Olympischen Spiele'], r:1, e:''},
    {f:'Was berechnete Eratosthenes?', a:['die Höhe der Pyramiden','den Umfang der Erde','die Entfernung zum Mond','die Zahl der Sterne'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Philipp II. siegt bei Chaironeia', j:-338, jt:'338 v. Chr.'},
    {t:'Alexander wird König', j:-336, jt:'336 v. Chr.'},
    {t:'Schlacht bei Issos', j:-333, jt:'333 v. Chr.'},
    {t:'Gründung von Alexandria', j:-331, jt:'331 v. Chr.'},
    {t:'Tod Alexanders in Babylon', j:-323, jt:'323 v. Chr.'},
    {t:'Griechenland wird römisch', j:-146, jt:'146 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Alexander stammte aus {Makedonien}. Er wurde mit {20} Jahren König. Er besiegte den Perserkönig {Dareios III.}. In Ägypten gründete er die Stadt {Alexandria}. Er starb 323 v. Chr. in {Babylon}. Seine Generäle hießen {Diadochen}.', extra:['Sparta','32','Xerxes','Athen']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Chaironeia','Sieg Philipps über die Griechen'],['Issos','Sieg über Dareios III.'],['Gaugamela','Ende des Perserreichs'],['Persepolis','persische Palaststadt, niedergebrannt'],['Alexandria','Zentrum der Wissenschaft']]},
    {typ:'kategorien', titel:'Held oder Eroberer?', anweisung:'Welche Tat spricht eher für, welche gegen Alexander?', kategorien:['spricht für ihn','spricht gegen ihn'], items:[['Gründung vieler Städte',0],['Zerstörung Thebens',1],['Förderung von Wissenschaft und Handel',0],['Niederbrennen von Persepolis',1],['Verbindung von Griechen und Persern',0],['Tausende Tote seiner Feldzüge',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Alexanders Reich blieb nach seinem Tod erhalten.', false, 'Die Diadochen teilten es auf.'],
      ['Kleopatra stammte aus einer Familie, die auf einen General Alexanders zurückging.', true, 'Ptolemaios.'],
      ['Das Alexandermosaik entstand während der Schlacht.', false, 'Um 100 v. Chr., über 200 Jahre später.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Karte des Alexanderzugs von Makedonien bis Indien mit fünf Stationen.'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Alexander der Große', auftrag:'Erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Alexander', felder:['Lebensdaten','Herkunft und Eltern','Lehrer','Wichtigste Schlachten','Größte Ausdehnung des Reiches','Was nach seinem Tod geschah']},
    {typ:'schreiben', stufe:2, titel:'Eratosthenes nachrechnen', auftrag:'Erkläre mit einer Zeichnung und einer Rechnung, wie Eratosthenes den Erdumfang bestimmte. Vergleiche sein Ergebnis mit dem heutigen Wert (ca. 40.075 km).', kriterien:['Skizze mit Sonnenstrahlen, Syene, Alexandria, Erdmittelpunkt','Rechnung','Vergleich und Erklärung möglicher Fehler']},
    {typ:'schreiben', stufe:3, titel:'Verdient Alexander den Beinamen „der Große“?', auftrag:'Schreibe eine Erörterung. Berücksichtige verschiedene Perspektiven: makedonischer Soldat, Bewohner Thebens, persischer Adliger, Gelehrter in Alexandria.', kriterien:['mind. vier Perspektiven','Argumente für und gegen','Bezug zu Fakten aus dem Text','begründetes eigenes Urteil']}
  ],
  lehrer:'Urteilskompetenz: „Große Männer“ der Geschichte kritisch beurteilen. Die Kategorien-Übung bereitet die Erörterung vor.',
  quellen:[
    {titel:'Hans-Joachim Gehrke: Alexander der Große. München: C. H. Beck (Reihe Wissen)'},
    {titel:'Museo Archeologico Nazionale di Napoli (Alexandermosaik)', url:'https://mann-napoli.it', info:'italienisch/englisch'},
    PW('Alexander der Große'),
    KLEX('Alexander der Große')
  ]
};
})();
