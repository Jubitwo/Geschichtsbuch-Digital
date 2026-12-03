/* Epoche 8: Nationalsozialismus – Teil 1 (Errichtung der Diktatur, Alltag, Verfolgung) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['ns-macht'] = {
  mira:'Am 30. Januar 1933 ist Deutschland noch eine Demokratie – mit Parteien, freien Zeitungen, Gewerkschaften. Achtzehn Monate später gibt es nur noch eine Partei, keine freie Presse, und ein Mann vereint alle Macht in sich. Wie geht das so schnell? Und: Schon im März 1933 gibt es auf dem Heuberg bei Stetten am kalten Markt ein Lager für politische Gegner – mitten in unserer Region.',
  miraStimmung:'ernst',
  bilder:['ermaechtigungsgesetz','buecherverbrennung'],
  text:[
    '## Der Reichstagsbrand',
    'Hitler war Reichskanzler, aber die NSDAP hatte im Reichstag keine Mehrheit. Er ließ den Reichstag auflösen und Neuwahlen ansetzen. In der Nacht zum **27. Februar 1933** brannte das **Reichstagsgebäude** in Berlin. Festgenommen wurde der niederländische Kommunist **Marinus van der Lubbe**. Die Nationalsozialisten behaupteten, die Kommunisten planten einen Aufstand. Schon am nächsten Tag unterschrieb Reichspräsident Hindenburg die **Reichstagsbrandverordnung**: Sie setzte die wichtigsten **Grundrechte** außer Kraft – Meinungs-, Presse- und Versammlungsfreiheit, Schutz der Wohnung, Briefgeheimnis. Polizei und SA verhafteten Tausende Kommunisten und Sozialdemokraten. Diese Verordnung galt bis 1945.',
    '## Das Ermächtigungsgesetz',
    'Bei der Wahl am **5. März 1933** – unter Terror und Behinderung der Gegner – erhielt die NSDAP **43,9 %**, also wieder keine absolute Mehrheit. Am **23. März 1933** stimmte der Reichstag über das **Ermächtigungsgesetz** ab: Die Regierung sollte Gesetze ohne den Reichstag erlassen dürfen, auch solche, die von der Verfassung abweichen. Die Abgeordneten der KPD waren verhaftet oder geflohen; SA-Männer standen drohend im Saal. Alle Parteien außer der **SPD** stimmten zu, auch das katholische Zentrum. Der SPD-Vorsitzende **Otto Wels** begründete das Nein mutig: „Freiheit und Leben kann man uns nehmen, die Ehre nicht.“ Mit dem Gesetz hatte sich das Parlament selbst entmachtet.',
    '## Gleichschaltung',
    'Nun wurde ganz Deutschland „**gleichgeschaltet**“: Alles sollte nach dem Willen der NSDAP ausgerichtet werden. Die **Länder** verloren ihre Selbstständigkeit; in Württemberg und Baden übernahmen nationalsozialistische **Reichsstatthalter** (Wilhelm Murr, Robert Wagner) die Macht. Am **2. Mai 1933** besetzte die SA die Häuser der **Gewerkschaften**; an ihre Stelle trat die „Deutsche Arbeitsfront“. Die **SPD** wurde verboten, die anderen Parteien lösten sich auf; ab **14. Juli 1933** war die NSDAP die **einzige erlaubte Partei**. Zeitungen, Radio, Vereine, Kultur – alles wurde kontrolliert. Am **10. Mai 1933** verbrannten Studenten in vielen Universitätsstädten die Bücher jüdischer, linker und pazifistischer Autoren.',
    '## Terror von Anfang an',
    'Gegner wurden ohne Gerichtsurteil in **Konzentrationslager (KZ)** gesperrt – zuerst vor allem Kommunisten, Sozialdemokraten und Gewerkschafter. Eines der ersten Lager war **Dachau** bei München (März 1933). In Württemberg entstand im **März 1933** das Lager **Heuberg** bei **Stetten am kalten Markt**, später das KZ **Oberer Kuhberg** in **Ulm**; in Baden das Lager **Kislau**. Die **Gestapo** (Geheime Staatspolizei) überwachte die Bevölkerung, unterstützt von Spitzeln und Denunzianten.',
    '## Der „Führer“',
    'Am **30. Juni 1934** ließ Hitler die Führung der SA um **Ernst Röhm** und weitere Gegner ermorden (sogenannter „**Röhm-Putsch**“). Die Reichswehr war zufrieden, weil die SA als Konkurrenz ausgeschaltet war. Als Hindenburg am **2. August 1934** starb, vereinigte Hitler das Amt des Reichspräsidenten und des Reichskanzlers: Er war nun „**Führer und Reichskanzler**“. Die Soldaten mussten einen Eid auf ihn persönlich schwören. Die Diktatur war vollendet – in nur anderthalb Jahren.'
  ],
  einfach:[
    'Im **Februar 1933** brannte der **Reichstag**. Danach wurden die **Grundrechte** abgeschafft.',
    'Im **März 1933** beschloss der Reichstag das **Ermächtigungsgesetz**. Nun konnte die Regierung allein Gesetze machen. Nur die **SPD** stimmte dagegen.',
    'Alles wurde **gleichgeschaltet**: Parteien und Gewerkschaften wurden verboten, Zeitungen kontrolliert.',
    'Gegner kamen in **Konzentrationslager**. Ein frühes Lager gab es auf dem **Heuberg** bei Stetten am kalten Markt.',
    '1934 wurde Hitler „**Führer und Reichskanzler**“. Deutschland war eine **Diktatur**.'
  ],
  vertiefung:[
    {titel:'Wer hat den Reichstag angezündet?', text:[
      'Van der Lubbe wurde 1934 zum Tode verurteilt und hingerichtet. Ob er allein handelte oder ob Nationalsozialisten beteiligt waren, ist unter Historikern bis heute **umstritten**.',
      'Sicher ist: Die Nationalsozialisten nutzten den Brand blitzschnell, um ihre Gegner zu verfolgen und die Grundrechte abzuschaffen. 2008 hob der Bundesgerichtshof das Urteil gegen van der Lubbe auf – als Unrechtsurteil.'
    ]}
  ],
  region:{titel:'Machtübernahme im Südwesten', text:'Württembergs Staatspräsident **Eugen Bolz** (Zentrum) wurde im März 1933 abgesetzt und kurz verhaftet. Auf dem Truppenübungsplatz **Heuberg** bei **Stetten am kalten Markt** (Landkreis Sigmaringen) richteten die neuen Machthaber im **März 1933** eines der ersten Konzentrationslager ein; bis Dezember 1933 waren dort Tausende politische Gegner aus Württemberg und Baden inhaftiert. Danach diente das Fort **Oberer Kuhberg** in **Ulm** als KZ; dort war unter anderen der SPD-Politiker **Kurt Schumacher** gefangen. Heute ist es eine **Gedenkstätte** (Dokumentationszentrum Oberer Kuhberg).'},
  wusstest:[
    'Die Nationalsozialisten nannten ihre Machtübernahme „**Machtergreifung**“ – als hätten sie sie erkämpft. Tatsächlich wurde Hitler die Macht von Hindenburg und Konservativen **übertragen**.',
    'Bei der Bücherverbrennung verbrannten auch Bücher von **Erich Kästner** – er stand selbst in der Menge und sah zu.',
    'Das Ermächtigungsgesetz wurde in der **Krolloper** beschlossen, weil der Reichstag ausgebrannt war.'
  ],
  quelle:{
    titel:'Otto Wels gegen das Ermächtigungsgesetz',
    bild:'ermaechtigungsgesetz',
    einleitung:'Am 23. März 1933 sprach der SPD-Vorsitzende Otto Wels im Reichstag. SA- und SS-Männer standen im Saal und vor dem Gebäude. Viele SPD-Abgeordnete waren schon verhaftet.',
    text:'Freiheit und Leben kann man uns nehmen, die Ehre nicht. … Kein Ermächtigungsgesetz gibt Ihnen die Macht, Ideen, die ewig und unzerstörbar sind, zu vernichten. … Wir grüßen die Verfolgten und Bedrängten. Wir grüßen unsere Freunde im Reich. Ihre Standhaftigkeit und Treue verdienen Bewunderung.',
    herkunft:'Otto Wels, Rede im Reichstag (Krolloper), Berlin, 23. März 1933; gekürzt. Gemeinfrei.',
    fragen:['Unter welchen Umständen hielt Wels diese Rede?', 'Was meint er mit „Ideen, die ewig und unzerstörbar sind“?', 'Warum war die Rede mutig?', 'Warum stimmten die anderen Parteien zu? Stelle Vermutungen an.'],
    hilfe:'Drohkulisse durch SA/SS, verhaftete Abgeordnete, KPD ausgeschaltet, Lebensgefahr. Ideen von Freiheit, Demokratie, Gerechtigkeit, Sozialismus – kann man nicht verbieten. Mutig: offener Widerspruch gegen Hitler in Lebensgefahr; viele SPD-Politiker wurden später verfolgt. Andere Parteien: Angst, Hoffnung auf Mäßigung, Versprechen Hitlers (z. B. an das Zentrum zu Kirchenrechten), Wunsch nach „Ordnung“, Antikommunismus.'
  },
  glossar:[
    ['Reichstagsbrandverordnung','Verordnung vom 28. Februar 1933, die die Grundrechte außer Kraft setzte.'],
    ['Ermächtigungsgesetz','Gesetz vom 23. März 1933, das der Regierung erlaubte, ohne Parlament Gesetze zu erlassen.'],
    ['Gleichschaltung','Ausrichtung aller Bereiche von Staat und Gesellschaft auf die NSDAP.'],
    ['Konzentrationslager (KZ)','Lager, in denen Menschen ohne Urteil gefangen gehalten, misshandelt und ermordet wurden.'],
    ['Gestapo','Geheime Staatspolizei zur Verfolgung von Gegnern.']
  ],
  merksatz:'Nach dem Reichstagsbrand im Februar 1933 setzte die Reichstagsbrandverordnung die Grundrechte außer Kraft. Mit dem Ermächtigungsgesetz vom 23. März 1933 entmachtete sich der Reichstag selbst; nur die SPD stimmte dagegen. In der Gleichschaltung wurden Länder, Gewerkschaften und Parteien beseitigt, Gegner in Konzentrationslager wie auf dem Heuberg gesperrt. Nach Hindenburgs Tod 1934 war Hitler „Führer und Reichskanzler“ – die Diktatur war errichtet.',
  quiz:[
    {f:'Was bewirkte die Reichstagsbrandverordnung?', a:['Neuwahlen','Aufhebung der Grundrechte','Bau eines neuen Reichstags','Verbot der NSDAP'], r:1, e:''},
    {f:'Welche Partei stimmte gegen das Ermächtigungsgesetz?', a:['Zentrum','SPD','DNVP','NSDAP'], r:1, e:''},
    {f:'Was bedeutet „Gleichschaltung“?', a:['gleiche Löhne','alles wird nach dem Willen der NSDAP ausgerichtet','Gleichberechtigung','gleiche Uhrzeit'], r:1, e:''},
    {f:'Wo lag eines der ersten Lager für politische Gegner in Württemberg?', a:['Heuberg bei Stetten am kalten Markt','Bodensee','Schwarzwald','Mannheim'], r:0, e:''},
    {f:'Was geschah nach Hindenburgs Tod 1934?', a:['Neuwahl eines Präsidenten','Hitler wurde „Führer und Reichskanzler“','Rückkehr des Kaisers','Ende der NSDAP'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Hitler wird Reichskanzler', j:1933.08, jt:'30. Jan. 1933'},
    {t:'Reichstagsbrand', j:1933.16, jt:'27. Feb. 1933'},
    {t:'Ermächtigungsgesetz', j:1933.22, jt:'23. März 1933'},
    {t:'Zerschlagung der Gewerkschaften', j:1933.33, jt:'2. Mai 1933'},
    {t:'NSDAP einzige Partei', j:1933.53, jt:'14. Juli 1933'},
    {t:'Hitler wird „Führer und Reichskanzler“', j:1934.59, jt:'Aug. 1934'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Schritte zur Diktatur', anweisung:'Was wurde wodurch abgeschafft?', paare:[['Reichstagsbrandverordnung','Grundrechte'],['Ermächtigungsgesetz','Macht des Parlaments'],['Besetzung der Gewerkschaftshäuser','freie Gewerkschaften'],['Gesetz gegen die Neubildung von Parteien','Mehrparteiensystem'],['Vereinigung der Ämter 1934','Reichspräsident als Gegengewicht']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Im Februar 1933 brannte der {Reichstag}. Das {Ermächtigungsgesetz} erlaubte der Regierung, Gesetze ohne Parlament zu erlassen. Dagegen sprach der SPD-Vorsitzende Otto {Wels}. Die Geheimpolizei hieß {Gestapo}. Ein frühes Lager in Württemberg lag auf dem {Heuberg}. 1934 starb Reichspräsident {Hindenburg}.', extra:['Bundestag','Notgesetz','Ebert','Wehrmacht','Feldberg']},
    {typ:'kategorien', titel:'Wer wurde 1933 zuerst verfolgt?', anweisung:'Ordne zu: Wurden diese Gruppen schon 1933 gezielt verfolgt?', kategorien:['schon 1933 verfolgt','nicht verfolgt, sondern gleichgeschaltet oder geduldet'], items:[['Kommunisten',0],['Sozialdemokraten',0],['Gewerkschafter',0],['Sportvereine',1],['Großindustrielle',1],['Jüdische Bürgerinnen und Bürger (Boykott, Berufsverbote)',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die NSDAP erreichte im März 1933 die absolute Mehrheit.', false, '43,9 %.'],
      ['Auch das Zentrum stimmte dem Ermächtigungsgesetz zu.', true, ''],
      ['Die Reichstagsbrandverordnung galt bis 1945.', true, ''],
      ['Konzentrationslager gab es erst im Krieg.', false, 'Schon ab März 1933.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Treppe „Der Weg in die Diktatur 1933/34“ mit fünf Stufen.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Treppe in die Diktatur', auftrag:'Zeichne eine Treppe mit sechs Stufen von „30. Januar 1933“ bis „August 1934“. Schreibe auf jede Stufe Datum, Ereignis und was dadurch verloren ging.', kriterien:['sechs Stufen','Daten richtig','jeweils der Verlust an Freiheit benannt']},
    {typ:'textarbeit', stufe:2, titel:'Grundgesetz als Antwort', auftrag:'Vergleiche die Reichstagsbrandverordnung und das Ermächtigungsgesetz mit dem Grundgesetz.', schritte:['Welche Grundrechte wurden 1933 aufgehoben?','Lies GG Art. 1, 19 Abs. 2 und 79 Abs. 3: Was sagen sie?','Könnte ein Ermächtigungsgesetz heute beschlossen werden? Begründe.','Fasse zusammen: Wie schützt sich die Demokratie heute?']},
    {typ:'recherche', stufe:3, titel:'Das Lager auf dem Heuberg', auftrag:'Recherchiere das frühe KZ Heuberg bei Stetten am kalten Markt oder das KZ Oberer Kuhberg in Ulm. Gestalte eine Informationstafel.', fragen:['Wann bestand das Lager?','Wer war dort gefangen und warum?','Wie wurden die Gefangenen behandelt?','Wie wird heute erinnert?'], links:[{titel:'Dokumentationszentrum Oberer Kuhberg Ulm', url:'https://www.dzokulm.de'}, {titel:'Gedenkstätten in Baden-Württemberg (LpB)', url:'https://www.gedenkstaetten-bw.de'}, {titel:'Haus der Geschichte BW', url:'https://www.hdgbw.de'}]}
  ],
  lehrer:'Herausragender Regionalbezug Heuberg (Lkr. Sigmaringen) und Oberer Kuhberg (Exkursion). GG-Bezug Ewigkeitsklausel.',
  quellen:[
    {titel:'Gedenkstätten in Baden-Württemberg (Landeszentrale für politische Bildung)', url:'https://www.gedenkstaetten-bw.de'},
    {titel:'Dokumentationszentrum Oberer Kuhberg, Ulm', url:'https://www.dzokulm.de'},
    {titel:'Norbert Frei: Der Führerstaat. Nationalsozialistische Herrschaft 1933 bis 1945. München: dtv'},
    {titel:'Deutsches Historisches Museum: LeMO NS-Regime', url:'https://www.dhm.de/lemo'},
    KLEX('Nationalsozialismus')
  ]
};

GB.themen['ns-alltag'] = {
  mira:'Stell dir vor, du bist 1936 zwölf Jahre alt. Am Samstag gehst du zum Dienst beim „Jungvolk“: Marschieren, Lieder, Geländespiele, Lagerfeuer. Viele fanden das toll. Aber hinter dem Abenteuer steckte ein Plan: Aus Kindern sollten Menschen werden, die nicht mehr selbst denken – und bereit sind, zu kämpfen und zu sterben.',
  bilder:['hitlerjugend','volksempfaenger'],
  text:[
    '## Die „Volksgemeinschaft“',
    'Die Nationalsozialisten versprachen eine „**Volksgemeinschaft**“: Alle Deutschen sollten zusammenhalten, Unterschiede zwischen Arm und Reich sollten keine Rolle mehr spielen. Wer dazugehörte, bestimmten aber die Nationalsozialisten: Juden, Sinti und Roma, politische Gegner, Menschen mit Behinderung und alle, die als „**Gemeinschaftsfremde**“ galten, wurden ausgeschlossen. Die Volksgemeinschaft war also immer auch eine Gemeinschaft der **Ausgrenzung**.',
    '## Arbeit und Wohlstand?',
    'Die Arbeitslosigkeit sank schnell: von 6 Millionen 1932 auf unter eine Million 1937. Gründe waren die wirtschaftliche Erholung, Arbeitsdienst, Bau von **Autobahnen** – vor allem aber die massive **Aufrüstung** für den Krieg, bezahlt mit Schulden. Frauen wurden aus vielen Berufen gedrängt, Juden entlassen. Die Organisation „**Kraft durch Freude**“ (KdF) bot günstige Urlaubsreisen, Konzerte und Sport an. Der „**Volkswagen**“ wurde versprochen, aber kein Sparer bekam bis 1945 ein Auto.',
    '## Propaganda',
    'Minister **Joseph Goebbels** leitete das „Reichsministerium für Volksaufklärung und **Propaganda**“. Zeitungen, Radio, Filme und Plakate verbreiteten die Botschaften der NSDAP. Der billige **Volksempfänger** sollte jedes Haus mit einem Radio ausstatten. Riesige Aufmärsche wie die **Reichsparteitage** in Nürnberg und die **Olympischen Spiele 1936** in Berlin sollten Begeisterung erzeugen und dem Ausland ein friedliches Deutschland vorspielen. Der Hitlergruß wurde Pflicht. Wer ausländische Sender hörte, wurde bestraft.',
    '## Jugend im NS-Staat',
    'Die **Hitlerjugend (HJ)** erfasste die Jugend: Jungen von 10 bis 14 im **Deutschen Jungvolk**, von 14 bis 18 in der **HJ**; Mädchen im **Jungmädelbund** und im **Bund Deutscher Mädel (BDM)**. Ab 1936 war die HJ „Staatsjugend“, ab **1939** war der Dienst **Pflicht**. Viele Jugendliche erlebten Fahrten, Zeltlager und Sport als Abenteuer und Gemeinschaft. Doch Ziel war **Gehorsam**: Die Jungen sollten zu Soldaten, die Mädchen zu Müttern vieler Kinder erzogen werden. In der **Schule** gab es „**Rassenkunde**“; Lehrer, die nicht mitmachten, wurden entlassen. Jüdische Kinder mussten ab 1938 die öffentlichen Schulen verlassen.',
    '## Frauen',
    'Frauen sollten vor allem **Hausfrau und Mutter** sein. Für vier oder mehr Kinder gab es ab 1938 das „**Mutterkreuz**“. Frauen durften nicht mehr Richterin oder Anwältin werden, der Anteil an Studentinnen wurde begrenzt. Im Krieg wurden Frauen dann doch wieder in Fabriken gebraucht.',
    '## Mitmachen, wegsehen, verweigern',
    'Viele Deutsche unterstützten das Regime begeistert, viele passten sich an, um keine Nachteile zu haben, manche sahen weg. Es gab aber auch Jugendliche, die sich verweigerten – zum Beispiel die „**Swing-Jugend**“, die verbotene amerikanische Musik hörte, oder die „**Edelweißpiraten**“, die sich der HJ entzogen. Sie riskierten dafür Haft und sogar ihr Leben.'
  ],
  einfach:[
    'Die Nationalsozialisten sprachen von einer „**Volksgemeinschaft**“. Viele Menschen wurden aber **ausgeschlossen**.',
    'Die **Arbeitslosigkeit** sank – vor allem durch **Aufrüstung** für den Krieg.',
    '**Propaganda** in Radio, Zeitung und Film sollte alle beeinflussen.',
    'Kinder und Jugendliche mussten in die **Hitlerjugend** oder den **BDM**.',
    'Jungen sollten **Soldaten** werden, Mädchen **Mütter**.',
    'Manche Jugendliche **verweigerten** sich, z. B. die **Swing-Jugend**.'
  ],
  vertiefung:[
    {titel:'„Und sie werden nicht mehr frei …“', text:[
      'In einer Rede im Dezember 1938 beschrieb Hitler offen, was mit der Jugend geschehen sollte: Die Kinder kämen mit zehn Jahren ins Jungvolk, dann in die HJ, dann in die Partei, den Arbeitsdienst und die Wehrmacht – „und sie werden nicht mehr frei ihr ganzes Leben“.',
      'Das zeigt den **totalen Anspruch** der Diktatur: Kein Lebensbereich sollte privat bleiben. Familie, Schule, Freizeit – alles wurde zum Mittel der Erziehung im Sinne der NSDAP.'
    ]}
  ],
  region:{titel:'Alltag im Südwesten', text:'Auch in Württemberg, Baden und Hohenzollern gab es überall HJ-Heime, Aufmärsche und Feiern zum „Führergeburtstag“. Mit dem Bau der **Reichsautobahn Stuttgart–Ulm** (Albaufstieg bei Aichelberg, 1937 fertig) wurde Propaganda gemacht. **Stuttgart** erhielt 1936 den Propagandatitel „Stadt der Auslandsdeutschen“. Auf dem Land blieben viele katholische Gemeinden in Oberschwaben und Hohenzollern distanziert; der Rottenburger Bischof **Joannes Baptista Sproll** wurde 1938 aus seiner Diözese vertrieben, weil er nicht an einer Abstimmung teilnahm.'},
  wusstest:[
    'Der Volksempfänger hieß „**VE 301**“ – die Zahl erinnerte an den 30.1. (1933). Er kostete 76 Reichsmark und war so gebaut, dass man ausländische Sender schlecht empfangen konnte.',
    'Die Autobahnen waren keine Erfindung Hitlers: Die erste kreuzungsfreie Autostraße Köln–Bonn wurde schon 1932 eröffnet.',
    '336.000 Menschen sparten für einen „KdF-Wagen“ – keiner von ihnen bekam bis Kriegsende ein Auto. Das Werk baute stattdessen Militärfahrzeuge.'
  ],
  quelle:{
    titel:'Hitler über die Erziehung der Jugend (1938)',
    bild:'hitlerjugend',
    text:'Diese Jugend, die lernt ja nichts anderes als deutsch denken, deutsch handeln. Und wenn diese Knaben mit zehn Jahren in unsere Organisation hineinkommen … dann kommen sie vier Jahre später vom Jungvolk in die Hitler-Jugend, und dort behalten wir sie wieder vier Jahre. … Und wenn sie dort noch nicht ganz Nationalsozialisten geworden sein sollten, dann kommen sie in den Arbeitsdienst … und was dann nach sechs, sieben Monaten noch an Klassenbewusstsein oder Standesdünkel da oder da noch vorhanden sein sollte, das übernimmt dann die Wehrmacht … und sie werden nicht mehr frei ihr ganzes Leben.',
    herkunft:'Adolf Hitler, Rede in Reichenberg (Liberec), 2. Dezember 1938; gekürzt. Quelle dient der kritischen Analyse.',
    fragen:['Welche Stationen beschreibt Hitler?', 'Was ist das Ziel dieser Erziehung?', 'Was bedeutet „sie werden nicht mehr frei ihr ganzes Leben“?', 'Warum fanden trotzdem viele Jugendliche die HJ attraktiv?'],
    hilfe:'Jungvolk (10), HJ (14), Partei/SA/SS, Arbeitsdienst, Wehrmacht. Ziel: vollständige Prägung im Sinne des Nationalsozialismus, Gehorsam, Soldaten. Lebenslange Kontrolle, kein eigenes Denken, keine Freiheit. Attraktiv: Gemeinschaft, Abenteuer, Sport, Fahrten, Uniform, Anerkennung, Aufstieg, Abgrenzung von Eltern und Lehrern.'
  },
  glossar:[
    ['Volksgemeinschaft','NS-Begriff für eine Gemeinschaft der „Volksgenossen“, die andere ausschloss.'],
    ['Propaganda','Gezielte Beeinflussung von Meinungen mit allen Mitteln.'],
    ['Hitlerjugend (HJ)','Jugendorganisation der NSDAP, ab 1939 Pflicht.'],
    ['BDM','Bund Deutscher Mädel, NS-Organisation für Mädchen.'],
    ['Swing-Jugend','Jugendliche, die sich mit verbotener Jazz- und Swingmusik dem NS-Zwang entzogen.']
  ],
  merksatz:'Der NS-Staat versprach eine „Volksgemeinschaft“, die zugleich viele Menschen ausschloss. Die Arbeitslosigkeit sank vor allem durch Aufrüstung. Goebbels’ Propaganda nutzte Radio (Volksempfänger), Film, Aufmärsche und die Olympischen Spiele 1936. Kinder und Jugendliche wurden in Jungvolk, HJ und BDM erfasst und zu Gehorsam erzogen; Frauen sollten vor allem Mütter sein. Einige Jugendliche verweigerten sich und riskierten Strafen.',
  quiz:[
    {f:'Wer gehörte NICHT zur „Volksgemeinschaft“ der Nationalsozialisten?', a:['Bauern','Juden, Sinti und Roma, politische Gegner','Arbeiter','Beamte'], r:1, e:''},
    {f:'Was war der wichtigste Grund für den Rückgang der Arbeitslosigkeit?', a:['Autobahnbau allein','Aufrüstung für den Krieg','Export von Autos','Rente mit 50'], r:1, e:''},
    {f:'Wer leitete das Propagandaministerium?', a:['Himmler','Goebbels','Göring','Heß'], r:1, e:''},
    {f:'Ab wann war der Dienst in der HJ Pflicht?', a:['1933','1936','1939','1945'], r:2, e:''},
    {f:'Was taten die „Swing-Kids“?', a:['Sie hörten verbotene Musik und verweigerten sich der HJ.','Sie leiteten die HJ.','Sie bauten Autobahnen.','Sie spielten Fußball für die Nationalmannschaft.'], r:0, e:''}
  ],
  sortieren:{items:[
    {t:'Gründung des Propagandaministeriums', j:1933.2, jt:'März 1933'},
    {t:'Gründung von „Kraft durch Freude“', j:1933.9, jt:'Nov. 1933'},
    {t:'Olympische Spiele in Berlin', j:1936.6, jt:'1936'},
    {t:'Autobahn Stuttgart–Ulm über die Alb fertig', j:1937.8, jt:'1937'},
    {t:'Einführung des Mutterkreuzes', j:1938.95, jt:'Dez. 1938'},
    {t:'HJ-Dienst wird Pflicht', j:1939.2, jt:'1939'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Jugendorganisationen', anweisung:'Ordne zu.', paare:[['Jungen 10–14','Deutsches Jungvolk'],['Jungen 14–18','Hitlerjugend'],['Mädchen 10–14','Jungmädelbund'],['Mädchen 14–18','Bund Deutscher Mädel']]},
    {typ:'kategorien', titel:'Verführung und Zwang', anweisung:'Lockte das die Menschen an, oder war es Zwang?', kategorien:['Verlockung','Zwang/Kontrolle'], items:[['günstige KdF-Urlaubsreisen',0],['Pflicht zum HJ-Dienst',1],['Zeltlager und Geländespiele',0],['Strafe für das Hören ausländischer Sender',1],['Versprechen eines eigenen Autos',0],['Überwachung durch Blockwarte',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die NS-Propaganda wurde von {Goebbels} gesteuert. Das billige Radio hieß {Volksempfänger}. 1936 fanden in Berlin die {Olympischen} Spiele statt. Mädchen mussten in den {BDM}. Frauen mit vielen Kindern erhielten das {Mutterkreuz}. Jugendliche, die verbotene Musik hörten, nannte man {Swing}-Jugend.', extra:['Göring','Fernseher','Paralympischen','Wandervogel','Jazz-Orden']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Hitler hat die Autobahn erfunden.', false, 'Die erste Autostraße Köln–Bonn wurde 1932 eröffnet.'],
      ['KdF-Sparer erhielten bis 1945 kein Auto.', true, ''],
      ['Jüdische Kinder durften ab 1938 keine öffentlichen Schulen mehr besuchen.', true, ''],
      ['Die Volksgemeinschaft schloss alle Menschen in Deutschland ein.', false, 'Sie war auf Ausgrenzung gegründet.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Lege eine Tabelle an: Was machte die HJ für Jugendliche attraktiv? – Was war das eigentliche Ziel?'],
  blatt:[
    {typ:'textarbeit', stufe:1, titel:'Ein Propagandaplakat untersuchen', auftrag:'Suche auf der Seite des Deutschen Historischen Museums (LeMO) ein NS-Plakat zur Hitlerjugend oder zum Volksempfänger. Untersuche es.', schritte:['Was ist zu sehen (Personen, Farben, Text)?','An wen richtet sich das Plakat?','Welche Botschaft soll vermittelt werden?','Was verschweigt das Plakat?']},
    {typ:'plakat', stufe:2, titel:'Propaganda erkennen – damals und heute', auftrag:'Gestalte ein Plakat „So erkennst du Propaganda“ mit mindestens sechs Merkmalen (z. B. Feindbilder, Vereinfachung, Wiederholung, Gefühle statt Fakten) und je einem Beispiel aus der NS-Zeit und von heute (Social Media).', kriterien:['mind. sechs Merkmale','historische Beispiele','heutige Beispiele','klare Gestaltung']},
    {typ:'recherche', stufe:3, titel:'Jugend, die nicht mitmachte', auftrag:'Recherchiere die Swing-Jugend, die Edelweißpiraten oder eine Jugendgruppe aus dem Südwesten, die sich dem NS-Staat verweigerte. Was riskierten sie?', fragen:['Wer waren sie?','Wie verweigerten sie sich?','Wie reagierte der Staat?','Was können wir heute daraus lernen?'], links:[{titel:'Gedenkstätte Deutscher Widerstand: Jugendopposition', url:'https://www.gdw-berlin.de'}, {titel:'bpb: Jugend im Nationalsozialismus', url:'https://www.bpb.de'}, KLEX('Hitlerjugend')]}
  ],
  lehrer:'Keine Einfühlungsaufgaben in NS-Täter. Medienkompetenz (Propaganda heute). Quelle Hitler-Rede nur zur kritischen Analyse.',
  quellen:[
    {titel:'Deutsches Historisches Museum: LeMO NS-Regime / Alltag', url:'https://www.dhm.de/lemo'},
    {titel:'Michael H. Kater: Hitler-Jugend. Darmstadt: WBG'},
    {titel:'Gedenkstätte Deutscher Widerstand', url:'https://www.gdw-berlin.de'},
    PW('Hitlerjugend'),
    KLEX('Hitlerjugend')
  ]
};

GB.themen['ns-verfolgung'] = {
  mira:'1933 lebten in Deutschland etwa eine halbe Million Juden. Sie waren Ärztinnen, Viehhändler, Lehrer, Fußballer, Nachbarn. Schritt für Schritt nahm man ihnen ihre Rechte, ihre Arbeit, ihren Besitz. In der Nacht zum 10. November 1938 brannten überall in Deutschland Synagogen – auch in Laupheim, Buttenhausen und vielen anderen Orten bei uns.',
  miraStimmung:'ernst',
  bilder:['boykott_1933','synagoge_1938'],
  text:[
    '## Antisemitismus als Programm',
    'Judenhass (**Antisemitismus**) war der Kern der NS-Ideologie. Die Nationalsozialisten behaupteten, Juden seien eine eigene „**Rasse**“, die die „arische Rasse“ bedrohe. Diese Behauptung war **erfunden** und wissenschaftlich falsch. Von Anfang an wurden Juden ausgegrenzt: Am **1. April 1933** riefen die Nationalsozialisten zum **Boykott** jüdischer Geschäfte, Arztpraxen und Kanzleien auf; SA-Männer standen davor. Ab April 1933 wurden jüdische **Beamte** entlassen, bald auch Juden in vielen anderen Berufen.',
    '## Die Nürnberger Gesetze',
    'Auf dem Reichsparteitag im **September 1935** wurden die **Nürnberger Gesetze** beschlossen. Juden verloren ihre vollen **Bürgerrechte**; sie waren nun „Staatsangehörige“ zweiter Klasse. **Ehen** und Beziehungen zwischen Juden und Nichtjuden wurden verboten. Wer als Jude galt, legten die Nationalsozialisten über die Religion der Großeltern fest – egal, ob sich jemand selbst als jüdisch verstand.',
    '## Die Novemberpogrome 1938',
    'Am 7. November 1938 schoss in Paris ein junger Jude, dessen Familie aus Deutschland nach Polen abgeschoben worden war, auf einen deutschen Diplomaten. Die NS-Führung nahm das zum Vorwand. In der Nacht vom **9. auf den 10. November 1938** und an den folgenden Tagen zogen SA- und SS-Männer, Parteimitglieder und Mitläufer durch die Orte. Sie zündeten über **1.400 Synagogen** und Gebetsräume an oder verwüsteten sie, zerstörten etwa 7.500 jüdische Geschäfte und Wohnungen, misshandelten und ermordeten Menschen. Rund **30.000 jüdische Männer** wurden in die Konzentrationslager Dachau, Buchenwald und Sachsenhausen verschleppt. Die Feuerwehr schützte nur die Nachbarhäuser. Die Nationalsozialisten nannten das verharmlosend „Reichskristallnacht“; heute spricht man von den **Novemberpogromen**.',
    'Danach wurden Juden völlig aus dem Wirtschaftsleben gedrängt; sie mussten eine „**Sühneleistung**“ von einer Milliarde Reichsmark zahlen. Jüdische Kinder durften keine öffentlichen Schulen mehr besuchen, Juden durften keine Kinos, Theater und Schwimmbäder mehr betreten. Viele versuchten verzweifelt **auszuwandern**; bis 1939 gelang das etwa der Hälfte der deutschen Juden. Doch viele Länder nahmen nur wenige Flüchtlinge auf. Mit **Kindertransporten** konnten rund 10.000 jüdische Kinder nach Großbritannien gerettet werden – meist ohne ihre Eltern.',
    '## Weitere Opfer',
    'Verfolgt wurden auch **Sinti und Roma**, die als „fremde Rasse“ galten; **Menschen mit Behinderung**, die ab 1934 zwangssterilisiert wurden; **Homosexuelle**; **Zeugen Jehovas**, die den Kriegsdienst verweigerten; politische Gegner; Menschen, die als „asozial“ abgestempelt wurden. Für alle diese Gruppen begann die Verfolgung lange vor dem Krieg.'
  ],
  einfach:[
    'Die Nationalsozialisten **hassten Juden** (**Antisemitismus**).',
    '**1933**: Aufruf zum **Boykott** jüdischer Geschäfte. Jüdische Beamte wurden entlassen.',
    '**1935**: Die **Nürnberger Gesetze** nahmen Juden ihre Bürgerrechte.',
    'In der Nacht zum **10. November 1938** brannten überall **Synagogen** – auch bei uns.',
    'Tausende jüdische Männer kamen in **Konzentrationslager**.',
    'Viele Juden versuchten **auszuwandern**. Nicht alle schafften es.',
    'Auch **Sinti und Roma**, Menschen mit **Behinderung** und andere wurden verfolgt.'
  ],
  vertiefung:[
    {titel:'Jüdische Landgemeinden im Südwesten', text:[
      'Im Südwesten gab es besonders viele **jüdische Landgemeinden**. In Orten wie **Buttenhausen** (Münsingen), **Haigerloch**, **Hechingen**, **Laupheim**, **Rexingen**, **Baisingen**, **Jebenhausen** oder **Gailingen** am Hochrhein lebten Juden oft seit Jahrhunderten mit christlichen Nachbarn zusammen. In Gailingen war um 1860 sogar fast die Hälfte der Einwohner jüdisch, und es gab einen jüdischen Bürgermeister.',
      'Die Gemeinden waren Teil des Dorflebens: Juden waren Mitglieder in Feuerwehr, Gesangverein und Turnverein, viele kämpften im Ersten Weltkrieg für Deutschland. Nach 1945 gab es diese Gemeinden nicht mehr. Viele Orte erinnern heute mit Gedenkstätten, restaurierten Synagogen und jüdischen Friedhöfen daran.'
    ]}
  ],
  region:{titel:'Der 10. November 1938 in unserer Region', text:'In **Laupheim** brannte die Synagoge nieder; heute erinnert das „**Museum zur Geschichte von Christen und Juden**“ im Schloss daran. In **Buttenhausen** auf der Alb wurde die Synagoge angezündet. In **Haigerloch** und **Hechingen** (Hohenzollern) wurden die Synagogen verwüstet; die Hechinger und die Haigerlocher Synagoge sind heute restauriert und Orte der Erinnerung. In **Rexingen** bei Horb wanderten Ende der 1930er-Jahre viele Juden gemeinsam nach Palästina aus und gründeten dort den Ort **Shavei Zion**. In vielen Orten der Region liegen heute **Stolpersteine** vor den Häusern ermordeter Nachbarn.'},
  wusstest:[
    'Der Künstler **Gunter Demnig** verlegt seit 1992 **Stolpersteine**; inzwischen gibt es über 100.000 in ganz Europa – das größte dezentrale Mahnmal der Welt.',
    'Der jüdische Fußballer **Julius Hirsch** aus Karlsruhe war deutscher Nationalspieler und Meister mit dem Karlsruher FV. 1933 musste er seinen Verein verlassen; 1943 wurde er nach Auschwitz deportiert und ermordet. Der DFB vergibt heute einen Julius-Hirsch-Preis.',
    'In Deutschland lebten 1933 rund 500.000 Juden – weniger als 1 % der Bevölkerung.'
  ],
  quelle:{
    titel:'Gesetze gegen Juden – Schritt für Schritt',
    bild:'synagoge_1938',
    einleitung:'Eine Auswahl aus über 2.000 Gesetzen und Verordnungen gegen Juden 1933–1945: April 1933: Entlassung jüdischer Beamter · September 1935: Verlust der vollen Bürgerrechte, Eheverbot (Nürnberger Gesetze) · Oktober 1938: Reisepässe von Juden werden mit „J“ gestempelt · November 1938: Ausschluss jüdischer Kinder von öffentlichen Schulen, Verbot von Kino-, Theater- und Konzertbesuch · Dezember 1938: Entzug der Führerscheine · September 1939: Ausgangssperre ab 20 Uhr, Abgabe der Radios · 1940: Juden dürfen kein Telefon mehr besitzen · September 1941: Pflicht, den „Judenstern“ zu tragen · Oktober 1941: Verbot der Auswanderung · 1942: Verbot, Haustiere zu halten.',
    fragen:['Ordne die Maßnahmen: Welche betreffen Beruf, welche Alltag, welche die Freiheit?', 'Welche Absicht steckte hinter dieser Schritt-für-Schritt-Politik?', 'Warum ist das Verbot der Auswanderung im Oktober 1941 besonders bedeutsam?', 'Wie haben nichtjüdische Nachbarn reagiert? Was hätten sie tun können?'],
    hilfe:'Beruf: Beamte, Berufsverbote; Alltag: Schule, Kino, Radio, Telefon, Haustiere, Führerschein; Freiheit/Rechte: Bürgerrechte, Pass, Ausgangssperre, Stern, Auswanderung. Absicht: völlige Ausgrenzung, Isolation, Demütigung, Beraubung; Gewöhnung der Bevölkerung an die Entrechtung. Ab Oktober 1941 gab es kein Entkommen mehr – gleichzeitig begannen die Deportationen in den Tod. Nachbarn: viele sahen weg, manche profitierten, wenige halfen (Lebensmittel, Verstecke, Warnungen).'
  },
  glossar:[
    ['Antisemitismus','Feindschaft und Hass gegen Juden.'],
    ['Boykott','Gezielte Verweigerung von Geschäften mit bestimmten Personen.'],
    ['Nürnberger Gesetze','Gesetze von 1935, die Juden ihre Bürgerrechte nahmen.'],
    ['Pogrom','Gewalttätige Ausschreitungen gegen eine Minderheit.'],
    ['Stolpersteine','Gedenksteine vor den letzten Wohnorten von NS-Opfern.']
  ],
  merksatz:'Antisemitismus war der Kern der NS-Ideologie. Ab 1933 wurden Juden boykottiert und aus Berufen gedrängt; die Nürnberger Gesetze 1935 nahmen ihnen die Bürgerrechte. In den Novemberpogromen 1938 wurden über 1.400 Synagogen zerstört – auch in Laupheim, Buttenhausen, Haigerloch und Hechingen – und 30.000 jüdische Männer in KZ verschleppt. Auch Sinti und Roma, Menschen mit Behinderung, Homosexuelle und andere wurden verfolgt.',
  quiz:[
    {f:'Was geschah am 1. April 1933?', a:['Olympische Spiele','Boykott jüdischer Geschäfte','Novemberpogrome','Kriegsbeginn'], r:1, e:''},
    {f:'Was regelten die Nürnberger Gesetze?', a:['Verkehrsregeln','Entzug der Bürgerrechte der Juden und Eheverbot','Wahlrecht für alle','Bau von Autobahnen'], r:1, e:''},
    {f:'Was geschah in der Nacht vom 9. auf den 10. November 1938?', a:['Fall der Mauer','Novemberpogrome gegen Juden','Hitlerputsch','Reichstagsbrand'], r:1, e:''},
    {f:'Was sind Stolpersteine?', a:['Hindernisse auf der Straße','Gedenksteine für NS-Opfer vor ihren letzten Wohnungen','Grenzsteine','Grabsteine'], r:1, e:''},
    {f:'Welche Gruppen wurden außer Juden ebenfalls verfolgt?', a:['nur Kommunisten','Sinti und Roma, Menschen mit Behinderung, Homosexuelle, politische Gegner u. a.','niemand','nur Ausländer'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Boykott jüdischer Geschäfte', j:1933.25, jt:'1. April 1933'},
    {t:'Nürnberger Gesetze', j:1935.7, jt:'Sept. 1935'},
    {t:'„J“-Stempel in Pässen', j:1938.77, jt:'Okt. 1938'},
    {t:'Novemberpogrome', j:1938.86, jt:'9./10. Nov. 1938'},
    {t:'Pflicht zum Tragen des „Judensterns“', j:1941.7, jt:'Sept. 1941'},
    {t:'Verbot der Auswanderung', j:1941.8, jt:'Okt. 1941'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Stufen der Entrechtung', anweisung:'Was betraf eher Beruf und Besitz, was den Alltag?', kategorien:['Beruf und Besitz','Alltag und Freiheit'], items:[['Entlassung jüdischer Beamter',0],['Verbot von Kinobesuchen',1],['„Sühneleistung“ von einer Milliarde',0],['Ausgangssperre ab 20 Uhr',1],['Schließung jüdischer Geschäfte',0],['Abgabe der Radios',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Der Judenhass heißt {Antisemitismus}. 1935 wurden die {Nürnberger} Gesetze beschlossen. In der Nacht zum 10. November 1938 wurden {Synagogen} angezündet. Rund 30.000 jüdische Männer kamen in {Konzentrationslager}. In {Laupheim} erinnert ein Museum an Christen und Juden. Vor vielen Häusern liegen heute {Stolpersteine}.', extra:['Rassismus','Münchner','Kirchen','Gefängnisse','Ulm','Grenzsteine']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Laupheim','Synagoge 1938 niedergebrannt, heute Museum zu Christen und Juden'],['Rexingen','Gruppenauswanderung nach Palästina (Shavei Zion)'],['Hechingen','restaurierte Synagoge in Hohenzollern'],['Gailingen','fast zur Hälfte jüdisches Dorf am Hochrhein'],['Julius Hirsch','jüdischer Nationalspieler aus Karlsruhe']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die „Rassen“-Lehre der Nationalsozialisten war wissenschaftlich begründet.', false, 'Sie war erfunden und falsch.'],
      ['Die Feuerwehr löschte 1938 meist nur die Nachbarhäuser der Synagogen.', true, ''],
      ['Alle deutschen Juden konnten rechtzeitig auswandern.', false, 'Etwa die Hälfte; viele Länder nahmen nur wenige auf.'],
      ['Mit Kindertransporten wurden rund 10.000 jüdische Kinder nach Großbritannien gerettet.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erstelle einen Zeitstrahl der Entrechtung der Juden von 1933 bis 1941.'],
  blatt:[
    {typ:'recherche', stufe:1, titel:'Stolpersteine in meiner Nähe', auftrag:'Finde heraus, ob es in deinem Wohn- oder Schulort Stolpersteine gibt. Suche einen Stein, notiere Name, Daten und Schicksal, und recherchiere mehr über diesen Menschen.', fragen:['Wo liegt der Stein?','Wer hat hier gewohnt?','Was geschah mit der Person?','Wer hat den Stein verlegen lassen?'], links:[{titel:'Stolpersteine (Gunter Demnig)', url:'https://www.stolpersteine.eu'}, {titel:'Gedenkbuch des Bundesarchivs', url:'https://www.bundesarchiv.de/gedenkbuch'}]},
    {typ:'steckbrief', stufe:2, titel:'Ein Leben, das zerstört wurde', auftrag:'Erstelle einen biografischen Steckbrief zu einer jüdischen Person aus dem Südwesten (z. B. Julius Hirsch, eine Familie aus Laupheim, Haigerloch oder Buttenhausen). Achte auf das Leben vor 1933 – nicht nur auf das Ende.', vorlageTitel:'Biografie', felder:['Name, Lebensdaten','Wohnort, Familie','Beruf, Hobbys, Vereine','Was änderte sich ab 1933?','Was geschah 1938?','Weiteres Schicksal','Wie wird heute an sie/ihn erinnert?']},
    {typ:'recherche', stufe:3, titel:'Eine jüdische Landgemeinde', auftrag:'Recherchiere die Geschichte einer jüdischen Gemeinde in der Region (Haigerloch, Hechingen, Buttenhausen, Laupheim, Rexingen, Gailingen). Gestalte eine Präsentation: Leben vor 1933, Verfolgung, Erinnerung heute.', fragen:['Seit wann lebten dort Juden?','Wie war das Zusammenleben?','Was geschah 1933–1945?','Welche Gedenkstätte gibt es?'], links:[{titel:'Alemannia Judaica – Jüdische Geschichte im süddeutschen Raum', url:'https://www.alemannia-judaica.de'}, {titel:'Gedenkstätten in Baden-Württemberg', url:'https://www.gedenkstaetten-bw.de'}, {titel:'Museum zur Geschichte von Christen und Juden, Laupheim', url:'https://www.museum-laupheim.de'}]}
  ],
  lehrer:'Sehr starker Regionalbezug (Hohenzollern, Alb, Oberschwaben). Opfer als Menschen mit Leben vor der Verfolgung zeigen; keine Einfühlungs-Rollenspiele. Stolperstein-Projekt empfohlen.',
  quellen:[
    {titel:'Alemannia Judaica', url:'https://www.alemannia-judaica.de'},
    {titel:'Gedenkstätten in Baden-Württemberg (LpB)', url:'https://www.gedenkstaetten-bw.de'},
    {titel:'Saul Friedländer: Das Dritte Reich und die Juden. München: C. H. Beck'},
    {titel:'Yad Vashem – Lernmaterialien (deutsch)', url:'https://www.yadvashem.org/de.html'},
    {titel:'Stolpersteine', url:'https://www.stolpersteine.eu'}
  ]
};
})();
