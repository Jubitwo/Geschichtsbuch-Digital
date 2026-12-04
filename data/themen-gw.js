/* Epoche 10: Gegenwart – Teil 1 (Deutsche Einheit, EU, Jugoslawien) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['gw-einheit'] = {
  mira:'Am 3. Oktober 1990 feiern Hunderttausende vor dem Reichstag. Deutschland ist wieder ein Land. Doch dann beginnt die eigentliche Arbeit: Zwei Gesellschaften, die 40 Jahre getrennt gelebt haben, müssen zusammenwachsen. Das war schwieriger, als viele dachten – und es ist bis heute nicht ganz abgeschlossen.',
  bilder:['einheit_1990','solidaritaet_ost'],
  text:[
    '## Ein Staat – zwei Welten',
    'Mit dem **Beitritt der DDR** am **3. Oktober 1990** galten das Grundgesetz und die Gesetze der Bundesrepublik nun auch in den fünf „neuen Ländern“ (Brandenburg, Mecklenburg-Vorpommern, Sachsen, Sachsen-Anhalt, Thüringen) und in ganz Berlin. Am 2. Dezember 1990 fand die erste gesamtdeutsche **Bundestagswahl** statt; Helmut Kohl (CDU) blieb Kanzler. 1991 beschloss der Bundestag, dass **Berlin** wieder Hauptstadt und Sitz von Parlament und Regierung wird.',
    '## Die Treuhand und der Umbruch',
    'Die DDR-Wirtschaft war veraltet und mit der D-Mark plötzlich nicht mehr konkurrenzfähig. Die **Treuhandanstalt** sollte die rund 8.000 volkseigenen Betriebe privatisieren, sanieren oder schließen. Viele Betriebe wurden geschlossen oder an westdeutsche Firmen verkauft. Innerhalb weniger Jahre verloren Millionen Ostdeutsche ihre Arbeit; die Arbeitslosigkeit stieg auf über 15 %. Viele, vor allem junge Menschen, zogen in den Westen – auch nach Baden-Württemberg.',
    '## Aufbau Ost',
    'Gleichzeitig flossen Hunderte Milliarden in den **Aufbau Ost**: Straßen, Bahnlinien, Telefonnetze, Wohnungen und Innenstädte wurden erneuert. Bezahlt wurde das unter anderem mit dem **Solidaritätszuschlag** („Soli“), den seit 1991 alle Steuerzahlenden in Ost und West zahlten. Viele Städte wie Dresden, Leipzig oder Görlitz sind heute schön renoviert. Westdeutsche Länder schlossen Partnerschaften mit ostdeutschen – **Baden-Württemberg** half besonders **Sachsen** beim Aufbau von Verwaltung, Justiz und Polizei.',
    '## Unterschiede bis heute',
    'Mehr als 35 Jahre nach der Einheit gibt es noch Unterschiede: Löhne und Vermögen sind im Osten im Durchschnitt niedriger, viele Führungspositionen sind mit Westdeutschen besetzt, manche ländliche Regionen haben viele Einwohner verloren. Viele Ostdeutsche erlebten die 1990er-Jahre als Zeit von Verlust und Entwertung ihrer Lebensleistung. Umgekehrt gibt es auch Erfolge: moderne Industrien, Universitäten, Lebensqualität. Junge Menschen, die nach 1990 geboren sind, unterscheiden sich in ihren Wünschen und Werten kaum noch nach Ost und West.'
  ],
  einfach:[
    'Am **3. Oktober 1990** wurde Deutschland **wiedervereinigt**.',
    '**Berlin** wurde wieder **Hauptstadt**.',
    'Viele Betriebe im Osten wurden **geschlossen**. Millionen Menschen wurden **arbeitslos**.',
    'Mit viel Geld wurde der Osten **neu aufgebaut** („Aufbau Ost“).',
    'Baden-Württemberg half besonders **Sachsen**.',
    'Es gibt noch **Unterschiede** zwischen Ost und West, zum Beispiel bei den Löhnen.'
  ],
  vertiefung:[
    {titel:'Die Treuhand – Retterin oder Zerstörerin?', text:[
      'Die Treuhandanstalt ist bis heute umstritten. Kritiker sagen: Sie verkaufte Betriebe zu billig, oft an westdeutsche Konkurrenten, die sie dann schlossen; Betrug und Fehlentscheidungen kamen vor. Viele Ostdeutsche verloren nicht nur ihre Arbeit, sondern auch ihr Selbstwertgefühl.',
      'Verteidiger sagen: Die meisten DDR-Betriebe waren nicht zu retten; ihre Märkte in Osteuropa brachen gleichzeitig zusammen. Die Treuhand musste unter enormem Zeitdruck handeln. Historiker untersuchen heute die Akten – und kommen zu einem gemischten Urteil.'
    ]}
  ],
  region:{titel:'Baden-Württemberg und Sachsen', text:'Nach 1990 gingen Tausende Beamte, Richter, Lehrer und Polizisten aus Baden-Württemberg nach **Sachsen**, um beim Aufbau zu helfen. Viele Städte schlossen **Partnerschaften**. Gleichzeitig zogen viele Menschen aus Ostdeutschland in den Südwesten, weil es hier Arbeit gab. Unternehmen aus Baden-Württemberg investierten im Osten, zum Beispiel in Sachsen und Thüringen. Heute leben in Baden-Württemberg viele Familien mit Wurzeln in Ostdeutschland.'},
  wusstest:[
    'Der **Solidaritätszuschlag** wird seit 2021 nur noch von Gutverdienenden und Unternehmen gezahlt.',
    'Der Umzug von Parlament und Regierung von **Bonn nach Berlin** wurde 1991 mit nur 338 zu 320 Stimmen beschlossen.',
    'Das Wort „**Ossi**“ und „**Wessi**“ entstanden nach 1990 – oft mit Vorurteilen verbunden.'
  ],
  quelle:{
    titel:'Arbeitslosigkeit in Ost und West',
    bild:'solidaritaet_ost',
    einleitung:'Arbeitslosenquote (gerundet, Bundesagentur für Arbeit): 1991: West 6,2 % – Ost 10,2 % · 1997: West 10,8 % – Ost 19,1 % · 2005: West 11,0 % – Ost 20,6 % · 2015: West 5,7 % – Ost 9,2 % · 2024: West 5,6 % – Ost 7,5 %.',
    fragen:['Beschreibe die Entwicklung in Ost und West.', 'Wann war der Unterschied am größten?', 'Welche Gründe gab es für die hohe Arbeitslosigkeit im Osten in den 1990er-Jahren?', 'Was sagen die Zahlen über die Angleichung seit 2005?'],
    hilfe:'Im Osten deutlich höhere Quote, Höhepunkt um 2005 (über 20 %), seitdem starker Rückgang; Abstand heute viel kleiner. Größter Abstand Ende der 1990er/2005 (ca. 10 Prozentpunkte). Gründe: Schließung vieler DDR-Betriebe, Zusammenbruch der Ostmärkte, veraltete Technik, Konkurrenz aus dem Westen. Angleichung: Abwanderung, neue Industrien, Fachkräftemangel; aber noch nicht ganz gleich.'
  },
  glossar:[
    ['Wiedervereinigung','Beitritt der DDR zur Bundesrepublik am 3. Oktober 1990.'],
    ['neue Länder','Die fünf ostdeutschen Bundesländer.'],
    ['Treuhandanstalt','Behörde zur Privatisierung der DDR-Betriebe (1990–1994).'],
    ['Solidaritätszuschlag','Zusätzliche Steuer, u. a. zur Finanzierung des Aufbaus Ost.'],
    ['Aufbau Ost','Investitionen in Infrastruktur und Wirtschaft der neuen Länder.']
  ],
  merksatz:'Mit dem Beitritt der DDR am 3. Oktober 1990 war Deutschland wiedervereinigt; Berlin wurde wieder Hauptstadt. Die Treuhand privatisierte die DDR-Betriebe; viele wurden geschlossen, Millionen Ostdeutsche wurden arbeitslos. Mit dem Aufbau Ost und dem Solidaritätszuschlag wurde die Infrastruktur erneuert; Baden-Württemberg half besonders Sachsen. Unterschiede zwischen Ost und West haben sich verringert, bestehen aber teilweise bis heute.',
  quiz:[
    {f:'Seit wann ist Deutschland wiedervereinigt?', a:['9. November 1989','3. Oktober 1990','1. Januar 1991','23. Mai 1949'], r:1, e:''},
    {f:'Was war die Aufgabe der Treuhand?', a:['Mauer bauen','DDR-Betriebe privatisieren oder schließen','Wahlen durchführen','Geld drucken'], r:1, e:''},
    {f:'Was ist der Solidaritätszuschlag?', a:['ein Sportpreis','eine zusätzliche Steuer, u. a. für den Aufbau Ost','eine Partei','ein Feiertag'], r:1, e:''},
    {f:'Welchem Land half Baden-Württemberg besonders?', a:['Thüringen','Sachsen','Brandenburg','Mecklenburg-Vorpommern'], r:1, e:''},
    {f:'Welche Stadt wurde wieder Hauptstadt?', a:['Bonn','Berlin','Frankfurt','Leipzig'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Deutsche Einheit', j:1990.76, jt:'3. Okt. 1990'},
    {t:'Erste gesamtdeutsche Bundestagswahl', j:1990.92, jt:'Dez. 1990'},
    {t:'Einführung des Solidaritätszuschlags', j:1991.5, jt:'1991'},
    {t:'Hauptstadtbeschluss für Berlin', j:1991.47, jt:'Juni 1991'},
    {t:'Ende der Treuhandanstalt', j:1994.99, jt:'1994'},
    {t:'Bundestag zieht in den Reichstag ein', j:1999.3, jt:'1999'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Gewinne und Verluste', anweisung:'Was erlebten viele Ostdeutsche nach 1990 eher als Gewinn, was als Verlust?', kategorien:['Gewinn','Verlust'], items:[['Reisefreiheit',0],['Verlust des Arbeitsplatzes',1],['Meinungs- und Pressefreiheit',0],['Schließung des eigenen Betriebs',1],['freie Wahlen',0],['Entwertung der eigenen Ausbildung',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Am 3. Oktober 1990 trat die {DDR} der Bundesrepublik bei. Die {Treuhand} privatisierte die Betriebe. Viele Menschen wurden {arbeitslos}. Für den Aufbau Ost gab es den {Solidaritätszuschlag}. Neue Hauptstadt wurde {Berlin}. Baden-Württemberg half besonders {Sachsen}.', extra:['BRD','Stasi','reich','Kirchensteuer','Bonn','Bayern']},
    {typ:'zuordnen', titel:'Die neuen Länder', anweisung:'Ordne die Landeshauptstädte zu.', paare:[['Sachsen','Dresden'],['Thüringen','Erfurt'],['Brandenburg','Potsdam'],['Sachsen-Anhalt','Magdeburg'],['Mecklenburg-Vorpommern','Schwerin']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Nach 1990 wurden alle DDR-Betriebe erfolgreich weitergeführt.', false, 'Viele wurden geschlossen.'],
      ['Die Arbeitslosigkeit im Osten lag um 2005 bei über 20 %.', true, ''],
      ['Der Solidaritätszuschlag wurde nur von Westdeutschen gezahlt.', false, 'Von allen in Ost und West.'],
      ['Junge Menschen in Ost und West unterscheiden sich heute in vielen Wünschen kaum.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Lege eine Tabelle an: Chancen und Probleme der Einheit.'],
  blatt:[
    {typ:'recherche', stufe:1, titel:'Ost-West-Interview', auftrag:'Befrage jemanden, der vor 1990 in der DDR oder in der Bundesrepublik gelebt hat (oder nutze das Zeitzeugenportal): Wie hast du die Einheit erlebt? Was hat sich verändert?', fragen:['Wo hast du 1990 gelebt?','Was war gut, was schwer?','Was denkst du heute über Ost und West?'], links:[{titel:'Zeitzeugenportal', url:'https://www.zeitzeugen-portal.de'}, {titel:'Bundesstiftung Aufarbeitung', url:'https://www.bundesstiftung-aufarbeitung.de'}]},
    {typ:'plakat', stufe:2, titel:'Vorurteile über Ost und West', auftrag:'Sammle typische Vorurteile über „Ossis“ und „Wessis“ und stelle ihnen auf einem Plakat Fakten gegenüber. Erkläre, woher Vorurteile kommen.', kriterien:['mind. vier Vorurteile','Fakten dagegen','Erklärung','respektvolle Sprache']},
    {typ:'schreiben', stufe:3, titel:'Ist die Einheit vollendet?', auftrag:'Schreibe eine Erörterung zur Frage „Ist die Deutsche Einheit heute vollendet?“ Nutze Zahlen (Löhne, Arbeitslosigkeit, Führungspositionen) und Meinungen.', kriterien:['Zahlen als Belege','Argumente dafür und dagegen','eigene Position']}
  ],
  lehrer:'Ost-West-Perspektiven respektvoll; Familienbiografien. Regionalbezug Partnerschaft BW–Sachsen.',
  quellen:[
    {titel:'Bundesregierung: Jahresbericht zum Stand der Deutschen Einheit', url:'https://www.bundesregierung.de'},
    {titel:'bpb: Deutsche Einheit', url:'https://www.bpb.de'},
    {titel:'Marcus Böick: Die Treuhand. Idee – Praxis – Erfahrung 1990–1994. Göttingen: Wallstein'},
    KLEX('Deutsche Wiedervereinigung')
  ]
};

GB.themen['gw-eu'] = {
  mira:'Stell dir vor, du fährst von Konstanz nach Straßburg, Mailand und Amsterdam – ohne Pass, ohne Geld umtauschen, ohne Grenzkontrolle. Für deine Großeltern war das undenkbar. Heute ist es normal. Die Europäische Union hat den Alltag von 450 Millionen Menschen verändert – aber sie hat auch viele Krisen erlebt.',
  bilder:['euro_muenzen','europaparlament'],
  text:[
    '## Von der EG zur EU',
    'Mit dem **Vertrag von Maastricht** (1992) wurde aus der Europäischen Gemeinschaft die **Europäische Union** (in Kraft 1993). Sie arbeitet nicht mehr nur wirtschaftlich zusammen, sondern auch in der Außen-, Sicherheits-, Innen- und Justizpolitik. Seit 1993 gibt es den **Binnenmarkt**: Waren, Dienstleistungen, Kapital und Menschen können sich frei bewegen. Alle EU-Bürgerinnen und -Bürger haben eine **Unionsbürgerschaft**: Sie dürfen in jedem EU-Land leben, arbeiten und bei Kommunalwahlen wählen.',
    '## Schengen und Euro',
    'Im **Schengener Abkommen** verzichteten immer mehr Staaten auf Kontrollen an den Binnengrenzen; seit 1995 wurde das schrittweise umgesetzt. Am **1. Januar 2002** kam der **Euro** als Bargeld in zwölf Ländern, darunter Deutschland. Die D-Mark verschwand. Heute zahlen über 20 Länder mit dem Euro. Die **Europäische Zentralbank** in Frankfurt soll dafür sorgen, dass das Geld stabil bleibt.',
    '## Erweiterung und Krisen',
    '**2004** traten zehn neue Länder bei, die meisten aus Mittel- und Osteuropa (z. B. Polen, Tschechien, Ungarn, die baltischen Staaten) – 15 Jahre nach dem Fall des Eisernen Vorhangs. Heute hat die EU **27 Mitgliedstaaten**. Die EU erlebte aber auch Krisen: die **Finanz- und Eurokrise** ab 2008/2010 (besonders in Griechenland), Streit über die Verteilung von Geflüchteten ab 2015 und den **Brexit**: 2016 stimmte eine knappe Mehrheit in Großbritannien für den Austritt, Anfang **2020** verließ das Land die EU.',
    '## Wie funktioniert die EU?',
    'Das **Europäische Parlament** wird alle fünf Jahre direkt von den Bürgerinnen und Bürgern gewählt; in Deutschland durften 2024 erstmals schon **16-Jährige** wählen. Der **Rat der EU** vertritt die Regierungen der Mitgliedstaaten. Die **Europäische Kommission** schlägt Gesetze vor und achtet darauf, dass sie eingehalten werden. Der **Europäische Gerichtshof** sorgt für einheitliche Auslegung des Rechts. Viele Regeln, die unseren Alltag betreffen – von Datenschutz bis Handy-Ladekabel –, werden heute in Brüssel und Straßburg gemacht.'
  ],
  einfach:[
    'Seit **1993** gibt es die **Europäische Union** (EU).',
    'Man kann in vielen Ländern **ohne Grenzkontrolle** reisen (**Schengen**).',
    'Seit **2002** zahlen wir mit dem **Euro**.',
    '**2004** kamen viele Länder aus **Osteuropa** dazu.',
    'Großbritannien ist **2020** ausgetreten (**Brexit**).',
    'Das **Europäische Parlament** wird von uns gewählt – in Deutschland schon ab **16**.'
  ],
  vertiefung:[
    {titel:'Schengen und die Grenze in Konstanz', text:[
      '**Konstanz** und das schweizerische **Kreuzlingen** sind praktisch eine zusammengewachsene Stadt. Seit die **Schweiz** – obwohl kein EU-Mitglied – 2008 dem Schengen-Raum beigetreten ist, gibt es an der Grenze normalerweise keine regelmäßigen Personenkontrollen mehr.',
      'In Krisen – etwa während der Corona-Pandemie 2020 – wurden die Grenzen aber zeitweise geschlossen. In Konstanz stand plötzlich ein Zaun zwischen Liebespaaren und Familien. Das zeigte: Offene Grenzen sind keine Selbstverständlichkeit.'
    ]}
  ],
  region:{titel:'Baden-Württemberg im Herzen Europas', text:'Baden-Württemberg grenzt an **Frankreich**, die **Schweiz** und über den Bodensee an **Österreich**. Täglich pendeln Zehntausende über die Grenzen zur Arbeit. Gleich hinter der Grenze in **Straßburg** tagt das **Europäische Parlament**. Es gibt grenzüberschreitende Zusammenarbeit wie die **Oberrheinkonferenz**, den **Eurodistrikt Straßburg-Ortenau** und die **Internationale Bodensee-Konferenz**. Viele Firmen aus dem Südwesten verkaufen den Großteil ihrer Waren in andere EU-Länder; Förderprogramme der EU unterstützen auch Projekte im ländlichen Raum, etwa im Landkreis Sigmaringen.'},
  wusstest:[
    'Die EU hat **24 Amtssprachen** – alle Gesetze werden in alle übersetzt.',
    'Mit dem Programm **Erasmus+** haben Millionen junger Menschen im Ausland gelernt, studiert oder eine Ausbildung gemacht – auch Schülerinnen und Schüler.',
    'Seit 2024 haben neue Handys in der EU einheitliche **USB-C**-Ladebuchsen – eine EU-Regel.'
  ],
  quelle:{
    titel:'Europawahl: Wahlbeteiligung in Deutschland',
    bild:'europaparlament',
    einleitung:'Wahlbeteiligung bei Europawahlen in Deutschland (gerundet): 1979: 66 % · 1994: 60 % · 2004: 43 % · 2009: 43 % · 2014: 48 % · 2019: 61 % · 2024: 65 %.',
    fragen:['Beschreibe die Entwicklung.', 'Warum gingen um 2004/2009 so wenige Menschen wählen? Stelle Vermutungen an.', 'Warum stieg die Beteiligung 2019 und 2024 wieder?', 'Warum ist es wichtig, auch bei der Europawahl zu wählen?'],
    hilfe:'Hoch 1979, Tiefpunkt 2004/2009, deutlicher Anstieg 2019 und 2024. Gründe für Tief: EU wirkte fern und kompliziert, „unwichtige“ Wahl. Anstieg: Klimabewegung, Brexit, Krisen, Bedeutung der EU deutlicher, 2024 Wählen ab 16. Wichtig: viele Gesetze kommen aus der EU (Klima, Handel, Datenschutz); das Parlament entscheidet mit.'
  },
  glossar:[
    ['Europäische Union','Zusammenschluss von 27 europäischen Staaten (seit 1993).'],
    ['Binnenmarkt','Gemeinsamer Markt ohne Grenzen für Waren, Dienstleistungen, Kapital und Personen.'],
    ['Schengen','Abkommen über den Verzicht auf Grenzkontrollen zwischen den Mitgliedstaaten.'],
    ['Euro','Gemeinsame Währung vieler EU-Staaten, als Bargeld seit 2002.'],
    ['Brexit','Austritt Großbritanniens aus der EU (2020).']
  ],
  merksatz:'Mit dem Vertrag von Maastricht entstand 1993 die Europäische Union mit Binnenmarkt und Unionsbürgerschaft. Das Schengener Abkommen schaffte Grenzkontrollen ab, seit 2002 ist der Euro Bargeld. 2004 traten zehn Länder vor allem aus Osteuropa bei. Die EU erlebte Krisen wie die Eurokrise und den Brexit (2020). Das Europäische Parlament wird direkt gewählt – in Deutschland seit 2024 schon ab 16 Jahren.',
  quiz:[
    {f:'Mit welchem Vertrag entstand die EU?', a:['Rom','Maastricht','Versailles','Lissabon'], r:1, e:''},
    {f:'Seit wann ist der Euro Bargeld?', a:['1993','1999','2002','2010'], r:2, e:''},
    {f:'Was regelt das Schengener Abkommen?', a:['die Währung','den Verzicht auf Grenzkontrollen','den Klimaschutz','die Landwirtschaft'], r:1, e:''},
    {f:'Welches Land trat 2020 aus der EU aus?', a:['Schweiz','Großbritannien','Norwegen','Polen'], r:1, e:''},
    {f:'Wo tagt das Europäische Parlament (Plenarsitzungen)?', a:['in Straßburg','in Stuttgart','in Bonn','in Genf'], r:0, e:''}
  ],
  sortieren:{items:[
    {t:'Vertrag von Maastricht', j:1992.1, jt:'1992'},
    {t:'Euro wird Bargeld', j:2002.0, jt:'2002'},
    {t:'Osterweiterung', j:2004.33, jt:'2004'},
    {t:'Schweiz tritt dem Schengen-Raum bei', j:2008.95, jt:'2008'},
    {t:'Austritt Großbritanniens', j:2020.08, jt:'2020'},
    {t:'Europawahl ab 16 in Deutschland', j:2024.43, jt:'2024'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'EU-Organe', anweisung:'Wer macht was?', paare:[['Europäisches Parlament','wird direkt von den Bürgern gewählt'],['Europäische Kommission','schlägt Gesetze vor'],['Rat der EU','Vertretung der Regierungen'],['Europäischer Gerichtshof','legt das EU-Recht aus'],['Europäische Zentralbank','sorgt für stabilen Euro']]},
    {typ:'kategorien', titel:'EU im Alltag', anweisung:'Freiheit oder Regel?', kategorien:['Freiheit für Bürger','gemeinsame Regel'], items:[['Reisen ohne Pass',0],['einheitliches Ladekabel',1],['Arbeiten in einem anderen EU-Land',0],['Datenschutz-Grundverordnung',1],['Studieren mit Erasmus',0],['Grenzwerte für Abgase',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die EU entstand mit dem Vertrag von {Maastricht}. Das Abkommen über offene Grenzen heißt {Schengen}. Seit 2002 zahlen wir mit dem {Euro}. Die EU hat {27} Mitgliedstaaten. 2020 trat {Großbritannien} aus. In Deutschland darf man bei der Europawahl ab {16} wählen.', extra:['Rom','Lissabon','Ecu','28','Schweden','18']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Schweiz ist Mitglied der EU.', false, 'Sie gehört aber zum Schengen-Raum.'],
      ['Das Europäische Parlament wird direkt gewählt.', true, ''],
      ['Alle EU-Staaten zahlen mit dem Euro.', false, 'Über 20, aber nicht alle (z. B. Polen, Schweden, Dänemark nicht).'],
      ['Im Programm Erasmus+ können auch Schüler ins Ausland.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Europakarte und färbe die EU-Staaten und die Euro-Staaten.'],
  blatt:[
    {typ:'plakat', stufe:1, titel:'Ein Tag mit der EU', auftrag:'Gestalte ein Plakat „Mein Tag mit der EU“: Wo begegnet dir die EU vom Aufstehen bis zum Schlafengehen?', kriterien:['mind. acht Beispiele','Erklärung','Bilder/Symbole']},
    {typ:'recherche', stufe:2, titel:'Grenzregion', auftrag:'Recherchiere eine grenzüberschreitende Zusammenarbeit (Konstanz–Kreuzlingen, Eurodistrikt Straßburg-Ortenau, Bodensee-Konferenz). Was wird gemeinsam gemacht?', fragen:['Welche Länder?','Welche Projekte (Verkehr, Schule, Arbeit)?','Welche Probleme gibt es?'], links:[{titel:'Eurodistrikt Straßburg-Ortenau', url:'https://www.eurodistrict.eu'}, {titel:'Internationale Bodensee-Konferenz', url:'https://www.bodenseekonferenz.org'}]},
    {typ:'schreiben', stufe:3, titel:'Mehr oder weniger Europa?', auftrag:'Schreibe eine Erörterung: „Sollte die EU mehr Entscheidungen treffen dürfen – oder weniger?“ Beziehe Beispiele wie Klima, Migration, Verteidigung ein.', kriterien:['Argumente für mehr und für weniger EU','konkrete Beispiele','eigene Position']}
  ],
  lehrer:'Regionalbezug Grenzlage BW (Konstanz, Straßburg, Oberrhein). Wahl ab 16 als Motivation. Erasmus+ für Schulen.',
  quellen:[
    {titel:'Europäische Union – offizielle Seite', url:'https://european-union.europa.eu'},
    {titel:'Europäisches Parlament: Wahlbeteiligung', url:'https://www.europarl.europa.eu'},
    {titel:'bpb: Europäische Union', url:'https://www.bpb.de'},
    {titel:'Staatsministerium BW: Europa', url:'https://stm.baden-wuerttemberg.de'},
    KLEX('Europäische Union')
  ]
};

GB.themen['gw-jugoslawien'] = {
  mira:'Nur wenige Flugstunden von uns entfernt tobt in den 1990er-Jahren ein Krieg mitten in Europa. Nachbarn, die jahrzehntelang zusammengelebt haben, werden zu Feinden. In Srebrenica werden im Juli 1995 etwa 8.000 muslimische Jungen und Männer ermordet – der schlimmste Massenmord in Europa seit 1945. Viele Geflüchtete fanden damals auch im Südwesten Schutz.',
  miraStimmung:'ernst',
  bilder:['sarajevo_belagerung','srebrenica_gedenken'],
  text:[
    '## Ein Vielvölkerstaat zerfällt',
    '**Jugoslawien** war ein Staat aus sechs Teilrepubliken (Slowenien, Kroatien, Bosnien und Herzegowina, Serbien, Montenegro, Nordmazedonien) mit vielen Völkern und Religionen: katholische Kroaten und Slowenen, orthodoxe Serben, muslimische Bosniaken und Albaner. Nach dem Tod des langjährigen Staatschefs **Tito** (1980) wuchsen Wirtschaftskrise und **Nationalismus**. Der serbische Politiker **Slobodan Milošević** schürte serbischen Nationalismus. 1991 erklärten **Slowenien** und **Kroatien** ihre Unabhängigkeit.',
    '## Krieg in Kroatien und Bosnien',
    'Die von Serben dominierte jugoslawische Armee griff an; in Kroatien begann ein Krieg. Noch schlimmer wurde es ab **1992** in **Bosnien und Herzegowina**, wo Bosniaken, Serben und Kroaten gemischt lebten. Serbische Truppen, aber auch andere Kriegsparteien vertrieben Menschen der jeweils anderen Volksgruppen (**„ethnische Säuberungen“**), es gab Lager, Massenvergewaltigungen und Morde. Die Hauptstadt **Sarajevo** wurde fast vier Jahre lang **belagert**; Scharfschützen schossen auf Menschen, die Wasser holten.',
    '## Srebrenica',
    'Die UNO hatte **Srebrenica** zur „**Schutzzone**“ erklärt, bewacht von niederländischen Blauhelmsoldaten. Im **Juli 1995** eroberten bosnisch-serbische Truppen unter General **Ratko Mladić** die Stadt. Die Blauhelme griffen nicht ein. Die serbischen Truppen trennten die Männer von den Frauen und ermordeten in wenigen Tagen etwa **8.000** bosniakische Jungen und Männer. Internationale Gerichte haben das Verbrechen als **Völkermord** eingestuft.',
    '## Frieden und Gerechtigkeit',
    'Erst Luftangriffe der **NATO** und Verhandlungen führten im **Dezember 1995** zum **Friedensabkommen von Dayton**. Insgesamt starben in Bosnien rund 100.000 Menschen, über zwei Millionen wurden vertrieben. **1999** führte die NATO Luftangriffe gegen Serbien, um die Vertreibung der Albaner im **Kosovo** zu beenden – mit Beteiligung der **Bundeswehr**, die damit zum ersten Mal seit 1945 an einem Kriegseinsatz teilnahm. Ein **Internationaler Strafgerichtshof** in Den Haag verurteilte Hauptverantwortliche wie Mladić und den bosnisch-serbischen Politiker Karadžić zu lebenslanger Haft.'
  ],
  einfach:[
    '**Jugoslawien** war ein Staat mit vielen Völkern und Religionen.',
    'Ab **1991** zerfiel das Land. Es gab **Krieg**.',
    'In **Bosnien** wurden Menschen wegen ihrer Herkunft **vertrieben** und **ermordet**.',
    'Im Juli **1995** wurden in **Srebrenica** etwa **8.000** muslimische Jungen und Männer ermordet. Das war **Völkermord**.',
    'Ende **1995** wurde Frieden geschlossen.',
    'Viele **Flüchtlinge** kamen nach Deutschland, auch nach Baden-Württemberg.'
  ],
  vertiefung:[
    {titel:'Darf Deutschland Krieg führen?', text:[
      'Nach 1945 galt in der Bundesrepublik: Von deutschem Boden soll nie wieder Krieg ausgehen. Die Bundeswehr war nur zur Verteidigung gedacht. 1994 entschied das **Bundesverfassungsgericht**: Auslandseinsätze sind erlaubt, wenn der **Bundestag** zustimmt (**Parlamentsarmee**).',
      '1999 beteiligte sich die Bundeswehr am Kosovo-Einsatz ohne Mandat des UN-Sicherheitsrats. Außenminister Joschka Fischer (Grüne) begründete das mit „Nie wieder Auschwitz“ – man dürfe einem Völkermord nicht zusehen. Andere hielten den Einsatz für völkerrechtswidrig. Die Debatte über militärische Verantwortung prägt Deutschland bis heute.'
    ]}
  ],
  region:{titel:'Geflüchtete im Südwesten', text:'In den 1990er-Jahren nahm Deutschland rund **350.000** Bürgerkriegsflüchtlinge aus Bosnien auf – mehr als jedes andere Land in Westeuropa. Viele kamen auch nach Baden-Württemberg, oft zu Verwandten, die schon als **Gastarbeiter** aus Jugoslawien hier lebten. Die meisten mussten nach dem Krieg zurückkehren; manche blieben. Heute leben in Baden-Württemberg viele Familien mit Wurzeln in Bosnien, Kroatien, Serbien und dem Kosovo.'},
  wusstest:[
    'Sarajevo war 1984 Gastgeber der **Olympischen Winterspiele** – acht Jahre später lag die Stadt unter Beschuss.',
    'Der **11. Juli** ist der Gedenktag für Srebrenica; die UNO hat ihn 2024 zum internationalen Gedenktag erklärt.',
    'In Potočari bei Srebrenica werden bis heute jedes Jahr neu identifizierte Opfer beigesetzt.'
  ],
  quelle:{
    titel:'Zahlen zum Krieg in Bosnien und Herzegowina (1992–1995)',
    bild:'srebrenica_gedenken',
    einleitung:'Tote: etwa 100.000 (nach dem Forschungsprojekt „Bosnian Book of the Dead“) · Vertriebene und Geflüchtete: über 2 Millionen – etwa die Hälfte der Bevölkerung · Srebrenica: rund 8.000 ermordete Jungen und Männer (Juli 1995) · Belagerung von Sarajevo: fast 1.425 Tage, über 11.000 Tote · In Deutschland aufgenommen: rund 350.000 Geflüchtete.',
    fragen:['Was sagen die Zahlen über das Ausmaß des Krieges?', 'Warum ist die Zahl der Vertriebenen so hoch?', 'Warum ist es wichtig, auch heute noch an Srebrenica zu erinnern?', 'Vergleiche: Welche Gemeinsamkeiten siehst du mit anderen Völkermorden, die du kennst?'],
    hilfe:'Riesiges Ausmaß in einem kleinen Land; die Hälfte der Bevölkerung verlor ihr Zuhause. Vertreibung war Kriegsziel („ethnische Säuberung“): Gebiete sollten „rein“ von anderen Volksgruppen werden. Erinnerung: Opfer würdigen, Leugnung entgegentreten, aus dem Versagen der internationalen Gemeinschaft lernen. Gemeinsamkeiten: Ausgrenzung wegen Herkunft/Religion, Propaganda, Entmenschlichung, organisierte Mordaktionen, Wegsehen.'
  },
  glossar:[
    ['ethnische Säuberung','Gewaltsame Vertreibung einer Volksgruppe aus einem Gebiet.'],
    ['Völkermord','Verbrechen mit der Absicht, eine Gruppe ganz oder teilweise zu vernichten.'],
    ['Blauhelme','Friedenstruppen der UNO.'],
    ['Dayton-Abkommen','Friedensvertrag für Bosnien und Herzegowina (1995).'],
    ['Internationaler Strafgerichtshof','Gericht für schwerste Verbrechen wie Völkermord und Kriegsverbrechen.']
  ],
  merksatz:'Nach dem Zerfall Jugoslawiens ab 1991 kam es zu Kriegen in Kroatien und Bosnien und Herzegowina. Nationalisten vertrieben und ermordeten Menschen anderer Volksgruppen („ethnische Säuberungen“). Im Juli 1995 ermordeten bosnisch-serbische Truppen in Srebrenica etwa 8.000 bosniakische Jungen und Männer – ein Völkermord. Das Dayton-Abkommen beendete 1995 den Krieg. Deutschland nahm rund 350.000 Geflüchtete auf; 1999 beteiligte sich die Bundeswehr am Kosovo-Einsatz.',
  quiz:[
    {f:'Was war Jugoslawien?', a:['ein Königreich in Skandinavien','ein Vielvölkerstaat auf dem Balkan','eine Insel','eine Stadt'], r:1, e:''},
    {f:'Was geschah im Juli 1995 in Srebrenica?', a:['ein Friedensfest','die Ermordung von etwa 8.000 Jungen und Männern','die Olympischen Spiele','eine Wahl'], r:1, e:''},
    {f:'Was bedeutet „ethnische Säuberung“?', a:['Putzaktion','gewaltsame Vertreibung einer Volksgruppe','Impfaktion','Wahl'], r:1, e:''},
    {f:'Welches Abkommen beendete den Bosnienkrieg?', a:['Maastricht','Dayton','Schengen','Potsdam'], r:1, e:''},
    {f:'Was war 1999 neu für die Bundeswehr?', a:['erster Kriegseinsatz seit 1945','Gründung','Abschaffung','Einsatz im Weltraum'], r:0, e:''}
  ],
  sortieren:{items:[
    {t:'Tod Titos', j:1980.35, jt:'1980'},
    {t:'Unabhängigkeit Sloweniens und Kroatiens', j:1991.5, jt:'1991'},
    {t:'Beginn der Belagerung Sarajevos', j:1992.3, jt:'1992'},
    {t:'Völkermord in Srebrenica', j:1995.53, jt:'Juli 1995'},
    {t:'Dayton-Abkommen', j:1995.95, jt:'Dez. 1995'},
    {t:'Kosovo-Einsatz der NATO', j:1999.25, jt:'1999'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Nachfolgestaaten', anweisung:'Ordne die Hauptstädte zu.', paare:[['Slowenien','Ljubljana'],['Kroatien','Zagreb'],['Bosnien und Herzegowina','Sarajevo'],['Serbien','Belgrad'],['Nordmazedonien','Skopje']]},
    {typ:'kategorien', titel:'Ursachen und Folgen', anweisung:'Ursache oder Folge des Krieges?', kategorien:['Ursache','Folge'], items:[['wachsender Nationalismus',0],['über zwei Millionen Vertriebene',1],['Wirtschaftskrise nach Titos Tod',0],['Strafgerichtshof in Den Haag',1],['Propaganda gegen andere Volksgruppen',0],['Flüchtlinge in Deutschland',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Nach dem Tod von {Tito} zerfiel Jugoslawien. Die Hauptstadt {Sarajevo} wurde fast vier Jahre belagert. In {Srebrenica} geschah 1995 ein Völkermord. Die UN-Soldaten nennt man {Blauhelme}. Der Krieg endete mit dem Abkommen von {Dayton}. Deutschland nahm rund {350.000} Geflüchtete auf.', extra:['Stalin','Belgrad','Zagreb','Grünhelme','Maastricht','35.000']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die UN-Soldaten verhinderten den Massenmord in Srebrenica.', false, 'Sie griffen nicht ein.'],
      ['Internationale Gerichte stuften Srebrenica als Völkermord ein.', true, ''],
      ['Mladić wurde zu lebenslanger Haft verurteilt.', true, ''],
      ['Die Bundeswehr darf ohne Zustimmung des Bundestags im Ausland kämpfen.', false, 'Der Bundestag muss zustimmen.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Karte der Nachfolgestaaten Jugoslawiens mit Hauptstädten.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Vom Vielvölkerstaat zu sieben Staaten', auftrag:'Zeichne zwei Karten: Jugoslawien 1990 und die Nachfolgestaaten heute (Slowenien, Kroatien, Bosnien und Herzegowina, Serbien, Montenegro, Nordmazedonien, Kosovo).', kriterien:['zwei Karten','Hauptstädte','Srebrenica und Sarajevo markiert']},
    {typ:'recherche', stufe:2, titel:'Familiengeschichten', auftrag:'Viele Familien in Baden-Württemberg stammen aus dem früheren Jugoslawien. Recherchiere (oder frage – nur wenn die Person das möchte!), wie Menschen die Kriegszeit erlebt und in Deutschland Schutz gefunden haben.', fragen:['Woher kam die Familie?','Wie war die Flucht?','Wie wurde sie aufgenommen?','Wie sieht die Verbindung zur alten Heimat heute aus?'], links:[{titel:'bpb: Jugoslawienkriege', url:'https://www.bpb.de'}, {titel:'Zeitzeugenportal', url:'https://www.zeitzeugen-portal.de'}]},
    {typ:'schreiben', stufe:3, titel:'Verantwortung zum Schutz', auftrag:'Die UNO hat nach Srebrenica und Ruanda die „Schutzverantwortung“ (Responsibility to Protect) beschlossen. Schreibe eine Erörterung: Darf oder muss die Welt militärisch eingreifen, um einen Völkermord zu verhindern?', kriterien:['Beispiele Srebrenica und Kosovo','Argumente dafür und dagegen','Rolle der UNO','eigene Position']}
  ],
  lehrer:'Sensibel: viele Schülerfamilien mit Bezug zum Westbalkan; keine Schuldzuweisung an Volksgruppen. Erinnerung an Srebrenica (11. Juli).',
  quellen:[
    {titel:'Marie-Janine Calic: Geschichte Jugoslawiens im 20. Jahrhundert. München: C. H. Beck'},
    {titel:'Srebrenica-Potočari Memorial and Cemetery', url:'https://srebrenicamemorial.org', info:'englisch'},
    {titel:'bpb: Kriege im ehemaligen Jugoslawien', url:'https://www.bpb.de'},
    PW('Jugoslawien'),
    KLEX('Bosnienkrieg')
  ]
};
})();
