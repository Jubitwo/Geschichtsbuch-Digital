/* Epoche 3: Antike – Teil 3 (Rom: Gründung, Republik, Caesar und Augustus) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['an-rom'] = {
  mira:'Zwei Zwillinge, ausgesetzt im Fluss, gerettet von einer Wölfin – so erzählten die Römer selbst ihre Geschichte. Die Archäologie erzählt eine nüchternere Version. Beide zusammen ergeben ein spannendes Bild: wie aus ein paar Hütten an einem Fluss die Hauptstadt eines Weltreichs wurde.',
  bilder:['woelfin','forum'],
  text:[
    '## Die Sage von Romulus und Remus',
    'Die Römer erzählten: Der Trojaner **Aeneas** floh nach dem Fall Trojas nach Italien. Viele Generationen später brachte die Königstochter Rhea Silvia die Zwillinge **Romulus und Remus** zur Welt; ihr Vater sei der Kriegsgott **Mars** gewesen. Ein böser König ließ die Babys im Fluss **Tiber** aussetzen. Eine **Wölfin** fand und säugte sie, ein Hirte zog sie groß. Als Erwachsene wollten die Brüder eine Stadt gründen, gerieten aber in Streit. Romulus tötete Remus und wurde der erste König der Stadt, die nach ihm **Rom** hieß. Als Gründungsdatum nannten die Römer den **21. April 753 v. Chr.**',
    'Diese Geschichte ist eine **Sage**. Sie sollte zeigen, dass Rom von den Göttern auserwählt war und von Kriegern abstammte.',
    '## Was die Archäologie sagt',
    'Funde zeigen: Auf den Hügeln an einer Furt des **Tiber** – darunter dem **Palatin** – gab es schon um 1000 v. Chr. kleine Dörfer mit Hütten. Die Lage war günstig: Die Hügel boten Schutz, am Fluss konnte man ihn leicht überqueren, und hier kreuzten sich Handelswege, zum Beispiel für **Salz**. Im 8. und 7. Jahrhundert v. Chr. wuchsen die Dörfer zusammen. Das sumpfige Tal zwischen den Hügeln wurde trockengelegt; dort entstand das **Forum**, der Markt- und Versammlungsplatz.',
    '## Rom unter Königen',
    'Nach der Überlieferung herrschten **sieben Könige** über Rom. Die letzten stammten von den **Etruskern**, einem mächtigen Volk nördlich von Rom. Von ihnen lernten die Römer viel: Städtebau, Bewässerung, Handwerk, das Alphabet (über die Griechen), religiöse Bräuche und Zeichen der Macht.',
    '## Die Vertreibung der Könige',
    'Der letzte König, **Tarquinius Superbus** („der Hochmütige“), soll grausam regiert haben. Um **509 v. Chr.** vertrieben ihn die adligen Familien Roms. Sie beschlossen, nie wieder einen König zu dulden. Statt eines Königs sollten nun Beamte regieren, die jedes Jahr neu gewählt wurden. So entstand die **Republik**. Das Wort „König“ (rex) blieb für die Römer jahrhundertelang ein Schimpfwort.'
  ],
  einfach:[
    'Die Römer erzählten eine **Sage**: Die Zwillinge **Romulus und Remus** wurden im Fluss ausgesetzt. Eine **Wölfin** rettete sie.',
    'Romulus gründete die Stadt **Rom**. Das soll **753 v. Chr.** gewesen sein.',
    'In Wirklichkeit gab es auf den **Hügeln am Tiber** schon früher kleine Dörfer. Sie wuchsen zu einer Stadt zusammen.',
    'Zuerst regierten **Könige**. Viele Dinge lernten die Römer von den **Etruskern**.',
    'Um **509 v. Chr.** vertrieben die Römer ihren letzten König. Danach war Rom eine **Republik**.'
  ],
  vertiefung:[
    {titel:'Wer waren die Etrusker?', text:[
      'Die Etrusker lebten in der heutigen **Toskana**. Sie hatten reiche Städte, trieben Handel mit Griechen und Phöniziern und waren berühmte Handwerker in Metall und Ton. Ihre Gräber sind mit farbenfrohen Wandbildern von Festen, Musik und Spielen geschmückt.',
      'Ihre Schrift können wir lesen, weil sie das griechische Alphabet nutzten – aber ihre **Sprache** verstehen wir nur zum Teil, weil sie mit keiner bekannten Sprache verwandt ist.'
    ]}
  ],
  wusstest:[
    'Rom feiert seinen **Geburtstag** bis heute am 21. April.',
    'Die berühmte **Bronze-Wölfin** im Kapitol galt lange als etruskisch. Untersuchungen ergaben, dass sie wohl erst im **Mittelalter** gegossen wurde; die Zwillinge kamen um 1500 dazu.',
    'Die Römer zählten ihre Jahre **„ab urbe condita“** – seit der Gründung der Stadt.'
  ],
  quelle:{
    titel:'Livius über die Gründung Roms',
    text:'Was vor der Gründung der Stadt überliefert wird, ist eher in Dichtungen ausgeschmückt als durch zuverlässige Zeugnisse belegt. Ich will es weder bestätigen noch widerlegen. Man gesteht der Vergangenheit zu, dass sie Göttliches mit Menschlichem vermischt, um den Anfang der Städte ehrwürdiger zu machen. Und wenn irgendein Volk das Recht hat, seine Herkunft auf Götter zurückzuführen, dann das römische – so groß ist sein Kriegsruhm.',
    herkunft:'Titus Livius (59 v. Chr. – 17 n. Chr.), Ab urbe condita (Römische Geschichte seit Gründung der Stadt), Vorwort; vereinfacht übersetzt für diese Lernseite.',
    fragen:['Was sagt Livius selbst über die Zuverlässigkeit der Gründungssagen?', 'Warum, meint er, vermischen Völker ihre Geschichte mit Göttern?', 'Livius schrieb über 700 Jahre nach der angeblichen Gründung. Was folgt daraus?', 'Welche Absicht verfolgt Livius im letzten Satz?'],
    hilfe:'Er hält sie für Dichtung, nicht für sicher belegt. Göttliche Herkunft macht die Anfänge ehrwürdig und legitimiert. Zeitabstand → keine Augenzeugen, Sagen statt Fakten. Letzter Satz: Stolz auf Rom, Rechtfertigung der Macht – patriotische Geschichtsschreibung unter Augustus.'
  },
  glossar:[
    ['Sage','Überlieferte Erzählung mit wahrem Kern oder ganz erfunden, oft mit Göttern und Helden.'],
    ['Tiber','Fluss, an dem Rom liegt.'],
    ['Etrusker','Volk in Mittelitalien, das die frühen Römer stark beeinflusste.'],
    ['Forum','Markt-, Versammlungs- und Gerichtsplatz einer römischen Stadt.'],
    ['Republik','Staat ohne König, in dem gewählte Beamte regieren (lat. res publica, „öffentliche Sache“).']
  ],
  merksatz:'Nach der Sage gründete Romulus 753 v. Chr. die Stadt Rom. Die Archäologie zeigt, dass mehrere Dörfer auf den Hügeln am Tiber zusammenwuchsen. Nach einer Zeit unter Königen, die zuletzt Etrusker waren, vertrieben die Römer um 509 v. Chr. ihren König und gründeten die Republik.',
  quiz:[
    {f:'Wer rettete nach der Sage Romulus und Remus?', a:['ein Adler','eine Wölfin','ein Bär','ein Hirsch'], r:1, e:''},
    {f:'An welchem Fluss liegt Rom?', a:['Po','Tiber','Nil','Donau'], r:1, e:''},
    {f:'Von welchem Volk lernten die Römer viel?', a:['von den Etruskern','von den Kelten','von den Ägyptern','von den Spartanern'], r:0, e:''},
    {f:'Was geschah um 509 v. Chr.?', a:['Rom wurde gegründet.','Der letzte König wurde vertrieben, die Republik begann.','Rom wurde ein Kaiserreich.','Rom wurde zerstört.'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Erste Dörfer auf den Hügeln am Tiber', j:-1000, jt:'um 1000 v. Chr.'},
    {t:'Gründung Roms nach der Sage', j:-753, jt:'753 v. Chr.'},
    {t:'Etruskische Könige herrschen in Rom', j:-600, jt:'6. Jh. v. Chr.'},
    {t:'Vertreibung des letzten Königs', j:-509, jt:'um 509 v. Chr.'},
    {t:'Livius schreibt seine Römische Geschichte', j:-20, jt:'um 20 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Sage oder Archäologie?', anweisung:'Woher stammt die Information?', kategorien:['Sage','Archäologie'], items:[['Eine Wölfin säugt die Zwillinge.',0],['Hütten auf dem Palatin um 1000 v. Chr.',1],['Der Vater der Zwillinge ist der Gott Mars.',0],['Das Tal zwischen den Hügeln wurde trockengelegt.',1],['Romulus tötet seinen Bruder.',0],['Gräber mit etruskischen Gegenständen',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Nach der Sage gründete {Romulus} die Stadt Rom im Jahr {753} v. Chr. Rom liegt am Fluss {Tiber}. Viele Kenntnisse übernahmen die Römer von den {Etruskern}. Um 509 v. Chr. wurde der letzte {König} vertrieben. Danach war Rom eine {Republik}.', extra:['Remus','776','Nil','Kaiser']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Livius hielt die Gründungssage für sicher belegt.', false, 'Er nennt sie ausgeschmückte Dichtung.'],
      ['Die Lage an einer Furt des Tibers war günstig für den Handel.', true, ''],
      ['Die Bronze-Wölfin im Kapitol ist sicher etruskisch.', false, 'Sie stammt vermutlich aus dem Mittelalter.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erzähle die Sage von Romulus und Remus in fünf Sätzen nach.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Die Sage als Comic', auftrag:'Zeichne die Sage von Romulus und Remus als Comic in sechs Bildern mit Sprechblasen.', kriterien:['sechs Bilder in richtiger Reihenfolge','Wölfin, Tiber, Streit, Gründung','Sprechblasen oder Bildunterschriften']},
    {typ:'textarbeit', stufe:2, titel:'Sage und Wirklichkeit', auftrag:'Vergleiche die Sage mit den Ergebnissen der Archäologie.', schritte:['Lege eine Tabelle an: Was sagt die Sage? Was sagen die Funde?', 'Finde in der Sage einen möglichen „wahren Kern“.', 'Erkläre, warum Völker solche Gründungssagen erzählen. Kennst du ähnliche (z. B. Moses, Gründungssagen deines Ortes)?'], erwartung:'Wahrer Kern: Gründung durch Zusammenschluss von Siedlungen am Tiber, frühe Königszeit, Gewalt bei der Machtbildung. Zweck: Legitimation, Stolz, Identität.'},
    {typ:'recherche', stufe:3, titel:'Die Gründungssage deiner Stadt', auftrag:'Recherchiere, ob es zur Gründung deines Wohn- oder Schulortes eine Sage oder Legende gibt, und vergleiche sie mit dem, was Urkunden oder Funde belegen. Gestalte eine Infoseite.', fragen:['Was erzählt die Sage?', 'Wann wird der Ort zum ersten Mal in einer Urkunde erwähnt?', 'Was zeigen archäologische Funde?', 'Was ist der wahre Kern?'], links:[{titel:'LEO-BW – Landeskunde online Baden-Württemberg', url:'https://www.leo-bw.de', info:'Ortsartikel mit Ersterwähnung'}]}
  ],
  lehrer:'Gattungsunterscheidung Sage – historische Quelle – archäologischer Befund. LEO-BW für die Recherche zum Heimatort.',
  quellen:[
    {titel:'Titus Livius: Römische Geschichte, Buch I (z. B. Reclam)'},
    {titel:'Jochen Bleicken: Geschichte der Römischen Republik. München: Oldenbourg (Grundriss der Geschichte)'},
    PW('Rom Gründung'),
    KLEX('Romulus und Remus')
  ]
};

GB.themen['an-republik'] = {
  mira:'Die Römer hatten genug von Königen. Ihre Lösung: Macht so verteilen, dass <b>niemand allein</b> herrschen kann. Wie das funktionierte – und wie die einfachen Leute sich ihre Rechte erkämpften –, siehst du jetzt.',
  bilder:['senat','legionaer'],
  text:[
    '## Macht auf Zeit und geteilt',
    '**Res publica** heißt „öffentliche Sache“. Rom sollte allen Bürgern gehören, nicht einem König. Deshalb galten für die **Beamten** (Magistrate) drei Regeln: Sie wurden **gewählt**, sie amtierten nur **ein Jahr**, und es gab für jedes Amt **mindestens zwei**, die sich gegenseitig kontrollieren konnten.',
    'An der Spitze standen zwei **Konsuln**. Sie führten das Heer und leiteten die Regierung. Jeder konnte einen Beschluss des anderen mit einem **Veto** („Ich verbiete“) stoppen. Darunter gab es weitere Ämter: **Prätoren** (Rechtsprechung), **Ädilen** (Märkte, Straßen, Spiele) und **Quästoren** (Staatskasse). Wer Karriere machen wollte, durchlief diese Ämter in fester Reihenfolge. Nur in großer Not durfte für höchstens **sechs Monate** ein **Diktator** mit voller Macht ernannt werden.',
    'Das mächtigste Gremium war der **Senat**. Er bestand aus etwa 300 ehemaligen Beamten auf Lebenszeit, meist aus reichen, adligen Familien. Der Senat konnte formal nur Ratschläge geben, aber kaum ein Beamter wagte es, sich gegen ihn zu stellen. Die Gesetze beschlossen und die Beamten wählten die **Volksversammlungen** aller römischen Bürger – allerdings so organisiert, dass die Stimmen der Reichen mehr Gewicht hatten.',
    '## Patrizier gegen Plebejer',
    'Am Anfang hatten nur die alten Adelsfamilien, die **Patrizier**, Zugang zu den Ämtern. Die große Mehrheit, die **Plebejer** (Bauern, Handwerker, Händler), mussten im Heer kämpfen, hatten aber kaum Rechte. Ab **494 v. Chr.** wehrten sie sich: Sie zogen aus der Stadt aus und drohten, nicht mehr als Soldaten zu kämpfen (**Auszug der Plebs**). Diese **Ständekämpfe** dauerten rund 200 Jahre.',
    'Die Plebejer erreichten nach und nach viel: eigene Vertreter, die **Volkstribunen**, die gegen Beschlüsse von Beamten und Senat ein **Veto** einlegen durften und als unverletzlich galten; um 450 v. Chr. die ersten **aufgeschriebenen Gesetze** (**Zwölftafelgesetz**), die für alle sichtbar auf dem Forum standen; ab **367 v. Chr.** den Zugang zum Konsulat; und **287 v. Chr.**, dass Beschlüsse der Plebejerversammlung für alle Bürger galten. Allerdings stiegen vor allem **reiche Plebejer** auf und bildeten mit den Patriziern eine neue Oberschicht, die **Nobilität**. Arme Bürger blieben auf die Hilfe eines mächtigen **Patrons** angewiesen, dem sie als **Klienten** dafür ihre Stimme gaben.',
    '## Von der Stadt zum Weltreich',
    'In der Zeit der Republik eroberte Rom zuerst ganz **Italien** (bis 272 v. Chr.). Dann kämpfte es in drei **Punischen Kriegen** gegen die Handelsmacht **Karthago** in Nordafrika. Im Zweiten Punischen Krieg zog der karthagische Feldherr **Hannibal** 218 v. Chr. mit einem Heer und **Elefanten** über die Alpen und besiegte die Römer bei **Cannae** (216 v. Chr.) vernichtend. Rom gab aber nicht auf und siegte am Ende. **146 v. Chr.** wurde Karthago völlig zerstört – im selben Jahr auch das griechische Korinth. Rom beherrschte nun das westliche Mittelmeer; eroberte Gebiete wurden **Provinzen**. Die Römer nannten das Mittelmeer bald **„mare nostrum“ – unser Meer**.',
    '## Die Kehrseite des Erfolgs',
    'Die Eroberungen brachten Reichtum – aber nicht für alle. Senatoren und Kaufleute kauften riesige Landgüter, auf denen **Sklaven** aus den eroberten Gebieten arbeiteten. Viele **Kleinbauern**, die jahrelang als Soldaten fern der Heimat kämpfen mussten, verarmten und zogen in die Stadt Rom. Die Brüder **Tiberius und Gaius Gracchus** versuchten 133 und 123 v. Chr. als Volkstribunen, Land an die Armen zu verteilen. Beide wurden von Gegnern aus dem Senat **getötet**. Rom geriet in eine tiefe Krise.'
  ],
  einfach:[
    '**Republik** heißt „öffentliche Sache“. Kein König sollte mehr herrschen.',
    'Die wichtigsten Beamten waren zwei **Konsuln**. Sie wurden für **ein Jahr** gewählt. Jeder konnte den anderen stoppen.',
    'Der **Senat** war sehr mächtig. Dort saßen frühere Beamte aus reichen Familien.',
    'Zuerst hatten nur die adligen **Patrizier** Rechte. Die **Plebejer** wehrten sich und bekamen nach und nach mehr Rechte, zum Beispiel **Volkstribunen** und aufgeschriebene **Gesetze**.',
    'Rom eroberte **Italien** und besiegte **Karthago**. Der Feldherr **Hannibal** zog mit Elefanten über die Alpen, verlor aber am Ende.',
    'Die Reichen wurden reicher. Viele **Kleinbauern** wurden arm. Rom geriet in eine Krise.'
  ],
  vertiefung:[
    {titel:'Gewaltenteilung – eine römische Idee?', text:[
      'Die Römer kannten noch keine Gewaltenteilung wie heute. Aber ihre Idee, Macht **auf Zeit** zu vergeben, auf **mehrere Personen** zu verteilen und ein **Veto** zu erlauben, beeindruckte spätere Denker. Die Gründer der USA bewunderten die Römische Republik; der **Senat** der USA trägt sogar ihren Namen.',
      'Auch Begriffe wie **Republik, Senat, Konsul, Veto** oder **Kandidat** (von *candidatus*, „der Weißgekleidete“, weil Bewerber eine weiße Toga trugen) stammen aus dieser Zeit.'
    ]}
  ],
  wusstest:[
    'Die Abkürzung **SPQR** – Senatus Populusque Romanus, „Senat und Volk von Rom“ – steht bis heute auf Kanaldeckeln in Rom.',
    'Hannibal verlor auf dem Weg über die Alpen viele Soldaten und fast alle **Elefanten**.',
    '„**Ceterum censeo Carthaginem esse delendam**“ – „Im Übrigen bin ich der Meinung, dass Karthago zerstört werden muss.“ Mit diesem Satz soll der Senator Cato jede Rede beendet haben.'
  ],
  quelle:{
    titel:'Aus dem Zwölftafelgesetz',
    text:'Wenn jemand vor Gericht geladen wird, soll er gehen. Geht er nicht, soll man Zeugen rufen und ihn festnehmen. … Wenn ein Patron seinen Klienten betrügt, soll er verflucht sein. … Wenn jemand einem anderen einen Knochen bricht, soll er bei einem Freien 300, bei einem Sklaven 150 Asse Strafe zahlen. … Wer nachts ein Feld abmäht, das mit dem Pflug bestellt wurde, soll dem Gott Ceres geopfert (hingerichtet) werden.',
    herkunft:'Zwölftafelgesetz (um 450 v. Chr.), nur in Zitaten späterer Autoren überliefert; Auswahl, vereinfacht übersetzt für diese Lernseite.',
    fragen:['Welche Lebensbereiche regeln die Gesetze?', 'Vergleiche die Strafe für Knochenbruch mit dem Codex Hammurapi. Was fällt auf?', 'Warum war es für die Plebejer so wichtig, dass die Gesetze aufgeschrieben und öffentlich ausgestellt wurden?', 'Warum ist das Abmähen eines fremden Feldes so streng bestraft?'],
    hilfe:'Gericht, Verhältnis Patron–Klient, Körperverletzung, Eigentum/Landwirtschaft. Wie bei Hammurapi: Strafe nach Stand (Sklave weniger wert). Aufgeschriebene Gesetze schützen vor Willkür der patrizischen Richter, jeder kann sein Recht kennen. Ernte = Lebensgrundlage, Diebstahl gefährdet das Überleben, Strafe soll abschrecken.'
  },
  glossar:[
    ['Konsul','Höchster Beamter der Republik; zwei Konsuln für je ein Jahr.'],
    ['Senat','Rat aus ehemaligen Beamten, das einflussreichste Gremium der Republik.'],
    ['Patrizier / Plebejer','Patrizier: alte Adelsfamilien. Plebejer: die Mehrheit der Bürger (Bauern, Handwerker, Händler).'],
    ['Volkstribun','Vertreter der Plebejer mit Vetorecht.'],
    ['Provinz','Erobertes Gebiet außerhalb Italiens, von einem römischen Statthalter verwaltet.']
  ],
  merksatz:'Nach 509 v. Chr. war Rom eine Republik: Gewählte Beamte (Konsuln) regierten jeweils zu zweit für ein Jahr, der Senat hatte großen Einfluss. In den Ständekämpfen (494–287 v. Chr.) erkämpften die Plebejer mehr Rechte, z. B. Volkstribunen und das Zwölftafelgesetz. Rom eroberte Italien und besiegte Karthago (146 v. Chr. zerstört). Die Eroberungen machten wenige reich und viele Kleinbauern arm – die Republik geriet in eine Krise.',
  quiz:[
    {f:'Wie viele Konsuln gab es gleichzeitig?', a:['einen','zwei','zehn','300'], r:1, e:''},
    {f:'Wer waren die Plebejer?', a:['die adligen Familien','die Mehrheit der Bürger','die Sklaven','die Priester'], r:1, e:''},
    {f:'Was durfte ein Volkstribun?', a:['Kriege erklären','ein Veto gegen Beschlüsse einlegen','Könige ernennen','Steuern erfinden'], r:1, e:''},
    {f:'Wer zog mit Elefanten über die Alpen?', a:['Caesar','Hannibal','Alexander','Romulus'], r:1, e:''},
    {f:'Was war eine Folge der Eroberungen?', a:['Alle Römer wurden reich.','Viele Kleinbauern verarmten.','Die Sklaverei wurde abgeschafft.','Rom wurde kleiner.'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Beginn der Republik', j:-509, jt:'um 509 v. Chr.'},
    {t:'Auszug der Plebs, Beginn der Ständekämpfe', j:-494, jt:'494 v. Chr.'},
    {t:'Zwölftafelgesetz', j:-450, jt:'um 450 v. Chr.'},
    {t:'Plebejer dürfen Konsul werden', j:-367, jt:'367 v. Chr.'},
    {t:'Hannibal überquert die Alpen', j:-218, jt:'218 v. Chr.'},
    {t:'Zerstörung Karthagos', j:-146, jt:'146 v. Chr.'},
    {t:'Tiberius Gracchus wird getötet', j:-133, jt:'133 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Ämter und Organe', anweisung:'Ordne zu.', paare:[['Konsul','führt Regierung und Heer'],['Prätor','Rechtsprechung'],['Quästor','Staatskasse'],['Volkstribun','Veto zum Schutz der Plebejer'],['Senat','Rat ehemaliger Beamter'],['Diktator','volle Macht für höchstens sechs Monate']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Republik bedeutet „öffentliche {Sache}“. Die Beamten wurden für {ein Jahr} gewählt. Gegen Beschlüsse konnte man ein {Veto} einlegen. Die adligen Familien hießen {Patrizier}. Die Plebejer erkämpften in den {Ständekämpfen} mehr Rechte. Rom besiegte die Handelsmacht {Karthago}.', extra:['Herrschaft','zehn Jahre','Plebejer','Athen']},
    {typ:'kategorien', titel:'Schutz vor Alleinherrschaft?', anweisung:'Welche Regel sollte Machtmissbrauch verhindern?', kategorien:['schützt vor Alleinherrschaft','schützt nicht'], items:[['Amtszeit nur ein Jahr',0],['zwei Konsuln mit Veto',0],['Senatoren auf Lebenszeit aus reichen Familien',1],['Diktator höchstens sechs Monate',0],['Stimmen der Reichen zählen mehr',1],['Volkstribunen mit Vetorecht',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Am Ende der Ständekämpfe waren alle Römer gleich reich und mächtig.', false, 'Reiche Plebejer stiegen auf, Arme blieben abhängig.'],
      ['Das Zwölftafelgesetz war öffentlich auf dem Forum ausgestellt.', true, ''],
      ['Hannibal eroberte am Ende Rom.', false, 'Er siegte bei Cannae, aber Rom gewann den Krieg.'],
      ['Die Gracchen wollten Land an arme Bürger verteilen.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne ein Verfassungsschaubild der Römischen Republik (Volksversammlungen, Beamte, Senat, Volkstribunen) mit Pfeilen für „wählt“, „berät“, „kontrolliert“.'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Hannibal', auftrag:'Erstelle einen Steckbrief zu Hannibal.', vorlageTitel:'Steckbrief: Hannibal', felder:['Lebensdaten','Herkunft','Gegner','Berühmteste Tat','Größter Sieg','Wie der Krieg endete'], links:[KLEX('Hannibal'), PW('Hannibal')]},
    {typ:'schreiben', stufe:2, titel:'Rede eines Plebejers', auftrag:'Schreibe die Rede eines Plebejers beim Auszug der Plebs 494 v. Chr.: Was fordert er? Warum? Womit droht er?', kriterien:['Missstände konkret benennen','mind. drei Forderungen','Drohung: kein Kriegsdienst','überzeugende Sprache (Ausrufe, Fragen)']},
    {typ:'textarbeit', stufe:3, titel:'Republik in Rom und Deutschland', auftrag:'Vergleiche die Römische Republik mit der Bundesrepublik Deutschland.', schritte:['Finde für Konsul, Senat, Volksversammlung und Volkstribun ein heutiges Gegenstück (soweit möglich).', 'Wie wird heute Machtmissbrauch verhindert? (Gewaltenteilung, Wahlen, Verfassungsgericht, Pressefreiheit)', 'Was war in Rom undemokratisch?', 'Fazit in fünf Sätzen.'], links:[{titel:'HanisauLand (bpb)', url:'https://www.hanisauland.de'}], erwartung:'Konsul ~ Kanzler/Regierung (aber zwei, ein Jahr); Senat ~ kein direktes Gegenstück (Bundesrat/Bundestag teils); Volksversammlung ~ Wahlen/Bundestag; Volkstribun ~ Opposition/Verfassungsgericht. Undemokratisch: Gewicht der Reichen, Frauen/Sklaven ausgeschlossen, Klientelwesen.'}
  ],
  lehrer:'Zentrales Thema; Verfassungsschaubild als Heftaufgabe. Vergleich mit Athen (Demokratie) und Grundgesetz anbieten.',
  quellen:[
    {titel:'Jochen Bleicken: Die Verfassung der Römischen Republik. Paderborn: Schöningh (UTB), 8. Aufl. 2008'},
    {titel:'Das Zwölftafelgesetz, lat./dt., hg. von Dieter Flach. Darmstadt: WBG 2004'},
    PW('Römische Republik'),
    KLEX('Römische Republik')
  ]
};

GB.themen['an-caesar'] = {
  mira:'Die Republik zerbricht – nicht durch einen Feind von außen, sondern durch ehrgeizige Feldherren in Rom selbst. Der berühmteste von ihnen: <b>Gaius Julius Caesar</b>. Nach ihm ist sogar ein Monat benannt. Und sein Name wurde zum Titel: „Kaiser“.',
  bilder:['caesar','augustus'],
  text:[
    '## Feldherren werden zu mächtig',
    'Seit den Gracchen kämpften in Rom Gruppen um die Macht – oft mit Gewalt. Gleichzeitig änderte sich das Heer: Statt Bauern, die nur für einen Feldzug dienten, gab es nun **Berufssoldaten**, die von ihrem **Feldherrn** Beute und nach der Dienstzeit **Land** erwarteten. Die Soldaten waren deshalb eher ihrem Feldherrn treu als dem Senat. Im 1. Jahrhundert v. Chr. führten Feldherren wie **Marius** und **Sulla** blutige **Bürgerkriege** gegeneinander.',
    '## Gaius Julius Caesar',
    '**Caesar** (100–44 v. Chr.) stammte aus einer alten Patrizierfamilie. Er war ein glänzender Redner, ehrgeizig und machte riesige Schulden, um beim Volk beliebt zu sein. 59 v. Chr. wurde er **Konsul**. Danach eroberte er von **58 bis 50 v. Chr. Gallien** (das heutige Frankreich, Belgien und Teile der Schweiz). Dabei starben nach Schätzungen Hunderttausende Menschen, viele wurden versklavt. 52 v. Chr. besiegte er bei **Alesia** den gallischen Anführer **Vercingetorix**. Seine Berichte darüber (**De bello Gallico**) lesen Lateinschüler bis heute.',
    '## „Der Würfel ist gefallen“',
    'Der Senat fürchtete Caesars Macht und befahl ihm, sein Heer aufzulösen. Stattdessen überschritt Caesar im Januar **49 v. Chr.** mit seinen Truppen den Grenzfluss **Rubikon** nach Italien – das war verboten und bedeutete **Bürgerkrieg**. Dabei soll er gesagt haben: **„Alea iacta est“ – „Der Würfel ist gefallen.“** Er besiegte seinen Gegner **Pompeius** und dessen Anhänger. 44 v. Chr. ließ er sich zum **Diktator auf Lebenszeit** ernennen.',
    'Caesar führte viele Reformen durch, zum Beispiel einen neuen **Kalender** mit 365 Tagen und einem Schalttag alle vier Jahre (Julianischer Kalender). Der Monat **Juli** ist nach ihm benannt. Doch viele Senatoren sahen in ihm einen neuen **König**. Am **15. März 44 v. Chr.** (den „Iden des März“) erstachen ihn rund 60 Senatoren, angeführt von **Brutus** und **Cassius**, im Senat.',
    '## Augustus – der erste Kaiser',
    'Die Mörder wollten die Republik retten – doch es folgten neue Bürgerkriege. Caesars Großneffe und Adoptivsohn **Octavian** besiegte zuerst die Caesar-Mörder und dann seinen Rivalen **Marcus Antonius** und dessen Verbündete, die ägyptische Königin **Kleopatra** (Seeschlacht bei **Actium**, 31 v. Chr.). Ägypten wurde römische Provinz.',
    '**27 v. Chr.** erklärte Octavian feierlich, er gebe die Macht an Senat und Volk zurück. Der Senat verlieh ihm dafür den Ehrennamen **„Augustus“** („der Erhabene“). Er nannte sich bescheiden **„Princeps“** (erster Bürger). Tatsächlich behielt er aber die Kontrolle über das **Heer**, die wichtigsten Provinzen und die Staatskasse. Die Republik bestand nur noch **zum Schein**; in Wirklichkeit war Augustus **Alleinherrscher**. Diese Herrschaftsform nennt man **Prinzipat**. Mit ihm beginnt die **römische Kaiserzeit**.',
    'Augustus regierte bis zu seinem Tod 14 n. Chr. Nach Jahrzehnten Bürgerkrieg brachte er Rom eine lange Zeit des inneren Friedens, die **Pax Augusta**. Der Monat **August** trägt seinen Namen. Aus dem Familiennamen **Caesar** wurde der Titel aller späteren Herrscher – davon kommt unser Wort **„Kaiser“** (und das russische „Zar“).'
  ],
  einfach:[
    'In Rom kämpften mächtige **Feldherren** um die Macht. Es gab **Bürgerkriege**.',
    '**Gaius Julius Caesar** eroberte **Gallien** (heute Frankreich).',
    '49 v. Chr. zog er mit seinem Heer nach Rom. Er sagte: „**Der Würfel ist gefallen.**“ Er gewann den Bürgerkrieg.',
    'Er wurde **Diktator auf Lebenszeit**. Am **15. März 44 v. Chr.** wurde er von Senatoren ermordet.',
    'Sein Adoptivsohn **Octavian** gewann die nächsten Kriege. Er bekam den Namen **Augustus**.',
    'Augustus war der **erste römische Kaiser**. Er tat so, als gäbe es noch eine Republik, herrschte aber allein.',
    'Von „Caesar“ kommt unser Wort „**Kaiser**“. Die Monate **Juli** und **August** sind nach den beiden benannt.'
  ],
  vertiefung:[
    {titel:'Wie Augustus für sich warb', text:[
      'Augustus war ein Meister der **Selbstdarstellung**. Auf Münzen, Statuen und Bauwerken im ganzen Reich ließ er sich als jugendlichen, frommen Friedensbringer zeigen – auch noch, als er alt war. Die berühmte Statue von **Primaporta** zeigt ihn als Feldherrn mit nackten Füßen wie ein Gott.',
      'Am Ende seines Lebens schrieb er einen **Tatenbericht** (Res gestae), der auf Bronzetafeln vor seinem Grab und in Kopien im ganzen Reich aufgestellt wurde. Darin erwähnt er Gewalt und Bürgerkrieg kaum – nur seine Erfolge.'
    ]}
  ],
  region:{titel:'Augustus und der Südwesten', text:'Unter Augustus eroberten seine Stiefsöhne **Drusus und Tiberius** 15 v. Chr. das **Alpenvorland bis zur Donau**. So kam das Gebiet zwischen Bodensee und Donau – auch Oberschwaben – unter römische Herrschaft. Im Jahr 9 n. Chr. scheiterte allerdings der Versuch, Germanien bis zur Elbe zu erobern: In der **Varusschlacht** wurden drei römische Legionen vernichtet.'},
  wusstest:[
    'Caesar soll als junger Mann von **Piraten** entführt worden sein. Er verlangte, dass sie ein höheres Lösegeld forderten – und ließ sie später kreuzigen.',
    'Der Spruch **„Veni, vidi, vici“** („Ich kam, ich sah, ich siegte“) stammt von Caesar nach einem besonders schnellen Sieg 47 v. Chr.',
    'Der Julianische Kalender galt in Europa über **1600 Jahre**, bis er 1582 vom Gregorianischen Kalender verbessert wurde.'
  ],
  quelle:{
    titel:'Augustus über sich selbst',
    bild:'augustus',
    text:'In meinem sechsten und siebten Konsulat habe ich, nachdem ich die Bürgerkriege beendet hatte und mit Zustimmung aller die Macht über alles besaß, den Staat aus meiner Gewalt dem Ermessen des Senats und des römischen Volkes übertragen. Für dieses Verdienst wurde ich durch Senatsbeschluss Augustus genannt. … Seit dieser Zeit überragte ich alle an Ansehen, an Amtsgewalt aber hatte ich nicht mehr als die anderen, die meine Kollegen im Amt waren.',
    herkunft:'Augustus, Res gestae divi Augusti (Tatenbericht), Kap. 34, um 14 n. Chr.; vereinfacht übersetzt für diese Lernseite.',
    fragen:['Was behauptet Augustus über seine Macht?', 'Vergleiche mit dem Sachtext: Stimmt seine Darstellung? Was verschweigt er?', 'Für wen schrieb Augustus diesen Text, und wo wurde er aufgestellt? Was wollte er erreichen?', 'Wie wirkt die Statue (Bild) auf dich? Passt sie zum Text?'],
    hilfe:'Er habe die Macht freiwillig zurückgegeben und nur mehr Ansehen (auctoritas), nicht mehr Amtsgewalt gehabt. Verschwiegen: Kontrolle über Heer, Provinzen, Geld; Bürgerkriegsgewalt; faktische Alleinherrschaft. Für die Öffentlichkeit/Nachwelt, im ganzen Reich aufgestellt → Propaganda, Bild des bescheidenen Friedensbringers. Statue: idealisiert, jung, Feldherr mit Gottesbezug – passt zur Selbstdarstellung.'
  },
  glossar:[
    ['Bürgerkrieg','Krieg zwischen Gruppen innerhalb desselben Staates.'],
    ['Diktator','In Rom: Beamter mit voller Macht für eine Notlage; Caesar ließ sich auf Lebenszeit ernennen.'],
    ['Prinzipat','Herrschaftsform des Augustus: äußerlich Republik, tatsächlich Alleinherrschaft des „ersten Bürgers“.'],
    ['Kaiserzeit','Zeit der römischen Kaiser ab Augustus (27 v. Chr.).'],
    ['Propaganda','Gezielte Beeinflussung der Meinung von Menschen.']
  ],
  merksatz:'Im 1. Jahrhundert v. Chr. zerbrach die Republik in Bürgerkriegen ehrgeiziger Feldherren. Caesar eroberte Gallien, siegte im Bürgerkrieg und wurde Diktator auf Lebenszeit; 44 v. Chr. wurde er ermordet. Sein Adoptivsohn Octavian siegte 31 v. Chr. bei Actium und herrschte ab 27 v. Chr. als Augustus – äußerlich in einer Republik, tatsächlich als erster Kaiser.',
  quiz:[
    {f:'Welches Gebiet eroberte Caesar 58–50 v. Chr.?', a:['Ägypten','Gallien','Germanien','Griechenland'], r:1, e:''},
    {f:'Was bedeutete das Überschreiten des Rubikon?', a:['Frieden mit Gallien','Beginn eines Bürgerkriegs','Caesars Tod','Gründung Roms'], r:1, e:''},
    {f:'Wann wurde Caesar ermordet?', a:['an den Iden des März 44 v. Chr.','753 v. Chr.','14 n. Chr.','31 v. Chr.'], r:0, e:''},
    {f:'Wie nannte sich Augustus selbst bescheiden?', a:['König','Pharao','Princeps (erster Bürger)','Diktator'], r:2, e:''},
    {f:'Woher kommt das Wort „Kaiser“?', a:['von Caesar','von Augustus','vom griechischen Wort für Herrscher','von Karl dem Großen'], r:0, e:''}
  ],
  sortieren:{items:[
    {t:'Caesar wird Konsul', j:-59, jt:'59 v. Chr.'},
    {t:'Sieg bei Alesia über Vercingetorix', j:-52, jt:'52 v. Chr.'},
    {t:'Caesar überschreitet den Rubikon', j:-49, jt:'49 v. Chr.'},
    {t:'Ermordung Caesars', j:-44, jt:'44 v. Chr.'},
    {t:'Schlacht bei Actium', j:-31, jt:'31 v. Chr.'},
    {t:'Octavian erhält den Namen Augustus', j:-27, jt:'27 v. Chr.'},
    {t:'Tod des Augustus', j:14, jt:'14 n. Chr.'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Berühmte Sätze', anweisung:'Wer sagte oder schrieb was?', paare:[['„Alea iacta est.“','Caesar am Rubikon'],['„Veni, vidi, vici.“','Caesar nach einem schnellen Sieg'],['„Ceterum censeo …“','Cato über Karthago'],['„Res gestae“','Tatenbericht des Augustus']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Caesar eroberte {Gallien}. 49 v. Chr. überschritt er den {Rubikon}. Am 15. März 44 v. Chr. wurde er von {Senatoren} ermordet. Sein Adoptivsohn Octavian siegte bei {Actium}. Ab 27 v. Chr. hieß er {Augustus}. Seine Herrschaftsform heißt {Prinzipat}.', extra:['Germanien','Tiber','Republik','Hannibal']},
    {typ:'kategorien', titel:'Schein oder Wirklichkeit?', anweisung:'Wie war die Herrschaft des Augustus?', kategorien:['Schein (wie es aussah)','Wirklichkeit'], items:[['Der Senat tagt weiter.',0],['Augustus befiehlt alle Legionen.',1],['Es gibt weiter Konsuln.',0],['Augustus kontrolliert die Staatskasse.',1],['Augustus nennt sich „erster Bürger“.',0],['Augustus bestimmt seinen Nachfolger.',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Caesar war der erste römische Kaiser.', false, 'Er war Diktator; erster Kaiser war Augustus.'],
      ['Die Soldaten waren oft ihrem Feldherrn treuer als dem Senat.', true, ''],
      ['Nach Caesars Tod wurde die Republik dauerhaft wiederhergestellt.', false, 'Es folgten neue Bürgerkriege und das Kaisertum.'],
      ['Der Monat Juli ist nach Caesar benannt.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erkläre in vier Sätzen, warum die Republik zerbrach.'],
  heftLoesung:'Eroberungen → soziale Spannungen (Kleinbauern verarmt); Berufsheere treu dem Feldherrn; ehrgeizige Feldherren nutzen Heere im Bürgerkrieg; Senat kann sie nicht kontrollieren → Alleinherrschaft.',
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Gaius Julius Caesar', auftrag:'Erstelle einen Steckbrief mit Zeichnung.', vorlageTitel:'Steckbrief: Caesar', felder:['Lebensdaten','Herkunft','Wichtigste Ämter','Eroberungen','Berühmte Sätze','Tod','Was nach ihm benannt ist']},
    {typ:'schreiben', stufe:2, titel:'Iden des März – zwei Zeitungen', auftrag:'Schreibe zwei kurze Zeitungsberichte über die Ermordung Caesars: einen aus Sicht der Caesar-Mörder („Die Republik ist gerettet!“) und einen aus Sicht seiner Anhänger.', kriterien:['jeweils Überschrift, Fakten, Wertung','unterschiedliche Perspektiven klar erkennbar','gleiche Fakten, andere Deutung']},
    {typ:'textarbeit', stufe:3, titel:'Propaganda erkennen', auftrag:'Untersuche den Tatenbericht des Augustus (Quellenarbeit oben) und weitere Selbstdarstellungen (Statue, Münzen) als Propaganda.', schritte:['Welche Botschaften vermittelt Augustus über sich?', 'Mit welchen Mitteln (Sprache, Bild, Ort der Aufstellung)?', 'Was verschweigt er?', 'Vergleiche mit heutiger politischer Werbung oder Social Media. Was ist ähnlich?']}
  ],
  lehrer:'Übergang Republik → Kaiserzeit; Quellenkritik an Selbstdarstellung (Res gestae) als Propaganda. Regionalbezug: 15 v. Chr. Alpenvorland.',
  quellen:[
    {titel:'Augustus: Res gestae / Tatenbericht, lat./dt. (Reclam)'},
    {titel:'Gaius Julius Caesar: Der Gallische Krieg (Reclam)'},
    {titel:'Werner Dahlheim: Augustus. Aufrührer, Herrscher, Heiland. München: C. H. Beck 2010'},
    PW('Julius Caesar'),
    KLEX('Gaius Iulius Caesar')
  ]
};
})();
