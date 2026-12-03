/* Epoche 8: Nationalsozialismus – Teil 2 (Zweiter Weltkrieg, Holocaust) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['ns-krieg'] = {
  mira:'Am 1. September 1939 überfällt die deutsche Wehrmacht Polen. Fast sechs Jahre später liegen Europa und große Teile Asiens in Trümmern, etwa 60 Millionen Menschen sind tot – mehr als in jedem anderen Krieg der Geschichte. Diesen Krieg hat Deutschland gewollt und begonnen.',
  miraStimmung:'ernst',
  bilder:['polen_1939','stalingrad'],
  text:[
    '## Der Weg in den Krieg',
    'Hitler hatte von Anfang an einen Krieg geplant: um „**Lebensraum im Osten**“ zu erobern und die dortige Bevölkerung zu unterwerfen. Schritt für Schritt brach er den Versailler Vertrag: Einführung der Wehrpflicht (1935), Besetzung des entmilitarisierten Rheinlands (1936), „Anschluss“ **Österreichs** (März 1938), Besetzung des **Sudetenlands** (Herbst 1938) und der restlichen **Tschechoslowakei** (März 1939). Großbritannien und Frankreich gaben lange nach (**Appeasement**-Politik), um einen Krieg zu vermeiden. Im August 1939 schloss Hitler mit Stalin einen **Nichtangriffspakt**; in einem geheimen Zusatzprotokoll teilten sie Osteuropa unter sich auf.',
    '## „Blitzkriege“ 1939–1941',
    'Am **1. September 1939** überfiel die Wehrmacht **Polen**. Großbritannien und Frankreich erklärten Deutschland den Krieg: Der **Zweite Weltkrieg** hatte begonnen. Polen wurde in wenigen Wochen besiegt und zwischen Deutschland und der Sowjetunion aufgeteilt. 1940 besetzte die Wehrmacht Dänemark, Norwegen, die Niederlande, Belgien, Luxemburg und **Frankreich**. Großbritannien unter Premierminister **Winston Churchill** hielt der deutschen Luftwaffe stand. 1941 eroberte die Wehrmacht Jugoslawien und Griechenland und kämpfte in Nordafrika.',
    '## Der Vernichtungskrieg im Osten',
    'Am **22. Juni 1941** überfiel Deutschland die **Sowjetunion** („Unternehmen Barbarossa“). Dieser Krieg war von Anfang an als **Vernichtungskrieg** geplant: Die Bevölkerung sollte unterworfen, ausgehungert, versklavt werden; Juden und kommunistische Funktionäre sollten ermordet werden. Über drei Millionen sowjetische **Kriegsgefangene** ließ die Wehrmacht verhungern oder erfrieren. Insgesamt starben in der Sowjetunion etwa **27 Millionen** Menschen. Die Wehrmacht war an diesen Verbrechen beteiligt – nicht nur SS und Polizei.',
    '## Die Wende',
    'Im Dezember 1941 erklärte Deutschland auch den **USA** den Krieg, nachdem Japan den US-Stützpunkt **Pearl Harbor** angegriffen hatte. Der Krieg war nun ein Weltkrieg zwischen den **Achsenmächten** (Deutschland, Italien, Japan) und den **Alliierten** (u. a. Großbritannien, Sowjetunion, USA). Im Winter 1942/43 wurde die 6. Armee in **Stalingrad** eingeschlossen; im Februar 1943 kapitulierte sie. Von rund 110.000 deutschen Gefangenen kehrten nur etwa 6.000 zurück. Goebbels rief im Berliner Sportpalast den „**totalen Krieg**“ aus. Am **6. Juni 1944** landeten die Westalliierten in der **Normandie** (D-Day); von Osten rückte die Rote Armee vor.',
    '## Der Krieg kommt zurück',
    'Ab 1942 bombardierten britische und amerikanische Flugzeuge deutsche Städte, um Industrie und Moral zu zerstören. Hunderttausende Zivilisten starben. Gleichzeitig mussten Millionen **Zwangsarbeiterinnen und Zwangsarbeiter** aus den besetzten Ländern in Deutschland arbeiten – in Fabriken, auf Bauernhöfen, in Haushalten. Im Frühjahr 1945 eroberten die Alliierten Deutschland. Am **30. April 1945** nahm sich Hitler in Berlin das Leben. Am **8. Mai 1945** kapitulierte die Wehrmacht bedingungslos. In Asien endete der Krieg erst nach dem Abwurf von **Atombomben** auf **Hiroshima** und **Nagasaki** mit der Kapitulation Japans am **2. September 1945**.'
  ],
  einfach:[
    'Hitler wollte von Anfang an **Krieg**, um Land im Osten zu erobern.',
    'Am **1. September 1939** überfiel Deutschland **Polen**. Das war der Beginn des **Zweiten Weltkriegs**.',
    'Deutschland eroberte viele Länder, z. B. **Frankreich**.',
    '**1941** überfiel Deutschland die **Sowjetunion**. Das war ein **Vernichtungskrieg** gegen die Menschen dort.',
    '**1943** verlor die Wehrmacht in **Stalingrad**. Danach siegten die **Alliierten**.',
    'Deutsche Städte wurden **bombardiert**. Millionen **Zwangsarbeiter** mussten in Deutschland arbeiten.',
    'Am **8. Mai 1945** war der Krieg in Europa zu Ende. Etwa **60 Millionen** Menschen waren tot.'
  ],
  vertiefung:[
    {titel:'Zwangsarbeit im Südwesten', text:[
      'Im Jahr 1944 arbeiteten im Deutschen Reich etwa **sieben bis acht Millionen** ausländische Zivilarbeiterinnen und -arbeiter und Kriegsgefangene, die meisten unfreiwillig. Fast jeder Bauernhof und jeder Betrieb im Südwesten setzte Zwangsarbeitende ein – auch in kleinen Dörfern auf der Alb und in Oberschwaben.',
      'Besonders schlecht behandelt wurden Menschen aus Polen und der Sowjetunion („Ostarbeiter“): Sie mussten Abzeichen tragen, bekamen wenig Essen und durften keinen Kontakt zu Deutschen haben. Erst ab 2000 erhielten Überlebende eine kleine Entschädigung aus einer Stiftung von Staat und Wirtschaft.'
    ]}
  ],
  region:{titel:'Bombenkrieg im Südwesten', text:'Auch die Städte im Südwesten wurden schwer getroffen. **Stuttgart** erlebte über 50 Luftangriffe; die Innenstadt war 1945 weitgehend zerstört. In **Heilbronn** starben am **4. Dezember 1944** etwa 6.500 Menschen. In **Freiburg** kamen beim Angriff am **27. November 1944** rund 2.800 Menschen ums Leben. Am **23. Februar 1945** wurde **Pforzheim** fast völlig zerstört; etwa 17.600 Menschen starben – fast ein Fünftel der Einwohner. Auch **Friedrichshafen** (Rüstungsindustrie: Zeppelin, Maybach, Dornier, ZF) wurde mehrfach schwer bombardiert.'},
  wusstest:[
    'Der Überfall auf Polen wurde mit einem **gefälschten Angriff** auf den Sender Gleiwitz begründet, den SS-Männer in polnischen Uniformen inszeniert hatten.',
    'Der **D-Day** war die größte Landungsoperation der Geschichte: Am ersten Tag landeten rund 150.000 Soldaten.',
    'Im Zweiten Weltkrieg starben mehr **Zivilisten** als Soldaten.'
  ],
  quelle:{
    titel:'Opfer des Zweiten Weltkriegs (Schätzungen)',
    bild:'stalingrad',
    einleitung:'Ungefähre Zahl der Toten (Soldaten und Zivilisten) in ausgewählten Ländern: Sowjetunion ca. 27 Millionen · China ca. 15–20 Millionen · Deutschland ca. 6–7 Millionen · Polen ca. 5,6–6 Millionen (darunter etwa 3 Millionen Juden) · Japan ca. 3 Millionen · Jugoslawien ca. 1 Million · Frankreich ca. 550.000 · Italien ca. 450.000 · Großbritannien ca. 450.000 · USA ca. 420.000. Insgesamt weltweit: etwa 60–65 Millionen Menschen. Die Zahlen sind Schätzungen; sie unterscheiden sich je nach Quelle.',
    fragen:['Welche Länder hatten die meisten Opfer?', 'Setze die Zahlen in Beziehung: Polen hatte vor dem Krieg etwa 35 Millionen Einwohner. Welcher Anteil starb?', 'Warum hatten die Sowjetunion und Polen so viele zivile Opfer?', 'Warum sind die Zahlen nur Schätzungen?'],
    hilfe:'Sowjetunion, China, Deutschland, Polen. Polen: etwa 6 von 35 Millionen ≈ jeder sechste Mensch (ca. 17 %). Vernichtungskrieg und Besatzungsterror, Ermordung der Juden, Hunger, Zwangsarbeit, Kämpfe im eigenen Land. Schätzungen: Unterlagen zerstört, Grenzen verschoben, Menschen verschwunden, unterschiedliche Zählweisen.'
  },
  glossar:[
    ['Appeasement','Beschwichtigungspolitik Großbritanniens und Frankreichs gegenüber Hitler.'],
    ['Vernichtungskrieg','Krieg mit dem Ziel, die Bevölkerung des Gegners zu versklaven und zu ermorden.'],
    ['Alliierte','Gegner Deutschlands, u. a. Großbritannien, USA, Sowjetunion, Frankreich.'],
    ['Zwangsarbeit','Arbeit, zu der Menschen gegen ihren Willen gezwungen werden.'],
    ['bedingungslose Kapitulation','Aufgabe ohne jede Bedingung.']
  ],
  merksatz:'Mit dem Überfall auf Polen am 1. September 1939 begann Deutschland den Zweiten Weltkrieg. Nach schnellen Siegen 1939–1941 überfiel die Wehrmacht 1941 die Sowjetunion in einem Vernichtungskrieg. Nach der Niederlage von Stalingrad 1943 und der Landung der Alliierten in der Normandie 1944 wurde Deutschland besiegt. Städte wurden zerbombt, Millionen Zwangsarbeitende ausgebeutet. Am 8. Mai 1945 kapitulierte die Wehrmacht; etwa 60 Millionen Menschen waren gestorben.',
  quiz:[
    {f:'Womit begann der Zweite Weltkrieg?', a:['mit dem Angriff auf Pearl Harbor','mit dem deutschen Überfall auf Polen','mit Stalingrad','mit dem D-Day'], r:1, e:''},
    {f:'Was bedeutet „Vernichtungskrieg“?', a:['ein Krieg nur gegen Soldaten','ein Krieg mit dem Ziel, die Bevölkerung zu versklaven und zu ermorden','ein Krieg ohne Waffen','ein Seekrieg'], r:1, e:''},
    {f:'Welche Schlacht gilt als Wende des Krieges?', a:['Verdun','Stalingrad','Sedan','Waterloo'], r:1, e:''},
    {f:'Welche Stadt im Südwesten wurde am 23. Februar 1945 fast völlig zerstört?', a:['Ulm','Pforzheim','Sigmaringen','Konstanz'], r:1, e:''},
    {f:'Wann kapitulierte die Wehrmacht?', a:['1. September 1939','6. Juni 1944','8. Mai 1945','2. September 1945'], r:2, e:''}
  ],
  sortieren:{items:[
    {t:'„Anschluss“ Österreichs', j:1938.2, jt:'März 1938'},
    {t:'Überfall auf Polen', j:1939.67, jt:'1. Sept. 1939'},
    {t:'Besetzung Frankreichs', j:1940.45, jt:'Juni 1940'},
    {t:'Überfall auf die Sowjetunion', j:1941.47, jt:'22. Juni 1941'},
    {t:'Kapitulation in Stalingrad', j:1943.1, jt:'Feb. 1943'},
    {t:'Landung in der Normandie', j:1944.43, jt:'6. Juni 1944'},
    {t:'Kapitulation der Wehrmacht', j:1945.35, jt:'8. Mai 1945'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Achsenmächte und Alliierte', anweisung:'Ordne die Länder zu (Stand 1942).', kategorien:['Achsenmächte','Alliierte'], items:[['Deutschland',0],['Großbritannien',1],['Italien',0],['Sowjetunion',1],['Japan',0],['USA',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Hitler wollte „Lebensraum im {Osten}“. Der Krieg begann am 1. September 1939 mit dem Überfall auf {Polen}. 1941 überfiel Deutschland die {Sowjetunion}. Die Wende kam 1943 in {Stalingrad}. 1944 landeten die Alliierten in der {Normandie}. Millionen Menschen mussten in Deutschland {Zwangsarbeit} leisten.', extra:['Westen','Frankreich','Leningrad','Bretagne','Kurzarbeit']},
    {typ:'zuordnen', titel:'Bombenkrieg im Südwesten', anweisung:'Ordne zu.', paare:[['Pforzheim','23. Februar 1945, etwa 17.600 Tote'],['Heilbronn','4. Dezember 1944, etwa 6.500 Tote'],['Freiburg','27. November 1944, etwa 2.800 Tote'],['Friedrichshafen','Rüstungszentrum am Bodensee'],['Stuttgart','über 50 Luftangriffe']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Nur die SS beging Verbrechen im Osten, nicht die Wehrmacht.', false, 'Auch die Wehrmacht war beteiligt.'],
      ['Hitler und Stalin teilten 1939 Osteuropa in einem geheimen Protokoll auf.', true, ''],
      ['Im Zweiten Weltkrieg starben mehr Zivilisten als Soldaten.', true, ''],
      ['Der Krieg in Asien endete gleichzeitig mit dem in Europa.', false, 'Erst am 2. September 1945.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Europakarte und markiere die größte Ausdehnung des deutschen Machtbereichs 1942.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Zeitleiste des Krieges', auftrag:'Zeichne eine Zeitleiste 1938–1945 mit mindestens zehn Ereignissen. Färbe Phasen deutscher Erfolge und Phasen der Niederlagen verschieden.', kriterien:['mind. zehn Ereignisse','richtige Daten','zwei Farben mit Legende','Wendepunkt markiert']},
    {typ:'recherche', stufe:2, titel:'Zwangsarbeit vor Ort', auftrag:'Recherchiere, ob und wo in deinem Wohnort oder Landkreis Zwangsarbeiterinnen und Zwangsarbeiter eingesetzt waren (Gemeindearchiv, Heimatbuch, Gedenktafel). Schreibe einen kurzen Bericht.', fragen:['Woher kamen sie?','Wo arbeiteten sie?','Wie wurden sie behandelt?','Wie wird heute erinnert?'], links:[{titel:'Zwangsarbeit 1939–1945 (Online-Archiv)', url:'https://www.zwangsarbeit-archiv.de'}, {titel:'Gedenkstätten in BW', url:'https://www.gedenkstaetten-bw.de'}]},
    {typ:'schreiben', stufe:3, titel:'Erinnerung an den Bombenkrieg', auftrag:'In Pforzheim, Heilbronn oder Dresden wird jedes Jahr an die Bombenangriffe erinnert. Rechtsextreme versuchen, das für ihre Zwecke zu missbrauchen. Schreibe einen Kommentar: Wie sollte man an die deutschen Opfer erinnern, ohne die Ursachen des Krieges zu verschweigen?', kriterien:['Ursachen des Krieges benannt','Leid der Zivilisten anerkannt','Missbrauch erklärt','eigene begründete Position']}
  ],
  lehrer:'Kriegsschuld eindeutig (anders als 1914). Vernichtungskrieg und Beteiligung der Wehrmacht klar benennen. Regionalbezug Bombenkrieg und Zwangsarbeit.',
  quellen:[
    {titel:'Gerhard L. Weinberg: Eine Welt in Waffen. Darmstadt: WBG'},
    {titel:'Deutsches Historisches Museum: LeMO Zweiter Weltkrieg', url:'https://www.dhm.de/lemo'},
    {titel:'Zwangsarbeit 1939–1945 – Erinnerungen und Geschichte (FU Berlin)', url:'https://www.zwangsarbeit-archiv.de'},
    PW('Zweiter Weltkrieg'),
    KLEX('Zweiter Weltkrieg')
  ]
};

GB.themen['ns-holocaust'] = {
  mira:'Hier halten wir inne. Sechs Millionen jüdische Kinder, Frauen und Männer wurden ermordet, dazu Hunderttausende Sinti und Roma und viele andere – nicht im Kampf, sondern geplant, organisiert und durchgeführt von einem Staat und Hunderttausenden Helfern. Wir lernen darüber nicht, um uns schuldig zu fühlen, sondern damit so etwas nie wieder geschieht. Nimm dir Zeit für dieses Thema.',
  miraStimmung:'ernst',
  bilder:['auschwitz_tor','grafeneck'],
  text:[
    '## Was ist der Holocaust?',
    'Als **Holocaust** oder **Shoah** (hebräisch: Katastrophe) bezeichnet man den **Völkermord** an den europäischen Juden durch das nationalsozialistische Deutschland. Etwa **6 Millionen** Jüdinnen und Juden wurden ermordet – etwa zwei Drittel aller Juden in Europa. Die Sinti und Roma nennen den Völkermord an ihnen **Porajmos**; bis zu **500.000** von ihnen wurden ermordet.',
    '## Die Morde an Kranken: Grafeneck',
    'Schon **1939/40** begannen die Nationalsozialisten mit der Ermordung von Menschen mit Behinderung und psychischen Krankheiten (**„Euthanasie“**, Aktion „T4“). Sie galten als „lebensunwert“. Die erste Tötungsanstalt war **Grafeneck** bei **Gomadingen** auf der **Schwäbischen Alb**. Dort wurden im Jahr **1940** über **10.600 Menschen** aus Heimen und Kliniken in Süddeutschland mit Gas ermordet. Hier wurden Methoden entwickelt, die später in den Vernichtungslagern angewandt wurden. Nach Protesten, vor allem von Kirchenvertretern, wurde die zentrale Aktion 1941 offiziell beendet – doch das Morden ging dezentral weiter. Insgesamt wurden etwa **200.000** Menschen Opfer der „Euthanasie“-Morde.',
    '## Deportationen aus dem Südwesten',
    'Am **22. Oktober 1940** wurden fast alle Juden aus **Baden** und der Pfalz – über **6.500 Menschen** – in das Lager **Gurs** in Südfrankreich deportiert. Viele starben dort an Hunger und Krankheiten, die meisten Überlebenden wurden 1942 nach Auschwitz gebracht. Aus **Württemberg** und **Hohenzollern** gingen ab **Dezember 1941** Deportationszüge vom Stuttgarter **Killesberg** (Nordbahnhof) nach **Riga**, Izbica, Auschwitz und Theresienstadt. Die Deportationen fanden öffentlich statt – Nachbarn sahen zu.',
    '## Massenmord im Osten',
    'Mit dem Überfall auf die Sowjetunion 1941 begann der systematische Massenmord. **Einsatzgruppen** von SS und Polizei, unterstützt von Wehrmacht und einheimischen Helfern, erschossen hinter der Front Hunderttausende Juden. In der Schlucht von **Babyn Jar** bei Kiew wurden an zwei Tagen im September 1941 über 33.000 Menschen ermordet. Insgesamt starben durch Erschießungen rund zwei Millionen Menschen.',
    '## Die Vernichtungslager',
    'Am **20. Januar 1942** trafen sich hohe Beamte und SS-Führer zur **Wannsee-Konferenz** in Berlin, um die Ermordung aller europäischen Juden zu organisieren („**Endlösung**“). Im besetzten Polen wurden **Vernichtungslager** errichtet: **Auschwitz-Birkenau**, **Treblinka**, **Sobibor**, **Belzec**, **Majdanek** und **Kulmhof** (Chelmno). Aus ganz Europa wurden Juden in Güterwagen dorthin gebracht. Die meisten wurden direkt nach der Ankunft in **Gaskammern** ermordet. In Auschwitz-Birkenau allein wurden etwa **1,1 Millionen** Menschen getötet, davon etwa eine Million Juden.',
    '## Wer war beteiligt?',
    'Der Holocaust war nur möglich, weil sehr viele Menschen mitmachten: Beamte, die Listen erstellten; Eisenbahner, die Züge fuhren; Polizisten, Soldaten, Ärzte, Firmen, die Gas oder Öfen lieferten oder Häftlinge ausbeuteten; Nachbarn, die Wohnungen und Möbel der Deportierten übernahmen. Viele sahen weg. Nur wenige halfen – sie riskierten ihr Leben. Die Gedenkstätte **Yad Vashem** in Jerusalem ehrt sie als „**Gerechte unter den Völkern**“.'
  ],
  einfach:[
    'Die Nationalsozialisten ermordeten etwa **6 Millionen** Juden. Das nennt man **Holocaust** oder **Shoah**.',
    'Sie ermordeten auch bis zu **500.000 Sinti und Roma**.',
    'In **Grafeneck** auf der Schwäbischen Alb wurden **1940** über 10.600 kranke und behinderte Menschen ermordet.',
    '**1940** wurden die Juden aus **Baden** nach **Gurs** in Frankreich verschleppt. Ab **1941** fuhren Züge aus **Stuttgart** in den Osten.',
    'In **Vernichtungslagern** wie **Auschwitz** wurden Millionen Menschen ermordet.',
    'Sehr viele Menschen haben **mitgemacht** oder **weggesehen**. Nur wenige haben geholfen.',
    'Wir erinnern uns, damit so etwas **nie wieder** geschieht.'
  ],
  vertiefung:[
    {titel:'Warum wir uns erinnern', text:[
      'Der **27. Januar** – der Tag, an dem 1945 sowjetische Soldaten das Lager **Auschwitz** befreiten – ist in Deutschland seit 1996 der **Tag des Gedenkens an die Opfer des Nationalsozialismus** und seit 2005 auch internationaler Holocaust-Gedenktag.',
      'Es geht beim Erinnern nicht um Schuld der heutigen Generation. Es geht um **Verantwortung**: zu wissen, wohin Hass, Ausgrenzung und Wegsehen führen können – und heute dagegen einzutreten, wenn Menschen wegen ihrer Herkunft, Religion oder Lebensweise angegriffen werden.'
    ]}
  ],
  region:{titel:'Orte der Erinnerung in der Region', text:'Die **Gedenkstätte Grafeneck** (Gomadingen, Landkreis Reutlingen) erinnert an die über 10.600 Opfer der „Euthanasie“-Morde von 1940; unter ihnen waren auch Menschen aus Anstalten in **Zwiefalten**, **Weissenau** (Ravensburg), **Schussenried** und **Mariaberg**. Die Gedenkstätte **Zeichen der Erinnerung** am Stuttgarter Nordbahnhof nennt die Namen von über 2.600 Juden, Sinti und Roma, die von dort deportiert wurden. In Hechingen, Haigerloch, Laupheim und Buttenhausen erinnern Gedenkstätten an die ermordeten Nachbarn.'},
  wusstest:[
    'Die Häftlinge in Auschwitz bekamen eine **Nummer** auf den Arm tätowiert – sie sollten keine Namen mehr haben. Gedenkstätten geben den Opfern ihre Namen zurück.',
    'Der Satz „**Arbeit macht frei**“ über dem Lagertor von Auschwitz I war ein zynischer Hohn.',
    'Das Wort „Holocaust“ kommt aus dem Griechischen und bedeutet „vollständig verbrannt“. Viele Juden bevorzugen das hebräische Wort „**Shoah**“.'
  ],
  quelle:{
    titel:'Aus dem Protokoll der Wannsee-Konferenz',
    einleitung:'Am 20. Januar 1942 trafen sich 15 hohe Beamte aus Ministerien, Partei und SS in einer Villa am Berliner Wannsee. Das Protokoll verfasste Adolf Eichmann. Die Teilnehmer benutzten eine **Tarnsprache**, um den Mord nicht direkt auszusprechen.',
    text:'Im Zuge dieser Endlösung der europäischen Judenfrage kommen rund 11 Millionen Juden in Betracht. … Unter entsprechender Leitung sollen nun im Zuge der Endlösung die Juden in geeigneter Weise im Osten zum Arbeitseinsatz kommen. In großen Arbeitskolonnen … werden die arbeitsfähigen Juden straßenbauend in diese Gebiete geführt, wobei zweifellos ein Großteil durch natürliche Verminderung ausfallen wird. Der allfällig endlich verbleibende Restbestand wird, da es sich bei diesem zweifellos um den widerstandsfähigsten Teil handelt, entsprechend behandelt werden müssen.',
    herkunft:'Besprechungsprotokoll der Wannsee-Konferenz, Berlin, 20. Januar 1942; gekürzt. Gemeinfrei (amtliches Dokument). Original im Politischen Archiv des Auswärtigen Amts.',
    fragen:['Wie viele Menschen sollten von der „Endlösung“ betroffen sein?', 'Übersetze die Tarnsprache: Was bedeuten „Endlösung“, „natürliche Verminderung“ und „entsprechend behandelt“?', 'Warum benutzten die Täter diese Sprache?', 'Was zeigt das Dokument über die Rolle von Beamten und Behörden?'],
    hilfe:'Rund 11 Millionen – alle Juden Europas, auch in Ländern, die Deutschland gar nicht beherrschte (z. B. Großbritannien). „Endlösung“ = Ermordung aller Juden; „natürliche Verminderung“ = Tod durch tödliche Zwangsarbeit, Hunger, Erschöpfung; „entsprechend behandelt“ = ermordet. Tarnsprache: Verschleierung, Geheimhaltung, Abstumpfung, Verantwortung verwischen. Die Ermordung wurde wie ein Verwaltungsvorgang von gebildeten Beamten organisiert – Bürokratie des Mordes.'
  },
  glossar:[
    ['Holocaust / Shoah','Völkermord an den europäischen Juden 1941–1945.'],
    ['Porajmos','Völkermord an den Sinti und Roma.'],
    ['„Euthanasie“-Morde','Ermordung von Menschen mit Behinderung und psychischen Krankheiten durch den NS-Staat.'],
    ['Deportation','Zwangsweise Verschleppung von Menschen.'],
    ['Vernichtungslager','Lager, das vor allem dem massenhaften Mord diente.']
  ],
  merksatz:'Im Holocaust (Shoah) ermordete das nationalsozialistische Deutschland etwa sechs Millionen europäische Juden, dazu bis zu 500.000 Sinti und Roma. Bereits 1940 wurden in Grafeneck auf der Schwäbischen Alb über 10.600 kranke und behinderte Menschen ermordet. Aus Baden wurden die Juden 1940 nach Gurs, aus Württemberg ab 1941 vom Stuttgarter Killesberg in den Osten deportiert. Einsatzgruppen erschossen Hunderttausende, in Vernichtungslagern wie Auschwitz-Birkenau wurden Millionen ermordet. Der Massenmord war nur durch die Beteiligung sehr vieler Menschen möglich.',
  quiz:[
    {f:'Wie viele Juden wurden im Holocaust ermordet?', a:['etwa 600.000','etwa 6 Millionen','etwa 60 Millionen','etwa 1 Million'], r:1, e:''},
    {f:'Was geschah 1940 in Grafeneck auf der Schwäbischen Alb?', a:['ein Kriegsgefangenenlager','die Ermordung von über 10.600 kranken und behinderten Menschen','eine Rüstungsfabrik','ein Flughafen'], r:1, e:''},
    {f:'Wohin wurden die Juden aus Baden im Oktober 1940 deportiert?', a:['nach Riga','nach Gurs in Südfrankreich','nach Dachau','nach Palästina'], r:1, e:''},
    {f:'Was wurde auf der Wannsee-Konferenz organisiert?', a:['der Friedensschluss','die Ermordung aller europäischen Juden','die Olympischen Spiele','die Kapitulation'], r:1, e:''},
    {f:'Wer sind die „Gerechten unter den Völkern“?', a:['die Alliierten','Menschen, die unter Lebensgefahr Juden retteten','die Richter von Nürnberg','die Täter'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Morde in Grafeneck', j:1940.1, jt:'1940'},
    {t:'Deportation der badischen Juden nach Gurs', j:1940.8, jt:'22. Okt. 1940'},
    {t:'Massaker von Babyn Jar', j:1941.7, jt:'Sept. 1941'},
    {t:'Erste Deportation vom Stuttgarter Killesberg', j:1941.92, jt:'Dez. 1941'},
    {t:'Wannsee-Konferenz', j:1942.05, jt:'20. Jan. 1942'},
    {t:'Befreiung von Auschwitz', j:1945.07, jt:'27. Jan. 1945'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Orte des Verbrechens und der Erinnerung', anweisung:'Ordne zu.', paare:[['Grafeneck','„Euthanasie“-Morde 1940 auf der Schwäbischen Alb'],['Gurs','Lager in Südfrankreich für badische Juden'],['Killesberg / Nordbahnhof Stuttgart','Sammellager und Deportationsort'],['Auschwitz-Birkenau','größtes Vernichtungslager'],['Yad Vashem','Gedenkstätte in Jerusalem']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Den Völkermord an den Juden nennt man {Holocaust} oder Shoah. Den Völkermord an den Sinti und Roma nennt man {Porajmos}. Auf der {Wannsee}-Konferenz wurde der Mord organisiert. Die Täter sprachen verharmlosend von der „{Endlösung}“. Auschwitz wurde am 27. {Januar} 1945 befreit. Menschen, die Juden retteten, ehrt Yad Vashem als „Gerechte unter den {Völkern}“.', extra:['Pogrom','Revolution','Potsdam','Umsiedlung','Mai','Nationen']},
    {typ:'kategorien', titel:'Täter, Zuschauer, Helfer', anweisung:'Ordne die Verhaltensweisen zu.', kategorien:['Täter / Mittäter','Zuschauer','Helfer / Retter'], items:[['Beamter erstellt Deportationslisten',0],['Nachbar schaut vom Fenster aus zu',1],['Familie versteckt jüdisches Kind',2],['Firma liefert Gas an ein Lager',0],['Kollege sagt nichts, als ein jüdischer Mitarbeiter entlassen wird',1],['Bäuerin steckt Zwangsarbeitern heimlich Brot zu',2]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Morde an kranken Menschen in Grafeneck begannen schon 1940.', true, ''],
      ['Die Deportationen fanden heimlich statt, niemand konnte etwas sehen.', false, 'Sie fanden öffentlich statt.'],
      ['Auch Menschen mit Behinderung wurden ermordet.', true, ''],
      ['Erinnern bedeutet, dass heutige Jugendliche schuld sind.', false, 'Es geht um Verantwortung, nicht um Schuld.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Schreibe drei Sätze: Warum ist es wichtig, sich an den Holocaust zu erinnern?'],
  blatt:[
    {typ:'recherche', stufe:1, titel:'Ein Name, ein Mensch', auftrag:'Suche im Gedenkbuch des Bundesarchivs oder auf der Seite „Zeichen der Erinnerung“ einen Menschen aus Württemberg, Baden oder Hohenzollern, der deportiert wurde. Schreibe auf, was du über sein Leben herausfindest.', fragen:['Name, Geburtsdatum, Wohnort','Was weißt du über das Leben vor der Deportation?','Wohin wurde der Mensch deportiert?'], links:[{titel:'Gedenkbuch des Bundesarchivs', url:'https://www.bundesarchiv.de/gedenkbuch'}, {titel:'Zeichen der Erinnerung, Stuttgart', url:'https://www.zeichen-der-erinnerung.org'}]},
    {typ:'recherche', stufe:2, titel:'Gedenkstätte Grafeneck', auftrag:'Recherchiere die Gedenkstätte Grafeneck (oder besuche sie mit der Klasse). Gestalte eine Informationstafel über die Opfer und die Täter.', fragen:['Was geschah 1940 in Grafeneck?','Woher kamen die Opfer?','Wer waren die Täter, was geschah mit ihnen nach 1945?','Wie wird heute erinnert?'], links:[{titel:'Gedenkstätte Grafeneck', url:'https://www.gedenkstaette-grafeneck.de'}, {titel:'Gedenkstätten in BW', url:'https://www.gedenkstaetten-bw.de'}]},
    {typ:'schreiben', stufe:3, titel:'Gegen das Vergessen', auftrag:'Schreibe eine Rede für eine Gedenkveranstaltung deiner Schule am 27. Januar. Erkläre, woran erinnert wird, und was die Erinnerung für euch heute bedeutet (z. B. im Umgang mit Antisemitismus, Rassismus, Hetze im Netz).', kriterien:['historisch richtig','respektvolle Sprache','Bezug zur Gegenwart','eigene Gedanken']}
  ],
  lehrer:'Sensibel und altersgerecht; keine grausamen Bilder, keine Einfühlungs-/Rollenspiele in Opferperspektive. Exkursionen Grafeneck, Zeichen der Erinnerung, Oberer Kuhberg. Gegebenenfalls betroffene Schülerinnen/Schüler beachten.',
  quellen:[
    {titel:'Gedenkstätte Grafeneck', url:'https://www.gedenkstaette-grafeneck.de'},
    {titel:'Zeichen der Erinnerung – Gedenkstätte am Nordbahnhof Stuttgart', url:'https://www.zeichen-der-erinnerung.org'},
    {titel:'Yad Vashem – Lernmaterialien (deutsch)', url:'https://www.yadvashem.org/de.html'},
    {titel:'Haus der Wannsee-Konferenz – Gedenk- und Bildungsstätte', url:'https://www.ghwk.de'},
    {titel:'Peter Longerich: Holocaust. Die nationalsozialistische Verfolgung und Ermordung der europäischen Juden. Siedler'},
    {titel:'Dokumentations- und Kulturzentrum Deutscher Sinti und Roma, Heidelberg', url:'https://dokuz.sintiundroma.de'}
  ]
};
})();
