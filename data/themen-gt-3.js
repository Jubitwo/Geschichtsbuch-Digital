/* Epoche 9: Geteilte Welt – Teil 3 (Mauerbau, Europa, Wandel 1968–1980) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['gt-mauer'] = {
  mira:'In der Nacht zum 13. August 1961 ziehen Soldaten Stacheldraht quer durch Berlin. Familien werden getrennt, Nachbarn können sich nicht mehr besuchen, Straßen enden plötzlich an einer Wand. 28 Jahre lang trennt die Mauer die Stadt. Mindestens 140 Menschen sterben bei dem Versuch, sie zu überwinden.',
  miraStimmung:'ernst',
  bilder:['mauer_1961','mauer_berlin'],
  text:[
    '## Abstimmung mit den Füßen',
    'Zwischen 1949 und 1961 verließen etwa **2,7 Millionen** Menschen die DDR in Richtung Westen – viele junge, gut ausgebildete Fachkräfte: Ärzte, Ingenieure, Facharbeiter. Die innerdeutsche Grenze war seit 1952 gesperrt, aber in **Berlin** konnte man noch relativ leicht vom Ost- in den Westsektor gehen. Die DDR drohte wirtschaftlich auszubluten. Man sprach von einer „**Abstimmung mit den Füßen**“.',
    '## Der 13. August 1961',
    'Am **15. Juni 1961** sagte Staatschef **Walter Ulbricht** auf einer Pressekonferenz: „**Niemand hat die Absicht, eine Mauer zu errichten.**“ Zwei Monate später, in der Nacht zum **13. August 1961**, riegelten Volkspolizei, Grenztruppen und Betriebskampfgruppen mit Zustimmung der Sowjetunion die Sektorengrenze ab. Zuerst mit Stacheldraht, dann mit einer **Mauer**. Die DDR nannte sie „**antifaschistischen Schutzwall**“ – in Wahrheit sollte sie die eigenen Bürger am Weglaufen hindern. Die Westmächte protestierten, griffen aber nicht ein, weil ihre Rechte in West-Berlin nicht angetastet wurden.',
    '## Die Grenze',
    'Die **Berliner Mauer** war etwa 155 km lang und umschloss West-Berlin vollständig. Die gesamte **innerdeutsche Grenze** von der Ostsee bis zur Tschechoslowakei war knapp **1.400 km** lang: mit Zäunen, Wachtürmen, Hundelaufanlagen, Minen und Selbstschussanlagen. Es galt der **Schießbefehl**: Grenzsoldaten sollten Flüchtlinge mit Waffengewalt aufhalten. An der Berliner Mauer starben mindestens **140 Menschen**, an der gesamten innerdeutschen Grenze mehrere Hundert. Einer der ersten Toten war **Peter Fechter**, der 1962 angeschossen im Grenzstreifen verblutete, während Menschen auf beiden Seiten hilflos zusehen mussten.',
    '## Leben mit der Mauer',
    'Familien und Freunde wurden über Jahrzehnte getrennt. Westdeutsche konnten nach einiger Zeit mit Passierscheinen und Visa in die DDR reisen, DDR-Bürger durften erst als Rentner oder in Ausnahmefällen in den Westen. Trotzdem gelang vielen Menschen die **Flucht**: durch Tunnel, in umgebauten Autos, mit Heißluftballons, schwimmend über die Ostsee. US-Präsident **John F. Kennedy** besuchte 1963 West-Berlin und sagte vor Hunderttausenden: „**Ich bin ein Berliner.**“'
  ],
  einfach:[
    'Bis 1961 flohen fast **3 Millionen** Menschen aus der DDR in den Westen.',
    'Am **13. August 1961** baute die DDR eine **Mauer** durch Berlin.',
    'Die Mauer sollte die eigenen Bürger an der **Flucht** hindern.',
    'An der Grenze galt der **Schießbefehl**. Mindestens **140 Menschen** starben an der Berliner Mauer.',
    'Familien wurden **getrennt**. Trotzdem gelang manchen die Flucht.',
    'Die Mauer stand **28 Jahre** lang, bis **1989**.'
  ],
  vertiefung:[
    {titel:'Fluchthelfer und Tunnel', text:[
      'Mutige Menschen gruben Tunnel unter der Mauer hindurch. Durch den „**Tunnel 57**“ flohen im Oktober 1964 57 Menschen von Ost- nach West-Berlin. Andere versteckten Flüchtlinge in umgebauten Autos oder fälschten Pässe.',
      'Die Stasi bekämpfte Fluchthelfer hart. Fluchtversuche wurden in der DDR als „Republikflucht“ mit Gefängnis bestraft. Erst nach 1989 wurden Grenzsoldaten und die politisch Verantwortlichen für den Schießbefehl vor Gericht gestellt („**Mauerschützenprozesse**“).'
    ]}
  ],
  region:{titel:'Partnerschaften über die Grenze', text:'Viele Familien im Südwesten hatten Verwandte in der DDR und schickten **Westpakete** mit Kaffee, Schokolade und Kleidung. Einige Städte im Südwesten hatten trotz der Teilung Kontakte in die DDR; nach 1990 entstanden viele **Städtepartnerschaften** mit ostdeutschen Städten. Im Haus der Geschichte in Stuttgart erinnern Ausstellungsstücke an das geteilte Deutschland.'},
  wusstest:[
    'Auf West-Berliner Seite war die Mauer am Ende mit **Graffiti** bemalt; auf der Ostseite durfte niemand nah herankommen.',
    'Der „**Checkpoint Charlie**“ war der bekannteste Grenzübergang in Berlin; 1961 standen sich dort amerikanische und sowjetische Panzer gegenüber.',
    'Die Mauer stand genau **28 Jahre, 2 Monate und 27 Tage**.'
  ],
  quelle:{
    titel:'„Niemand hat die Absicht …“',
    bild:'mauer_1961',
    einleitung:'Auf einer internationalen Pressekonferenz am 15. Juni 1961 fragte eine Journalistin, ob die DDR eine Staatsgrenze am Brandenburger Tor errichten wolle. Walter Ulbricht antwortete unter anderem:',
    text:'Ich verstehe Ihre Frage so, dass es Menschen in Westdeutschland gibt, die wünschen, dass wir die Bauarbeiter der Hauptstadt der DDR mobilisieren, um eine Mauer aufzurichten. Mir ist nicht bekannt, dass eine solche Absicht besteht. … Niemand hat die Absicht, eine Mauer zu errichten!',
    herkunft:'Walter Ulbricht, Pressekonferenz in Ost-Berlin, 15. Juni 1961; Auszug.',
    fragen:['Was behauptet Ulbricht?', 'Was fällt auf? (Tipp: Die Journalistin hatte das Wort „Mauer“ gar nicht benutzt.)', 'Was geschah zwei Monate später?', 'Warum wurde dieser Satz berühmt?'],
    hilfe:'Er bestreitet, dass eine Mauer geplant ist. Auffällig: Er benutzt selbst das Wort „Mauer“, obwohl nicht danach gefragt wurde – ein Hinweis, dass die Planung im Kopf war. 13. August 1961: Bau der Mauer. Der Satz gilt als Paradebeispiel für eine politische Lüge.'
  },
  glossar:[
    ['Berliner Mauer','Grenzanlage der DDR um West-Berlin (1961–1989).'],
    ['innerdeutsche Grenze','Grenze zwischen Bundesrepublik und DDR.'],
    ['Schießbefehl','Anweisung an DDR-Grenzsoldaten, auf Flüchtlinge zu schießen.'],
    ['Republikflucht','DDR-Begriff für die Flucht in den Westen, war strafbar.'],
    ['Checkpoint Charlie','Bekanntester Grenzübergang in Berlin.']
  ],
  merksatz:'Bis 1961 flohen etwa 2,7 Millionen Menschen aus der DDR. Um das zu stoppen, ließ die SED-Führung am 13. August 1961 die Grenze in Berlin abriegeln und eine Mauer bauen. Mit Zäunen, Minen und Schießbefehl wurde die innerdeutsche Grenze nahezu unüberwindbar; an der Berliner Mauer starben mindestens 140 Menschen. Familien wurden für Jahrzehnte getrennt. Die Mauer fiel erst am 9. November 1989.',
  quiz:[
    {f:'Warum baute die DDR die Mauer?', a:['zum Schutz vor dem Westen','um die eigenen Bürger an der Flucht zu hindern','als Denkmal','für den Verkehr'], r:1, e:''},
    {f:'Wann wurde die Mauer gebaut?', a:['17. Juni 1953','13. August 1961','9. November 1989','3. Oktober 1990'], r:1, e:''},
    {f:'Was sagte Ulbricht im Juni 1961?', a:['„Ich bin ein Berliner.“','„Niemand hat die Absicht, eine Mauer zu errichten.“','„Wir sind das Volk.“','„Mehr Demokratie wagen.“'], r:1, e:''},
    {f:'Wie viele Menschen starben mindestens an der Berliner Mauer?', a:['14','140','1.400','14.000'], r:1, e:''},
    {f:'Wer sagte 1963 „Ich bin ein Berliner“?', a:['Adenauer','Kennedy','Brandt','Gorbatschow'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Sperrung der innerdeutschen Grenze', j:1952.4, jt:'1952'},
    {t:'Ulbrichts Pressekonferenz', j:1961.45, jt:'15. Juni 1961'},
    {t:'Mauerbau', j:1961.62, jt:'13. Aug. 1961'},
    {t:'Tod von Peter Fechter', j:1962.63, jt:'1962'},
    {t:'Kennedy in Berlin', j:1963.48, jt:'1963'},
    {t:'Mauerfall', j:1989.86, jt:'9. Nov. 1989'}
  ]},
  aufgaben:[
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Walter Ulbricht','„Niemand hat die Absicht …“'],['John F. Kennedy','„Ich bin ein Berliner.“'],['Peter Fechter','verblutete 1962 an der Mauer'],['Tunnel 57','Fluchttunnel 1964'],['Checkpoint Charlie','Grenzübergang mit Panzerkonfrontation']]},
    {typ:'kategorien', titel:'Propaganda und Wirklichkeit', anweisung:'Was sagte die DDR, was war die Wirklichkeit?', kategorien:['DDR-Propaganda','Wirklichkeit'], items:[['„antifaschistischer Schutzwall“',0],['Mauer gegen die Flucht der eigenen Bürger',1],['„Schutz vor westlichen Agenten“',0],['Schießbefehl gegen Flüchtlinge',1],['„Republikflucht ist Verrat“',0],['Millionen wollten in den Westen',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Bis 1961 flohen rund {2,7} Millionen Menschen aus der DDR. Die Mauer wurde am 13. {August} 1961 gebaut. Die DDR nannte sie „antifaschistischen {Schutzwall}“. An der Grenze galt der {Schießbefehl}. Die innerdeutsche Grenze war etwa {1.400} km lang. Die Mauer fiel {1989}.', extra:['27','Juni','Friedenswall','Grenzbefehl','400','1990']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Westmächte rissen die Mauer 1961 sofort wieder ab.', false, 'Sie protestierten, griffen aber nicht ein.'],
      ['Die Mauer umschloss West-Berlin vollständig.', true, ''],
      ['DDR-Bürger durften jederzeit in den Westen reisen.', false, 'Nur Rentner und Ausnahmen.'],
      ['Nach 1989 wurden Verantwortliche für den Schießbefehl vor Gericht gestellt.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne einen Querschnitt durch die Grenzanlagen (Hinterlandmauer, Signalzaun, Todesstreifen, Wachturm, Kolonnenweg, Mauer).'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Der Todesstreifen', auftrag:'Zeichne einen beschrifteten Querschnitt durch die Berliner Grenzanlagen von Ost nach West.', kriterien:['mind. sechs beschriftete Elemente','Ost und West markiert','Überschrift']},
    {typ:'recherche', stufe:2, titel:'Eine Fluchtgeschichte', auftrag:'Recherchiere eine gelungene oder gescheiterte Flucht (z. B. Peter Fechter, Tunnel 57, Ballonflucht 1979). Erzähle sie in einer Präsentation.', fragen:['Wer floh, wann, wie?','Was riskierten die Menschen?','Wie ging es aus?'], links:[{titel:'Gedenkstätte Berliner Mauer', url:'https://www.berliner-mauer-gedenkstaette.de'}, {titel:'Chronik der Mauer (bpb/ZZF)', url:'https://www.chronik-der-mauer.de'}, KLEX('Berliner Mauer')]},
    {typ:'schreiben', stufe:3, titel:'Mauern heute', auftrag:'Auch heute gibt es Mauern und Grenzzäune (z. B. zwischen USA und Mexiko, an den EU-Außengrenzen, in Korea). Vergleiche eine davon mit der Berliner Mauer: Gegen wen richtet sie sich? Was ist gleich, was grundlegend anders?', kriterien:['Beispiel recherchiert','Vergleichskriterien','Unterschied: gegen die eigenen Bürger oder gegen Einreise','eigene Meinung']}
  ],
  lehrer:'Gedenkstätte Berliner Mauer (Klassenfahrt). Ulbricht-Zitat als Lehrstück politischer Lüge. Sensibel bei Todesopfern.',
  quellen:[
    {titel:'Gedenkstätte Berliner Mauer', url:'https://www.berliner-mauer-gedenkstaette.de'},
    {titel:'Chronik der Mauer (bpb, ZZF Potsdam, Deutschlandradio)', url:'https://www.chronik-der-mauer.de'},
    {titel:'Hans-Hermann Hertle: Die Berliner Mauer. Berlin: Ch. Links'},
    PW('Berliner Mauer'),
    KLEX('Berliner Mauer')
  ]
};

GB.themen['gt-europa'] = {
  mira:'Dreimal in 70 Jahren haben Deutschland und Frankreich gegeneinander Krieg geführt. Und dann? Werden sie die engsten Partner in Europa. 1962 spricht der französische Präsident Charles de Gaulle im Schlosshof von Ludwigsburg zur deutschen Jugend – auf Deutsch. Die Jugendlichen jubeln. So wird aus Feindschaft Freundschaft.',
  bilder:['eu_flagge'],
  text:[
    '## Nie wieder Krieg',
    'Nach zwei Weltkriegen wollten viele Politiker Europa so verbinden, dass ein Krieg zwischen den Ländern unmöglich wird. Am **9. Mai 1950** schlug der französische Außenminister **Robert Schuman** vor, die deutsche und französische Kohle- und Stahlproduktion – die Grundlage jeder Rüstung – unter eine gemeinsame Behörde zu stellen. Daraus entstand **1951** die **Europäische Gemeinschaft für Kohle und Stahl** (EGKS, „Montanunion“) mit sechs Staaten: Frankreich, Bundesrepublik, Italien, Belgien, Niederlande und Luxemburg. Der 9. Mai ist heute der **Europatag**.',
    '## Die Römischen Verträge',
    'Am **25. März 1957** unterzeichneten die sechs Staaten in Rom die **Römischen Verträge**. Sie gründeten die **Europäische Wirtschaftsgemeinschaft (EWG)** und die Europäische Atomgemeinschaft (Euratom). Ziel war ein **gemeinsamer Markt**: Zölle zwischen den Mitgliedern wurden schrittweise abgeschafft, Waren, Menschen, Dienstleistungen und Kapital sollten sich frei bewegen können. Aus der EWG entwickelte sich später die **Europäische Gemeinschaft (EG)** und 1993 die **Europäische Union (EU)**. Nach und nach traten weitere Länder bei: 1973 Großbritannien, Irland und Dänemark, in den 1980er-Jahren Griechenland, Spanien und Portugal.',
    '## Deutsch-französische Freundschaft',
    'Bundeskanzler **Konrad Adenauer** und der französische Präsident **Charles de Gaulle** machten die Aussöhnung zu ihrem Ziel. Im September 1962 reiste de Gaulle durch die Bundesrepublik und wurde überall gefeiert. Am **22. Januar 1963** unterzeichneten beide den **Élysée-Vertrag**: regelmäßige Treffen der Regierungen, Zusammenarbeit in Außenpolitik, Verteidigung, Bildung und Jugend. Im selben Jahr wurde das **Deutsch-Französische Jugendwerk** gegründet. Seitdem haben Millionen Jugendliche an Austauschprogrammen teilgenommen; es entstanden über 2.000 **Städtepartnerschaften**.',
    '## Europa als Friedensprojekt',
    'Die europäische Einigung war nicht immer einfach: Es gab Streit über Agrarpolitik, Geld und Macht. Aber das Ziel wurde erreicht – seit 1945 haben die Mitgliedstaaten nie wieder gegeneinander Krieg geführt. **2012** erhielt die EU dafür den **Friedensnobelpreis**.'
  ],
  einfach:[
    'Nach dem Krieg wollten viele Politiker, dass in Europa **nie wieder Krieg** ist.',
    '**1951**: Sechs Länder legten ihre Kohle- und Stahlindustrie zusammen.',
    '**1957**: Mit den **Römischen Verträgen** entstand die **EWG**: ein gemeinsamer Markt.',
    'Aus der EWG wurde später die **Europäische Union** (EU).',
    '**1963**: Deutschland und Frankreich schlossen einen **Freundschaftsvertrag**.',
    'Seitdem gibt es viele **Schüleraustausche** und **Städtepartnerschaften**.',
    'Die EU erhielt **2012** den **Friedensnobelpreis**.'
  ],
  vertiefung:[
    {titel:'Die Gründerväter Europas', text:[
      'Als „Gründerväter“ Europas gelten unter anderem **Robert Schuman** (Frankreich), **Jean Monnet** (Frankreich), **Konrad Adenauer** (Deutschland), **Alcide De Gasperi** (Italien) und **Paul-Henri Spaak** (Belgien).',
      'Interessant: Schuman stammte aus Luxemburg und Lothringen und war im Ersten Weltkrieg deutscher Staatsbürger. Adenauer kam aus dem Rheinland, De Gasperi war im Ersten Weltkrieg österreichischer Abgeordneter. Alle hatten erlebt, wie Grenzen und Nationalismus Menschen trennen.'
    ]}
  ],
  region:{titel:'De Gaulle in Ludwigsburg', text:'Am **9. September 1962** sprach Charles de Gaulle im Hof des **Ludwigsburger Residenzschlosses** vor Tausenden Jugendlichen – auf **Deutsch**. Er nannte sie „Kinder eines großen Volkes“ und rief zur Freundschaft auf. Die Rede gilt als einer der Grundsteine des Élysée-Vertrags. In Ludwigsburg sitzt heute das **Deutsch-Französische Institut**. Baden-Württemberg ist eng mit Frankreich verbunden: grenzüberschreitende Zusammenarbeit am **Oberrhein** (Eurodistrikt Straßburg-Ortenau), viele Partnerschaften zwischen Städten, Schulen und Vereinen – auch im Landkreis Sigmaringen.'},
  wusstest:[
    'Die **Europahymne** ist die Melodie von Beethovens „Ode an die Freude“.',
    'Die 12 Sterne der **Europaflagge** stehen nicht für 12 Länder, sondern für Vollkommenheit und Einheit.',
    'Heute hat die EU **27 Mitgliedstaaten**; Großbritannien trat 2020 aus (**Brexit**).'
  ],
  quelle:{
    titel:'Die Schuman-Erklärung (9. Mai 1950)',
    bild:'eu_flagge',
    text:'Der Weltfriede kann nicht gewahrt werden ohne schöpferische Anstrengungen, die der Größe der Bedrohung entsprechen. … Europa lässt sich nicht mit einem Schlage herstellen und auch nicht durch eine einfache Zusammenfassung: Es wird durch konkrete Tatsachen entstehen, die zunächst eine Solidarität der Tat schaffen. … Die Zusammenlegung der Kohlen- und Stahlproduktion … wird jeden Krieg zwischen Frankreich und Deutschland nicht nur undenkbar, sondern materiell unmöglich machen.',
    herkunft:'Erklärung von Robert Schuman, Paris, 9. Mai 1950; gekürzt, nach der deutschen Übersetzung der EU.',
    fragen:['Was schlägt Schuman vor?', 'Warum gerade Kohle und Stahl?', 'Was meint er mit „Solidarität der Tat“?', 'Ist sein Plan aufgegangen? Begründe.'],
    hilfe:'Gemeinsame Verwaltung der deutschen und französischen Kohle- und Stahlproduktion. Kohle und Stahl waren die Grundlage für Waffen und Industrie; wer sie gemeinsam kontrolliert, kann nicht heimlich aufrüsten. Konkrete Zusammenarbeit in kleinen Schritten schafft Vertrauen und gegenseitige Abhängigkeit. Ja: seit 1945 kein Krieg zwischen den Mitgliedern, enge Freundschaft, EU mit 27 Staaten – aber auch Krisen und Streit.'
  },
  glossar:[
    ['Montanunion','Europäische Gemeinschaft für Kohle und Stahl (1951).'],
    ['EWG','Europäische Wirtschaftsgemeinschaft, gegründet 1957.'],
    ['Römische Verträge','Gründungsverträge von EWG und Euratom (1957).'],
    ['Élysée-Vertrag','Deutsch-französischer Freundschaftsvertrag von 1963.'],
    ['gemeinsamer Markt','Wirtschaftsraum ohne Zölle mit freiem Verkehr von Waren, Personen, Dienstleistungen und Kapital.']
  ],
  merksatz:'Nach zwei Weltkriegen wollten westeuropäische Staaten Kriege durch enge Zusammenarbeit unmöglich machen. Nach dem Schuman-Plan entstand 1951 die Montanunion, 1957 mit den Römischen Verträgen die EWG mit sechs Gründungsstaaten. Adenauer und de Gaulle besiegelten 1963 im Élysée-Vertrag die deutsch-französische Freundschaft; de Gaulles Rede in Ludwigsburg 1962 war ein wichtiger Schritt. Aus der EWG wurde die EU, die 2012 den Friedensnobelpreis erhielt.',
  quiz:[
    {f:'Was schlug Robert Schuman 1950 vor?', a:['eine gemeinsame Armee','gemeinsame Kohle- und Stahlproduktion','eine Mauer','eine gemeinsame Währung'], r:1, e:''},
    {f:'Was wurde 1957 in Rom gegründet?', a:['die NATO','die EWG','die UNO','der Euro'], r:1, e:''},
    {f:'Wo sprach de Gaulle 1962 auf Deutsch zur Jugend?', a:['in Berlin','in Ludwigsburg','in Bonn','in Freiburg'], r:1, e:''},
    {f:'Was ist der Élysée-Vertrag?', a:['ein Handelsvertrag mit den USA','der deutsch-französische Freundschaftsvertrag','ein Vertrag mit der DDR','ein Atomvertrag'], r:1, e:''},
    {f:'Wann erhielt die EU den Friedensnobelpreis?', a:['1957','1990','2012','2020'], r:2, e:''}
  ],
  sortieren:{items:[
    {t:'Schuman-Erklärung', j:1950.35, jt:'9. Mai 1950'},
    {t:'Gründung der Montanunion', j:1951.3, jt:'1951'},
    {t:'Römische Verträge', j:1957.23, jt:'25. März 1957'},
    {t:'De Gaulles Rede in Ludwigsburg', j:1962.69, jt:'Sept. 1962'},
    {t:'Élysée-Vertrag', j:1963.06, jt:'22. Jan. 1963'},
    {t:'Gründung der Europäischen Union', j:1993, jt:'1993'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Gründungsstaaten', anweisung:'Gehörte das Land 1957 zu den sechs Gründungsstaaten der EWG?', kategorien:['Gründungsstaat','später beigetreten'], items:[['Frankreich',0],['Großbritannien',1],['Italien',0],['Spanien',1],['Luxemburg',0],['Dänemark',1],['Niederlande',0],['Griechenland',1]]},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Robert Schuman','Plan für Kohle und Stahl 1950'],['Konrad Adenauer','Bundeskanzler, Élysée-Vertrag'],['Charles de Gaulle','französischer Präsident, Rede in Ludwigsburg'],['Jean Monnet','Vordenker der europäischen Einigung'],['Deutsch-Französisches Jugendwerk','Jugendaustausch seit 1963']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Der Europatag ist der 9. {Mai}. 1957 wurden die {Römischen} Verträge unterzeichnet. Sie gründeten die {EWG}. 1963 schlossen Deutschland und Frankreich den {Élysée}-Vertrag. Die EU hat heute {27} Mitgliedstaaten. 2012 erhielt sie den {Friedensnobelpreis}.', extra:['November','Pariser','NATO','Versailler','28','Karlspreis']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Europäische Union hieß von Anfang an so.', false, 'Erst EGKS/EWG, dann EG, seit 1993 EU.'],
      ['Die Europahymne ist eine Melodie von Beethoven.', true, ''],
      ['De Gaulle sprach in Ludwigsburg auf Französisch.', false, 'Er sprach auf Deutsch.'],
      ['Seit 1945 haben EU-Mitgliedstaaten keinen Krieg gegeneinander geführt.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Zeitleiste der europäischen Einigung von 1950 bis heute.'],
  blatt:[
    {typ:'plakat', stufe:1, titel:'Was bringt mir Europa?', auftrag:'Gestalte ein Plakat: Wo begegnet dir Europa im Alltag (Reisen ohne Grenzkontrolle, Euro, Erasmus, Handy-Roaming, Lebensmittel …)?', kriterien:['mind. sechs Beispiele','Erklärung','ansprechende Gestaltung']},
    {typ:'recherche', stufe:2, titel:'Partnerstadt', auftrag:'Recherchiere die Partnerstadt deines Wohn- oder Schulorts (oft in Frankreich). Seit wann besteht die Partnerschaft, was wird gemeinsam gemacht?', fragen:['Wie heißt die Partnerstadt?','Seit wann?','Welche Aktivitäten gibt es?','Wie könntest du mitmachen?'], links:[{titel:'Deutsch-Französisches Jugendwerk', url:'https://www.dfjw.org'}, {titel:'Deutsch-Französisches Institut Ludwigsburg', url:'https://www.dfi.de'}]},
    {typ:'schreiben', stufe:3, titel:'Rede an die Jugend Europas', auftrag:'Schreibe – wie de Gaulle 1962 – eine kurze Rede an die Jugend Europas von heute. Welche Botschaft hast du für Frieden und Zusammenarbeit?', kriterien:['Anrede','Bezug zur Geschichte','Gegenwartsbezug (z. B. Krieg in der Ukraine, Klima)','Appell']}
  ],
  lehrer:'Regionalbezug Ludwigsburg (de Gaulle), Oberrhein, Partnerschaften. Europa als Friedensprojekt mit Gegenwartsbezug.',
  quellen:[
    {titel:'Europäische Union: Geschichte der EU', url:'https://european-union.europa.eu'},
    {titel:'Deutsch-Französisches Institut Ludwigsburg', url:'https://www.dfi.de'},
    {titel:'bpb: Europäische Union', url:'https://www.bpb.de'},
    PW('Europäische Union'),
    KLEX('Europäische Union')
  ]
};

GB.themen['gt-wandel'] = {
  mira:'1968: Studierende demonstrieren gegen den Vietnamkrieg und fragen ihre Eltern: Was habt ihr in der NS-Zeit gemacht? 1970 kniet ein deutscher Bundeskanzler in Warschau vor einem Denkmal nieder. 1975 besetzen Bauern und Studenten in Wyhl am Kaiserstuhl einen Bauplatz für ein Atomkraftwerk. Die Gesellschaft verändert sich – nicht immer ohne Streit.',
  bilder:['wyhl'],
  text:[
    '## Die 68er-Bewegung',
    'In den 1960er-Jahren protestierten in vielen Ländern junge Menschen, vor allem Studierende. Sie kritisierten den **Vietnamkrieg** der USA, verkrustete Strukturen an Universitäten („Unter den Talaren – Muff von 1000 Jahren“) und eine Gesellschaft, die ihnen zu autoritär war. Besonders wichtig in Deutschland: Sie fragten die Generation ihrer Eltern nach deren Rolle im **Nationalsozialismus**. Als 1967 in Berlin der Student **Benno Ohnesorg** bei einer Demonstration von einem Polizisten erschossen wurde, radikalisierte sich die Bewegung. 1968 wurde ihr Wortführer **Rudi Dutschke** bei einem Attentat schwer verletzt.',
    'Die 68er veränderten die Gesellschaft: Erziehung wurde weniger autoritär, Frauen- und Umweltbewegung erhielten Auftrieb, die Auseinandersetzung mit der NS-Vergangenheit wurde intensiver. Ein kleiner Teil radikalisierte sich jedoch bis zum **Terrorismus**.',
    '## Willy Brandt und die neue Ostpolitik',
    '**1969** wurde **Willy Brandt** (SPD) Bundeskanzler – er hatte in der NS-Zeit im Exil gegen Hitler gekämpft. Er wollte „**mehr Demokratie wagen**“ und mit den Staaten im Osten ins Gespräch kommen: „**Wandel durch Annäherung**“. Mit Verträgen mit der Sowjetunion, Polen (1970) und der Tschechoslowakei erkannte die Bundesrepublik die Grenzen in Europa an, auch die Oder-Neiße-Grenze. Im **Grundlagenvertrag** (1972) regelten Bundesrepublik und DDR ihr Verhältnis. Beim Besuch in Warschau kniete Brandt am **7. Dezember 1970** vor dem Denkmal für die Toten des Warschauer Ghettos nieder (**Kniefall**). 1971 erhielt er den **Friedensnobelpreis**. Die Opposition warf ihm vor, die deutschen Ostgebiete aufzugeben.',
    '## Terror: Der „Deutsche Herbst“',
    'Die linksextreme **Rote Armee Fraktion (RAF)** verübte ab 1970 Anschläge und ermordete über 30 Menschen. Im „**Deutschen Herbst**“ **1977** entführte sie den Arbeitgeberpräsidenten **Hanns Martin Schleyer** und ermordete ihn. Die Anführer der RAF saßen im Gefängnis **Stuttgart-Stammheim**, wo ihnen der Prozess gemacht wurde; im Oktober 1977 nahmen sie sich dort das Leben. Der Staat stand vor der schwierigen Frage, wie man Terror bekämpft, ohne die Freiheitsrechte zu opfern.',
    '## Frauen und Umwelt',
    'Die **Frauenbewegung** kämpfte für Gleichberechtigung im Alltag. Bis **1977** brauchte eine verheiratete Frau in der Bundesrepublik rechtlich die Zustimmung ihres Mannes, wenn Beruf und Haushalt nicht vereinbar waren. Erst die Reform des Ehe- und Familienrechts 1977 beendete das. Gleichzeitig entstand eine **Umweltbewegung**: Menschen protestierten gegen Atomkraftwerke, Flussverschmutzung und Waldsterben. Aus diesen Bewegungen ging **1980** die Partei **Die Grünen** hervor.'
  ],
  einfach:[
    'Um **1968** protestierten viele junge Menschen, zum Beispiel gegen den **Vietnamkrieg**.',
    'Sie fragten ihre Eltern: **Was habt ihr in der NS-Zeit gemacht?**',
    '**Willy Brandt** wurde 1969 Bundeskanzler. Er schloss **Verträge mit dem Osten**.',
    '**1970** kniete Brandt in **Warschau** vor dem Ghetto-Denkmal nieder.',
    'Die **RAF** verübte **Terroranschläge**. **1977** war der „Deutsche Herbst“.',
    'Frauen kämpften für **Gleichberechtigung**, viele Menschen für den **Umweltschutz**.',
    '**1975** protestierten Menschen in **Wyhl** gegen ein Atomkraftwerk.'
  ],
  vertiefung:[
    {titel:'Wyhl – „Nai hämmer gsait!“', text:[
      'Im Februar **1975** besetzten Winzer, Bauern, Hausfrauen und Studenten aus Baden und dem Elsass den Bauplatz für ein **Atomkraftwerk** bei **Wyhl** am Kaiserstuhl. Ihr Motto im alemannischen Dialekt: „**Nai hämmer gsait!**“ (Nein haben wir gesagt!). Die Polizei räumte den Platz mit Wasserwerfern, doch die Demonstranten kamen zurück – mit bis zu 28.000 Menschen.',
      'Das Kraftwerk wurde nie gebaut. Wyhl gilt als **Geburtsstunde der deutschen Anti-Atom- und Umweltbewegung**. Freiburg wurde später als „Umwelthauptstadt“ und Solarstadt bekannt. 2023 wurden in Deutschland die letzten Atomkraftwerke abgeschaltet.'
    ]}
  ],
  region:{titel:'Der Südwesten im Wandel', text:'In **Wyhl** am Kaiserstuhl begann 1975 die Anti-Atom-Bewegung. In **Stuttgart-Stammheim** stand 1975–1977 die erste Generation der RAF vor Gericht; 1977 starben dort Baader, Ensslin und Raspe. In **Karlsruhe** sitzen das **Bundesverfassungsgericht** und der **Bundesgerichtshof**; 1977 wurde dort Generalbundesanwalt Siegfried Buback von der RAF ermordet. **1980** wurde in **Karlsruhe** die Partei **Die Grünen** gegründet. Mit **Winfried Kretschmann** stellten die Grünen in Baden-Württemberg 2011–2026 erstmals einen Ministerpräsidenten in Deutschland; seit Mai 2026 regiert **Cem Özdemir** (Grüne).'},
  wusstest:[
    'Brandts Kniefall war nicht geplant; er sagte später: „Ich tat, was Menschen tun, wenn die Sprache versagt.“',
    'Bis 1958 konnte ein Ehemann in der Bundesrepublik das Arbeitsverhältnis seiner Frau ohne ihre Zustimmung kündigen.',
    'Die Grünen zogen 1983 erstmals in den Bundestag ein – mit Sonnenblumen und Strickpullovern.'
  ],
  quelle:{
    titel:'Der Kniefall von Warschau',
    einleitung:'Am 7. Dezember 1970 legte Bundeskanzler Willy Brandt am Denkmal für die Helden des Warschauer Ghettos einen Kranz nieder. Dann kniete er – für alle überraschend – etwa eine halbe Minute schweigend nieder. Das Denkmal erinnert an den Aufstand der Juden im Warschauer Ghetto 1943.',
    fragen:['Beschreibe die Szene: Wer, wo, was?', 'Was wollte Brandt mit dieser Geste ausdrücken?', 'Eine Umfrage ergab 1970, dass fast die Hälfte der Westdeutschen den Kniefall „übertrieben“ fand. Warum wohl?', 'Wie wird der Kniefall heute bewertet?'],
    hilfe:'Bundeskanzler Brandt kniet vor dem Ghetto-Denkmal in Warschau, umgeben von Politikern und Fotografen. Ausdruck von Scham, Demut, Bitte um Vergebung für deutsche Verbrechen – obwohl er selbst als Hitler-Gegner im Exil war. Viele Deutsche wollten sich 1970 nicht mit Schuld konfrontieren; Vertriebene waren gegen die Anerkennung der Grenzen. Heute gilt der Kniefall als eines der wichtigsten Symbole der Versöhnung.'
  },
  glossar:[
    ['68er-Bewegung','Protestbewegung junger Menschen um 1968.'],
    ['Ostpolitik','Politik der Annäherung an die Staaten Osteuropas unter Willy Brandt.'],
    ['Grundlagenvertrag','Vertrag zwischen Bundesrepublik und DDR von 1972.'],
    ['RAF','Rote Armee Fraktion, linksextreme Terrororganisation.'],
    ['Umweltbewegung','Bewegung für Natur- und Umweltschutz, z. B. gegen Atomkraft.']
  ],
  merksatz:'Um 1968 protestierten Studierende gegen den Vietnamkrieg, autoritäre Strukturen und das Verschweigen der NS-Vergangenheit. Bundeskanzler Willy Brandt verfolgte ab 1969 eine neue Ostpolitik („Wandel durch Annäherung“); sein Kniefall in Warschau 1970 wurde zum Symbol der Versöhnung. Die RAF verübte Terroranschläge, Höhepunkt war der „Deutsche Herbst“ 1977. Frauen- und Umweltbewegung veränderten die Gesellschaft; in Wyhl begann 1975 der Protest gegen Atomkraft, 1980 wurden in Karlsruhe die Grünen gegründet.',
  quiz:[
    {f:'Wogegen protestierten viele Studierende 1968?', a:['gegen den Vietnamkrieg und autoritäre Strukturen','gegen die D-Mark','gegen Fernsehen','gegen den Euro'], r:0, e:''},
    {f:'Was bedeutet „Wandel durch Annäherung“?', a:['Mauerbau','Veränderung durch Gespräche und Verträge mit dem Osten','Krieg','Abschottung'], r:1, e:''},
    {f:'Wo kniete Willy Brandt 1970 nieder?', a:['in Moskau','in Warschau','in Berlin','in Paris'], r:1, e:''},
    {f:'Wo begann 1975 die Anti-Atom-Bewegung?', a:['in Wyhl am Kaiserstuhl','in Hamburg','in Sigmaringen','in Berlin'], r:0, e:''},
    {f:'Wo wurde 1980 die Partei Die Grünen gegründet?', a:['Bonn','Karlsruhe','Stuttgart','Freiburg'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Tod von Benno Ohnesorg', j:1967.45, jt:'1967'},
    {t:'Brandt wird Bundeskanzler', j:1969.8, jt:'1969'},
    {t:'Kniefall in Warschau', j:1970.93, jt:'7. Dez. 1970'},
    {t:'Grundlagenvertrag mit der DDR', j:1972.95, jt:'1972'},
    {t:'Bauplatzbesetzung in Wyhl', j:1975.15, jt:'1975'},
    {t:'Deutscher Herbst', j:1977.8, jt:'1977'},
    {t:'Gründung der Grünen', j:1980.05, jt:'1980'}
  ]},
  aufgaben:[
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Willy Brandt','Kniefall, Ostpolitik'],['Rudi Dutschke','Wortführer der Studentenbewegung'],['Stuttgart-Stammheim','Prozess gegen die RAF'],['Wyhl','Protest gegen ein Atomkraftwerk'],['Karlsruhe','Gründung der Grünen 1980']]},
    {typ:'kategorien', titel:'Bewegungen der 1960er/70er', anweisung:'Zu welcher Bewegung passt das?', kategorien:['Studentenbewegung','Frauenbewegung','Umweltbewegung'], items:[['Proteste gegen den Vietnamkrieg',0],['„Nai hämmer gsait!“',2],['Gleichberechtigung im Familienrecht',1],['Kritik an alten Professoren',0],['Kampf gegen Atomkraftwerke',2],['eigenes Geld, eigener Beruf ohne Erlaubnis des Mannes',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Brandt wollte „mehr {Demokratie} wagen“. Seine Ostpolitik hieß „Wandel durch {Annäherung}“. 1971 erhielt er den {Friedensnobelpreis}. Die linksextreme Terrorgruppe hieß {RAF}. 1977 war der Deutsche {Herbst}. In {Wyhl} wurde kein Atomkraftwerk gebaut.', extra:['Freiheit','Abgrenzung','Karlspreis','NSU','Winter','Neckarwestheim']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Alle Westdeutschen fanden Brandts Kniefall 1970 richtig.', false, 'Viele fanden ihn übertrieben.'],
      ['Bis 1977 brauchte eine Ehefrau unter Umständen die Zustimmung ihres Mannes, um zu arbeiten.', true, ''],
      ['Das Atomkraftwerk Wyhl wurde gebaut.', false, 'Es wurde nie gebaut.'],
      ['Die RAF-Anführer saßen in Stuttgart-Stammheim im Gefängnis.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erstelle eine Mindmap: Wie veränderte sich die Bundesrepublik zwischen 1965 und 1980?'],
  blatt:[
    {typ:'plakat', stufe:1, titel:'Protestplakat Wyhl', auftrag:'Gestalte ein Protestplakat der Wyhler Bürgerinitiative 1975 (auch zweisprachig deutsch/französisch oder alemannisch).', kriterien:['Slogan','Begründung','Bezug zur Region (Kaiserstuhl, Rhein, Elsass)']},
    {typ:'recherche', stufe:2, titel:'Frauenrechte in der Bundesrepublik', auftrag:'Recherchiere, wann Frauen in der Bundesrepublik welche Rechte erhielten (eigenes Konto, Beruf ohne Zustimmung, Führerschein …). Gestalte eine Zeitleiste von 1949 bis heute.', fragen:['Gleichberechtigungsgesetz 1958','Ehereform 1977','Strafbarkeit der Vergewaltigung in der Ehe 1997','Was ist heute noch nicht erreicht (Lohnlücke)?'], links:[{titel:'bpb: Frauenbewegung', url:'https://www.bpb.de'}, {titel:'Haus der Geschichte BW', url:'https://www.hdgbw.de'}]},
    {typ:'schreiben', stufe:3, titel:'Freiheit oder Sicherheit?', auftrag:'Der Staat reagierte auf den RAF-Terror mit strengeren Gesetzen (z. B. Kontaktsperre). Schreibe eine Erörterung: Wie viel Freiheit darf ein Staat einschränken, um Terror zu bekämpfen? Beziehe ein heutiges Beispiel ein.', kriterien:['historische Beispiele 1977','heutiges Beispiel (z. B. Überwachung)','Pro und Contra','eigene Position']}
  ],
  lehrer:'Regionalbezug Wyhl, Stammheim, Karlsruhe (BVerfG, Grüne). Brücke zu Klimawandel/Energiewende. Generationenkonflikt um NS-Vergangenheit.',
  quellen:[
    {titel:'Haus der Geschichte Baden-Württemberg: Wyhl', url:'https://www.hdgbw.de'},
    {titel:'Bundeskanzler-Willy-Brandt-Stiftung', url:'https://www.willy-brandt.de'},
    {titel:'bpb: RAF und Deutscher Herbst', url:'https://www.bpb.de'},
    PW('68er-Bewegung'),
    KLEX('Willy Brandt')
  ]
};
})();
