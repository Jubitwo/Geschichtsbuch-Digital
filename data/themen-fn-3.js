/* Epoche 5: Frühe Neuzeit – Teil 3 (Dreißigjähriger Krieg, Absolutismus, Sklavenhandel) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['fn-dreissig'] = {
  mira:'Ein Krieg, der dreißig Jahre dauert. Kinder, die nie Frieden erlebt haben. Dörfer, in denen niemand mehr lebt. In Württemberg starb mehr als die Hälfte der Menschen. Der Dreißigjährige Krieg war für Deutschland die größte Katastrophe vor den Weltkriegen.',
  miraStimmung:'ernst',
  bilder:['callot_galgenbaum','westfaelischer_friede'],
  text:[
    '## Ein Fenstersturz in Prag',
    'Nach dem Augsburger Religionsfrieden blieben die Spannungen zwischen katholischen und evangelischen Fürsten groß. Sie gründeten Bündnisse: die evangelische **Union** und die katholische **Liga**. In **Böhmen**, das zum Reich der Habsburger gehörte, fürchteten die evangelischen Adligen um ihre Religionsfreiheit. Am **23. Mai 1618** warfen sie in Prag zwei kaiserliche Statthalter aus einem Fenster der Burg (**Prager Fenstersturz**). Die beiden überlebten, aber damit begann ein Aufstand – und ein Krieg, der **30 Jahre** dauern sollte.',
    '## Vom Glaubenskrieg zum Machtkampf',
    'Anfangs ging es vor allem um **Religion**: Katholiken gegen Protestanten. Doch bald mischten sich ausländische Mächte ein. Das evangelische **Dänemark** und später **Schweden** unter König **Gustav II. Adolf** griffen ein, um die Protestanten zu unterstützen – aber auch, um selbst Gebiete zu gewinnen. Gustav Adolf fiel 1632 in der Schlacht bei **Lützen**. Das katholische **Frankreich** unterstützte sogar die evangelischen Schweden, weil es die Macht der katholischen Habsburger schwächen wollte. Spätestens da ging es nicht mehr um den Glauben, sondern um **Macht**.',
    'Auf kaiserlicher Seite war der Feldherr **Albrecht von Wallenstein** besonders mächtig. Er stellte auf eigene Kosten riesige Heere auf und wurde dadurch sehr reich. Der Kaiser misstraute ihm schließlich und ließ ihn 1634 ermorden.',
    '## Der Krieg ernährt den Krieg',
    'Die Heere bestanden meist aus **Söldnern**, die für Geld kämpften – egal für welche Seite. Bezahlt wurden sie oft nicht; sie lebten von dem, was sie den Menschen in den Dörfern und Städten wegnahmen: „**Der Krieg ernährt den Krieg.**“ Soldaten plünderten, folterten Bauern, um versteckte Vorräte zu finden, brannten Dörfer nieder und verschleppten Menschen. Mit den Heeren zogen **Hunger** und Seuchen wie die **Pest** durchs Land. Viele Menschen flohen in die Wälder oder hinter Stadtmauern.',
    '## Der Westfälische Frieden',
    'Nach jahrelangen Verhandlungen in **Münster und Osnabrück** wurde **1648** der **Westfälische Frieden** geschlossen. Neben Lutheranern und Katholiken wurden nun auch die **Reformierten** (Calvinisten) anerkannt. Die Landesfürsten im Reich erhielten mehr Rechte, der Kaiser verlor an Macht. Die **Niederlande** und die **Schweiz** schieden aus dem Reich aus; **Frankreich** und **Schweden** erhielten Gebiete. Der Friede gilt als ein Meilenstein des **Völkerrechts**: Er war das Ergebnis eines großen europäischen Friedenskongresses, auf dem Staaten gleichberechtigt verhandelten.',
    '## Die Folgen',
    'Im Heiligen Römischen Reich starben im Krieg schätzungsweise **ein Drittel** der Menschen, manche Gebiete verloren noch mehr. Ganze Landstriche waren verwüstet, Dörfer verlassen. Es dauerte Jahrzehnte, bis sich das Land erholte. Viele Fürsten holten danach Siedler aus anderen Ländern, zum Beispiel aus der Schweiz oder Tirol, um leere Dörfer wieder zu besiedeln.'
  ],
  einfach:[
    'Katholische und evangelische Fürsten misstrauten sich.',
    '**1618** warfen evangelische Adlige in **Prag** zwei kaiserliche Beamte aus dem Fenster. Damit begann ein Krieg, der **30 Jahre** dauerte.',
    'Später ging es nicht mehr nur um Religion, sondern um **Macht**. Auch **Schweden** und **Frankreich** kämpften mit.',
    'Die Soldaten waren **Söldner**. Sie **plünderten** Dörfer und quälten die Menschen.',
    'Mit den Heeren kamen **Hunger** und **Pest**.',
    '**1648** wurde der **Westfälische Frieden** geschlossen.',
    'Etwa **ein Drittel** der Menschen im Reich war tot. In Württemberg sogar mehr als die Hälfte.'
  ],
  vertiefung:[
    {titel:'Simplicissimus – ein Roman aus Baden', text:[
      'Der Schriftsteller **Hans Jakob Christoffel von Grimmelshausen** erlebte den Krieg als Kind und Soldat. Später lebte er in **Renchen** in der Ortenau (Baden) als Schultheiß. 1668 veröffentlichte er den Roman **„Der abenteuerliche Simplicissimus“**: die Geschichte eines naiven Jungen, dessen Hof von Soldaten überfallen wird und der durch die Wirren des Krieges zieht.',
      'Das Buch gilt als einer der wichtigsten Romane der deutschen Literatur und zeigt die Grausamkeit des Krieges aus der Sicht der einfachen Menschen.'
    ]}
  ],
  region:{titel:'Württemberg nach Nördlingen', text:'**1634** siegte ein kaiserliches Heer bei **Nördlingen** (nahe der heutigen Landesgrenze) über die Schweden. Danach zogen kaiserliche Truppen durch das evangelische **Württemberg**, plünderten und verwüsteten das Land; dazu kamen Hunger und Pest. Württemberg verlor im Krieg vermutlich **mehr als die Hälfte** seiner Bevölkerung. Auch die Gegend um **Sigmaringen**, den Bodensee und den Hegau litt schwer; die Festung **Hohentwiel** bei Singen wurde fünfmal belagert, aber nie eingenommen.'},
  wusstest:[
    'Die beiden Männer beim Prager Fenstersturz überlebten den Sturz aus 17 Metern – angeblich, weil sie auf einen **Misthaufen** fielen.',
    'Das Kinderlied **„Maikäfer flieg“** („Pommerland ist abgebrannt“) soll an den Dreißigjährigen Krieg erinnern.',
    'Die Friedensverhandlungen dauerten **fünf Jahre** – allein über die Sitzordnung wurde monatelang gestritten.'
  ],
  quelle:{
    titel:'Jacques Callot: „Der Galgenbaum“',
    bild:'callot_galgenbaum',
    einleitung:'Der französische Künstler **Jacques Callot** veröffentlichte 1633 eine Serie von Radierungen mit dem Titel „Die großen Schrecken des Krieges“. Sie zeigen Plünderungen, Überfälle – und auch die Bestrafung von Soldaten.',
    fragen:['Beschreibe genau, was du auf dem Bild siehst (Vordergrund, Baum, Menschen).', 'Wer wird hier bestraft – und wofür vermutlich?', 'Welche Haltung des Künstlers zum Krieg erkennst du?', 'Warum sind Bilder wie dieses für uns heute wertvolle Quellen?'],
    hilfe:'Ein großer Baum, an dem viele Männer gehängt wurden; Soldaten stehen darum herum, ein Priester, Zuschauer. Bestraft werden Soldaten – vermutlich wegen Plünderung oder Gewalt gegen Zivilisten (Disziplinarstrafe). Callot zeigt Grausamkeit und Elend ohne Verherrlichung → Kritik am Krieg. Wert: Zeitgenössische Darstellung, zeigt Alltag des Krieges, den schriftliche Quellen der Herrscher oft verschweigen.'
  },
  glossar:[
    ['Prager Fenstersturz','Auslöser des Dreißigjährigen Krieges (1618).'],
    ['Söldner','Soldat, der für Geld kämpft.'],
    ['Westfälischer Frieden','Friedensschluss von Münster und Osnabrück 1648.'],
    ['Völkerrecht','Regeln für das Zusammenleben der Staaten.'],
    ['Reformierte','Anhänger der Lehre Calvins und Zwinglis.']
  ],
  merksatz:'Der Dreißigjährige Krieg (1618–1648) begann mit dem Prager Fenstersturz als Glaubenskrieg und wurde zu einem europäischen Machtkampf mit Schweden und Frankreich. Söldnerheere plünderten das Land; Hunger und Pest folgten. Im Reich starb etwa ein Drittel der Menschen, in Württemberg mehr als die Hälfte. Der Westfälische Frieden 1648 erkannte drei Konfessionen an und stärkte die Landesfürsten.',
  quiz:[
    {f:'Was löste den Dreißigjährigen Krieg aus?', a:['der Thesenanschlag','der Prager Fenstersturz','die Pest','der Bauernkrieg'], r:1, e:''},
    {f:'Warum unterstützte das katholische Frankreich die evangelischen Schweden?', a:['aus Glaubensgründen','um die Macht der Habsburger zu schwächen','weil es evangelisch wurde','aus Zufall'], r:1, e:''},
    {f:'Was bedeutet „Der Krieg ernährt den Krieg“?', a:['Soldaten bauten Felder an.','Heere versorgten sich durch Plünderung.','Der Krieg machte alle satt.','Es gab Essensmarken.'], r:1, e:''},
    {f:'Wo wurde der Westfälische Frieden geschlossen?', a:['in Prag und Wien','in Münster und Osnabrück','in Augsburg','in Paris'], r:1, e:''},
    {f:'Welcher Roman erzählt vom Dreißigjährigen Krieg?', a:['Die Räuber','Simplicissimus','Faust','Nathan der Weise'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Augsburger Religionsfrieden', j:1555, jt:'1555'},
    {t:'Prager Fenstersturz', j:1618, jt:'1618'},
    {t:'Gustav Adolf fällt bei Lützen', j:1632, jt:'1632'},
    {t:'Schlacht bei Nördlingen, Verwüstung Württembergs', j:1634, jt:'1634'},
    {t:'Westfälischer Frieden', j:1648, jt:'1648'},
    {t:'Grimmelshausens „Simplicissimus“', j:1668, jt:'1668'}
  ]},
  aufgaben:[
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Gustav II. Adolf','König von Schweden, fiel 1632'],['Wallenstein','kaiserlicher Feldherr, 1634 ermordet'],['Grimmelshausen','Autor des Simplicissimus'],['Jacques Callot','Radierungen „Schrecken des Krieges“'],['Hohentwiel','nie eingenommene Festung bei Singen']]},
    {typ:'kategorien', titel:'Religion oder Macht?', anweisung:'Ging es dabei eher um Religion oder um Macht?', kategorien:['eher Religion','eher Macht'], items:[['evangelische Adlige in Böhmen fürchten um ihren Glauben',0],['katholisches Frankreich hilft evangelischem Schweden',1],['Schweden will Gebiete an der Ostsee',1],['Union und Liga werden gegründet',0],['Wallenstein wird durch Kriegsgeschäfte reich',1],['Anerkennung der Reformierten 1648',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Der Krieg begann {1618} mit dem Prager {Fenstersturz}. Die meisten Soldaten waren {Söldner}. Sie lebten von {Plünderung}. 1648 wurde der {Westfälische} Frieden geschlossen. Im Reich starb etwa ein {Drittel} der Menschen.', extra:['1648','Augsburger','Ritter','Viertel']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Der Dreißigjährige Krieg war von Anfang bis Ende ein reiner Glaubenskrieg.', false, 'Er wurde zum Machtkampf der europäischen Staaten.'],
      ['Württemberg verlor im Krieg mehr als die Hälfte seiner Bevölkerung.', true, ''],
      ['Die Niederlande und die Schweiz schieden 1648 aus dem Reich aus.', true, ''],
      ['Nach 1648 war der Kaiser mächtiger als vorher.', false, 'Die Landesfürsten wurden gestärkt.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Lege eine Tabelle an: Ursachen – Verlauf – Folgen des Dreißigjährigen Krieges.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Ein Dorf vor und nach dem Krieg', auftrag:'Zeichne ein Dorf im Jahr 1617 und dasselbe Dorf im Jahr 1648 nebeneinander. Beschrifte die Veränderungen.', kriterien:['zwei Bilder im Vergleich','mind. fünf Veränderungen beschriftet (Häuser, Felder, Menschen, Vieh, Kirche)']},
    {typ:'schreiben', stufe:2, titel:'Ein Kind im Krieg', auftrag:'Schreibe eine Erzählung aus der Sicht eines Kindes in einem württembergischen Dorf im Jahr 1635. Orientiere dich am Anfang des „Simplicissimus“ (Überfall auf den Hof).', kriterien:['historische Details (Söldner, Plünderung, Flucht, Hunger, Pest)','Perspektive des Kindes','Gefühle','sensibel geschrieben']},
    {typ:'recherche', stufe:3, titel:'Der Westfälische Frieden – ein Vorbild?', auftrag:'Recherchiere, warum der Westfälische Frieden als Meilenstein des Völkerrechts gilt und was man heute aus ihm für Friedensverhandlungen lernen kann. Schreibe einen Kommentar.', fragen:['Wer verhandelte, wie lange?','Was wurde vereinbart?','Welche Grundsätze gelten bis heute (Souveränität, Gleichberechtigung)?','Was kann man für heutige Kriege lernen?'], links:[{titel:'LWL: 1648 – Krieg und Frieden in Europa', url:'https://www.lwl.org'}, {titel:'Friedenssaal Münster', url:'https://www.stadt-muenster.de'}, PW('Westfälischer Frieden')]}
  ],
  lehrer:'Schwerpunkt Kriegserfahrung der Zivilbevölkerung (Callot, Simplicissimus). Regionalbezug Nördlingen/Württemberg/Hohentwiel; Grimmelshausen aus Baden.',
  quellen:[
    {titel:'Georg Schmidt: Der Dreißigjährige Krieg. München: C. H. Beck (Wissen)'},
    {titel:'Hans Jakob Christoffel von Grimmelshausen: Der abenteuerliche Simplicissimus (1668)'},
    PW('Dreißigjähriger Krieg'),
    KLEX('Dreißigjähriger Krieg')
  ]
};

GB.themen['fn-absolutismus'] = {
  mira:'„Der Staat bin ich!“ – diesen Satz soll ein König gesagt haben. Ob er wirklich so fiel, ist unsicher. Aber er beschreibt gut, wie <b>Ludwig XIV.</b> regierte. Und weil alle Fürsten Europas ihn nachahmen wollten, entstanden auch bei uns prachtvolle Schlösser – in <b>Ludwigsburg</b> und <b>Karlsruhe</b>.',
  bilder:['ludwig14','ludwigsburg'],
  text:[
    '## Ein König mit unbeschränkter Macht',
    'Nach den Religionskriegen wünschten sich viele Menschen in Europa vor allem **Ordnung** und **Sicherheit**. Gelehrte meinten, das könne nur ein Herrscher mit unbeschränkter Macht garantieren. Diese Herrschaftsform nennt man **Absolutismus** (lat. *absolutus* = losgelöst): Der Herrscher ist von den Gesetzen und vom Mitwirken anderer „losgelöst“ und nur **Gott** verantwortlich (**Gottesgnadentum**).',
    'Das Vorbild war König **Ludwig XIV.** von Frankreich (1638–1715). Er wurde schon mit vier Jahren König und regierte ab **1661** selbst. Er berief die Ständeversammlung nie ein, ernannte und entließ alle Minister selbst und ließ sich als **„Sonnenkönig“** darstellen: So wie sich die Planeten um die Sonne drehen, sollte sich alles um ihn drehen.',
    '## Die Säulen der Macht',
    'Ludwig stützte seine Macht auf ein **stehendes Heer** – Berufssoldaten, die auch im Frieden unter Waffen standen –, auf eine **Verwaltung** mit gut ausgebildeten Beamten, die ihm treu ergeben waren, und auf die **Kirche**, die lehrte, der König sei von Gott eingesetzt. Für das alles brauchte er viel Geld. Sein Minister **Colbert** förderte deshalb die Wirtschaft nach dem **Merkantilismus**: Frankreich sollte möglichst viele Fertigwaren (z. B. Spiegel, Seide, Porzellan) in großen Werkstätten, den **Manufakturen**, herstellen und exportieren und wenig importieren. Zölle schützten die eigene Wirtschaft. Die Hauptlast der **Steuern** trugen Bauern und Bürger; Adel und Klerus zahlten kaum.',
    '## Versailles',
    'Bei Paris ließ Ludwig das Jagdschloss **Versailles** zu einem riesigen Palast mit einem Park voller Wasserspiele ausbauen. Hier lebte der Hofstaat mit Tausenden Adligen und Dienern. Der Tag des Königs folgte einem strengen **Zeremoniell**: Schon beim Aufstehen und Ankleiden durften ausgewählte Adlige dabei sein – eine große Ehre. So hielt Ludwig den Hochadel am Hof unter Kontrolle: Wer Gunst wollte, musste in seiner Nähe sein, statt in der Provinz eigene Macht aufzubauen. Feste, Theater und Musik zeigten den Glanz Frankreichs.',
    '## Kriege und Verfolgung',
    'Ludwig führte viele **Kriege**, um Frankreich zu vergrößern. Im **Pfälzischen Erbfolgekrieg** verwüsteten französische Truppen 1689 und 1693 große Teile Südwestdeutschlands; das **Heidelberger Schloss** wurde zerstört und ist seitdem eine Ruine. **1685** verbot Ludwig den evangelischen Glauben in Frankreich. Rund 200.000 **Hugenotten** (französische Protestanten) flohen ins Ausland, viele nach Brandenburg-Preußen, in die Niederlande und auch nach Württemberg und Baden. Am Ende seiner Herrschaft war Frankreich hoch verschuldet.',
    '## Nachahmer in Deutschland',
    'Fast jeder Fürst im Reich wollte ein kleines Versailles. In Württemberg ließ Herzog **Eberhard Ludwig** ab **1704** das riesige **Residenzschloss Ludwigsburg** bauen und gründete die Stadt dazu. Markgraf **Karl Wilhelm** von Baden gründete **1715** die neue Residenzstadt **Karlsruhe**: Vom Schlossturm laufen die Straßen wie die Strahlen eines **Fächers** auseinander – ein Sinnbild absolutistischer Herrschaft. Auch **Rastatt** und **Mannheim** erhielten große Barockschlösser. Bezahlt haben das die Untertanen mit Steuern und Frondiensten.'
  ],
  einfach:[
    'Im **Absolutismus** hatte ein König **unbeschränkte Macht**. Er war nur Gott verantwortlich.',
    'Das Vorbild war **Ludwig XIV.** von Frankreich, der „**Sonnenkönig**“.',
    'Er hatte ein **stehendes Heer**, viele **Beamte** und die Unterstützung der **Kirche**.',
    'Er baute das riesige Schloss **Versailles**. Dort mussten die Adligen am Hof leben.',
    'Die **Bauern und Bürger** zahlten die Steuern, Adel und Kirche kaum.',
    'Ludwig verfolgte die evangelischen **Hugenotten**. Viele flohen, auch nach Württemberg und Baden.',
    'Deutsche Fürsten bauten auch prächtige Schlösser, zum Beispiel in **Ludwigsburg** und **Karlsruhe**.'
  ],
  vertiefung:[
    {titel:'Waldenser in Württemberg', text:[
      'Auch andere verfolgte Protestanten flohen. **1699** nahm Herzog Eberhard Ludwig von Württemberg rund 3000 **Waldenser** auf, die aus den Tälern Savoyens und Piemonts vertrieben worden waren. Sie gründeten Dörfer wie **Perouse, Pinache, Serres** oder **Großvillars** im Raum Pforzheim–Maulbronn.',
      'Die Waldenser brachten übrigens die **Kartoffel** nach Württemberg. Ihre Ortsnamen erinnern bis heute an die alte Heimat. Flucht und Aufnahme gehören also schon lange zur Geschichte des Landes.'
    ]}
  ],
  region:{titel:'Barockschlösser im Südwesten', text:'Das **Residenzschloss Ludwigsburg** ist mit über 450 Räumen eines der größten Barockschlösser Deutschlands. **Karlsruhe** feierte 2015 seinen 300. Geburtstag; der Fächergrundriss ist bis heute auf jedem Stadtplan zu sehen. Auch kleinere Fürsten bauten: In **Sigmaringen** und **Hechingen** residierten die Fürsten von Hohenzollern; das **Schloss Sigmaringen** wurde allerdings vor allem im 19. Jahrhundert umgebaut.'},
  wusstest:[
    'Ludwig XIV. regierte **72 Jahre** – länger als jeder andere König in Europa.',
    'In Versailles gab es kaum **Toiletten**; Gäste benutzten Nachttöpfe oder – so wird berichtet – einfach Ecken in Fluren und Treppenhäusern.',
    'Die hohen Absätze und die **Lockenperücke** Ludwigs XIV. wurden in ganz Europa Mode.'
  ],
  quelle:{
    titel:'Der Sonnenkönig im Porträt',
    bild:'ludwig14',
    einleitung:'Der Maler Hyacinthe Rigaud malte Ludwig XIV. im Jahr 1701. Der König war damals 63 Jahre alt. Das Bild ist fast drei Meter hoch.',
    fragen:['Beschreibe das Bild: Haltung, Kleidung, Gegenstände, Hintergrund.', 'Welche Zeichen der Macht erkennst du? (Tipp: Krone, Zepter, Schwert, Lilien, Hermelin)', 'Welche Wirkung sollte das Bild auf den Betrachter haben?', 'Vergleiche mit dem Auftreten heutiger Politikerinnen und Politiker auf Fotos.'],
    hilfe:'Stolze, selbstbewusste Haltung, Hand in die Hüfte, Bein vorgestellt (Tänzerbein); prunkvoller blauer Krönungsmantel mit goldenen Lilien und Hermelinfell; Krone, Zepter (umgedreht als Stab), Schwert Karls des Großen; Säule, Vorhang, Thron. Zeichen von Herrschaft, Gottesgnadentum, Reichtum, Tradition. Wirkung: Ehrfurcht, Unterwerfung. Heute: bewusst gestaltete Bilder (Pose, Hintergrund, Flaggen), aber meist Nähe zum Volk statt Erhabenheit.'
  },
  glossar:[
    ['Absolutismus','Herrschaftsform, in der ein Herrscher unbeschränkte Macht beansprucht.'],
    ['Gottesgnadentum','Vorstellung, der Herrscher sei von Gott eingesetzt und nur ihm verantwortlich.'],
    ['stehendes Heer','Armee aus Berufssoldaten, die auch in Friedenszeiten besteht.'],
    ['Merkantilismus','Wirtschaftspolitik: viel exportieren, wenig importieren, eigene Produktion fördern.'],
    ['Hugenotten','Französische Protestanten.']
  ],
  merksatz:'Im Absolutismus beanspruchte ein Herrscher unbeschränkte Macht von Gottes Gnaden. Vorbild war Ludwig XIV. von Frankreich (Selbstregierung ab 1661), der sich auf stehendes Heer, Beamte und Kirche stützte, die Wirtschaft nach dem Merkantilismus förderte und den Adel in Versailles kontrollierte. Deutsche Fürsten ahmten ihn nach, etwa in Ludwigsburg (ab 1704) und Karlsruhe (1715). Die Lasten trugen Bauern und Bürger.',
  quiz:[
    {f:'Was bedeutet „Absolutismus“?', a:['Herrschaft des Volkes','unbeschränkte Herrschaft eines Fürsten','Herrschaft der Kirche','Herrschaft der Kaufleute'], r:1, e:''},
    {f:'Warum mussten die Adligen in Versailles leben?', a:['Weil es dort warm war','Damit der König sie kontrollieren konnte','Weil ihre Burgen zerstört waren','Weil sie es so wollten'], r:1, e:''},
    {f:'Was ist Merkantilismus?', a:['eine Religion','eine Wirtschaftspolitik mit viel Export und wenig Import','eine Kunstrichtung','ein Krieg'], r:1, e:''},
    {f:'Wer waren die Hugenotten?', a:['französische Protestanten','französische Adlige','Soldaten des Königs','Bauern aus Baden'], r:0, e:''},
    {f:'Welche Stadt wurde 1715 mit fächerförmigem Grundriss gegründet?', a:['Ludwigsburg','Karlsruhe','Stuttgart','Sigmaringen'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Ludwig XIV. übernimmt selbst die Regierung', j:1661, jt:'1661'},
    {t:'Verbot des evangelischen Glaubens in Frankreich', j:1685, jt:'1685'},
    {t:'Zerstörung des Heidelberger Schlosses', j:1689, jt:'1689/1693'},
    {t:'Waldenser kommen nach Württemberg', j:1699, jt:'1699'},
    {t:'Baubeginn Residenzschloss Ludwigsburg', j:1704, jt:'1704'},
    {t:'Gründung Karlsruhes', j:1715, jt:'1715'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Säulen der absoluten Macht', anweisung:'Ordne zu.', paare:[['stehendes Heer','Sicherung nach innen und außen'],['Beamte','Verwaltung und Steuern'],['Kirche','Gottesgnadentum'],['Merkantilismus','Geld für den Staat'],['Hof in Versailles','Kontrolle des Adels']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Ludwig XIV. nannte man den {Sonnenkönig}. Er herrschte von Gottes {Gnaden}. Sein Schloss stand in {Versailles}. Seine Wirtschaftspolitik heißt {Merkantilismus}. Die Steuern zahlten vor allem {Bauern} und Bürger. In Württemberg entstand das Schloss {Ludwigsburg}.', extra:['Mondkönig','Wahl','Adel','Sigmaringen']},
    {typ:'kategorien', titel:'Wer zahlte, wer profitierte?', anweisung:'Ordne zu.', kategorien:['trug die Lasten','profitierte eher'], items:[['Bauern',0],['Hofadel in Versailles',1],['Handwerker in der Stadt',0],['Hohe Geistliche',1],['Soldaten im stehenden Heer (einfache)',0],['Manufakturbesitzer',1]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Es ist sicher belegt, dass Ludwig XIV. sagte: „Der Staat bin ich.“', false, 'Der Satz ist nicht sicher überliefert.'],
      ['Französische Truppen zerstörten das Heidelberger Schloss.', true, ''],
      ['Adel und Klerus zahlten in Frankreich die meisten Steuern.', false, 'Sie zahlten kaum Steuern.'],
      ['Waldenser brachten die Kartoffel nach Württemberg.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne ein Schaubild „Säulen des Absolutismus“ (König oben, darunter Heer, Beamte, Kirche, Wirtschaft).'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Der Fächer von Karlsruhe', auftrag:'Zeichne den Grundriss von Karlsruhe mit dem Schloss in der Mitte und den 32 Strahlen. Erkläre, was diese Form über die Herrschaft aussagen sollte.', kriterien:['Schloss im Zentrum','strahlenförmige Straßen','Erklärung zum Absolutismus']},
    {typ:'plakat', stufe:2, titel:'Ein Tag in Versailles', auftrag:'Gestalte ein Plakat zum Tagesablauf Ludwigs XIV. (Lever, Messe, Regierungsrat, Mahlzeiten, Jagd, Feste, Coucher) und zum Leben der Adligen am Hof.', kriterien:['Tagesablauf mit Uhrzeiten','Rolle der Adligen','Zeremoniell erklärt','Bilder/Skizzen'], links:[{titel:'Château de Versailles', url:'https://www.chateauversailles.fr', info:'französisch/englisch'}, KLEX('Ludwig XIV.')]},
    {typ:'recherche', stufe:3, titel:'Flüchtlinge im 17. Jahrhundert', auftrag:'Recherchiere die Aufnahme von Hugenotten und Waldensern in Württemberg oder Brandenburg. Vergleiche Gründe der Flucht, Aufnahme und Folgen mit heutiger Fluchtmigration.', fragen:['Warum flohen sie?','Warum nahmen Fürsten sie auf (Gründe: Glaube, Wirtschaft, Bevölkerung)?','Welche Spuren hinterließen sie?','Was ist ähnlich, was anders als heute?'], links:[{titel:'Deutsche Waldenservereinigung', url:'https://www.waldenser.de'}, {titel:'bpb: Migration', url:'https://www.bpb.de'}]}
  ],
  lehrer:'Regionalbezug Ludwigsburg/Karlsruhe/Heidelberg. Bildanalyse Rigaud als Herrscherporträt-Methodik. Waldenser/Hugenotten als Brücke zum Thema Migration.',
  quellen:[
    {titel:'Residenzschloss Ludwigsburg (Staatliche Schlösser und Gärten BW)', url:'https://www.schloss-ludwigsburg.de'},
    {titel:'Peter Burke: Ludwig XIV. Die Inszenierung des Sonnenkönigs. Berlin: Wagenbach'},
    {titel:'Stadt Karlsruhe: Stadtgeschichte', url:'https://www.karlsruhe.de'},
    PW('Absolutismus'),
    KLEX('Absolutismus')
  ]
};

GB.themen['fn-sklaverei'] = {
  mira:'Zucker im Tee, Baumwolle im Hemd, Tabak in der Pfeife – im 17. und 18. Jahrhundert wurden diese Waren in Europa alltäglich. Hergestellt wurden sie von Menschen, die man aus Afrika verschleppt hatte. Der transatlantische Sklavenhandel gilt heute als <b>Verbrechen gegen die Menschlichkeit</b>.',
  miraStimmung:'ernst',
  bilder:['brookes'],
  text:[
    '## Warum Sklaven?',
    'In Amerika legten Europäer große **Plantagen** an, auf denen vor allem **Zuckerrohr**, später auch **Tabak, Kaffee** und **Baumwolle** angebaut wurden. Die Arbeit war extrem hart. Die einheimische Bevölkerung war durch Krankheiten, Krieg und Zwangsarbeit stark geschrumpft. Die Plantagenbesitzer holten deshalb Arbeitskräfte aus **Afrika** – als **Sklaven**, also als Menschen, die wie Eigentum gekauft und verkauft wurden.',
    '## Der Dreieckshandel',
    'Der Handel lief oft im **Dreieck**: Schiffe aus Europa brachten **Waffen, Stoffe, Alkohol, Metallwaren** an die Küste **Westafrikas**. Dort tauschten europäische Händler die Waren gegen gefangene Menschen ein. Diese Menschen waren oft von afrikanischen Herrschern oder Händlern in Kriegen und Überfällen gefangen genommen worden. Dann brachten die Schiffe die Gefangenen über den Atlantik nach **Amerika** (die sogenannte **Mittelpassage**). Dort wurden sie verkauft, und die Schiffe fuhren mit **Zucker, Tabak, Baumwolle** und Rum zurück nach Europa.',
    'Die Überfahrt dauerte mehrere Wochen. Die Menschen lagen angekettet und dicht gedrängt im Laderaum, mit wenig Luft, Wasser und Essen. Viele starben an Krankheiten oder wehrten sich und wurden getötet. Insgesamt wurden zwischen dem 16. und 19. Jahrhundert rund **12,5 Millionen** Afrikanerinnen und Afrikaner verschleppt; etwa **zwei Millionen** von ihnen starben schon auf der Überfahrt.',
    '## Leben in der Sklaverei',
    'Auf den Plantagen mussten die Versklavten von früh bis spät arbeiten. Sie hatten keine Rechte; Familien konnten jederzeit auseinandergerissen und einzeln verkauft werden. Grausame Strafen wie **Auspeitschen** waren üblich. Ihre Kinder waren ebenfalls Sklaven. Trotzdem bewahrten viele ihre **Kultur**, Musik, Religion und Sprache und wehrten sich: durch langsames Arbeiten, Flucht, Sabotage und **Aufstände**. Der bekannteste erfolgreiche Aufstand fand in der französischen Kolonie **Saint-Domingue** statt: Von 1791 bis 1804 erkämpften Versklavte unter Führung von **Toussaint Louverture** die Freiheit und gründeten den Staat **Haiti**.',
    '## Wer war beteiligt?',
    'Am Sklavenhandel verdienten vor allem **Portugal, Spanien, Großbritannien, Frankreich** und die **Niederlande**. Aber auch **deutsche** Händler und Fürsten waren beteiligt: Das Kurfürstentum **Brandenburg** besaß von 1683 bis 1717 an der Küste des heutigen **Ghana** die Festung **Groß Friedrichsburg** und verschleppte von dort Tausende Menschen. Deutsche Kaufleute lieferten Waren für den Tauschhandel, zum Beispiel Leinen und Waffen, und investierten in Plantagen.',
    '## Das Ende der Sklaverei',
    'Ab dem späten 18. Jahrhundert forderten immer mehr Menschen das Ende der Sklaverei – **Quäker**, Aufklärer und ehemalige Sklaven wie **Olaudah Equiano**, der seine Lebensgeschichte aufschrieb. **1807** verbot **Großbritannien** den Sklavenhandel, 1833 die Sklaverei in seinen Kolonien. In den **USA** wurde die Sklaverei erst **1865** nach einem Bürgerkrieg abgeschafft, in **Brasilien** 1888. Die Folgen – Rassismus, Armut, ungleiche Chancen – wirken bis heute nach.'
  ],
  einfach:[
    'In Amerika gab es große **Plantagen** mit **Zucker, Tabak, Kaffee und Baumwolle**.',
    'Die Besitzer holten Menschen aus **Afrika** als **Sklaven**. Sklaven wurden wie Gegenstände gekauft und verkauft.',
    'Schiffe fuhren im **Dreieck**: Europa → Afrika → Amerika → Europa.',
    'Auf den Schiffen lagen die Menschen **angekettet** und eng zusammen. Viele starben.',
    'Insgesamt wurden etwa **12,5 Millionen** Menschen verschleppt.',
    'Viele Sklaven wehrten sich. In **Haiti** befreiten sie sich selbst.',
    'Auch **Deutsche** waren am Sklavenhandel beteiligt.',
    'Erst im 19. Jahrhundert wurde die Sklaverei verboten. Die Folgen wirken bis heute.'
  ],
  vertiefung:[
    {titel:'Rassismus als Rechtfertigung', text:[
      'Um die Sklaverei zu rechtfertigen, behaupteten Europäer, Menschen mit dunkler Hautfarbe seien weniger wert, weniger intelligent oder „von Natur aus“ zum Dienen bestimmt. Diese Behauptungen sind **falsch** – alle Menschen gehören zu einer Art und sind gleich viel wert.',
      'Der **Rassismus**, der zur Rechtfertigung der Sklaverei erfunden wurde, wirkt aber bis heute weiter. Deshalb ist es wichtig, seine Geschichte zu kennen.'
    ]}
  ],
  welt:{titel:'Afrika vor und während des Sklavenhandels', text:'Afrika hatte vor der Ankunft der Europäer viele Reiche, Städte und Handelsnetze (z. B. Mali, Songhai, Benin, Kongo). Der Sklavenhandel entzog Afrika Millionen junger Menschen, förderte Kriege zwischen afrikanischen Staaten und schwächte die Gesellschaften. Viele Historiker sehen darin eine wichtige Ursache für spätere Armut und Abhängigkeit.'},
  wusstest:[
    'Der **2. Dezember** ist der Internationale Tag zur Abschaffung der Sklaverei.',
    'Auch heute leben nach Schätzungen der UN Millionen Menschen in **moderner Sklaverei** – in Zwangsarbeit oder Zwangsehe.',
    'In der Hamburger Speicherstadt und in vielen europäischen Hafenstädten erinnern heute Gedenkorte an den Kolonial- und Sklavenhandel.'
  ],
  quelle:{
    titel:'Olaudah Equiano erinnert sich',
    bild:'brookes',
    text:'Die Enge des Raumes, die Hitze des Klimas und die Zahl der Menschen im Schiff, das so voll war, dass jeder kaum Platz hatte, sich umzudrehen, erstickte uns fast. … Die Luft wurde bald unerträglich, und viele Sklaven wurden krank, woran viele starben. … Das Kreischen der Frauen und das Stöhnen der Sterbenden machten das Ganze zu einer Szene des Grauens, die man sich kaum vorstellen kann.',
    herkunft:'Olaudah Equiano, The Interesting Narrative of the Life of Olaudah Equiano, London 1789, Kap. 2; gekürzt und vereinfacht übersetzt für diese Lernseite. Das Bild zeigt den Plan des britischen Sklavenschiffs „Brookes“ (1788/89), den Gegner des Sklavenhandels verbreiteten.',
    fragen:['Wie beschreibt Equiano die Überfahrt?', 'Betrachte den Schiffsplan: Wie viele Menschen kannst du ungefähr zählen? Wie viel Platz hatte jeder?', 'Equiano schrieb sein Buch, um für das Ende des Sklavenhandels zu kämpfen. Was folgt daraus für die Quelle?', 'Warum war der Schiffsplan so wirkungsvoll im Kampf gegen die Sklaverei?'],
    hilfe:'Enge, Hitze, schlechte Luft, Krankheit, Tod, Schreie – Grauen. Auf dem Plan liegen Hunderte Menschen (auf der „Brookes“ wurden bis zu über 600 transportiert) dicht an dicht, jeder kaum mehr Platz als ein Sarg. Absicht: Aufklärung, Abschaffung → Darstellung soll erschüttern; die Angaben werden aber durch viele andere Quellen bestätigt. Der Plan machte das Unvorstellbare sichtbar und sachlich nachprüfbar.'
  },
  glossar:[
    ['Sklaverei','Zustand, in dem Menschen als Eigentum anderer gelten und keine Rechte haben.'],
    ['Plantage','Großer landwirtschaftlicher Betrieb mit nur einer Nutzpflanze, z. B. Zuckerrohr.'],
    ['Dreieckshandel','Handel zwischen Europa, Afrika und Amerika.'],
    ['Mittelpassage','Überfahrt der Versklavten von Afrika nach Amerika.'],
    ['Rassismus','Abwertung von Menschen wegen ihrer Herkunft oder ihres Aussehens.']
  ],
  merksatz:'Vom 16. bis 19. Jahrhundert verschleppten Europäer etwa 12,5 Millionen Menschen aus Afrika als Sklaven nach Amerika, wo sie auf Plantagen arbeiten mussten (Dreieckshandel). Viele starben auf der Überfahrt; Versklavte hatten keine Rechte, leisteten aber Widerstand (Haiti 1791–1804). Auch Deutsche waren beteiligt. Die Sklaverei wurde im 19. Jahrhundert abgeschafft; der zu ihrer Rechtfertigung erfundene Rassismus wirkt bis heute.',
  quiz:[
    {f:'Was wurde auf den Plantagen vor allem angebaut?', a:['Weizen und Roggen','Zucker, Tabak, Kaffee, Baumwolle','Kartoffeln','Wein'], r:1, e:''},
    {f:'Was ist der Dreieckshandel?', a:['Handel zwischen drei Städten','Handel zwischen Europa, Afrika und Amerika','ein Spiel','Handel mit Dreiecken'], r:1, e:''},
    {f:'Wie viele Menschen wurden etwa aus Afrika verschleppt?', a:['125.000','1,25 Millionen','12,5 Millionen','125 Millionen'], r:2, e:''},
    {f:'Wo befreiten sich Versklavte selbst und gründeten einen Staat?', a:['in Brasilien','in Haiti','in Kanada','in Spanien'], r:1, e:''},
    {f:'Waren auch Deutsche am Sklavenhandel beteiligt?', a:['Nein, gar nicht.','Ja, z. B. Brandenburg mit Groß Friedrichsburg.','Nur im 20. Jahrhundert.','Nur als Gegner.'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Erste Verschleppungen von Afrikanern nach Amerika', j:1520, jt:'frühes 16. Jh.'},
    {t:'Brandenburg gründet Groß Friedrichsburg', j:1683, jt:'1683'},
    {t:'Equiano veröffentlicht seine Lebensgeschichte', j:1789, jt:'1789'},
    {t:'Beginn des Aufstands in Saint-Domingue (Haiti)', j:1791, jt:'1791'},
    {t:'Großbritannien verbietet den Sklavenhandel', j:1807, jt:'1807'},
    {t:'Abschaffung der Sklaverei in den USA', j:1865, jt:'1865'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Der Dreieckshandel', anweisung:'Was wurde auf welcher Strecke transportiert?', paare:[['Europa → Afrika','Waffen, Stoffe, Alkohol'],['Afrika → Amerika','versklavte Menschen'],['Amerika → Europa','Zucker, Tabak, Baumwolle']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Auf den {Plantagen} in Amerika wurde Zuckerrohr angebaut. Die Arbeit mussten {Sklaven} aus Afrika leisten. Die Überfahrt nannte man {Mittelpassage}. In {Haiti} befreiten sich Versklavte selbst. Großbritannien verbot den Handel {1807}. Die Sklaverei wurde mit {Rassismus} gerechtfertigt.', extra:['Manufakturen','Söldner','1648','Humanismus']},
    {typ:'kategorien', titel:'Widerstand', anweisung:'War das offener Widerstand oder versteckter Widerstand?', kategorien:['offener Widerstand','versteckter Widerstand'], items:[['Aufstand in Saint-Domingue',0],['absichtlich langsam arbeiten',1],['Flucht in die Berge',0],['heimliche Pflege der eigenen Religion und Musik',1],['Werkzeuge beschädigen',1],['Kampf auf dem Sklavenschiff',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Versklavte Menschen nahmen ihr Schicksal ohne Gegenwehr hin.', false, 'Es gab vielfältigen Widerstand.'],
      ['Nur Spanier und Portugiesen betrieben Sklavenhandel.', false, 'Auch Briten, Franzosen, Niederländer und Deutsche.'],
      ['Etwa zwei Millionen Menschen starben schon auf der Überfahrt.', true, ''],
      ['Sklaverei gibt es heute nirgends mehr.', false, 'Es gibt moderne Formen der Sklaverei.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne den Dreieckshandel als Karte mit Pfeilen und Waren.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Der Dreieckshandel auf der Karte', auftrag:'Zeichne den Atlantik mit Europa, Westafrika und Amerika. Trage die drei Strecken mit Pfeilen, Waren und Zahlen ein.', kriterien:['drei Pfeile','Waren auf jeder Strecke','Zahl der Verschleppten','Überschrift und Legende']},
    {typ:'steckbrief', stufe:2, titel:'Olaudah Equiano oder Toussaint Louverture', auftrag:'Wähle eine der beiden Personen und erstelle einen Steckbrief.', vorlageTitel:'Steckbrief', felder:['Lebensdaten','Herkunft','Wie die Person versklavt wurde / lebte','Was sie erreichte','Warum sie heute wichtig ist'], links:[KLEX('Toussaint Louverture'), {titel:'bpb: Sklaverei', url:'https://www.bpb.de'}]},
    {typ:'recherche', stufe:3, titel:'Deutschland und der Sklavenhandel', auftrag:'Recherchiere, wie deutsche Kaufleute, Fürsten oder Städte am Sklavenhandel beteiligt waren (Groß Friedrichsburg, Leinenhandel, Investitionen). Gestalte eine Infotafel für eine Ausstellung.', fragen:['Was war Groß Friedrichsburg?','Welche deutschen Waren wurden in Afrika getauscht?','Wie wird heute an diese Geschichte erinnert?'], links:[{titel:'Deutsches Historisches Museum', url:'https://www.dhm.de'}, {titel:'bpb: Kolonialismus', url:'https://www.bpb.de'}]}
  ],
  lehrer:'Weltblick mit Gegenwartsbezug (Rassismus, moderne Sklaverei). Deutsche Beteiligung bewusst thematisieren. Respektvolle Sprache („versklavte Menschen“).',
  quellen:[
    {titel:'Slave Voyages Database (Emory University)', url:'https://www.slavevoyages.org', info:'englisch'},
    {titel:'Michael Zeuske: Sklaverei. Eine Menschheitsgeschichte von der Steinzeit bis heute. Ditzingen: Reclam 2018'},
    {titel:'bpb: Sklaverei und Sklavenhandel', url:'https://www.bpb.de'},
    KLEX('Sklaverei')
  ]
};
})();
