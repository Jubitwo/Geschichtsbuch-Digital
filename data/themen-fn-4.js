/* Epoche 5: Frühe Neuzeit – Teil 4 (Aufklärung, Amerikanische Revolution) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['fn-aufklaerung'] = {
  mira:'„Hab Mut, dich deines eigenen Verstandes zu bedienen!“ Mit diesem Satz fasste der Philosoph Immanuel Kant 1784 eine ganze Bewegung zusammen. Die Aufklärer fragten: Warum soll ein König allein herrschen? Warum dürfen nicht alle Menschen frei denken und glauben? Ihre Antworten verändern die Welt bis heute – unser Grundgesetz ist ohne sie nicht denkbar.',
  miraStimmung:'staunt',
  bilder:['kant','encyclopedie'],
  text:[
    '## Licht der Vernunft',
    'Im 17. und 18. Jahrhundert machten Naturwissenschaftler wie **Isaac Newton** große Entdeckungen. Sie zeigten: Die Welt folgt Gesetzen, die der Mensch mit seinem **Verstand** erkennen kann. Viele Gelehrte fragten nun: Wenn man die Natur mit Vernunft erklären kann – warum nicht auch Staat, Gesellschaft und Religion? Diese Bewegung nennt man **Aufklärung**. Ihr Bild war das **Licht**: Die Vernunft sollte die „Dunkelheit“ von Aberglauben, Vorurteilen und Unterdrückung erhellen.',
    'Der Königsberger Philosoph **Immanuel Kant** beschrieb 1784 Aufklärung als den „Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit“. Gemeint war: Menschen sollen nicht einfach glauben, was Kirche oder Obrigkeit sagen, sondern **selbst denken**.',
    '## Neue Ideen vom Staat',
    'Der Engländer **John Locke** (1632–1704) lehrte: Jeder Mensch hat von Natur aus Rechte auf **Leben, Freiheit und Eigentum**. Der Staat ist dazu da, diese Rechte zu schützen. Tut ein Herrscher das nicht, darf das Volk ihn absetzen. Der Franzose **Montesquieu** forderte 1748 die **Gewaltenteilung**: Gesetze machen (**Legislative**), Gesetze ausführen (**Exekutive**) und Recht sprechen (**Judikative**) sollen getrennt sein, damit niemand zu viel Macht hat. **Jean-Jacques Rousseau** schrieb 1762, die Macht im Staat müsse vom **Volk** ausgehen (**Volkssouveränität**).',
    'Der Philosoph **Voltaire** kämpfte für **Toleranz** und gegen grausame Strafen und die Macht der Kirche. Gelehrte in Paris um **Diderot** und **d’Alembert** sammelten das Wissen der Zeit in der **Encyclopédie** (1751–1772), einem riesigen Lexikon in 28 Bänden, das jeder lesen konnte.',
    '## Aufgeklärte Herrscher',
    'Manche Fürsten ließen sich von den Ideen beeinflussen – ohne ihre Macht abzugeben. Man spricht vom **aufgeklärten Absolutismus**. **Friedrich II.** von Preußen nannte sich den „ersten Diener des Staates“, schaffte die **Folter** weitgehend ab und erlaubte Religionsfreiheit: „Jeder soll nach seiner Façon selig werden.“ Kaiser **Joseph II.** von Österreich erließ 1781 ein **Toleranzpatent** für Protestanten und Orthodoxe und milderte die Lage der Juden. Bestimmen durfte das Volk aber nichts.',
    '## Grenzen der Aufklärung',
    'Die Aufklärer sprachen von der Gleichheit aller Menschen – meinten damit aber oft nur **Männer**, und meist nur **gebildete Bürger**. Frauen wurden kaum gefragt; Kant und Rousseau hielten sie für weniger vernünftig. Einige Aufklärer verteidigten sogar die **Sklaverei** oder schrieben rassistische Theorien. Trotzdem: Die Idee der **Menschenrechte**, der **Gewaltenteilung** und der **Volkssouveränität** wurde zur Grundlage moderner Demokratien – auch unseres **Grundgesetzes**.'
  ],
  einfach:[
    'Im 18. Jahrhundert wollten viele Gelehrte die Welt mit dem **Verstand** erklären. Das nennt man **Aufklärung**.',
    'Kant sagte: Habe Mut, **selbst zu denken**!',
    'John **Locke**: Alle Menschen haben Rechte auf **Leben, Freiheit und Eigentum**.',
    '**Montesquieu**: Die Macht im Staat soll **geteilt** werden.',
    '**Rousseau**: Die Macht soll vom **Volk** kommen.',
    'Einige Könige übernahmen manche Ideen, z. B. **Friedrich II.** von Preußen.',
    'Frauen und Sklaven wurden von vielen Aufklärern **vergessen**.',
    'Die Ideen sind die Grundlage unserer **Demokratie**.'
  ],
  vertiefung:[
    {titel:'Olympe de Gouges – die vergessene Hälfte', text:[
      'Die Französin **Olympe de Gouges** schrieb 1791 die „**Erklärung der Rechte der Frau und Bürgerin**“. Sie forderte: Wenn Frauen auf das Schafott steigen dürfen, müssen sie auch das Recht haben, auf die Rednertribüne zu steigen.',
      '1793 wurde sie während der Französischen Revolution hingerichtet. Ihre Forderungen wurden erst im 20. Jahrhundert erfüllt – in Deutschland dürfen Frauen seit **1918** wählen.'
    ]}
  ],
  region:{titel:'Schiller und Schubart – Freiheit im Herzogtum Württemberg', text:'Herzog **Carl Eugen** von Württemberg regierte selbstherrlich. Der Dichter **Christian Friedrich Daniel Schubart** kritisierte in seiner Zeitung Fürsten und Adel. Der Herzog ließ ihn 1777 entführen und **zehn Jahre ohne Prozess** auf der Festung **Hohenasperg** einsperren. Der junge **Friedrich Schiller** (geboren 1759 in **Marbach am Neckar**) musste auf Befehl des Herzogs die Karlsschule besuchen. Sein Drama **„Die Räuber“** (Uraufführung 1782 in Mannheim) war ein Aufschrei gegen Willkür. Als der Herzog ihm das Schreiben verbot, floh Schiller 1782 aus Stuttgart. Das **Deutsche Literaturarchiv** in Marbach erinnert heute an ihn.'},
  wusstest:[
    'In der Encyclopédie wurden auch **Handwerke** genau beschrieben und abgebildet – Wissen sollte nützlich sein.',
    'Kant verließ seine Heimatstadt **Königsberg** (heute Kaliningrad) angeblich fast nie – und war doch einer der einflussreichsten Denker der Welt.',
    'In den **Kaffeehäusern** und **Lesegesellschaften** des 18. Jahrhunderts diskutierten Bürger über Zeitungen und neue Ideen.'
  ],
  quelle:{
    titel:'Immanuel Kant: Was ist Aufklärung?',
    bild:'kant',
    text:'Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit. Unmündigkeit ist das Unvermögen, sich seines Verstandes ohne Leitung eines anderen zu bedienen. Selbstverschuldet ist diese Unmündigkeit, wenn die Ursache derselben nicht am Mangel des Verstandes, sondern der Entschließung und des Mutes liegt, sich seiner ohne Leitung eines andern zu bedienen. Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen! ist also der Wahlspruch der Aufklärung.',
    herkunft:'Immanuel Kant: Beantwortung der Frage: Was ist Aufklärung? Berlinische Monatsschrift, Dezember 1784 (gemeinfrei; Rechtschreibung modernisiert).',
    fragen:['Erkläre „Unmündigkeit“ mit eigenen Worten.', 'Warum ist die Unmündigkeit nach Kant „selbstverschuldet“?', 'Was ist der „Wahlspruch der Aufklärung“?', 'Wo musst du heute „Mut“ haben, selbst zu denken (z. B. bei Nachrichten im Netz)?'],
    hilfe:'Unmündigkeit: nicht selbst denken können oder wollen, sich von anderen leiten lassen. Selbstverschuldet: nicht weil der Verstand fehlt, sondern weil Mut und Entschlossenheit fehlen. Wahlspruch: „Sapere aude – habe Mut, dich deines eigenen Verstandes zu bedienen.“ Heute: Fake News prüfen, Quellen vergleichen, nicht einfach Influencern glauben, eigene Meinung bilden.'
  },
  glossar:[
    ['Aufklärung','Geistige Bewegung des 17./18. Jh., die auf Vernunft, Freiheit und Toleranz setzte.'],
    ['Gewaltenteilung','Trennung von gesetzgebender, ausführender und rechtsprechender Gewalt.'],
    ['Volkssouveränität','Grundsatz, dass alle Staatsgewalt vom Volk ausgeht.'],
    ['Toleranz','Duldung anderer Meinungen und Religionen.'],
    ['aufgeklärter Absolutismus','Herrschaft absoluter Fürsten, die Reformen im Sinne der Aufklärung durchführten.']
  ],
  merksatz:'Die Aufklärung im 17./18. Jahrhundert forderte, die Welt mit der Vernunft zu erklären und selbst zu denken (Kant 1784). Locke verlangte natürliche Rechte auf Leben, Freiheit und Eigentum, Montesquieu die Gewaltenteilung, Rousseau die Volkssouveränität. Manche Herrscher wie Friedrich II. führten Reformen durch, ohne Macht abzugeben. Frauen und Versklavte wurden oft ausgeschlossen. Die Ideen bilden die Grundlage moderner Demokratien.',
  quiz:[
    {f:'Was ist der Wahlspruch der Aufklärung nach Kant?', a:['Bete und arbeite!','Habe Mut, dich deines eigenen Verstandes zu bedienen!','Der Staat bin ich!','Teile und herrsche!'], r:1, e:''},
    {f:'Wer forderte die Gewaltenteilung?', a:['Locke','Montesquieu','Rousseau','Kant'], r:1, e:''},
    {f:'Was bedeutet Volkssouveränität?', a:['Der König herrscht allein.','Die Macht geht vom Volk aus.','Die Kirche bestimmt.','Jeder darf tun, was er will.'], r:1, e:''},
    {f:'Was war die Encyclopédie?', a:['eine Zeitung','ein großes Lexikon des Wissens','ein Gesetzbuch','eine Bibelübersetzung'], r:1, e:''},
    {f:'Warum wurde Schubart auf dem Hohenasperg eingesperrt?', a:['wegen Diebstahls','weil er Fürsten und Adel kritisierte','weil er Soldat war','wegen Schulden'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Lockes Schriften über die Regierung', j:1689, jt:'1689'},
    {t:'Montesquieu: Vom Geist der Gesetze', j:1748, jt:'1748'},
    {t:'Rousseau: Der Gesellschaftsvertrag', j:1762, jt:'1762'},
    {t:'Schubart wird auf den Hohenasperg gebracht', j:1777, jt:'1777'},
    {t:'Toleranzpatent Josephs II.', j:1781, jt:'1781'},
    {t:'Kant: Was ist Aufklärung?', j:1784, jt:'1784'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Wer dachte was?', anweisung:'Ordne zu.', paare:[['John Locke','Recht auf Leben, Freiheit, Eigentum'],['Montesquieu','Gewaltenteilung'],['Rousseau','Volkssouveränität'],['Voltaire','Toleranz und Kampf gegen Folter'],['Kant','„Habe Mut, selbst zu denken!“'],['Olympe de Gouges','Rechte der Frau']]},
    {typ:'kategorien', titel:'Gewaltenteilung heute', anweisung:'Welche Gewalt ist das in Deutschland?', kategorien:['Legislative (Gesetze machen)','Exekutive (ausführen)','Judikative (Recht sprechen)'], items:[['Bundestag',0],['Bundesregierung',1],['Bundesverfassungsgericht',2],['Landtag von Baden-Württemberg',0],['Polizei',1],['Amtsgericht Sigmaringen',2]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Aufklärer setzten auf die {Vernunft}. Montesquieu forderte die {Gewaltenteilung}. Rousseau meinte, alle Macht gehe vom {Volk} aus. Voltaire kämpfte für {Toleranz}. Schubart wurde auf dem {Hohenasperg} gefangen gehalten. Schiller wurde in {Marbach} geboren.', extra:['Bibel','König','Hohentwiel','Ulm']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die meisten Aufklärer forderten gleiche Rechte auch für Frauen.', false, 'Frauen wurden meist ausgeschlossen.'],
      ['Im aufgeklärten Absolutismus durfte das Volk mitbestimmen.', false, 'Der Herrscher behielt alle Macht.'],
      ['Die Gewaltenteilung gilt bis heute in Deutschland.', true, ''],
      ['Schillers „Räuber“ wurden in Mannheim uraufgeführt.', true, '1782.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne ein Schaubild der Gewaltenteilung nach Montesquieu und trage die heutigen Organe in Deutschland ein.'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Ein Aufklärer', auftrag:'Wähle eine Person (Kant, Locke, Montesquieu, Rousseau, Voltaire, Olympe de Gouges, Schiller) und erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Aufklärer/in', felder:['Name, Lebensdaten','Herkunft','Wichtigstes Werk','Wichtigste Idee','Was davon gilt heute?']},
    {typ:'textarbeit', stufe:2, titel:'Kants Text bearbeiten', auftrag:'Bearbeite den Kant-Text auf einem eigenen Blatt.', text:'Aufklärung ist der Ausgang des Menschen aus seiner selbstverschuldeten Unmündigkeit. Unmündigkeit ist das Unvermögen, sich seines Verstandes ohne Leitung eines anderen zu bedienen. … Sapere aude! Habe Mut, dich deines eigenen Verstandes zu bedienen!', herkunft:'Kant 1784, gemeinfrei', schritte:['Unterstreiche schwierige Wörter und kläre sie.','Schreibe den Text in einfache Sprache um.','Finde drei Beispiele aus deinem Alltag, in denen du „unmündig“ bist oder „selbst denkst“.','Gestalte ein Motto-Plakat „Sapere aude“.']},
    {typ:'recherche', stufe:3, titel:'Gewaltenteilung im Grundgesetz', auftrag:'Recherchiere, wo im Grundgesetz Gewaltenteilung, Menschenwürde und Volkssouveränität stehen (Artikel). Erkläre an einem Beispiel, was passiert, wenn Gewaltenteilung abgeschafft wird.', fragen:['Welche Artikel (1, 20 …)?','Was bedeutet „Alle Staatsgewalt geht vom Volke aus“?','Beispiel für einen Staat ohne Gewaltenteilung (Geschichte oder heute)?'], links:[{titel:'Grundgesetz (Bundestag)', url:'https://www.bundestag.de/gg'}, {titel:'bpb: Gewaltenteilung', url:'https://www.bpb.de'}, KLEX('Gewaltenteilung')]}
  ],
  lehrer:'Brücke zu Gemeinschaftskunde/Grundgesetz. Regionalbezug Schiller/Schubart/Hohenasperg (Württemberg). Grenzen der Aufklärung (Frauen, Sklaverei) kritisch.',
  quellen:[
    {titel:'Immanuel Kant: Beantwortung der Frage: Was ist Aufklärung? (1784), z. B. Projekt Gutenberg'},
    {titel:'Barbara Stollberg-Rilinger: Die Aufklärung. Europa im 18. Jahrhundert. Ditzingen: Reclam'},
    {titel:'Deutsches Literaturarchiv Marbach', url:'https://www.dla-marbach.de'},
    PW('Aufklärung'),
    KLEX('Aufklärung')
  ]
};

GB.themen['fn-usa'] = {
  mira:'„Alle Menschen sind gleich geschaffen.“ Diesen Satz schrieben 1776 die Vertreter von 13 Kolonien in Amerika – und sagten sich von ihrem König los. Zum ersten Mal wurden die Ideen der Aufklärung in einem Staat Wirklichkeit. Aber der Satz galt längst nicht für alle. Hier beginnt das Zeitalter der Revolutionen.',
  bilder:['unabhaengigkeitserklaerung','boston_tea_party'],
  text:[
    '## Die 13 Kolonien',
    'An der Ostküste Nordamerikas lagen im 18. Jahrhundert **13 britische Kolonien**. Hier lebten Siedler aus England, Schottland, Irland, den Niederlanden und Deutschland – viele waren vor religiöser Verfolgung oder Armut geflohen. Etwa ein Fünftel der Bewohner waren **versklavte Afrikaner**. Die Kolonien verwalteten sich weitgehend selbst, gehörten aber zum Britischen Reich.',
    '## „Keine Steuern ohne Mitbestimmung“',
    'Großbritannien hatte im **Siebenjährigen Krieg** (1756–1763) gegen Frankreich viel Geld ausgegeben. Nun sollten die Kolonien mitzahlen. Das britische Parlament beschloss neue **Steuern** – 1765 etwa eine Stempelsteuer auf Zeitungen und Urkunden (**Stamp Act**). Die Kolonisten protestierten: Sie hatten keine Abgeordneten im Parlament in London. Ihr Schlachtruf lautete: „**No taxation without representation**“ – keine Steuern ohne Vertretung.',
    'Am **16. Dezember 1773** schlichen als Indianer verkleidete Kolonisten in **Boston** auf drei Schiffe und warfen 342 Kisten Tee ins Hafenbecken, um gegen die Teesteuer zu protestieren (**Boston Tea Party**). Großbritannien reagierte mit harten Strafen. 1775 kam es zu ersten Gefechten: Der **Unabhängigkeitskrieg** begann.',
    '## Die Unabhängigkeitserklärung',
    'Am **4. Juli 1776** erklärten die Vertreter der 13 Kolonien ihre **Unabhängigkeit**. Den Text schrieb vor allem **Thomas Jefferson**. Darin stehen die Ideen der Aufklärung, vor allem von John Locke: Alle Menschen sind **gleich geschaffen** und haben unveräußerliche Rechte auf **Leben, Freiheit und das Streben nach Glück**. Regierungen sind dazu da, diese Rechte zu schützen; tun sie das nicht, darf das Volk sie abschaffen. Der 4. Juli ist bis heute der Nationalfeiertag der USA.',
    '## Krieg und neue Verfassung',
    'Die Armee der Kolonien unter **George Washington** war schlechter ausgerüstet als die britische. Doch mit Hilfe **Frankreichs** – und deutscher Offiziere wie **Friedrich Wilhelm von Steuben**, der die Soldaten ausbildete – siegten die Amerikaner **1781 bei Yorktown**. Im **Frieden von Paris 1783** erkannte Großbritannien die Unabhängigkeit an. Auf britischer Seite kämpften übrigens auch rund 30.000 **deutsche Soldaten**, die ihre Landesfürsten (z. B. Hessen-Kassel) an England **vermietet** hatten.',
    '**1787** gaben sich die **Vereinigten Staaten** eine **Verfassung**, die bis heute gilt. Sie setzt Montesquieus **Gewaltenteilung** um: **Kongress** (Gesetze), **Präsident** (Regierung), **Oberster Gerichtshof** (Recht). 1789 wurde George Washington der erste Präsident. 1791 kamen zehn **Grundrechte** dazu (**Bill of Rights**), z. B. Rede-, Presse- und Religionsfreiheit. Die USA waren damit die erste moderne **Demokratie** mit geschriebener Verfassung.',
    '## Widersprüche',
    '„Alle Menschen sind gleich“ – doch wählen durften anfangs nur **weiße Männer mit Besitz**. **Frauen** hatten kein Wahlrecht. Die **Sklaverei** blieb bestehen; Jefferson selbst besaß über 600 Sklaven im Laufe seines Lebens. Die **Ureinwohner** Amerikas wurden immer weiter nach Westen vertrieben. Es dauerte fast 200 Jahre, bis das Versprechen der Gleichheit für alle eingelöst wurde – und manche sagen, der Kampf ist bis heute nicht zu Ende.'
  ],
  einfach:[
    'In Nordamerika gab es **13 britische Kolonien**.',
    'Großbritannien verlangte neue **Steuern**. Die Kolonisten durften aber nicht mitbestimmen. Sie protestierten.',
    '**1773**: Bei der **Boston Tea Party** warfen sie Tee ins Hafenbecken.',
    '**4. Juli 1776**: Die Kolonien erklärten ihre **Unabhängigkeit**. Darin steht: Alle Menschen sind **gleich** und haben Rechte auf **Leben, Freiheit und Glück**.',
    'Im Krieg siegten die Amerikaner mit Hilfe **Frankreichs**.',
    '**1787**: Die USA bekamen eine **Verfassung** mit Gewaltenteilung. **George Washington** wurde erster Präsident.',
    'Aber: **Sklaven, Frauen** und **Ureinwohner** bekamen keine gleichen Rechte.'
  ],
  vertiefung:[
    {titel:'Soldaten zu vermieten', text:[
      'Viele deutsche Fürsten brauchten Geld für Schlösser und Hofhaltung. Sie **vermieteten** deshalb ihre Soldaten an Großbritannien. Am bekanntesten ist **Hessen-Kassel** – deshalb nannten die Amerikaner alle deutschen Soldaten „**Hessians**“. Auch Braunschweig, Ansbach-Bayreuth und Waldeck schickten Truppen.',
      'Schiller kritisierte diesen „Soldatenhandel“ in seinem Drama **„Kabale und Liebe“** (1784). Viele der Soldaten blieben nach dem Krieg in Amerika.'
    ]}
  ],
  welt:{titel:'Ein Signal für die Welt', text:'Die Amerikanische Revolution zeigte: Ein Volk kann sich von einem König lösen und selbst einen Staat gründen, der auf Menschenrechten beruht. Französische Soldaten wie der **Marquis de La Fayette**, die in Amerika gekämpft hatten, brachten diese Ideen nach Europa zurück. Nur wenige Jahre später – **1789** – brach die **Französische Revolution** aus. Auch die Unabhängigkeitsbewegungen in **Haiti** und **Lateinamerika** beriefen sich auf das amerikanische Beispiel.'},
  wusstest:[
    'Die amerikanische Flagge hat **13 Streifen** – für die 13 Gründungskolonien – und heute 50 Sterne für die 50 Bundesstaaten.',
    'In Pennsylvania war **Deutsch** im 18. Jahrhundert so verbreitet, dass Benjamin Franklin sich darüber beschwerte. Die Unabhängigkeitserklärung erschien schon am 5. Juli 1776 in deutscher Übersetzung in einer Zeitung in Philadelphia.',
    'Die US-Verfassung ist die **älteste noch gültige geschriebene Verfassung** eines Staates.'
  ],
  quelle:{
    titel:'Die Unabhängigkeitserklärung',
    bild:'unabhaengigkeitserklaerung',
    text:'Wir halten diese Wahrheiten für selbstverständlich, dass alle Menschen gleich geschaffen sind, dass sie von ihrem Schöpfer mit gewissen unveräußerlichen Rechten ausgestattet sind, darunter Leben, Freiheit und das Streben nach Glück. Dass zur Sicherung dieser Rechte Regierungen unter den Menschen eingesetzt werden, die ihre rechtmäßige Macht aus der Zustimmung der Regierten herleiten; dass, wann immer eine Regierungsform diesen Zielen schädlich wird, das Volk das Recht hat, sie zu ändern oder abzuschaffen.',
    herkunft:'Unabhängigkeitserklärung der Vereinigten Staaten, 4. Juli 1776 (gemeinfrei); übersetzt für diese Lernseite. Das Bild zeigt John Trumbulls Gemälde der Übergabe des Entwurfs (1818).',
    fragen:['Welche Rechte haben nach dem Text alle Menschen?', 'Woher bekommt eine Regierung ihre Macht?', 'Was darf das Volk tun, wenn eine Regierung diese Rechte verletzt?', 'Welche Aufklärer erkennst du in diesem Text wieder?', 'Für wen galten diese Sätze 1776 nicht?'],
    hilfe:'Leben, Freiheit, Streben nach Glück (unveräußerlich). Macht durch Zustimmung der Regierten (Volkssouveränität). Volk darf Regierung ändern oder abschaffen (Widerstandsrecht). Locke (natürliche Rechte, Widerstandsrecht), Rousseau (Volkssouveränität). Nicht für Versklavte, Ureinwohner, Frauen (kein Wahlrecht), besitzlose Männer.'
  },
  glossar:[
    ['Kolonie','Gebiet, das von einem anderen Staat beherrscht und besiedelt wird.'],
    ['Unabhängigkeitserklärung','Erklärung der 13 Kolonien vom 4. Juli 1776, sich von Großbritannien zu lösen.'],
    ['Verfassung','Grundgesetz eines Staates, das Rechte und Aufbau der Macht festlegt.'],
    ['Bill of Rights','Die zehn ersten Zusatzartikel der US-Verfassung mit Grundrechten (1791).'],
    ['Revolution','Grundlegender, oft gewaltsamer Umsturz der politischen Ordnung.']
  ],
  merksatz:'Weil sie Steuern zahlen sollten, ohne im britischen Parlament vertreten zu sein, lehnten sich die 13 Kolonien in Nordamerika gegen Großbritannien auf (Boston Tea Party 1773). Am 4. Juli 1776 erklärten sie ihre Unabhängigkeit mit den Ideen der Aufklärung. Nach dem Sieg 1781/83 gaben sich die USA 1787 eine Verfassung mit Gewaltenteilung und 1791 Grundrechte. Sklaven, Frauen und Ureinwohner blieben jedoch ausgeschlossen.',
  quiz:[
    {f:'Was bedeutet „No taxation without representation“?', a:['keine Steuern für niemanden','keine Steuern ohne Vertretung im Parlament','keine Vertretung ohne Steuern','keine Steuern für Tee'], r:1, e:''},
    {f:'Was geschah bei der Boston Tea Party?', a:['ein großes Fest','Kolonisten warfen Tee ins Hafenbecken','der König trank Tee in Boston','Tee wurde billiger'], r:1, e:''},
    {f:'Wann wurde die Unabhängigkeit erklärt?', a:['4. Juli 1776','14. Juli 1789','16. Dezember 1773','1787'], r:0, e:''},
    {f:'Wer war der erste Präsident der USA?', a:['Thomas Jefferson','George Washington','Benjamin Franklin','Abraham Lincoln'], r:1, e:''},
    {f:'Wer bekam in den USA zunächst KEINE gleichen Rechte?', a:['weiße Männer mit Besitz','Sklaven, Frauen und Ureinwohner','Kaufleute','Soldaten'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Stempelsteuer (Stamp Act)', j:1765, jt:'1765'},
    {t:'Boston Tea Party', j:1773, jt:'1773'},
    {t:'Unabhängigkeitserklärung', j:1776, jt:'1776'},
    {t:'Sieg bei Yorktown', j:1781, jt:'1781'},
    {t:'Verfassung der USA', j:1787, jt:'1787'},
    {t:'Bill of Rights', j:1791, jt:'1791'}
  ]},
  aufgaben:[
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Thomas Jefferson','Hauptautor der Unabhängigkeitserklärung'],['George Washington','Oberbefehlshaber und erster Präsident'],['Friedrich Wilhelm von Steuben','deutscher Offizier, bildete die Armee aus'],['La Fayette','französischer Unterstützer'],['Hessians','vermietete deutsche Soldaten auf britischer Seite']]},
    {typ:'kategorien', titel:'Gewaltenteilung in den USA', anweisung:'Welche Gewalt?', kategorien:['Legislative','Exekutive','Judikative'], items:[['Kongress',0],['Präsident',1],['Oberster Gerichtshof',2],['Senat',0],['Regierungsbehörden',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Kolonisten protestierten gegen {Steuern}. 1773 fand die Boston {Tea} Party statt. Am 4. Juli {1776} wurde die Unabhängigkeit erklärt. Die Verfassung von 1787 setzte die {Gewaltenteilung} um. Erster Präsident wurde George {Washington}. Die {Sklaverei} blieb bestehen.', extra:['Zölle','Coffee','1789','Lincoln']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Unabhängigkeitserklärung beruht auf Ideen der Aufklärung.', true, ''],
      ['Mit der Unabhängigkeit wurde auch die Sklaverei abgeschafft.', false, 'Erst 1865.'],
      ['Deutsche kämpften auf beiden Seiten des Krieges.', true, 'Steuben bei den Amerikanern, „Hessians“ bei den Briten.'],
      ['Frankreich unterstützte Großbritannien.', false, 'Frankreich unterstützte die Amerikaner.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erstelle eine Ursache-Folge-Kette von den Steuern bis zur Verfassung.'],
  blatt:[
    {typ:'plakat', stufe:1, titel:'Protestplakat 1773', auftrag:'Gestalte ein Protestplakat der Kolonisten gegen die britischen Steuern mit Slogan, Bild und Begründung.', kriterien:['Slogan („No taxation …“)','Bild','Begründung','passend zur Zeit']},
    {typ:'textarbeit', stufe:2, titel:'Anspruch und Wirklichkeit', auftrag:'Bearbeite den Satz aus der Unabhängigkeitserklärung.', text:'Wir halten diese Wahrheiten für selbstverständlich, dass alle Menschen gleich geschaffen sind, dass sie von ihrem Schöpfer mit gewissen unveräußerlichen Rechten ausgestattet sind, darunter Leben, Freiheit und das Streben nach Glück.', herkunft:'Unabhängigkeitserklärung 1776, gemeinfrei', schritte:['Erkläre die Begriffe „unveräußerlich“ und „Streben nach Glück“.','Lege eine Tabelle an: Anspruch (was der Satz verspricht) – Wirklichkeit 1776 (für Sklaven, Frauen, Ureinwohner).','Recherchiere, wann diese Gruppen in den USA gleiche Rechte bekamen.','Schreibe ein Fazit: War die Erklärung trotzdem ein Fortschritt?']},
    {typ:'recherche', stufe:3, titel:'Grundrechte im Vergleich', auftrag:'Vergleiche die Bill of Rights (1791) mit den Grundrechten im deutschen Grundgesetz (Art. 1–19). Welche Rechte gibt es in beiden? Welche Unterschiede fallen auf (z. B. Waffenbesitz)?', fragen:['Welche Rechte stehen in den ersten zehn Zusatzartikeln?','Welche Grundrechte stehen im Grundgesetz?','Was ist gleich, was anders?','Warum steht das Recht auf Waffen in der US-Verfassung?'], links:[{titel:'Grundgesetz (Bundestag)', url:'https://www.bundestag.de/gg'}, {titel:'bpb: USA', url:'https://www.bpb.de'}, KLEX('Unabhängigkeitserklärung der Vereinigten Staaten')]}
  ],
  lehrer:'Abschluss der Frühen Neuzeit und Überleitung zur Zeitenwende „Revolutionen“. Anspruch–Wirklichkeit-Analyse zentral. Hessen-Soldaten als Bezug zu deutschem Absolutismus.',
  quellen:[
    {titel:'Declaration of Independence – National Archives', url:'https://www.archives.gov/founding-docs/declaration', info:'englisch'},
    {titel:'Volker Depkat: Geschichte der USA. Stuttgart: Kohlhammer'},
    {titel:'bpb: Geschichte der USA', url:'https://www.bpb.de'},
    PW('Amerikanische Unabhängigkeit'),
    KLEX('Vereinigte Staaten')
  ]
};
})();
