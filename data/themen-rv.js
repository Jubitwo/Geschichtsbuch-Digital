/* Epoche 6: 19. Jahrhundert – Teil 1 (Französische Revolution, Napoleon, Baden und Württemberg) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['rv-frankreich'] = {
  mira:'Paris, 14. Juli 1789: Eine wütende Menge stürmt ein altes Gefängnis, die Bastille. Wenige Wochen später erklärt eine Versammlung: Alle Menschen sind frei und gleich an Rechten geboren. Aber die Revolution frisst bald ihre eigenen Kinder. Freiheit, Gleichheit, Brüderlichkeit – und die Guillotine.',
  miraStimmung:'staunt',
  bilder:['bastille','menschenrechte_1789'],
  text:[
    '## Ein Land in der Krise',
    'Frankreich war um 1789 eine **Ständegesellschaft**. Der **1. Stand** (Geistliche) und der **2. Stand** (Adel) machten zusammen nur etwa 2 % der Bevölkerung aus, besaßen aber viel Land und zahlten kaum Steuern. Der **3. Stand** – Bauern, Handwerker, Arbeiter und reiche Bürger – trug fast alle Lasten. Gleichzeitig war der Staat **pleite**: Kriege (auch die Hilfe für die Amerikaner) und das teure Hofleben hatten riesige Schulden hinterlassen. 1788 kam eine **Missernte** dazu; der Brotpreis stieg so stark, dass viele Familien hungerten.',
    '## Vom Ständeparlament zur Nationalversammlung',
    'König **Ludwig XVI.** berief deshalb im Mai 1789 die **Generalstände** ein – zum ersten Mal seit 175 Jahren. Abgestimmt werden sollte nach Ständen: jeder Stand eine Stimme. Damit hätten Adel und Klerus den 3. Stand immer überstimmt. Die Vertreter des 3. Standes erklärten sich am **17. Juni 1789** zur **Nationalversammlung**, die das ganze Volk vertritt. Im **Ballhausschwur** gelobten sie, nicht auseinanderzugehen, bis Frankreich eine **Verfassung** hat.',
    '## Der Sturm auf die Bastille',
    'Als der König Truppen um Paris zusammenzog, fürchteten die Pariser einen Angriff. Am **14. Juli 1789** stürmten sie die **Bastille**, ein Gefängnis und Waffenlager, das als Zeichen der königlichen Willkür galt. Der 14. Juli ist bis heute der französische Nationalfeiertag. Auf dem Land griffen Bauern Schlösser an und verbrannten die Urkunden über ihre Abgaben. In der Nacht zum **5. August** schaffte die Nationalversammlung die **Vorrechte des Adels** und die Leibeigenschaft ab.',
    '## Die Menschen- und Bürgerrechte',
    'Am **26. August 1789** verkündete die Nationalversammlung die **Erklärung der Menschen- und Bürgerrechte**. Darin steht: „Die Menschen sind und bleiben von Geburt an frei und gleich an Rechten.“ Dazu gehören Freiheit, Eigentum, Sicherheit, Meinungs- und Religionsfreiheit, Gleichheit vor dem Gesetz und die **Volkssouveränität**. 1791 wurde Frankreich eine **konstitutionelle Monarchie**: Der König blieb, aber eine Verfassung begrenzte seine Macht und ein gewähltes Parlament machte die Gesetze. Wählen durften allerdings nur Männer mit Vermögen.',
    '## Republik und Schreckensherrschaft',
    'Der König versuchte 1791 zu fliehen und wurde gefasst. Österreich und Preußen drohten, die Revolution niederzuschlagen; 1792 begann ein Krieg. Im September 1792 wurde Frankreich **Republik**, im **Januar 1793** wurde **Ludwig XVI.** mit der **Guillotine** hingerichtet. Die radikalen **Jakobiner** unter **Maximilien Robespierre** übernahmen die Macht. Sie sahen überall Feinde der Revolution. In der **Schreckensherrschaft** („Terreur“, 1793/94) wurden etwa 17.000 Menschen nach Prozessen hingerichtet, viele weitere starben ohne Prozess. 1794 wurde Robespierre selbst gestürzt und hingerichtet.',
    'Danach regierte ein **Direktorium** aus fünf Männern. Es war schwach und zerstritten. **1799** übernahm ein junger, erfolgreicher General die Macht: **Napoleon Bonaparte**.'
  ],
  einfach:[
    'In Frankreich gab es **drei Stände**. Adel und Kirche zahlten kaum Steuern. Bauern und Bürger zahlten fast alles.',
    'Der Staat hatte **Schulden**, und das **Brot** war sehr teuer.',
    '**1789** erklärten sich die Vertreter des 3. Standes zur **Nationalversammlung**.',
    'Am **14. Juli 1789** stürmten Pariser die **Bastille**.',
    'Im August 1789 wurden die **Menschenrechte** verkündet: Alle Menschen sind frei und gleich.',
    '**1792** wurde Frankreich **Republik**. Der König wurde **hingerichtet**.',
    'Die **Jakobiner** ließen viele tausend Menschen töten (**Schreckensherrschaft**).',
    '**1799** übernahm **Napoleon** die Macht.'
  ],
  vertiefung:[
    {titel:'Frauen in der Revolution', text:[
      'Im **Oktober 1789** zogen Tausende Pariser Frauen nach **Versailles**, weil das Brot fehlte, und zwangen den König, nach Paris zu ziehen. Frauen gründeten eigene politische Clubs.',
      '**Olympe de Gouges** forderte 1791 in ihrer „Erklärung der Rechte der Frau und Bürgerin“ gleiche Rechte. Doch 1793 verboten die Jakobiner die Frauenclubs; Olympe de Gouges wurde hingerichtet. Das Wahlrecht bekamen Frauen in Frankreich erst **1944**.'
    ]}
  ],
  region:{titel:'Die Revolution am Oberrhein', text:'Die Revolution war ganz nah: **Straßburg** liegt direkt gegenüber von Kehl. Viele Menschen in Baden verfolgten die Ereignisse genau, manche begeisterten sich dafür. Die **Marseillaise**, die heutige französische Nationalhymne, wurde **1792 in Straßburg** komponiert. Gleichzeitig flohen viele französische Adlige über den Rhein nach Deutschland. Ab 1792 zogen Revolutionsheere immer wieder durch den Südwesten.'},
  wusstest:[
    'Als die Bastille gestürmt wurde, saßen dort nur noch **sieben** Gefangene.',
    'Die Revolution führte das **metrische System** ein: Meter und Kilogramm gelten heute fast weltweit.',
    'Die Revolutionäre schufen einen eigenen **Kalender**: Das Jahr begann im September, die Monate hießen z. B. „Nebelmonat“ oder „Erntemonat“.'
  ],
  quelle:{
    titel:'Die Erklärung der Menschen- und Bürgerrechte',
    bild:'menschenrechte_1789',
    text:'Art. 1: Die Menschen sind und bleiben von Geburt an frei und gleich an Rechten. Soziale Unterschiede dürfen nur im allgemeinen Nutzen begründet sein. … Art. 3: Der Ursprung jeder Souveränität liegt ihrem Wesen nach beim Volke. … Art. 6: Das Gesetz ist der Ausdruck des allgemeinen Willens. … Es muss für alle gleich sein. … Art. 11: Die freie Mitteilung der Gedanken und Meinungen ist eines der kostbarsten Menschenrechte.',
    herkunft:'Erklärung der Menschen- und Bürgerrechte, Paris, 26. August 1789 (gemeinfrei); Auswahl, übersetzt für diese Lernseite.',
    fragen:['Welche Rechte nennt der Text?', 'Gegen welche Ordnung richtet sich Artikel 1?', 'Welche Ideen der Aufklärung findest du wieder (Tipp: Rousseau, Locke, Voltaire)?', 'Finde die entsprechenden Artikel im Grundgesetz (Art. 2, 3, 5, 20).'],
    hilfe:'Freiheit und Gleichheit, Volkssouveränität, Gleichheit vor dem Gesetz, Meinungsfreiheit. Art. 1 richtet sich gegen die Ständegesellschaft (Vorrechte durch Geburt). Rousseau: Volkssouveränität, allgemeiner Wille; Locke: natürliche Rechte; Voltaire: Meinungsfreiheit. Grundgesetz: Art. 2 (Freiheit), Art. 3 (Gleichheit), Art. 5 (Meinungsfreiheit), Art. 20 (Staatsgewalt geht vom Volk aus).'
  },
  glossar:[
    ['Ständegesellschaft','Gesellschaftsordnung, in der die Geburt über Rechte und Pflichten bestimmt.'],
    ['Nationalversammlung','Gewählte Versammlung, die das ganze Volk vertritt.'],
    ['konstitutionelle Monarchie','Königsherrschaft, die durch eine Verfassung begrenzt ist.'],
    ['Republik','Staat ohne König; die Macht liegt beim Volk und gewählten Vertretern.'],
    ['Jakobiner','Radikale Revolutionäre um Robespierre.']
  ],
  merksatz:'Staatsschulden, Hunger und die Ungerechtigkeit der Ständegesellschaft führten 1789 zur Französischen Revolution. Der 3. Stand erklärte sich zur Nationalversammlung, am 14. Juli 1789 wurde die Bastille gestürmt, im August wurden die Menschen- und Bürgerrechte verkündet. 1792 wurde Frankreich Republik, 1793 der König hingerichtet. Unter den Jakobinern kam es zur Schreckensherrschaft. 1799 übernahm Napoleon die Macht.',
  quiz:[
    {f:'Wer zahlte im alten Frankreich fast alle Steuern?', a:['der Adel','die Geistlichen','der 3. Stand','der König'], r:2, e:''},
    {f:'Was geschah am 14. Juli 1789?', a:['Hinrichtung des Königs','Sturm auf die Bastille','Napoleon wird Kaiser','Ballhausschwur'], r:1, e:''},
    {f:'Was steht in Artikel 1 der Menschenrechtserklärung?', a:['Der König ist von Gott eingesetzt.','Die Menschen sind frei und gleich an Rechten.','Nur Adlige dürfen wählen.','Die Kirche bestimmt.'], r:1, e:''},
    {f:'Wer führte die Schreckensherrschaft an?', a:['Napoleon','Robespierre','Ludwig XVI.','Olympe de Gouges'], r:1, e:''},
    {f:'Wo wurde die Marseillaise komponiert?', a:['in Marseille','in Paris','in Straßburg','in Karlsruhe'], r:2, e:''}
  ],
  sortieren:{items:[
    {t:'Eröffnung der Generalstände', j:1789.3, jt:'Mai 1789'},
    {t:'Sturm auf die Bastille', j:1789.5, jt:'14. Juli 1789'},
    {t:'Erklärung der Menschen- und Bürgerrechte', j:1789.6, jt:'26. Aug. 1789'},
    {t:'Frankreich wird Republik', j:1792, jt:'1792'},
    {t:'Hinrichtung Ludwigs XVI.', j:1793, jt:'1793'},
    {t:'Napoleon übernimmt die Macht', j:1799, jt:'1799'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Die drei Stände', anweisung:'Zu welchem Stand gehörten diese Menschen?', kategorien:['1. Stand','2. Stand','3. Stand'], items:[['Bischof',0],['Graf mit Schloss',1],['Bäuerin',2],['Abt eines Klosters',0],['reicher Kaufmann',2],['Herzog am Hof in Versailles',1],['Bäcker in Paris',2]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'1789 erklärte sich der 3. Stand zur {Nationalversammlung}. Am 14. Juli stürmten Pariser die {Bastille}. Im August wurden die {Menschenrechte} verkündet. 1792 wurde Frankreich eine {Republik}. Der König starb unter der {Guillotine}. Anführer der Jakobiner war {Robespierre}.', extra:['Generalstände','Wartburg','Monarchie','Napoleon']},
    {typ:'zuordnen', anweisung:'Was bedeutet das Motto der Revolution?', paare:[['Freiheit (liberté)','Jeder darf denken, glauben und sagen, was er will.'],['Gleichheit (égalité)','Keine Vorrechte durch Geburt; gleiches Recht für alle.'],['Brüderlichkeit (fraternité)','Die Bürger stehen füreinander ein.']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['1791 durften in Frankreich alle Erwachsenen wählen.', false, 'Nur Männer mit Vermögen.'],
      ['In der Schreckensherrschaft wurden Tausende Menschen hingerichtet.', true, ''],
      ['Frauen erhielten durch die Revolution das Wahlrecht.', false, 'Erst 1944.'],
      ['Die Revolution führte Meter und Kilogramm ein.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne die Ständepyramide vor 1789 und beschrifte sie mit Anteilen und Lasten.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Karikatur der Ständegesellschaft', auftrag:'Bekannt ist eine Karikatur von 1789: Ein alter Bauer trägt einen Geistlichen und einen Adligen auf dem Rücken. Zeichne eine eigene Karikatur, die die Ungerechtigkeit zeigt, und erkläre sie.', kriterien:['drei Stände erkennbar','Ungerechtigkeit deutlich','Erklärung in zwei bis drei Sätzen']},
    {typ:'schreiben', stufe:2, titel:'Brief aus Paris 1789', auftrag:'Du bist Handwerker/in in Paris und schreibst im Juli 1789 einen Brief an Verwandte in Straßburg: Was ist passiert? Was hoffst du? Wovor hast du Angst?', kriterien:['Ereignisse richtig (Generalstände, Nationalversammlung, Bastille)','Gründe für die Unzufriedenheit','Hoffnungen und Ängste','Briefform']},
    {typ:'recherche', stufe:3, titel:'Revolution – Fortschritt oder Terror?', auftrag:'Recherchiere Errungenschaften und Schattenseiten der Revolution. Bereite ein Pro-und-Contra für eine Diskussion vor: „War die Französische Revolution ein Fortschritt?“', fragen:['Welche Rechte und Neuerungen blieben?','Wie viele Opfer forderte der Terror?','Wer profitierte, wer nicht (Frauen, Arme, Kolonien)?','Dein begründetes Urteil'], links:[PW('Französische Revolution'), {titel:'bpb: Französische Revolution', url:'https://www.bpb.de'}, KLEX('Französische Revolution')]}
  ],
  lehrer:'Kernthema mit Grundgesetz-Bezug. Ambivalenz (Menschenrechte vs. Terreur) diskutieren. Regionalbezug Straßburg/Marseillaise.',
  quellen:[
    {titel:'Déclaration des droits de l’homme et du citoyen (1789), Conseil constitutionnel', url:'https://www.conseil-constitutionnel.fr', info:'französisch'},
    {titel:'Axel Kuhn: Die Französische Revolution. Ditzingen: Reclam'},
    PW('Französische Revolution'),
    KLEX('Französische Revolution')
  ]
};

GB.themen['rv-napoleon'] = {
  mira:'Ein Offizier aus Korsika wird mit 35 Jahren Kaiser der Franzosen, erobert halb Europa – und stirbt einsam auf einer Insel im Südatlantik. Napoleon war Kriegsherr und Modernisierer zugleich. Ohne ihn gäbe es Baden-Württemberg in seiner heutigen Form wohl nicht.',
  bilder:['napoleon_alpen','code_civil'],
  text:[
    '## Vom General zum Kaiser',
    '**Napoleon Bonaparte** wurde 1769 auf **Korsika** geboren. In den Revolutionskriegen stieg er schnell zum General auf und wurde durch Siege in Italien berühmt. **1799** stürzte er das Direktorium und wurde **Erster Konsul** – eigentlich ein Alleinherrscher. Er versprach den Franzosen **Ordnung** nach den Jahren des Chaos. **1804** krönte er sich in der Kathedrale Notre-Dame in Paris selbst zum **Kaiser der Franzosen**. Der Papst war anwesend, aber Napoleon setzte sich die Krone selbst auf.',
    '## Der Code civil',
    'Napoleon bewahrte wichtige Ergebnisse der Revolution. **1804** trat ein neues Gesetzbuch in Kraft, der **Code civil** (später „Code Napoléon“). Darin standen: **Gleichheit vor dem Gesetz**, Schutz des **Eigentums**, Freiheit des Berufs, Trennung von Kirche und Staat bei der Ehe (**Zivilehe**). Allerdings: Frauen waren ihren Ehemännern untergeordnet. Der Code civil galt später in vielen Ländern Europas, im **Rheinland** und in **Baden** (als „Badisches Landrecht“) bis 1900.',
    '## Krieg und Eroberung',
    'Napoleon führte fast ununterbrochen **Krieg**. In der „Dreikaiserschlacht“ bei **Austerlitz** (1805) besiegte er Österreich und Russland, 1806 Preußen. Er setzte Verwandte als Könige in Spanien, Holland und Westfalen ein. Um **Großbritannien** zu schwächen, verbot er allen Ländern in Europa den Handel mit den Briten (**Kontinentalsperre**). In den eroberten Ländern mussten die Menschen Steuern zahlen und Soldaten stellen. Das führte zu Widerstand – etwa in **Spanien** und **Tirol**.',
    '## Das Ende des alten Reiches',
    'In Deutschland ordnete Napoleon die Landkarte völlig neu. Hunderte kleine Herrschaften, Reichsstädte und geistliche Gebiete verschwanden; größere Staaten wie **Baden**, **Württemberg** und **Bayern** bekamen ihr Land (mehr dazu im nächsten Thema). 1806 schlossen sich 16 süd- und westdeutsche Fürsten zum **Rheinbund** unter Napoleons Schutz zusammen. Daraufhin legte Kaiser Franz II. die Kaiserkrone nieder: Das **Heilige Römische Reich**, das fast 850 Jahre bestanden hatte, war am **6. August 1806** zu Ende.',
    '## Russland und Waterloo',
    '**1812** zog Napoleon mit rund **600.000** Soldaten gegen Russland. Die Russen wichen zurück und zerstörten alles, was den Franzosen nützen konnte. Napoleon erreichte **Moskau**, doch die Stadt brannte. Im eisigen Winter musste er umkehren; nur ein Bruchteil seines Heeres kam zurück – darunter auch nur wenige der rund **15.000 Württemberger**, die mitgezogen waren. In der **Völkerschlacht bei Leipzig** 1813 besiegten Preußen, Österreich, Russland und Schweden Napoleon. Er wurde auf die Insel **Elba** verbannt, kehrte 1815 noch einmal zurück und verlor endgültig bei **Waterloo** (Belgien). Er starb 1821 auf der Insel **St. Helena** im Südatlantik.'
  ],
  einfach:[
    '**Napoleon** war ein General aus Korsika.',
    '**1799** übernahm er die Macht. **1804** krönte er sich zum **Kaiser**.',
    'Er schuf ein neues Gesetzbuch, den **Code civil**: Alle Männer sind vor dem Gesetz gleich.',
    'Er eroberte große Teile Europas.',
    'In Deutschland verschwanden viele kleine Länder. **1806** endete das **Heilige Römische Reich**.',
    '**1812** verlor er in **Russland** fast sein ganzes Heer.',
    '**1813** wurde er bei **Leipzig** besiegt, **1815** endgültig bei **Waterloo**.'
  ],
  vertiefung:[
    {titel:'Held oder Tyrann?', text:[
      'Für viele Franzosen ist Napoleon bis heute ein **Nationalheld**: Er schuf moderne Gesetze, Schulen (Lycées), eine geordnete Verwaltung und machte Frankreich zur stärksten Macht Europas.',
      'Andere sehen ihn als **Diktator**: Er unterdrückte die Pressefreiheit, ließ Gegner verfolgen, führte das **1802** die in den Kolonien abgeschaffte **Sklaverei** wieder ein, und seine Kriege kosteten mehrere Millionen Menschen das Leben. Eine einfache Antwort gibt es nicht – genau deshalb lohnt sich die Diskussion.'
    ]}
  ],
  region:{titel:'Württemberger in Russland', text:'Als Rheinbund-Staat musste Württemberg Napoleon Soldaten stellen. Im Russlandfeldzug 1812 kämpften rund 15.000 Württemberger; nur wenige Hundert kehrten zurück. Auch Baden schickte Tausende Soldaten, die an der Beresina große Verluste erlitten. In vielen Dörfern erinnern Gedenktafeln an die Toten. Der württembergische Offizier und Maler **Christian Wilhelm von Faber du Faur** hielt den Feldzug in Zeichnungen fest, die heute wichtige Bildquellen sind.'},
  wusstest:[
    'Napoleon war **nicht** besonders klein: Mit etwa 1,69 m war er für seine Zeit durchschnittlich groß. Der Mythos entstand durch britische Karikaturen.',
    'Viele **Hausnummern** und die Einteilung in **Departements** gehen auf die Zeit Napoleons zurück.',
    'Das Wort „**Waterloo**“ steht im Englischen bis heute für eine endgültige Niederlage.'
  ],
  quelle:{
    titel:'Ein Herrscherbild: „Bonaparte überquert die Alpen“',
    bild:'napoleon_alpen',
    einleitung:'Der Maler **Jacques-Louis David** malte Napoleon 1801 im Auftrag des Herrschers. Es zeigt die Alpenüberquerung über den Großen Sankt Bernhard im Jahr 1800. Tatsächlich ritt Napoleon damals auf einem **Maultier**, bei gutem Wetter.',
    fragen:['Beschreibe Pferd, Reiter, Hintergrund und Wetter.', 'Welche Namen sind unten auf den Felsen eingeritzt? (Hannibal, Karl der Große) Warum wohl?', 'Wie soll Napoleon wirken?', 'Vergleiche Bild und Wirklichkeit: Warum ließ Napoleon sich so darstellen?'],
    hilfe:'Sich aufbäumendes Pferd, wehender Mantel, Napoleon ruhig, zeigt nach oben; Sturm, Wolken, Felsen; Soldaten klein im Hintergrund. Namen Hannibal und Karl der Große (Karolus Magnus): Napoleon stellt sich in eine Reihe mit großen Eroberern. Wirkung: mutig, entschlossen, Held, Herrscher über Natur und Schicksal. Propaganda: Das Bild sollte seine Macht rechtfertigen und Bewunderung wecken – die Wirklichkeit (Maultier, gutes Wetter) passte nicht ins Heldenbild.'
  },
  glossar:[
    ['Code civil','Französisches Gesetzbuch von 1804 mit Gleichheit vor dem Gesetz und Schutz des Eigentums.'],
    ['Rheinbund','Bündnis deutscher Fürsten unter Napoleons Schutz (1806).'],
    ['Kontinentalsperre','Handelsverbot mit Großbritannien für ganz Europa.'],
    ['Völkerschlacht','Schlacht bei Leipzig 1813, in der Napoleon besiegt wurde.'],
    ['Propaganda','Gezielte Beeinflussung von Menschen, um eine Meinung durchzusetzen.']
  ],
  merksatz:'Napoleon Bonaparte übernahm 1799 die Macht in Frankreich und krönte sich 1804 zum Kaiser. Mit dem Code civil sicherte er Ergebnisse der Revolution wie die Gleichheit vor dem Gesetz. Er eroberte große Teile Europas und ordnete Deutschland neu; 1806 endete das Heilige Römische Reich. Nach dem gescheiterten Russlandfeldzug 1812 wurde er 1813 bei Leipzig und 1815 bei Waterloo besiegt.',
  quiz:[
    {f:'Wann krönte sich Napoleon zum Kaiser?', a:['1789','1799','1804','1815'], r:2, e:''},
    {f:'Was war der Code civil?', a:['eine Armee','ein Gesetzbuch','ein Bündnis','eine Steuer'], r:1, e:''},
    {f:'Was geschah 1806 mit dem Heiligen Römischen Reich?', a:['Es wurde größer.','Es endete.','Napoleon wurde sein Kaiser.','Nichts.'], r:1, e:''},
    {f:'Wo wurde Napoleon 1815 endgültig besiegt?', a:['Leipzig','Moskau','Waterloo','Austerlitz'], r:2, e:''},
    {f:'Was stimmt am Gemälde von David nicht mit der Wirklichkeit überein?', a:['Napoleon ritt auf einem Maultier bei gutem Wetter.','Napoleon war nie in den Alpen.','Das Bild ist ein Foto.','Es zeigt Hannibal.'], r:0, e:''}
  ],
  sortieren:{items:[
    {t:'Napoleon wird Erster Konsul', j:1799, jt:'1799'},
    {t:'Kaiserkrönung und Code civil', j:1804, jt:'1804'},
    {t:'Ende des Heiligen Römischen Reiches', j:1806, jt:'1806'},
    {t:'Russlandfeldzug', j:1812, jt:'1812'},
    {t:'Völkerschlacht bei Leipzig', j:1813, jt:'1813'},
    {t:'Schlacht bei Waterloo', j:1815, jt:'1815'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Modernisierer oder Kriegsherr?', anweisung:'Ordne zu.', kategorien:['Modernisierung','Krieg und Unterdrückung'], items:[['Code civil',0],['Russlandfeldzug mit 600.000 Soldaten',1],['Gleichheit vor dem Gesetz',0],['Zensur der Presse',1],['neue Schulen (Lycées)',0],['Wiedereinführung der Sklaverei in den Kolonien',1],['geordnete Verwaltung',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Napoleon stammte von der Insel {Korsika}. 1804 trat der {Code} civil in Kraft. 1806 gründeten Fürsten den {Rheinbund}. 1812 zog er nach {Russland}. 1813 verlor er die Völkerschlacht bei {Leipzig}. Er starb auf {St. Helena}.', extra:['Sizilien','Hansebund','Spanien','Elba']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Austerlitz','Sieg über Österreich und Russland 1805'],['Moskau','brennende Stadt 1812'],['Leipzig','Völkerschlacht 1813'],['Elba','erste Verbannung'],['Waterloo','endgültige Niederlage 1815']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Napoleon war ungewöhnlich klein.', false, 'Er war etwa durchschnittlich groß.'],
      ['Der Code civil galt in Baden noch bis 1900.', true, 'Als Badisches Landrecht.'],
      ['Württemberg kämpfte im Russlandfeldzug auf Napoleons Seite.', true, ''],
      ['Davids Gemälde zeigt die Alpenüberquerung genau so, wie sie war.', false, 'Es ist idealisiert (Propaganda).']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Lege eine Tabelle an: Napoleons Leistungen – Napoleons Schattenseiten.'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Napoleon Bonaparte', auftrag:'Erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Napoleon', felder:['Lebensdaten und Herkunft','Aufstieg','Kaiser seit','Wichtigste Reformen','Wichtigste Kriege','Ende','Mein Urteil']},
    {typ:'textarbeit', stufe:2, titel:'Herrscherbilder vergleichen', auftrag:'Vergleiche Davids Napoleon-Gemälde mit dem Porträt Ludwigs XIV. von Rigaud (Thema Absolutismus). Lege eine Tabelle an: Haltung, Kleidung, Symbole, Hintergrund, gewünschte Wirkung. Was ist neu bei Napoleon?', schritte:['Beide Bilder genau beschreiben.','Tabelle anlegen.','Unterschiede herausarbeiten (z. B. Bewegung statt Thron, Feldherr statt Gottesgnadentum).','Fazit schreiben.']},
    {typ:'recherche', stufe:3, titel:'Napoleon und meine Region', auftrag:'Recherchiere, was sich in deinem Ort oder Landkreis durch Napoleon änderte: Wer herrschte vor 1803, wer danach? Gibt es Denkmäler für die Soldaten von 1812?', fragen:['Herrschaft vor 1803','Herrschaft nach 1806','Gedenkorte für den Russlandfeldzug','Spuren des Code civil'], links:[{titel:'LEO-BW', url:'https://www.leo-bw.de'}, {titel:'Haus der Geschichte BW', url:'https://www.hdgbw.de'}]}
  ],
  lehrer:'Bildanalyse David als Propagandabild (Methodik Herrscherbild, Vergleich mit Rigaud). Übergang zur Neuordnung des Südwestens (rv-bw).',
  quellen:[
    {titel:'Volker Ullrich: Napoleon. Reinbek: Rowohlt (Monographie)'},
    {titel:'Château de Malmaison / Musée de l’Armée', url:'https://www.musee-armee.fr', info:'französisch'},
    PW('Napoleon'),
    KLEX('Napoleon Bonaparte')
  ]
};

GB.themen['rv-bw'] = {
  mira:'Schau mal auf eine Karte von 1790: Im Südwesten gab es über 600 Herrschaften – Klöster, Reichsstädte, Ritter, Grafen, Österreich. Nur 16 Jahre später gab es im Wesentlichen zwei Staaten: <b>Baden</b> und <b>Württemberg</b> – und dazu die beiden Fürstentümer <b>Hohenzollern</b>. Das war eine der größten Umwälzungen unserer Landesgeschichte.',
  bilder:['karte_suedwesten_1875'],
  text:[
    '## Ein Flickenteppich',
    'Um 1790 war der Südwesten Deutschlands ein **Flickenteppich**. Neben dem **Herzogtum Württemberg** und der **Markgrafschaft Baden** gab es zahlreiche **Reichsstädte** (z. B. Ulm, Esslingen, Reutlingen, Biberach, Ravensburg), mächtige **Klöster** wie Weingarten, Salem oder Ochsenhausen, Gebiete **Österreichs** (Vorderösterreich mit Freiburg, Teile Oberschwabens), die Fürsten von **Fürstenberg** in Donaueschingen, die **Hohenzollern** in Sigmaringen und Hechingen sowie viele **Reichsritter** mit nur einem Dorf.',
    '## Gewinner Napoleons',
    'Frankreich hatte im Krieg das linke Rheinufer erobert. Die deutschen Fürsten, die dort Land verloren, sollten **entschädigt** werden – mit Land rechts des Rheins. **1803** beschloss der **Reichsdeputationshauptschluss**: Fast alle geistlichen Gebiete wurden aufgelöst (**Säkularisation**), fast alle Reichsstädte verloren ihre Unabhängigkeit (**Mediatisierung**). Ihr Land ging an größere Staaten. Baden und Württemberg verbündeten sich mit Napoleon – und profitierten enorm.',
    '## Ein König und ein Großherzog',
    'Zum Dank für ihre Unterstützung erhob Napoleon die Herrscher: **Württemberg** wurde am **1. Januar 1806** ein **Königreich**, Herzog Friedrich wurde **König Friedrich I.** **Baden** wurde 1806 **Großherzogtum** unter Großherzog **Karl Friedrich**. Beide Staaten wuchsen gewaltig: Baden vervierfachte sein Gebiet etwa, Württemberg verdoppelte es fast. Die Fürstentümer **Hohenzollern-Sigmaringen** und **Hohenzollern-Hechingen** blieben – auch dank guter Beziehungen zu Napoleon – selbstständig.',
    '## Ein Staat aus vielen Teilen',
    'Die neuen Staaten mussten zusammenwachsen. Menschen, die früher einem Abt, einer Reichsstadt oder Österreich unterstanden hatten, waren plötzlich badisch oder württembergisch. Katholische Oberschwaben kamen zum evangelischen Württemberg. Die Könige und Großherzöge schufen eine einheitliche **Verwaltung**, einheitliche **Gesetze**, **Maße** und Gewichte. Klöster wurden aufgelöst, ihre Schätze verkauft, ihre Gebäude oft zu Schlössern, Kasernen oder Schulen.',
    'Baden erhielt **1818** eine der modernsten **Verfassungen** Deutschlands mit einem gewählten Landtag, Württemberg **1819**. Aus Baden, Württemberg und Hohenzollern entstand erst **1952** das heutige Bundesland **Baden-Württemberg**.'
  ],
  einfach:[
    'Um 1790 gab es im Südwesten **viele kleine Herrschaften**: Klöster, Reichsstädte, Ritter, Grafen.',
    '**1803**: Viele Klöster und Reichsstädte verloren ihr Land.',
    'Napoleon belohnte seine Verbündeten.',
    '**1806**: **Württemberg** wurde **Königreich**, **Baden** wurde **Großherzogtum**.',
    'Beide Länder wurden **viel größer**.',
    '**Hohenzollern** in Sigmaringen und Hechingen blieb selbstständig.',
    'Erst **1952** entstand das Bundesland **Baden-Württemberg**.'
  ],
  vertiefung:[
    {titel:'Der „dicke Friedrich“', text:[
      'König **Friedrich I.** von Württemberg war über zwei Meter groß und sehr beleibt; man nannte ihn den „dicken Friedrich“. In seinem Speisetisch soll eine Aussparung für seinen Bauch gewesen sein.',
      'Er regierte sehr **autoritär**: Er schaffte die alten Rechte der Landstände ab, ließ Wild in großer Zahl halten, das die Felder der Bauern zerstörte, und stellte junge Männer für Napoleons Kriege. Für Württemberg war er aber auch ein wichtiger Staatsgründer.'
    ]}
  ],
  region:{titel:'Was wurde aus deinem Ort?', text:'Die Reichsstädte **Biberach**, **Ravensburg** und **Ulm** kamen erst zu Baden bzw. Bayern und schließlich zu **Württemberg** (Biberach 1806, Ravensburg und Ulm 1810). **Weingarten** und **Ochsenhausen**: Klöster aufgelöst, an Württemberg bzw. andere Herren. **Salem**: an Baden. **Freiburg** und der Breisgau: von Österreich an Baden. Das Gebiet um **Sigmaringen**: Fürstentum Hohenzollern-Sigmaringen (ab 1850 preußisch). Diese Grenzen spürt man bis heute in Dialekt, Konfession und Lebensweise.'},
  wusstest:[
    'Die **Klosterbibliothek von Weingarten** kam nach Stuttgart, Teile davon nach Fulda und in andere Orte – Kulturschätze wurden in alle Winde verstreut.',
    'Die Grenze zwischen Baden und Württemberg verlief so verwinkelt, dass es auf der Landkarte **Exklaven** gab – kleine Gebietsstücke mitten im anderen Land.',
    'Der Zusammenschluss zu Baden-Württemberg 1952 war umstritten: Viele Südbadener wollten ein eigenes Baden behalten.'
  ],
  quelle:{
    titel:'Karte: Der Südwesten nach der Neuordnung',
    bild:'karte_suedwesten_1875',
    einleitung:'Die Wandkarte stammt aus dem Jahr 1875. Die Grenzen von Baden, Württemberg und Hohenzollern sind aber noch dieselben wie nach der Neuordnung durch Napoleon (1806/1810). Neu ist 1875 nur Elsass-Lothringen, das nach 1871 zum Deutschen Reich gehörte.',
    fragen:['Welche Staaten erkennst du auf der Karte?', 'Suche deinen Wohnort: Zu welchem Staat gehörte er nach 1806?', 'Welche Gebiete hatten vorher zu Österreich gehört?', 'Vergleiche mit einer heutigen Karte von Baden-Württemberg: Was ist gleich geblieben?'],
    hilfe:'Großherzogtum Baden (langgestreckt am Rhein), Königreich Württemberg (Mitte und Osten), Hohenzollern (kleine Gebiete um Sigmaringen und Hechingen), Bayern im Osten. Vorderösterreich: Breisgau mit Freiburg, Teile Oberschwabens. Die heutigen Grenzen von BW entsprechen im Wesentlichen der Summe dieser drei Staaten.'
  },
  glossar:[
    ['Säkularisation','Auflösung geistlicher Herrschaften und Übernahme ihres Besitzes durch weltliche Staaten (1803).'],
    ['Mediatisierung','Verlust der Reichsunmittelbarkeit kleiner Herrschaften und Reichsstädte.'],
    ['Reichsdeputationshauptschluss','Beschluss von 1803 zur Neuordnung des Reiches.'],
    ['Großherzogtum','Staat mit einem Großherzog an der Spitze (Rang zwischen Herzog und König).'],
    ['Verfassung','Grundgesetz eines Staates; regelt Rechte und Aufbau der Macht.']
  ],
  merksatz:'Durch die Neuordnung unter Napoleon verschwanden 1803 bis 1806 die meisten Klöster, Reichsstädte und Kleinherrschaften im Südwesten (Säkularisation und Mediatisierung). Württemberg wurde 1806 Königreich, Baden Großherzogtum; beide wuchsen stark. Hohenzollern blieb selbstständig. Baden (1818) und Württemberg (1819) erhielten Verfassungen. Aus den drei Ländern entstand 1952 Baden-Württemberg.',
  quiz:[
    {f:'Was bedeutet Säkularisation?', a:['Gründung neuer Klöster','Auflösung geistlicher Herrschaften','Bau von Kirchen','Wahl eines Papstes'], r:1, e:''},
    {f:'Was wurde Württemberg 1806?', a:['Republik','Königreich','Großherzogtum','Fürstentum'], r:1, e:''},
    {f:'Zu welchem Staat kam Freiburg?', a:['Württemberg','Baden','Hohenzollern','Österreich blieb'], r:1, e:''},
    {f:'Welche Fürstentümer blieben selbstständig?', a:['Fürstenberg','Hohenzollern-Sigmaringen und -Hechingen','Weingarten','Ulm'], r:1, e:''},
    {f:'Wann entstand das Bundesland Baden-Württemberg?', a:['1806','1871','1919','1952'], r:3, e:''}
  ],
  sortieren:{items:[
    {t:'Reichsdeputationshauptschluss', j:1803, jt:'1803'},
    {t:'Württemberg wird Königreich', j:1806, jt:'1. Jan. 1806'},
    {t:'Ende des Heiligen Römischen Reiches', j:1806.6, jt:'Aug. 1806'},
    {t:'Badische Verfassung', j:1818, jt:'1818'},
    {t:'Württembergische Verfassung', j:1819, jt:'1819'},
    {t:'Gründung Baden-Württembergs', j:1952, jt:'1952'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Wohin kamen sie?', anweisung:'Zu welchem Staat kamen diese Orte?', paare:[['Freiburg im Breisgau','Großherzogtum Baden'],['Reichsstadt Reutlingen','Königreich Württemberg'],['Sigmaringen','Fürstentum Hohenzollern-Sigmaringen'],['Reichsstadt Ulm','Königreich Württemberg (ab 1810)'],['Kloster Salem','Großherzogtum Baden (an die Markgrafen)']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Auflösung geistlicher Herrschaften nennt man {Säkularisation}. Reichsstädte verloren ihre Unabhängigkeit durch die {Mediatisierung}. 1806 wurde Württemberg ein {Königreich}. Baden wurde ein {Großherzogtum}. Baden bekam {1818} eine Verfassung. Baden-Württemberg entstand {1952}.', extra:['Reformation','Republik','1849','1871']},
    {typ:'kategorien', titel:'Vorher – nachher', anweisung:'Typisch für vor 1803 oder nach 1806?', kategorien:['vor 1803','nach 1806'], items:[['Hunderte kleine Herrschaften',0],['König von Württemberg',1],['Reichsstadt Biberach',0],['einheitliche Gesetze in Baden',1],['Klosterherrschaft Weingarten',0],['Verfassung mit Landtag',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Baden und Württemberg waren Verbündete Napoleons.', true, ''],
      ['Nach 1806 gehörten auch katholische Gebiete zu Württemberg.', true, 'z. B. Oberschwaben.'],
      ['Die Klöster behielten ihren Besitz.', false, 'Sie wurden aufgelöst.'],
      ['Baden-Württemberg wurde 1806 gegründet.', false, '1952.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine einfache Karte mit Baden, Württemberg und Hohenzollern und trage deinen Wohnort ein.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Die drei Länder im Südwesten', auftrag:'Zeichne die Umrisse von Baden-Württemberg und färbe die drei Vorgängerstaaten (Baden, Württemberg, Hohenzollern) unterschiedlich ein. Trage zehn Städte ein.', kriterien:['drei Farben mit Legende','zehn Städte','eigener Wohnort markiert']},
    {typ:'schreiben', stufe:2, titel:'Plötzlich württembergisch', auftrag:'Schreibe einen Tagebucheintrag eines Bürgers der Reichsstadt Biberach oder eines Mönchs aus Kloster Weingarten im Jahr 1803: Was ändert sich? Wie fühlt er sich?', kriterien:['historisch passend (Säkularisation/Mediatisierung)','Gefühle und Befürchtungen','konkrete Folgen']},
    {typ:'recherche', stufe:3, titel:'Das Schicksal eines Klosters', auftrag:'Wähle ein Kloster in deiner Nähe (z. B. Weingarten, Ochsenhausen, Salem, Zwiefalten, Beuron, Inzigkofen) und recherchiere, was nach 1803 mit Gebäuden, Mönchen/Nonnen und Schätzen geschah. Gestalte eine Infotafel.', fragen:['Wem gehörte das Kloster vorher?','Wer bekam es 1803?','Was geschah mit den Bewohnern und Schätzen?','Wie wird es heute genutzt?'], links:[{titel:'LEO-BW', url:'https://www.leo-bw.de'}, {titel:'Staatliche Schlösser und Gärten BW', url:'https://www.schloesser-und-gaerten.de'}]}
  ],
  lehrer:'Zentrales Landesgeschichte-Thema (Bildungsplan BW). Mit regionaler Karte arbeiten; Hohenzollern als Sonderfall betonen.',
  quellen:[
    {titel:'Landeszentrale für politische Bildung BW: Geschichte Baden-Württembergs', url:'https://www.lpb-bw.de'},
    {titel:'Haus der Geschichte Baden-Württemberg', url:'https://www.hdgbw.de'},
    {titel:'LEO-BW – Landeskunde online', url:'https://www.leo-bw.de'},
    KLEX('Baden-Württemberg')
  ]
};
})();
