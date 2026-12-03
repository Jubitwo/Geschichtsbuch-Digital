/* Epoche 7: Erster Weltkrieg und Weimarer Republik – Teil 3 (Goldene Zwanziger, Ende der Republik) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['wr-zwanziger'] = {
  mira:'Bubikopf, Charleston, Radio und Kino – nach Krieg und Inflation atmen viele Menschen auf. Junge Frauen tragen kurze Haare und arbeiten im Büro. In Stuttgart entsteht eine Siedlung mit weißen Flachdachhäusern, über die ganz Europa spricht. Die „Goldenen Zwanziger“ – aber golden war längst nicht alles.',
  miraStimmung:'staunt',
  bilder:['weissenhof','stresemann'],
  text:[
    '## Stabilität auf Pump',
    'Nach 1923 erholte sich die Wirtschaft. Mit dem **Dawes-Plan** (1924) wurden die Reparationen an die Leistungsfähigkeit Deutschlands angepasst; **amerikanische Kredite** flossen ins Land. Fabriken wurden modernisiert, Löhne stiegen, die Arbeitslosigkeit sank. Allerdings hing der Aufschwung stark an **kurzfristigen Krediten** aus den USA – was später gefährlich werden sollte.',
    '## Stresemann und die Versöhnung',
    'Außenminister **Gustav Stresemann** (DVP) setzte auf **Verständigung** mit den früheren Kriegsgegnern. Im **Vertrag von Locarno** (1925) erkannte Deutschland seine Westgrenze zu Frankreich und Belgien an. **1926** wurde Deutschland in den **Völkerbund** aufgenommen, eine Vorläuferorganisation der Vereinten Nationen. Stresemann und sein französischer Kollege **Aristide Briand** erhielten dafür den **Friedensnobelpreis**. Stresemann starb im Oktober 1929 – wenige Wochen vor dem Beginn der Weltwirtschaftskrise.',
    '## Neue Medien, neue Freizeit',
    'Die Zwanzigerjahre brachten eine **moderne Massenkultur**. **1923** begann in Deutschland der **Rundfunk**; 1932 gab es schon über vier Millionen angemeldete Radios. In den Städten entstanden prächtige **Kinopaläste**; 1929 kam der **Tonfilm**. Filme wie „Metropolis“ (1927) von Fritz Lang wurden weltberühmt. **Sport** wurde zum Massenvergnügen: Fußball, Boxen, Radrennen. Die **Achtstundentag** ließ mehr Freizeit. Man tanzte **Charleston** und hörte **Jazz** aus Amerika.',
    '## Die „Neue Frau“',
    'Viele junge Frauen arbeiteten nun als **Sekretärinnen**, **Verkäuferinnen** oder **Telefonistinnen**. Sie verdienten eigenes Geld, trugen **Bubikopf** und kurze Röcke, rauchten in der Öffentlichkeit und gingen allein aus. Dieses Bild der „**Neuen Frau**“ prägte Zeitschriften und Filme. Die Wirklichkeit sah für die meisten Frauen anders aus: Sie verdienten weniger als Männer, mussten nach der Heirat oft aufhören zu arbeiten und waren weiterhin für Haushalt und Kinder zuständig.',
    '## Kunst und Architektur',
    'Künstlerinnen und Künstler probierten Neues aus. Das **Bauhaus** in Weimar und Dessau verband Kunst, Handwerk und Technik: klare Formen, Funktion vor Schmuck. Maler wie **Otto Dix** (aus Gera, ab 1936 am Bodensee lebend) zeigten schonungslos Kriegsversehrte und das Großstadtleben. Schriftsteller wie **Erich Kästner** oder **Bertolt Brecht** schrieben für ein großes Publikum.',
    '## Schattenseiten',
    'Golden waren die Zwanziger nicht für alle. Viele Bauern steckten in einer **Agrarkrise**, Kriegsversehrte und Witwen lebten in Armut, die Arbeitslosigkeit sank nie unter eine Million. Konservative und Nationalisten lehnten die moderne Kultur als „undeutsch“ und „zersetzend“ ab und hetzten gegen Jazz, Frauen mit Bubikopf und jüdische Künstler. Die Demokratie blieb für viele Menschen fremd.'
  ],
  einfach:[
    'Nach 1923 ging es der Wirtschaft **besser** – auch durch **Kredite aus den USA**.',
    'Außenminister **Stresemann** schloss Frieden mit den Nachbarn. Deutschland kam in den **Völkerbund**.',
    'Es gab neue Medien: **Radio** und **Kino**.',
    'Junge **Frauen** arbeiteten im Büro, trugen kurze Haare und gingen allein aus.',
    'In **Stuttgart** baute man die moderne **Weißenhofsiedlung**.',
    'Aber nicht allen ging es gut. Und viele Menschen mochten die **Demokratie** nicht.'
  ],
  vertiefung:[
    {titel:'Die Weißenhofsiedlung in Stuttgart', text:[
      '**1927** baute der **Deutsche Werkbund** in Stuttgart eine Mustersiedlung für eine Bauausstellung: die **Weißenhofsiedlung**. Siebzehn berühmte Architekten aus mehreren Ländern – darunter **Le Corbusier**, **Ludwig Mies van der Rohe** und **Walter Gropius** – entwarfen 21 Häuser mit über 60 Wohnungen, mit Flachdächern, großen Fenstern und hellen Räumen. Sie sollten zeigen, wie modernes, gesundes und bezahlbares Wohnen aussehen kann.',
      'Viele Stuttgarter spotteten über die „Araberdorf“-Siedlung; die Nationalsozialisten wollten sie später abreißen. Heute gehören zwei Häuser von Le Corbusier zum **UNESCO-Welterbe**.'
    ]}
  ],
  region:{titel:'Der Südwesten in den Zwanzigern', text:'In **Stuttgart** entstanden die **Weißenhofsiedlung** (1927) und der **Tagblatt-Turm** (1928), eines der ersten Hochhäuser Deutschlands aus Sichtbeton. **Daimler** und **Benz** schlossen sich 1926 zur **Daimler-Benz AG** zusammen. Mit dem **Süddeutschen Rundfunk** (ab 1924) kam das Radio in die Wohnzimmer. Auf der Alb und in Oberschwaben blieb das Leben dagegen ländlich-traditionell; viele Bauern verschuldeten sich in der Agrarkrise.'},
  wusstest:[
    'Die erste Rundfunksendung in Deutschland ging am **29. Oktober 1923** aus Berlin über den Äther.',
    'Der Bubikopf war so umstritten, dass manche Arbeitgeber Frauen mit kurzen Haaren entließen.',
    'Das berühmte Monster **„Nosferatu“** (1922) war einer der ersten Horrorfilme der Welt – ein deutscher Stummfilm.'
  ],
  quelle:{
    titel:'Neues Bauen: die Weißenhofsiedlung',
    bild:'weissenhof',
    einleitung:'Das Foto zeigt Häuser der Weißenhofsiedlung in Stuttgart, gebaut 1927 für die Ausstellung „Die Wohnung“ des Deutschen Werkbunds.',
    fragen:['Beschreibe die Häuser (Form, Dach, Fenster, Farbe, Schmuck).', 'Vergleiche mit Häusern in deinem Wohnort, die um 1900 gebaut wurden.', 'Welche Ideen vom Wohnen stecken dahinter (Licht, Luft, Funktion)?', 'Warum lehnten Konservative und Nationalsozialisten diese Architektur ab?'],
    hilfe:'Kubische Formen, Flachdächer, weiß verputzt, große Fensterbänder, Dachterrassen, kein Schmuck. Häuser um 1900: Spitzdach, Stuck, Erker, kleine Fenster. Ideen: Licht, Luft, Sonne, Hygiene, Funktion, Bezahlbarkeit, internationale Moderne. Ablehnung: „undeutsch“, „orientalisch“, international, modern, Symbol der Republik; Nationalsozialisten bevorzugten Satteldach und Heimatstil.'
  },
  glossar:[
    ['Dawes-Plan','Neuregelung der Reparationen 1924 mit US-Krediten.'],
    ['Völkerbund','Internationale Organisation zur Friedenssicherung (1920–1946).'],
    ['Massenkultur','Unterhaltung und Medien für ein großes Publikum (Radio, Kino, Sport).'],
    ['Neue Frau','Bild der selbstständigen, berufstätigen Frau in den 1920er-Jahren.'],
    ['Bauhaus','Kunstschule (1919–1933) für modernes Design und Architektur.']
  ],
  merksatz:'Nach 1924 stabilisierte sich die Weimarer Republik: Der Dawes-Plan und US-Kredite belebten die Wirtschaft, Außenminister Stresemann setzte auf Verständigung (Locarno 1925, Völkerbund 1926). Radio, Kino, Sport und das Bild der „Neuen Frau“ prägten eine moderne Massenkultur; in Stuttgart entstand 1927 die Weißenhofsiedlung. Doch der Aufschwung stand auf Pump, und viele Menschen lehnten die Moderne und die Demokratie ab.',
  quiz:[
    {f:'Was ermöglichte den Aufschwung nach 1924?', a:['Kolonien','Dawes-Plan und US-Kredite','die Inflation','der Krieg'], r:1, e:''},
    {f:'Wofür erhielt Stresemann den Friedensnobelpreis?', a:['für die Inflation','für die Verständigung mit Frankreich','für das Radio','für den Versailler Vertrag'], r:1, e:''},
    {f:'Was war neu in den Zwanzigern?', a:['Rundfunk und Tonfilm','Eisenbahn','Buchdruck','Dampfmaschine'], r:0, e:''},
    {f:'Was ist die Weißenhofsiedlung?', a:['ein Schloss','eine moderne Mustersiedlung in Stuttgart','ein Bauernhof','eine Fabrik'], r:1, e:''},
    {f:'Warum waren die Zwanziger nicht für alle „golden“?', a:['Es gab Agrarkrise, Armut und Ablehnung der Demokratie.','Es war zu warm.','Es gab kein Geld mehr.','Es war Krieg.'], r:0, e:''}
  ],
  sortieren:{items:[
    {t:'Erste Rundfunksendung', j:1923.83, jt:'Okt. 1923'},
    {t:'Dawes-Plan', j:1924.6, jt:'1924'},
    {t:'Vertrag von Locarno', j:1925.8, jt:'1925'},
    {t:'Aufnahme in den Völkerbund', j:1926.7, jt:'1926'},
    {t:'Weißenhofsiedlung in Stuttgart', j:1927.5, jt:'1927'},
    {t:'Tod Stresemanns', j:1929.75, jt:'Okt. 1929'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Licht und Schatten', anweisung:'Gehört das zu den „goldenen“ Seiten oder zu den Schattenseiten?', kategorien:['golden','Schattenseite'], items:[['steigende Löhne',0],['Abhängigkeit von US-Krediten',1],['Kino und Radio',0],['Agrarkrise und verschuldete Bauern',1],['Aufnahme in den Völkerbund',0],['Hetze gegen moderne Kultur',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'1924 regelte der {Dawes}-Plan die Reparationen neu. Außenminister war {Stresemann}. 1926 trat Deutschland dem {Völkerbund} bei. 1929 kam der {Tonfilm}. In Stuttgart entstand die {Weißenhofsiedlung}. Die Kunstschule in Weimar und Dessau hieß {Bauhaus}.', extra:['Young','Ebert','Nato','Farbfilm','Bauakademie']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Gustav Stresemann','Außenminister, Friedensnobelpreis'],['Le Corbusier','Architekt in der Weißenhofsiedlung'],['Fritz Lang','Regisseur von „Metropolis“'],['Otto Dix','Maler, zeigte Kriegsversehrte'],['Walter Gropius','Gründer des Bauhauses']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Alle Frauen lebten in den Zwanzigern wie die „Neue Frau“.', false, 'Das war eher ein Bild aus Medien und Großstadt.'],
      ['Der Aufschwung hing stark von amerikanischen Krediten ab.', true, ''],
      ['Zwei Häuser der Weißenhofsiedlung sind UNESCO-Welterbe.', true, 'Die Häuser von Le Corbusier.'],
      ['Daimler und Benz fusionierten 1926.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Lege eine Tabelle an: „Golden“ – „Schattenseiten“ der Zwanzigerjahre.'],
  blatt:[
    {typ:'plakat', stufe:1, titel:'Kinoplakat der Zwanziger', auftrag:'Gestalte ein Kinoplakat im Stil der 1920er-Jahre (Art déco) für einen erfundenen Film.', kriterien:['typische Schrift und Formen','Titel, Darsteller, Kino','Bezug zur Zeit (Großstadt, Technik, Neue Frau)']},
    {typ:'schreiben', stufe:2, titel:'Die Neue Frau', auftrag:'Schreibe einen Dialog zwischen einer 20-jährigen Sekretärin mit Bubikopf und ihrer Großmutter im Jahr 1927 über Arbeit, Kleidung, Freizeit und Heirat.', kriterien:['zwei Sichtweisen','historische Details','Wandel der Frauenrolle deutlich']},
    {typ:'recherche', stufe:3, titel:'Weißenhof und Bauhaus heute', auftrag:'Recherchiere die Weißenhofsiedlung oder das Bauhaus. Finde Gebäude oder Möbel in deiner Umgebung, die vom Neuen Bauen beeinflusst sind. Erstelle eine kleine Präsentation mit Fotos.', fragen:['Was sind die Merkmale?','Welche Architekten?','Wo findest du heute Bauhaus-Ideen (Möbel, Häuser, Schriften)?'], links:[{titel:'Weissenhofmuseum Stuttgart', url:'https://www.weissenhofmuseum.de'}, {titel:'Bauhaus Kooperation', url:'https://www.bauhauskooperation.de'}, KLEX('Bauhaus')]}
  ],
  lehrer:'Regionalbezug Weißenhof (Exkursion Stuttgart). Ambivalenz der Zwanziger betonen. Brücke Kunst/Technik.',
  quellen:[
    {titel:'Weissenhofmuseum im Haus Le Corbusier, Stuttgart', url:'https://www.weissenhofmuseum.de'},
    {titel:'Detlev J. K. Peukert: Die Weimarer Republik. Krisenjahre der Klassischen Moderne. Frankfurt: Suhrkamp'},
    {titel:'Deutsches Historisches Museum: LeMO Weimarer Republik', url:'https://www.dhm.de/lemo'},
    PW('Goldene Zwanziger'),
    KLEX('Weimarer Republik')
  ]
};

GB.themen['wr-ende'] = {
  mira:'Oktober 1929: An der New Yorker Börse brechen die Kurse ein. Wenige Monate später verlieren in Deutschland Millionen Menschen ihre Arbeit. Verzweiflung und Wut wachsen – und Parteien, die die Demokratie abschaffen wollen, werden immer stärker. Am 30. Januar 1933 wird Adolf Hitler Reichskanzler. Wie konnte das passieren? Das ist eine der wichtigsten Fragen der deutschen Geschichte.',
  miraStimmung:'ernst',
  bilder:['arbeitslose','wahlplakate_1932'],
  text:[
    '## Der Schwarze Donnerstag',
    'Ende **Oktober 1929** stürzten an der **New Yorker Börse** die Aktienkurse ab. Viele Anleger verloren alles, Banken gingen pleite. Amerikanische Banken forderten ihre **Kredite** aus Europa zurück – auch aus Deutschland. Deutsche Firmen konnten ihre Schulden nicht bezahlen, produzierten weniger und entließen Arbeiter. Weil viele Länder ihre Wirtschaft mit **Zöllen** abschotteten, brach der Welthandel ein. Die **Weltwirtschaftskrise** hatte begonnen.',
    '## Massenarbeitslosigkeit',
    'In Deutschland stieg die Zahl der Arbeitslosen von etwa 1,9 Millionen (Jahresdurchschnitt 1929) auf über **6 Millionen** Anfang **1932** – fast jeder dritte Arbeiter hatte keine Stelle, dazu kamen viele, die nicht gemeldet waren. Die Arbeitslosenunterstützung war gering und wurde gekürzt. Familien hungerten, konnten die Miete nicht zahlen; Menschen standen in langen Schlangen vor Suppenküchen. Mit einem Schild um den Hals „**Suche Arbeit jeder Art**“ boten sich Männer auf der Straße an. Viele junge Menschen sahen keine Zukunft.',
    '## Das Parlament ist gelähmt',
    'Im **März 1930** zerbrach die letzte von einer Reichstagsmehrheit getragene Regierung (Große Koalition unter Hermann Müller, SPD) am Streit über die Arbeitslosenversicherung. Reichspräsident **Paul von Hindenburg**, ein ehemaliger Feldmarschall und Monarchist, ernannte nun Kanzler, die **ohne Mehrheit im Reichstag** regierten – mit **Notverordnungen** nach **Artikel 48** (**Präsidialkabinette**). Reichskanzler **Heinrich Brüning** (Zentrum) kürzte Löhne, Gehälter und Sozialleistungen, um den Haushalt auszugleichen. Das verschärfte die Not. Wenn der Reichstag widersprach, löste Hindenburg ihn auf.',
    '## Die Radikalen werden stark',
    'Bei der Reichstagswahl im **September 1930** stieg die **NSDAP** von 2,6 % auf **18,3 %**. Auch die **KPD** wuchs. Die NSDAP versprach Arbeit und Brot, eine „Volksgemeinschaft“ und die „Befreiung vom Versailler Diktat“; sie hetzte gegen Juden, Demokraten und Kommunisten. Mit Massenaufmärschen, Flugzeug-Wahlkampf und Propaganda erreichte sie viele Menschen. Ihre Kampftruppe, die **SA**, lieferte sich Straßenschlachten mit Kommunisten. Im **Juli 1932** wurde die NSDAP mit **37,3 %** die stärkste Partei. NSDAP und KPD, die die Republik beide abschaffen wollten, hatten zusammen die Mehrheit im Reichstag.',
    '## Der Weg zum 30. Januar 1933',
    'Hitler forderte das Kanzleramt. Hindenburg lehnte zunächst ab. Brüning wurde 1932 durch **Franz von Papen** ersetzt, dieser durch General **Kurt von Schleicher**. Bei der Wahl im **November 1932** verlor die NSDAP Stimmen (33,1 %); sie hatte Geldsorgen. Doch Papen, konservative Politiker, Großgrundbesitzer und einige Industrielle drängten Hindenburg, Hitler zu ernennen – sie glaubten, ihn in einem Kabinett mit konservativen Ministern „**einrahmen**“ und benutzen zu können. Am **30. Januar 1933** ernannte Hindenburg **Adolf Hitler** zum **Reichskanzler**. Die Konservativen hatten sich schwer getäuscht: Innerhalb weniger Monate zerstörte Hitler die Demokratie.',
    '## Warum scheiterte Weimar?',
    'Es gab nicht die eine Ursache. Zusammen wirkten: die Belastungen durch Kriegsniederlage, Versailler Vertrag und Dolchstoßlegende; die Erfahrung von Inflation und Weltwirtschaftskrise; Schwächen der Verfassung (Artikel 48, starker Präsident); Parteien, die keine Kompromisse fanden; viele Eliten in Militär, Justiz und Verwaltung, die die Demokratie ablehnten; die Propaganda und Gewalt der Nationalsozialisten – und die Entscheidung einer kleinen Gruppe um Hindenburg. Die Weimarer Republik war eine „**Demokratie ohne genug Demokraten**“. Das **Grundgesetz** von 1949 versucht, aus diesen Fehlern zu lernen.'
  ],
  einfach:[
    '**1929** begann in den USA eine große **Wirtschaftskrise**. Sie erfasste die ganze Welt.',
    'In Deutschland waren **1932** über **6 Millionen** Menschen **arbeitslos**.',
    'Die Parteien im Reichstag fanden keine Mehrheit. Der Reichspräsident **Hindenburg** regierte mit **Notverordnungen**.',
    'Die **NSDAP** von Adolf Hitler wurde immer stärker. 1932 war sie die **stärkste Partei**.',
    'Am **30. Januar 1933** machte Hindenburg **Hitler** zum **Reichskanzler**.',
    'Konservative Politiker glaubten, sie könnten Hitler kontrollieren. Das war ein schwerer Irrtum.',
    'Die Demokratie scheiterte aus **vielen Gründen**.'
  ],
  vertiefung:[
    {titel:'Wer wählte die NSDAP?', text:[
      'Lange glaubte man, vor allem der **Mittelstand** habe die NSDAP gewählt. Wahlforscher wie **Jürgen W. Falter** haben gezeigt: Die NSDAP wurde von Menschen aus **allen Schichten** gewählt – Bauern, Beamte, Selbstständige, Angestellte, auch viele Arbeiter. Sie war eine „**Volkspartei des Protests**“.',
      'Weniger erfolgreich war sie bei **Katholiken**, die oft dem Zentrum treu blieben, und bei Arbeitern, die fest in SPD und KPD verankert waren. Evangelische, ländliche Gegenden wählten dagegen besonders häufig NSDAP. Gründe waren Angst vor sozialem Abstieg, Hass auf den Versailler Vertrag, Wunsch nach einem „starken Mann“ – und bei vielen auch Antisemitismus.'
    ]}
  ],
  region:{titel:'Württemberg, Baden und Hohenzollern 1930–1933', text:'Im Südwesten schnitt die NSDAP bei den Reichstagswahlen meist **schwächer** ab als im Reichsdurchschnitt. In katholischen Gegenden wie **Oberschwaben** und **Hohenzollern** blieb die **Zentrumspartei** stark. In evangelischen, ländlichen Gebieten Württembergs und Badens dagegen erzielte die NSDAP hohe Ergebnisse. Württembergs Staatspräsident **Eugen Bolz** (Zentrum, aus Rottenburg) regierte bis März 1933; er wurde später als Mitglied des Widerstands gegen Hitler 1945 hingerichtet.'},
  wusstest:[
    'Hitler war bis 1932 **staatenlos**; erst im Februar 1932 erhielt er durch eine Ernennung zum braunschweigischen Beamten die deutsche Staatsbürgerschaft.',
    'Bei der Reichspräsidentenwahl **1932** unterstützte sogar die SPD den Monarchisten Hindenburg – um Hitler als Präsidenten zu verhindern.',
    'Die NSDAP erreichte in freien Wahlen **nie** eine absolute Mehrheit.'
  ],
  quelle:{
    titel:'Reichstagswahlen 1928–1932 (Stimmenanteile in %)',
    bild:'wahlplakate_1932',
    einleitung:'Mai 1928 – Sept. 1930 – Juli 1932 – Nov. 1932: NSDAP 2,6 – 18,3 – 37,3 – 33,1 · KPD 10,6 – 13,1 – 14,3 – 16,9 · SPD 29,8 – 24,5 – 21,6 – 20,4 · Zentrum (mit BVP) 15,2 – 14,8 – 15,6 – 15,0 · DNVP 14,2 – 7,0 – 5,9 – 8,3 · liberale Parteien (DDP/DStP, DVP) 13,6 – 8,5 – 2,2 – 2,9. Das Bild zeigt Wahlplakate an einer Berliner Litfaßsäule um 1930.',
    fragen:['Welche Parteien gewinnen, welche verlieren zwischen 1928 und 1932?', 'Erkläre den Anstieg der NSDAP mit der Weltwirtschaftskrise.', 'Wie viel Prozent hatten NSDAP und KPD im Juli 1932 zusammen? Was bedeutete das für den Reichstag?', 'Die NSDAP verlor im November 1932 Stimmen. Warum wurde Hitler trotzdem Reichskanzler?'],
    hilfe:'Gewinner: NSDAP (stark), KPD; Verlierer: liberale Parteien, DNVP, SPD; Zentrum stabil. Mit Arbeitslosigkeit und Not wächst der Protest; die NSDAP verspricht einfache Lösungen und gibt Sündenböcke. Juli 1932: 37,3 + 14,3 = 51,6 % → eine Mehrheit von Parteien, die die Republik ablehnten; keine demokratische Regierung mit Mehrheit möglich. Hitler wurde nicht gewählt, sondern ernannt: Hindenburg und konservative Berater (Papen) glaubten, ihn kontrollieren zu können.'
  },
  glossar:[
    ['Weltwirtschaftskrise','Weltweiter wirtschaftlicher Zusammenbruch ab 1929.'],
    ['Präsidialkabinett','Regierung, die nur vom Vertrauen des Reichspräsidenten abhängt und mit Notverordnungen regiert.'],
    ['NSDAP','Nationalsozialistische Deutsche Arbeiterpartei unter Adolf Hitler.'],
    ['SA','Sturmabteilung, Kampftruppe der NSDAP.'],
    ['Propaganda','Gezielte Beeinflussung der Meinung vieler Menschen.']
  ],
  merksatz:'Die Weltwirtschaftskrise ab 1929 führte in Deutschland zu über sechs Millionen Arbeitslosen. Weil die Parteien keine Mehrheit mehr fanden, regierten ab 1930 Präsidialkabinette mit Notverordnungen. NSDAP und KPD wurden stark; im Juli 1932 wurde die NSDAP stärkste Partei. Am 30. Januar 1933 ernannte Reichspräsident Hindenburg auf Drängen konservativer Kreise Adolf Hitler zum Reichskanzler. Die Republik scheiterte an vielen Ursachen zugleich.',
  quiz:[
    {f:'Wo begann die Weltwirtschaftskrise?', a:['in Berlin','an der New Yorker Börse','in London','in Moskau'], r:1, e:''},
    {f:'Wie viele Arbeitslose gab es Anfang 1932 in Deutschland?', a:['etwa 600.000','etwa 2 Millionen','über 6 Millionen','über 20 Millionen'], r:2, e:''},
    {f:'Was ist ein Präsidialkabinett?', a:['eine Regierung mit Mehrheit im Reichstag','eine Regierung, die mit Notverordnungen des Präsidenten regiert','ein Möbelstück','eine Partei'], r:1, e:''},
    {f:'Wie viel Prozent erreichte die NSDAP im Juli 1932?', a:['18,3 %','33,1 %','37,3 %','51 %'], r:2, e:''},
    {f:'Wer ernannte Hitler zum Reichskanzler?', a:['das Volk direkt','der Reichstag','Reichspräsident Hindenburg','Stresemann'], r:2, e:''}
  ],
  sortieren:{items:[
    {t:'Börsenkrach in New York', j:1929.82, jt:'Okt. 1929'},
    {t:'Brüning wird Reichskanzler (Präsidialkabinett)', j:1930.25, jt:'März 1930'},
    {t:'NSDAP erreicht 18,3 %', j:1930.7, jt:'Sept. 1930'},
    {t:'NSDAP wird stärkste Partei', j:1932.55, jt:'Juli 1932'},
    {t:'NSDAP verliert Stimmen', j:1932.85, jt:'Nov. 1932'},
    {t:'Hitler wird Reichskanzler', j:1933.08, jt:'30. Jan. 1933'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Warum scheiterte Weimar?', anweisung:'Ordne die Ursachen ein.', kategorien:['wirtschaftlich','politisch/Verfassung','gesellschaftlich/Mentalität'], items:[['Massenarbeitslosigkeit',0],['Artikel 48',1],['Dolchstoßlegende',2],['Abzug der US-Kredite',0],['keine Sperrklausel, viele Parteien',1],['Eliten lehnten Demokratie ab',2],['Inflation 1923',0],['Wunsch nach einem „starken Mann“',2]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'1929 brachen die Kurse an der Börse in {New York} ein. 1932 gab es über sechs Millionen {Arbeitslose}. Reichskanzler {Brüning} regierte mit Notverordnungen. Reichspräsident war {Hindenburg}. Im Juli 1932 wurde die {NSDAP} stärkste Partei. Am 30. Januar {1933} wurde Hitler Reichskanzler.', extra:['London','Stresemann','Ebert','SPD','1932']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Paul von Hindenburg','Reichspräsident, ernannte Hitler'],['Heinrich Brüning','Kanzler, Sparpolitik mit Notverordnungen'],['Franz von Papen','drängte Hindenburg zur Ernennung Hitlers'],['Kurt von Schleicher','letzter Kanzler vor Hitler'],['Eugen Bolz','württembergischer Staatspräsident (Zentrum)']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Hitler wurde vom Volk direkt zum Reichskanzler gewählt.', false, 'Er wurde von Hindenburg ernannt.'],
      ['Die NSDAP erreichte nie eine absolute Mehrheit in freien Wahlen.', true, ''],
      ['Im Juli 1932 hatten NSDAP und KPD zusammen eine Mehrheit.', true, '51,6 %.'],
      ['Im katholischen Oberschwaben war das Zentrum stark.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne ein Säulendiagramm der Wahlergebnisse von NSDAP, KPD und SPD 1928–1932.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Wahlergebnisse als Diagramm', auftrag:'Zeichne ein Liniendiagramm der Wahlergebnisse 1928–1932 (NSDAP, KPD, SPD, Zentrum) und markiere den Beginn der Weltwirtschaftskrise.', kriterien:['Achsen beschriftet','vier Linien mit Legende','Krisenbeginn markiert','Auswertung in zwei Sätzen']},
    {typ:'textarbeit', stufe:2, titel:'Ursachen-Mindmap', auftrag:'Erstelle eine große Mindmap „Warum scheiterte die Weimarer Republik?“ mit mindestens acht Ursachen aus allen Themen dieser Epoche. Gewichte sie: Welche drei waren am wichtigsten? Begründe.', schritte:['Ursachen sammeln (Versailles, Dolchstoß, Inflation, Weltwirtschaftskrise, Art. 48, Eliten, Propaganda, Hindenburg …)','Mindmap mit Ästen gestalten','drei wichtigste markieren','Begründung schreiben']},
    {typ:'recherche', stufe:3, titel:'Weimar und heute', auftrag:'Recherchiere, welche Lehren das Grundgesetz aus Weimar gezogen hat (wehrhafte Demokratie, Parteiverbot, 5-%-Hürde, konstruktives Misstrauensvotum). Diskutiere: Sind die Lehren heute noch wichtig?', fragen:['Was bedeutet „wehrhafte Demokratie“?','Welche Artikel?','Was tut der Verfassungsschutz?','Wo siehst du heute Gefahren für die Demokratie?'], links:[{titel:'bpb: Weimarer Republik', url:'https://www.bpb.de'}, {titel:'Weimarer Republik e. V. / Haus der Weimarer Republik', url:'https://www.hdwr.de'}, KLEX('Weimarer Republik')]}
  ],
  lehrer:'Multikausalität ausdrücklich. Gegenwartsbezug wehrhafte Demokratie. Regionalbezug Zentrum in Oberschwaben/Hohenzollern, Eugen Bolz. Wahldaten als Diagrammarbeit.',
  quellen:[
    {titel:'Jürgen W. Falter: Hitlers Wähler. Frankfurt: Campus (Neuausgabe 2020)'},
    {titel:'Heinrich August Winkler: Weimar 1918–1933. München: C. H. Beck'},
    {titel:'Haus der Weimarer Republik, Weimar', url:'https://www.hdwr.de'},
    {titel:'Deutsches Historisches Museum: LeMO Weltwirtschaftskrise', url:'https://www.dhm.de/lemo'},
    PW('Weimarer Republik'),
    KLEX('Weimarer Republik')
  ]
};
})();
