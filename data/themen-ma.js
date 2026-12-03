/* Epoche 4: Mittelalter – Teil 1 (Franken, Islam, Karl der Große) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['ma-franken'] = {
  mira:'Rom ist im Westen untergegangen. Auf seinem Gebiet entstehen neue Königreiche germanischer Völker. Eines davon wird alle anderen überflügeln – auch weil sein König eine kluge Entscheidung trifft: Er lässt sich <b>taufen</b>.',
  bilder:['chlodwig_taufe'],
  text:[
    '## Neue Reiche auf altem Boden',
    'Nach dem Ende Westroms (476) teilten germanische Völker das Gebiet unter sich auf: **Ostgoten** in Italien, **Westgoten** in Spanien, **Vandalen** in Nordafrika, **Burgunder** an der Rhône und die **Franken** im heutigen Belgien und Nordfrankreich. Diese Königreiche übernahmen vieles von den Römern: Städte, Straßen, Verwaltung, oft auch die lateinische Sprache. Im Osten bestand das **Oströmische Reich** (Byzanz) mit der Hauptstadt Konstantinopel noch fast tausend Jahre weiter.',
    '## Chlodwig, König der Franken',
    'Der fränkische König **Chlodwig** aus der Familie der **Merowinger** wurde um **482** König eines kleinen Gebiets. Mit Krieg, List und Mord an Verwandten machte er sich zum Herrscher über fast ganz Gallien. **486** besiegte er den letzten römischen Machthaber in Gallien. Um **496/497** schlug er die **Alamannen** – damit kam auch der Südwesten Deutschlands unter fränkische Herrschaft.',
    'Die meisten Germanen waren damals **Arianer**: Christen, die glaubten, Jesus sei Gott nicht gleich. Die römische Bevölkerung Galliens und ihre Bischöfe waren aber **katholisch**. Chlodwig ließ sich um **498/499** von Bischof **Remigius** in **Reims** katholisch taufen, zusammen mit Tausenden seiner Krieger. Damit gewann er die Unterstützung der Kirche und der gallo-römischen Bevölkerung. Franken und Römer wuchsen zusammen. Bis heute wurden französische Könige in Reims gekrönt.',
    '## Vom Merowinger zum Karolinger',
    'Nach Chlodwigs Tod 511 wurde das Reich, wie bei den Franken üblich, unter seinen Söhnen **geteilt**. Die Merowinger-Könige stritten oft untereinander und verloren an Macht. Die eigentliche Regierung übernahmen ihre obersten Verwalter, die **Hausmeier** aus der Familie der **Karolinger**. **732** besiegte der Hausmeier **Karl Martell** bei Tours und Poitiers ein arabisches Heer aus Spanien.',
    'Sein Sohn **Pippin** fragte den Papst, wer König sein solle: derjenige, der den Titel trägt, oder derjenige, der die Macht hat? Der Papst stimmte Pippin zu. **751** setzte Pippin den letzten Merowinger ab und wurde selbst **König**. Im Gegenzug schützte er den Papst gegen die Langobarden in Italien und schenkte ihm Gebiete um Rom – der Anfang des **Kirchenstaats**. Seitdem waren fränkische Könige und Päpste eng verbunden.'
  ],
  einfach:[
    'Nach dem Ende Roms entstanden neue **Königreiche** germanischer Völker.',
    'Das stärkste Reich gehörte den **Franken**. Ihr König hieß **Chlodwig**.',
    'Chlodwig besiegte um 496 die **Alamannen**. So kam auch Südwestdeutschland zum Frankenreich.',
    'Um 498 ließ sich Chlodwig **katholisch taufen**. So bekam er Hilfe von der Kirche.',
    'Später hatten die **Karolinger** die Macht. **751** wurde **Pippin** König. Er arbeitete eng mit dem **Papst** zusammen.'
  ],
  vertiefung:[
    {titel:'Völkerwanderung – ein Begriff mit Fragezeichen', text:[
      'Früher stellte man sich vor, ganze Völker seien wie geschlossene Gruppen durch Europa gezogen. Heute weiß man: Es waren oft **gemischte Kriegergruppen** mit ihren Familien, die sich unterwegs veränderten, mit anderen zusammenschlossen und Namen annahmen. Viele standen lange im **Dienst Roms** als Soldaten.',
      'Deshalb sprechen Historiker heute lieber von der **„Zeit der Völkerwanderung“** oder von „Migrationen“ – und betonen, dass sich römische und germanische Welt vermischten, statt einfach aufeinanderzuprallen.'
    ]}
  ],
  region:{titel:'Alamannen werden Franken', text:'Nach den Niederlagen gegen Chlodwig gehörte das Gebiet der **Alamannen** zum Frankenreich, behielt aber eigene Herzöge. Im 7. und 8. Jahrhundert wurden die Alamannen christlich; Missionare wie **Gallus** (St. Gallen) und **Pirmin** (Reichenau) gründeten Klöster. Die alamannische Mundart lebt bis heute im Südwesten, in der Schweiz und im Elsass weiter.'},
  wusstest:[
    'Der Name **Frankreich** kommt von den Franken.',
    'Der Name **Ludwig** (französisch Louis) ist eine spätere Form des Namens **Chlodwig**.',
    'Merowinger-Könige trugen als Zeichen ihrer Würde **lange Haare**. Wer abgesetzt wurde, dem schnitt man die Haare ab und schickte ihn ins Kloster.'
  ],
  quelle:{
    titel:'Chlodwigs Gelübde in der Schlacht',
    bild:'chlodwig_taufe',
    text:'Als die Schlacht gegen die Alamannen schlecht stand und sein Heer fast vernichtet war, hob Chlodwig die Augen zum Himmel und rief: „Jesus Christus, … wenn du mir den Sieg über diese Feinde schenkst, will ich an dich glauben und mich in deinem Namen taufen lassen. Denn meine Götter haben mich verlassen.“ Als er das gesagt hatte, wandten sich die Alamannen zur Flucht.',
    herkunft:'Gregor von Tours (um 538–594), Zehn Bücher Geschichten, Buch II, 30; geschrieben etwa 80 Jahre nach den Ereignissen; vereinfacht übersetzt für diese Lernseite.',
    fragen:['Fasse zusammen, was Gregor über Chlodwigs Bekehrung erzählt.', 'Gregor war ein katholischer Bischof. Welche Absicht könnte er mit dieser Geschichte verfolgt haben?', 'Welche anderen, politischen Gründe hatte Chlodwig für die Taufe (siehe Sachtext)?', 'Was zeigt das Bild? Ist es eine Quelle aus der Zeit Chlodwigs?'],
    hilfe:'Chlodwig verspricht in Not die Taufe, Gott schenkt den Sieg. Absicht: Macht des christlichen Gottes zeigen, Chlodwig als von Gott erwählten König darstellen (Vorbild wie Konstantin). Politische Gründe: Unterstützung von Kirche und gallo-römischer Bevölkerung, Abgrenzung von arianischen Rivalen. Bild: spätere Darstellung (Mittelalter oder Neuzeit), keine zeitgenössische Quelle.'
  },
  glossar:[
    ['Franken','Germanisches Volk, das ab dem 5. Jh. das mächtigste Reich Westeuropas schuf.'],
    ['Merowinger','Erste fränkische Königsfamilie (Chlodwig).'],
    ['Karolinger','Fränkische Familie, die ab 751 die Könige stellte (Pippin, Karl der Große).'],
    ['Hausmeier','Oberster Verwalter am fränkischen Königshof.'],
    ['Kirchenstaat','Herrschaftsgebiet des Papstes in Mittelitalien.']
  ],
  merksatz:'Nach dem Ende Westroms entstanden germanische Königreiche. Der Frankenkönig Chlodwig eroberte Gallien, besiegte die Alamannen und ließ sich um 498 katholisch taufen; so gewann er die Kirche und die römische Bevölkerung. 751 wurde der Karolinger Pippin mit Zustimmung des Papstes König – Frankenreich und Papsttum wurden enge Partner.',
  quiz:[
    {f:'Aus welcher Familie stammte Chlodwig?', a:['Karolinger','Merowinger','Staufer','Habsburger'], r:1, e:''},
    {f:'Warum war Chlodwigs katholische Taufe politisch klug?', a:['Er wurde dadurch Kaiser.','Er gewann Kirche und römische Bevölkerung für sich.','Er musste keine Steuern mehr zahlen.','Die Alamannen wurden dadurch seine Freunde.'], r:1, e:''},
    {f:'Was war ein Hausmeier?', a:['ein Bauer','der oberste Verwalter am Königshof','ein Bischof','ein Burgherr'], r:1, e:''},
    {f:'Was geschah 751?', a:['Chlodwig wurde getauft.','Pippin wurde mit Zustimmung des Papstes König.','Rom wurde erobert.','Karl der Große wurde Kaiser.'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Ende Westroms', j:476, jt:'476'},
    {t:'Chlodwig wird König der Franken', j:482, jt:'um 482'},
    {t:'Sieg über die Alamannen', j:496, jt:'um 496/497'},
    {t:'Taufe Chlodwigs in Reims', j:498, jt:'um 498/499'},
    {t:'Karl Martell siegt bei Tours und Poitiers', j:732, jt:'732'},
    {t:'Pippin wird König', j:751, jt:'751'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Der Frankenkönig {Chlodwig} stammte aus der Familie der {Merowinger}. Um 496 besiegte er die {Alamannen}. Er ließ sich in {Reims} katholisch taufen. Später übernahmen die {Karolinger} die Macht. 751 wurde {Pippin} König.', extra:['Augustus','Römer','Aachen','Karl']},
    {typ:'zuordnen', titel:'Germanische Reiche', anweisung:'Wo herrschte welches Volk?', paare:[['Ostgoten','Italien'],['Westgoten','Spanien'],['Vandalen','Nordafrika'],['Franken','Gallien'],['Oströmisches Reich','Konstantinopel']]},
    {typ:'kategorien', titel:'Glaube oder Politik?', anweisung:'War das eher ein religiöser oder ein politischer Grund für Chlodwigs Taufe?', kategorien:['religiöser Grund','politischer Grund'], items:[['Gelübde in der Schlacht',0],['Unterstützung der Bischöfe',1],['Vertrauen der römischen Bevölkerung',1],['Hoffnung auf Gottes Hilfe',0],['Abgrenzung von arianischen Rivalen',1],['Vorbild seiner christlichen Frau Chrodechild',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Mit dem Ende Westroms verschwanden alle römischen Städte und Straßen.', false, 'Viele wurden weiter genutzt.'],
      ['Das Oströmische Reich bestand noch bis 1453.', true, ''],
      ['Der Name Frankreich kommt von den Franken.', true, ''],
      ['Gregor von Tours war Augenzeuge der Taufe Chlodwigs.', false, 'Er schrieb etwa 80 Jahre später.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erkläre in drei Sätzen, warum die Taufe Chlodwigs so wichtig für das Frankenreich war.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Europa um 500', auftrag:'Zeichne eine Karte Europas um 500 n. Chr. mit den germanischen Reichen und dem Oströmischen Reich (Umrisskarte nutzen).', kriterien:['mind. fünf Reiche farbig','Konstantinopel und Rom eingezeichnet','Legende']},
    {typ:'steckbrief', stufe:2, titel:'Chlodwig', auftrag:'Erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Chlodwig', felder:['Lebensdaten','Familie','Eroberungen','Taufe (wann, wo, warum)','Was nach seinem Tod geschah','Bedeutung für Europa'], links:[KLEX('Chlodwig I.')]},
    {typ:'recherche', stufe:3, titel:'Die Alamannen werden christlich', auftrag:'Recherchiere, wie das Christentum zu den Alamannen kam: Missionare (Gallus, Pirmin, Fridolin), Klöster, Funde wie Goldblattkreuze in Gräbern. Gestalte eine Infoseite.', fragen:['Wer waren die Missionare und woher kamen sie?', 'Welche Klöster gründeten sie?', 'Was verraten Gräber über den Wandel des Glaubens?'], links:[{titel:'Alamannenmuseum Ellwangen', url:'https://www.alamannenmuseum-ellwangen.de'}, {titel:'LEO-BW', url:'https://www.leo-bw.de'}, PW('Alamannen')]}
  ],
  lehrer:'Übergang Antike → Mittelalter (vgl. Zeitenwende „Das Ende Roms“). Quellenkritik Gregor von Tours (Parallele zu Konstantin).',
  quellen:[
    {titel:'Gregor von Tours: Zehn Bücher Geschichten (Darmstadt: WBG, Ausgewählte Quellen)'},
    {titel:'Matthias Becher: Chlodwig I. Der Aufstieg der Merowinger und das Ende der antiken Welt. München: C. H. Beck 2011'},
    PW('Franken'),
    KLEX('Franken (Volk)')
  ]
};

GB.themen['ma-islam'] = {
  mira:'Während in Europa die Franken ihr Reich aufbauen, entsteht auf der Arabischen Halbinsel eine neue Religion. In nur hundert Jahren reicht ihr Herrschaftsgebiet von Spanien bis Indien. Und in Bagdad und Córdoba blühen Wissenschaften, von denen Europa später viel lernt.',
  bilder:['felsendom','mezquita'],
  text:[
    '## Mohammed und der Koran',
    '**Mohammed** wurde um **570** in **Mekka** geboren, einer Handelsstadt auf der Arabischen Halbinsel. Er war Kaufmann. Um **610** begann er, von Offenbarungen zu berichten, die ihm Gott (arabisch **Allah**) durch den Engel Gabriel übermittelt habe. Er predigte den Glauben an **einen einzigen Gott**, Gerechtigkeit und Fürsorge für Arme. Die reichen Kaufleute Mekkas, die von der Verehrung vieler Götter in Mekka profitierten, bekämpften ihn.',
    '**622** zog Mohammed mit seinen Anhängern nach **Medina**. Diese Auswanderung (**Hidschra**) ist der Beginn der islamischen Zeitrechnung. In Medina wurde Mohammed religiöser und politischer Führer. **630** kehrte er siegreich nach Mekka zurück. Als er **632** starb, war ein großer Teil Arabiens muslimisch. Seine Offenbarungen wurden im **Koran** gesammelt, dem heiligen Buch des **Islam** („Hingabe an Gott“).',
    'Muslime erkennen auch **Abraham, Mose und Jesus** als Propheten an; Mohammed gilt ihnen als letzter Prophet. Die wichtigsten Pflichten sind die **fünf Säulen**: das Glaubensbekenntnis, das tägliche **Gebet**, die **Abgabe** für Arme, das **Fasten** im Monat Ramadan und die **Pilgerfahrt** nach Mekka.',
    '## Ein Reich von Spanien bis Indien',
    'Nach Mohammeds Tod führten **Kalifen** („Nachfolger“) die Muslime. Ihre Heere eroberten in kurzer Zeit große Teile des Byzantinischen und das ganze Persische Reich: Syrien und **Jerusalem** (638), Ägypten, Persien, Nordafrika und ab **711** auch fast ganz **Spanien** (arabisch **al-Andalus**). **732** stoppte ein fränkisches Heer unter Karl Martell bei Tours und Poitiers einen Vorstoß nach Gallien.',
    'In den eroberten Gebieten mussten Christen und Juden nicht übertreten. Als „Schutzbefohlene“ durften sie ihren Glauben behalten, mussten aber eine **Sondersteuer** zahlen und hatten weniger Rechte als Muslime. Viele traten mit der Zeit zum Islam über. Schon früh spaltete sich die Gemeinschaft im Streit um die Nachfolge in **Sunniten** und **Schiiten**.',
    '## Ein goldenes Zeitalter der Wissenschaft',
    'Unter den Kalifen der **Abbasiden** wurde **Bagdad** (gegründet 762) zu einer der größten Städte der Welt. Im **„Haus der Weisheit“** übersetzten Gelehrte griechische, persische und indische Schriften ins Arabische – auch Werke des Aristoteles, die in Europa fast vergessen waren. Muslimische, christliche und jüdische Gelehrte entwickelten **Mathematik, Medizin, Astronomie** und **Philosophie** weiter. Der Mathematiker **al-Chwarizmi** schrieb um 820 ein Buch, das der **Algebra** ihren Namen gab; aus seinem Namen wurde das Wort **„Algorithmus“**. Die **indischen Ziffern** mit der **Null** gelangten über die arabische Welt nach Europa – deshalb nennen wir sie „arabische Ziffern“. Der Arzt **Ibn Sina** (Avicenna) schrieb ein Medizinbuch, das in Europa jahrhundertelang benutzt wurde.',
    'Auch **Córdoba** in Spanien war ein Zentrum von Wissenschaft und Kultur. Über Spanien und Sizilien kam viel von diesem Wissen nach Europa.'
  ],
  einfach:[
    '**Mohammed** lebte in **Mekka** in Arabien. Er predigte den Glauben an **einen Gott** (Allah).',
    '**622** zog er nach **Medina**. Damit beginnt die islamische Zeitrechnung.',
    'Das heilige Buch der Muslime ist der **Koran**. Wichtige Pflichten sind die **fünf Säulen**: Bekenntnis, Gebet, Abgabe für Arme, Fasten, Pilgerfahrt.',
    'Nach Mohammeds Tod eroberten muslimische Heere ein riesiges Gebiet: von **Spanien** bis nach Indien.',
    'In **Bagdad** und **Córdoba** gab es große Gelehrte. Sie übersetzten griechische Bücher und forschten in Mathematik und Medizin.',
    'Von ihnen haben wir die **Ziffern** mit der **Null** und Wörter wie **Algebra**.'
  ],
  vertiefung:[
    {titel:'Wörter aus dem Arabischen', text:[
      'Viele deutsche Wörter kommen über das Arabische zu uns: **Algebra, Ziffer, Zucker, Kaffee, Alkohol, Matratze, Sofa, Magazin, Admiral, Zenit**. Oft brachten Händler die Dinge mit – und das Wort gleich dazu.',
      'Auch viele **Sternnamen** sind arabisch, etwa Aldebaran oder Beteigeuze, weil arabische Astronomen die Sterne genau beschrieben haben.'
    ]}
  ],
  welt:{titel:'Al-Andalus – Zusammenleben in Spanien', text:'Im muslimischen Spanien lebten über Jahrhunderte Muslime, Christen und Juden zusammen. Es gab Austausch in Wissenschaft, Kunst und Handel – aber auch Ungleichheit und Konflikte. Christliche Königreiche im Norden eroberten das Land nach und nach zurück (**Reconquista**). 1492 fiel mit **Granada** das letzte muslimische Reich in Spanien.'},
  wusstest:[
    'Das islamische Jahr hat 354 Tage, weil es nach dem **Mond** zählt. Der Ramadan wandert deshalb durch die Jahreszeiten.',
    'Die **Mezquita** in Córdoba war eine der größten Moscheen der Welt; seit 1236 ist sie eine Kathedrale.',
    'Der **Felsendom** in Jerusalem (691 vollendet) ist eines der ältesten erhaltenen islamischen Bauwerke.'
  ],
  quelle:{
    titel:'Ein Vertrag bei der Eroberung Spaniens',
    text:'Im Namen Gottes, des Barmherzigen. … Er (Theodemir, ein christlicher Fürst) und seine Leute sollen Schutz erhalten. Sie werden nicht getötet oder gefangen genommen und nicht von ihren Frauen und Kindern getrennt. Sie werden nicht zum Glauben gezwungen, ihre Kirchen werden nicht verbrannt. … Dafür soll er jedes Jahr zahlen: einen Dinar, vier Maß Weizen, vier Maß Gerste, … Essig, Honig und Öl.',
    herkunft:'Vertrag zwischen Abd al-Aziz, Sohn des muslimischen Eroberers Musa, und dem westgotischen Fürsten Theodemir (Tudmir), 713; überliefert in späteren arabischen Werken; gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Was wird Theodemir und seinen Leuten versprochen?', 'Was müssen sie dafür leisten?', 'Warum schlossen die Eroberer wohl solche Verträge, statt alles mit Gewalt zu nehmen?', 'Vergleiche mit dem Umgang der Römer mit unterworfenen Völkern.'],
    hilfe:'Schutz von Leben und Familie, keine Zwangsbekehrung, Kirchen bleiben. Dafür jährliche Abgaben in Geld und Naturalien. Gründe: Kampf vermeiden, Einnahmen sichern, wenige Eroberer brauchten die Mitarbeit der großen christlichen Bevölkerung. Vergleich: Auch Rom ließ Religion und Selbstverwaltung gegen Tribut und Gehorsam zu.'
  },
  glossar:[
    ['Islam','„Hingabe an Gott“: Religion, die auf Mohammed und den Koran zurückgeht.'],
    ['Hidschra','Auswanderung Mohammeds von Mekka nach Medina 622; Beginn der islamischen Zeitrechnung.'],
    ['Koran','Heiliges Buch des Islam.'],
    ['Kalif','„Nachfolger“ Mohammeds als Herrscher der Muslime.'],
    ['al-Andalus','Arabischer Name für das muslimisch beherrschte Spanien.']
  ],
  merksatz:'Mohammed predigte ab etwa 610 in Mekka den Glauben an einen Gott; mit der Hidschra 622 beginnt die islamische Zeitrechnung. Unter den Kalifen eroberten muslimische Heere ein Reich von Spanien bis Indien. In Bagdad und Córdoba blühten Wissenschaften; über Spanien und Sizilien gelangten Wissen, Ziffern und viele Wörter nach Europa.',
  quiz:[
    {f:'In welcher Stadt wurde Mohammed geboren?', a:['Medina','Mekka','Bagdad','Jerusalem'], r:1, e:''},
    {f:'Was bedeutet die Hidschra?', a:['das Fasten im Ramadan','die Auswanderung nach Medina 622','die Eroberung Spaniens','das Gebet'], r:1, e:''},
    {f:'Was gehört NICHT zu den fünf Säulen des Islam?', a:['Gebet','Fasten','Pilgerfahrt','Kreuzzug'], r:3, e:''},
    {f:'Welche Erfindung kam über die arabische Welt nach Europa?', a:['das Rad','die Null und die indischen Ziffern','das Alphabet','die Dampfmaschine'], r:1, e:''},
    {f:'Wie wurden Christen und Juden in den eroberten Gebieten meist behandelt?', a:['Sie mussten sofort Muslime werden.','Sie durften ihren Glauben behalten, zahlten aber eine Sondersteuer.','Sie wurden alle vertrieben.','Sie hatten mehr Rechte als Muslime.'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Geburt Mohammeds', j:570, jt:'um 570'},
    {t:'Hidschra nach Medina', j:622, jt:'622'},
    {t:'Tod Mohammeds', j:632, jt:'632'},
    {t:'Eroberung Jerusalems', j:638, jt:'638'},
    {t:'Beginn der Eroberung Spaniens', j:711, jt:'711'},
    {t:'Gründung Bagdads', j:762, jt:'762'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Mohammed wurde in {Mekka} geboren. 622 zog er nach {Medina}. Das heilige Buch des Islam ist der {Koran}. Die Nachfolger Mohammeds hießen {Kalifen}. Das muslimische Spanien hieß {al-Andalus}. In {Bagdad} übersetzten Gelehrte griechische Bücher.', extra:['Rom','Bibel','Päpste','Paris']},
    {typ:'zuordnen', titel:'Wörter aus dem Arabischen', anweisung:'Ordne zu.', paare:[['Algebra','Rechnen mit Variablen'],['Ziffer','Zahlzeichen'],['Zucker','Süßungsmittel aus Rohr'],['Admiral','Befehlshaber einer Flotte'],['Zenit','höchster Punkt am Himmel']]},
    {typ:'kategorien', titel:'Islam oder Christentum?', anweisung:'Wozu gehört was?', kategorien:['Islam','Christentum'], items:[['Koran',0],['Bibel mit Neuem Testament',1],['Moschee',0],['Kirche',1],['Fasten im Ramadan',0],['Ostern',1],['Mekka als heiligste Stadt',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Muslime erkennen auch Jesus als Propheten an.', true, ''],
      ['Die arabischen Ziffern wurden ursprünglich in Indien entwickelt.', true, ''],
      ['Al-Andalus bestand bis 1492.', true, 'Mit Granada fiel das letzte muslimische Reich.'],
      ['Alle Bewohner der eroberten Gebiete wurden zwangsbekehrt.', false, 'Christen und Juden durften ihren Glauben meist behalten.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Notiere die fünf Säulen des Islam mit je einer kurzen Erklärung.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Die Ausbreitung des Islam', auftrag:'Zeichne auf einer Umrisskarte die Ausbreitung des Islam bis 750 mit Farben und Jahreszahlen ein (Arabien, Syrien, Ägypten, Persien, Nordafrika, Spanien).', kriterien:['Farben nach Zeitabschnitten','Jahreszahlen','Mekka, Medina, Bagdad, Córdoba eingetragen']},
    {typ:'plakat', stufe:2, titel:'Wissenschaft im „Haus der Weisheit“', auftrag:'Gestalte ein Plakat zu Wissenschaftlern der islamischen Welt (al-Chwarizmi, Ibn Sina, Ibn al-Haitham, al-Idrisi …).', kriterien:['mind. drei Gelehrte mit Lebensdaten','ihre wichtigste Leistung','was Europa davon übernahm','Quellenangaben'], links:[PW('Wissenschaft Islam Mittelalter'), KLEX('Islamisches Goldenes Zeitalter')]},
    {typ:'recherche', stufe:3, titel:'Islam in Deutschland heute', auftrag:'Recherchiere: Wie viele Muslime leben heute in Deutschland? Welche Feste feiern sie? Wo gibt es in deiner Region eine Moschee? Schreibe einen sachlichen Bericht. Achte auf respektvolle Sprache.', fragen:['Zahl und Herkunft der Muslime in Deutschland','wichtige Feste (Ramadan, Zuckerfest, Opferfest)','eine Moscheegemeinde in deiner Nähe','Gemeinsamkeiten mit Judentum und Christentum'], links:[{titel:'bpb: Islam in Deutschland', url:'https://www.bpb.de'}, {titel:'Religionen-entdecken.de', url:'https://www.religionen-entdecken.de'}]}
  ],
  lehrer:'Religionssensibel unterrichten; historische Entwicklung und Glaubensinhalte trennen. Wissenstransfer nach Europa als Brücke zu Renaissance.',
  quellen:[
    {titel:'Gudrun Krämer: Geschichte des Islam. München: C. H. Beck 2005'},
    {titel:'Bundeszentrale für politische Bildung: Islam', url:'https://www.bpb.de'},
    PW('Islam Geschichte'),
    KLEX('Islam')
  ]
};

GB.themen['ma-karl'] = {
  mira:'Weihnachten im Jahr 800, Petersdom in Rom: Der Papst setzt dem Frankenkönig eine Krone auf, und die Menge ruft: „Karl, dem Augustus, dem von Gott gekrönten Kaiser, Leben und Sieg!“ Zum ersten Mal seit über 300 Jahren gibt es im Westen wieder einen <b>Kaiser</b>.',
  bilder:['aachen','karl_denar'],
  text:[
    '## Ein Reich durch Kriege',
    '**Karl** (um 747–814), Sohn Pippins, wurde **768** König der Franken, ab 771 allein. Er führte fast jedes Jahr Krieg. **774** eroberte er das Reich der **Langobarden** in Italien. Am längsten kämpfte er gegen die **Sachsen** im Norden (772–804), die er mit großer Härte unterwarf und zwangsweise taufen ließ. Nach fränkischen Berichten ließ er 782 bei **Verden** Tausende gefangene Sachsen hinrichten. Er eroberte Bayern und kämpfte gegen die Awaren im Osten und die Muslime in Spanien. Am Ende reichte sein Reich von der Nordsee bis Mittelitalien und von den Pyrenäen bis zur Elbe.',
    '## Kaiser des Westens',
    'Am **25. Dezember 800** krönte **Papst Leo III.**, den Karl zuvor gegen Gegner in Rom unterstützt hatte, ihn in Rom zum **Kaiser**. Damit sahen sich Karl und der Papst als Erben des Römischen Reiches. Der Kaiser in **Konstantinopel** war darüber empört, denn er hielt sich für den einzigen rechtmäßigen Kaiser. Die Krönung verband für Jahrhunderte **Kaisertum und Papsttum** – und führte später zu Streit darüber, wer von beiden mächtiger war.',
    '## Ein Reich ohne Hauptstadt',
    'Karl hatte keine feste Hauptstadt. Er reiste mit seinem Hof von einer **Pfalz** (Königshof) zur nächsten (**Reisekönigtum**). Am liebsten hielt er sich in **Aachen** auf, wo er eine prächtige Pfalz mit Kapelle bauen ließ – heute Teil des **Aachener Doms**, der zum UNESCO-Welterbe gehört. In den Regionen verwalteten **Grafen** das Land in seinem Namen. **Königsboten** (missi) reisten durchs Reich und kontrollierten die Grafen. Seine Anordnungen schrieb er in Gesetzen (Kapitularien) nieder.',
    '## Bildung für das Reich',
    'Karl selbst lernte erst als Erwachsener ein wenig schreiben. Er holte aber die besten Gelehrten seiner Zeit an seinen Hof, etwa den Angelsachsen **Alkuin**. Er ordnete an, dass Klöster und Bischofssitze **Schulen** einrichten. Mönche schrieben antike und christliche Werke ab und retteten so viele Texte. Dabei entstand eine neue, klar lesbare Schrift mit Kleinbuchstaben, die **karolingische Minuskel** – aus ihr entwickelten sich unsere heutigen **Kleinbuchstaben**. Man spricht von einer **„karolingischen Renaissance“**.',
    '## Die Teilung des Reiches',
    'Karl starb **814** in Aachen. Unter seinen Enkeln wurde das Reich im **Vertrag von Verdun** (**843**) geteilt: in ein **Westfrankenreich**, aus dem später **Frankreich** wurde, ein **Ostfrankenreich**, aus dem das spätere **Deutschland** hervorging, und ein Mittelreich dazwischen. 962 ließ sich der ostfränkische König **Otto I.** in Rom zum Kaiser krönen. Das Reich der deutschen Könige und Kaiser hieß später **„Heiliges Römisches Reich“** und bestand bis 1806. Weil Karl Gebiete vieler heutiger Staaten regierte, wird er oft **„Vater Europas“** genannt.'
  ],
  einfach:[
    '**Karl der Große** wurde 768 König der Franken.',
    'Er führte viele **Kriege**. Besonders hart kämpfte er gegen die **Sachsen**.',
    'Am **25. Dezember 800** krönte ihn der **Papst** in Rom zum **Kaiser**.',
    'Karl hatte keine Hauptstadt. Er reiste von **Pfalz** zu Pfalz. Am liebsten war er in **Aachen**.',
    'Grafen verwalteten das Land. **Königsboten** kontrollierten sie.',
    'Karl förderte **Schulen**. Mönche schrieben Bücher ab. Aus ihrer Schrift entstanden unsere **Kleinbuchstaben**.',
    'Nach seinem Tod wurde das Reich **843** geteilt. Daraus entstanden später **Frankreich** und **Deutschland**.'
  ],
  vertiefung:[
    {titel:'Wie sah Karl aus?', text:[
      'Sein Biograf **Einhard**, der ihn persönlich kannte, beschreibt ihn als großen, kräftigen Mann mit rundem Kopf, großen Augen und heller Stimme. Er habe gern geschwommen, wenig getrunken und gern zugehört, wenn ihm beim Essen vorgelesen wurde.',
      'Untersuchungen seines Skeletts im Aachener Dom ergaben eine Körpergröße von etwa **1,84 Metern** – für die Zeit sehr groß. Das bekannte Bild mit weißem Bart malte **Albrecht Dürer** erst um 1512, also 700 Jahre später.'
    ]}
  ],
  region:{titel:'Karl und der Südwesten', text:'Karls Frau **Hildegard** stammte aus einer alamannischen Adelsfamilie. Das Kloster **Reichenau** im Bodensee blühte unter den Karolingern auf; Mönche dort fertigten prachtvolle Bücher. Auch der berühmte **St. Galler Klosterplan** (um 820), der Plan eines idealen Klosters, wurde auf der Reichenau gezeichnet.'},
  wusstest:[
    'Der Name **„Karl“** wurde in vielen Sprachen zum Wort für König: polnisch *król*, tschechisch *král*, russisch *korol*.',
    'Karl bekam vom Kalifen Harun ar-Raschid aus Bagdad einen **Elefanten** geschenkt, der Abul Abbas hieß.',
    'Der **Karlspreis** in Aachen wird bis heute an Menschen verliehen, die sich um die Einigung Europas verdient gemacht haben.'
  ],
  quelle:{
    titel:'Einhard über die Kaiserkrönung',
    text:'Als Karl nach Rom kam, um die zerrüttete Lage der Kirche in Ordnung zu bringen, verbrachte er dort den ganzen Winter. Damals erhielt er den Titel eines Kaisers und Augustus. Darüber war er anfangs so wenig erfreut, dass er versicherte, er hätte die Kirche an jenem Tag – obwohl es ein hohes Fest war – nicht betreten, wenn er die Absicht des Papstes vorher gekannt hätte. Den Neid der (ost-)römischen Kaiser, die über den Titel empört waren, ertrug er mit großer Geduld.',
    herkunft:'Einhard (um 770–840), Leben Karls des Großen (Vita Karoli Magni), Kap. 28, geschrieben um 830; vereinfacht übersetzt für diese Lernseite.',
    fragen:['Wie reagierte Karl laut Einhard auf die Krönung?', 'Glaubst du, dass Karl wirklich überrascht war? Begründe (Tipp: Er war mehrere Wochen in Rom; eine Krönung muss vorbereitet werden).', 'Warum könnte Einhard Karl so bescheiden darstellen?', 'Warum waren die Kaiser in Konstantinopel empört?'],
    hilfe:'Karl sei unzufrieden gewesen und hätte die Kirche gemieden. Zweifel: Krönung kaum ohne Absprache möglich; Karl hatte den Papst unterstützt. Einhard: Bescheidenheit galt als Herrschertugend; zudem wollte man den Eindruck vermeiden, Karl habe sich den Titel angemaßt (Rücksicht auf Byzanz, Frage nach der Rolle des Papstes). Byzanz sah sich als einzig legitimes Römisches Reich.'
  },
  glossar:[
    ['Kaiser','Höchster weltlicher Herrscher, Nachfolger der römischen Kaiser.'],
    ['Pfalz','Königshof, an dem sich der reisende König mit seinem Hof aufhielt.'],
    ['Reisekönigtum','Regierungsform ohne feste Hauptstadt; der König reist durch das Reich.'],
    ['Graf','Vom König eingesetzter Verwalter eines Gebiets (Grafschaft).'],
    ['karolingische Minuskel','Klare Kleinbuchstaben-Schrift der Karolingerzeit, Vorbild unserer Kleinbuchstaben.']
  ],
  merksatz:'Karl der Große (König ab 768) vergrößerte das Frankenreich durch viele Kriege. Am 25. Dezember 800 krönte ihn der Papst in Rom zum Kaiser. Er regierte als Reisekönig mit Grafen und Königsboten und förderte Bildung und Schrift. 843 wurde sein Reich geteilt; aus West- und Ostfranken entstanden später Frankreich und Deutschland.',
  quiz:[
    {f:'Wann wurde Karl zum Kaiser gekrönt?', a:['am 25. Dezember 800','am 1. Januar 1000','751','843'], r:0, e:''},
    {f:'Gegen welches Volk führte Karl über 30 Jahre Krieg?', a:['Römer','Sachsen','Griechen','Kelten'], r:1, e:''},
    {f:'Was ist eine Pfalz?', a:['eine Burg der Ritter','ein Königshof für den reisenden König','ein Kloster','eine Stadt'], r:1, e:''},
    {f:'Was entstand aus der karolingischen Minuskel?', a:['die Keilschrift','unsere Kleinbuchstaben','die Hieroglyphen','das griechische Alphabet'], r:1, e:''},
    {f:'Was geschah im Vertrag von Verdun 843?', a:['Karl wurde Kaiser.','Das Reich wurde geteilt.','Die Sachsen wurden getauft.','Aachen wurde Hauptstadt.'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Karl wird König der Franken', j:768, jt:'768'},
    {t:'Eroberung des Langobardenreichs', j:774, jt:'774'},
    {t:'Kaiserkrönung in Rom', j:800, jt:'800'},
    {t:'Ende der Sachsenkriege', j:804, jt:'804'},
    {t:'Tod Karls in Aachen', j:814, jt:'814'},
    {t:'Vertrag von Verdun', j:843, jt:'843'},
    {t:'Kaiserkrönung Ottos I.', j:962, jt:'962'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Karl wurde im Jahr {800} in Rom zum Kaiser gekrönt. Er hatte keine Hauptstadt, sondern reiste von {Pfalz} zu Pfalz. Seine Lieblingspfalz lag in {Aachen}. In den Regionen herrschten {Grafen}. Sie wurden von {Königsboten} kontrolliert. Nach dem Vertrag von {Verdun} wurde das Reich geteilt.', extra:['476','Paris','Herzöge','Worms']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Alkuin','Gelehrter am Hof Karls'],['Leo III.','Papst, der Karl krönte'],['Einhard','Biograf Karls'],['Otto I.','Kaiserkrönung 962'],['Harun ar-Raschid','Kalif, schenkte einen Elefanten']]},
    {typ:'kategorien', titel:'Licht und Schatten', anweisung:'Was spricht für, was gegen Karl als Vorbild?', kategorien:['spricht für ihn','spricht gegen ihn'], items:[['Förderung von Schulen',0],['Hinrichtung gefangener Sachsen',1],['Rettung antiker Texte durch Abschriften',0],['Zwangstaufen',1],['Ordnung durch Grafen und Gesetze',0],['fast jedes Jahr Krieg',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Karl konnte schon als Kind fließend lesen und schreiben.', false, 'Er lernte erst als Erwachsener ein wenig schreiben.'],
      ['Der Kaiser in Konstantinopel freute sich über Karls Krönung.', false, 'Er war empört.'],
      ['Das Heilige Römische Reich bestand bis 1806.', true, ''],
      ['Das berühmte Bild Karls mit weißem Bart malte Dürer um 1512.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne die Teilung von 843 als einfache Karte (Westfranken, Mittelreich, Ostfranken).'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Karl der Große', auftrag:'Erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Karl der Große', felder:['Lebensdaten','König seit','Kaiser seit','Wichtigste Kriege','Lieblingspfalz','Leistungen','Warum „Vater Europas“?']},
    {typ:'schreiben', stufe:2, titel:'Ein Königsbote berichtet', auftrag:'Du bist ein Königsbote und hast eine Grafschaft kontrolliert. Schreibe deinen Bericht an Karl: Was hast du gesehen? Wo gibt es Missstände? Was schlägst du vor?', kriterien:['Briefform an den Kaiser','mind. drei Beobachtungen (Gericht, Abgaben, Kirchen, Schulen)','Vorschläge','passende Fachbegriffe']},
    {typ:'textarbeit', stufe:3, titel:'„Vater Europas“?', auftrag:'Beurteile, ob Karl der Große den Titel „Vater Europas“ verdient.', schritte:['Sammle Argumente aus dem Text: Was verbindet Karls Reich mit dem heutigen Europa?', 'Was spricht dagegen (Gewalt, kein Europa im heutigen Sinn, Teilung)?', 'Recherchiere, wofür der Karlspreis heute verliehen wird und wer ihn bekam.', 'Schreibe ein begründetes Urteil (ca. 150 Wörter).'], links:[{titel:'Internationaler Karlspreis zu Aachen', url:'https://www.karlspreis.de'}]}
  ],
  lehrer:'Schlüsselfigur; Ambivalenz (Bildung vs. Gewalt) bewusst thematisieren. Einhard-Quelle: Topos der Bescheidenheit.',
  quellen:[
    {titel:'Einhard: Vita Karoli Magni / Das Leben Karls des Großen, lat./dt. (Reclam)'},
    {titel:'Johannes Fried: Karl der Große. Gewalt und Glaube. München: C. H. Beck 2013'},
    {titel:'Aachener Dom (UNESCO-Welterbe)', url:'https://www.aachenerdom.de'},
    KLEX('Karl der Große')
  ]
};
})();
