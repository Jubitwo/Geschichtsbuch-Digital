/* Epoche 1: Ur- und Frühgeschichte – zusätzliche Themen */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };

GB.themen['ur-mittelsteinzeit'] = {
  mira:'Während im Nahen Osten schon die ersten Felder angelegt werden, ist bei uns noch einige tausend Jahre lang <b>Jägerzeit</b>. Aber eine ganz andere als in der Eiszeit: Das Mammut ist weg, dafür wächst ein riesiger <b>Wald</b>.',
  bilder:['mikrolithen','einbaum'],
  text:[
    '## Die Welt wird warm',
    'Nach dem Ende der Eiszeit um **9700 v. Chr.** wurde es in Mitteleuropa innerhalb weniger Jahrhunderte deutlich wärmer. Die Gletscher schmolzen, die Kältesteppe verschwand. Zuerst wuchsen **Birken und Kiefern**, später **Haselsträucher** und schließlich dichte **Eichenmischwälder**. Diese Zeit zwischen dem Ende der Eiszeit und dem Beginn des Ackerbaus heißt in Mitteleuropa **Mittelsteinzeit** (Mesolithikum). Sie dauerte bei uns von etwa **9600 bis 5500 v. Chr.**',
    'Mit dem Klima änderte sich die Tierwelt. **Mammut und Wollnashorn** starben aus, die **Rentiere** zogen nach Norden. Im Wald lebten nun **Rothirsche, Rehe, Wildschweine, Auerochsen und Elche**. Diese Tiere ziehen nicht in großen Herden, sondern leben verstreut im Wald. Die Menschen mussten ihre Jagd darauf einstellen.',
    '## Neue Werkzeuge für den Wald',
    'Die wichtigste Jagdwaffe wurde **Pfeil und Bogen**. Damit konnte man Tiere im dichten Wald aus der Deckung erlegen. Als Pfeilspitzen und Widerhaken dienten winzige, sorgfältig geschlagene Feuersteinstücke, die **Mikrolithen** („kleine Steine“). Mit **Angelhaken, Harpunen und geflochtenen Reusen** fingen die Menschen Fische. Auf Flüssen und Seen fuhren sie mit **Einbäumen** – Booten aus einem ausgehöhlten Baumstamm. Der älteste bekannte Einbaum der Welt stammt aus den Niederlanden und ist rund 10.000 Jahre alt.',
    'Gesammelt wurden vor allem **Haselnüsse**, die man rösten und als Vorrat lagern konnte, außerdem Beeren, Pilze, Wurzeln und Vogeleier. Die Gruppen blieben **Jäger, Fischer und Sammler**. Sie zogen mit den Jahreszeiten zwischen festen Lagerplätzen umher, oft an Seeufern oder unter **Felsdächern** (Abris).',
    '## Der beste Freund des Menschen',
    'Einen Begleiter hatten die Menschen schon: den **Hund**. Er ist das **älteste Haustier**. Er wurde bereits gegen Ende der Eiszeit aus dem Wolf gezüchtet. In **Bonn-Oberkassel** fand man ein etwa **14.000 Jahre** altes Grab, in dem ein Mann, eine Frau und ein Hund zusammen bestattet waren. Hunde halfen bei der Jagd, warnten vor Gefahren und hielten warm.',
    '## Das Meer steigt',
    'Durch das Schmelzen der Gletscher stieg der **Meeresspiegel** um viele Dutzend Meter. Zwischen England und dem Festland lag in der Eiszeit eine weite Landschaft, die Forschende heute **Doggerland** nennen. Dort lebten Menschen, jagten und fischten. Nach und nach wurde das Land überflutet, bis Großbritannien um **6000 v. Chr.** endgültig eine Insel war. Menschen haben also schon damals erlebt, wie ein **Klimawandel** ihre Heimat veränderte.',
    'Um **5500 v. Chr.** kamen die ersten Bauern nach Mitteleuropa. Jäger und Bauern lebten danach noch lange **nebeneinander**, tauschten wohl Waren und vermischten sich mit der Zeit.'
  ],
  einfach:[
    'Nach der Eiszeit wurde es **wärmer**. Überall wuchs **Wald**.',
    'Die Zeit danach heißt **Mittelsteinzeit**. Bei uns dauerte sie von etwa 9600 bis 5500 v. Chr.',
    'Mammuts gab es nicht mehr. Im Wald lebten **Hirsche, Rehe und Wildschweine**.',
    'Die Menschen jagten mit **Pfeil und Bogen**. Die Pfeilspitzen waren kleine Feuersteine. Sie fingen auch **Fische** und fuhren mit **Einbäumen** (Booten aus einem Baumstamm).',
    'Sie sammelten viele **Haselnüsse**.',
    'Der **Hund** war schon ihr Begleiter. Er ist das älteste Haustier.',
    'Das Eis schmolz, das **Meer stieg**. Land zwischen England und dem Festland ging unter. England wurde eine Insel.'
  ],
  vertiefung:[
    {titel:'Das „Beuronien“ – eine Kultur aus dem Donautal', text:[
      'Archäologen benennen Kulturen oft nach wichtigen Fundorten. Eine Gruppe mittelsteinzeitlicher Werkzeugformen in Süddeutschland heißt **„Beuronien“** – nach **Beuron im Oberen Donautal** (Landkreis Sigmaringen). In der **Jägerhaushöhle** an der Donau fanden Forschende viele Schichten mit Mikrolithen, Knochen und Feuerstellen übereinander.',
      'Mit ihnen konnte man zeigen, wie sich die Werkzeuge der Jäger über Jahrtausende Schritt für Schritt veränderten.'
    ]}
  ],
  region:{titel:'Jägerlager zwischen Donau und Federsee', text:'Mittelsteinzeitliche Lagerplätze kennt man im **Oberen Donautal** (Jägerhaushöhle), am **Federsee** (Henauhof) und bei **Rottenburg am Neckar**. An den Seeufern gab es Fische, Wasservögel und Trinkwasser – ideale Rastplätze für Jäger und Sammler.'},
  wusstest:[
    'Mikrolithen sind oft nur **1 bis 2 Zentimeter** groß. Mehrere davon wurden mit Birkenpech an einen Holzschaft geklebt.',
    '**Birkenpech** ist einer der ältesten Klebstoffe der Welt. Schon Neandertaler stellten ihn her, indem sie Birkenrinde ohne Luft erhitzten.',
    'Nach dem Ende der Eiszeit stieg der Meeresspiegel insgesamt um **mehr als 100 Meter**.'
  ],
  quelle:{
    titel:'Ein Grab aus Bonn-Oberkassel',
    einleitung:'1914 fanden Steinbrucharbeiter in Bonn-Oberkassel ein Doppelgrab: einen etwa 40-jährigen Mann, eine etwa 25-jährige Frau, Kunstgegenstände aus Knochen und Geweih – und die Knochen eines jungen Hundes. Untersuchungen ergaben: Der Hund war als Welpe schwer krank gewesen und hatte nur überlebt, weil Menschen ihn über Wochen gepflegt hatten.',
    fragen:['Was erfährst du aus diesem Fund über das Verhältnis von Menschen und Hunden vor 14.000 Jahren?', 'Warum ist es bemerkenswert, dass Menschen einen kranken Hund pflegten, der ihnen eine Zeit lang nichts nützte?', 'Welche Fragen kann dieser Fund nicht beantworten?'],
    hilfe:'Hunde waren mehr als Jagdhelfer: Man bestattete sie zusammen mit Menschen – eine enge, vielleicht gefühlsmäßige Bindung. Die Pflege zeigt Fürsorge und Mitgefühl (nicht nur Nutzen). Offen bleibt z. B.: Wie hieß der Hund? Wem gehörte er? Was glaubten die Menschen über den Tod? Waren Mann und Frau verwandt?'
  },
  glossar:[
    ['Mittelsteinzeit','Zeit der Jäger, Fischer und Sammler nach der Eiszeit (Mitteleuropa ca. 9600–5500 v. Chr.); auch Mesolithikum.'],
    ['Mikrolith','Sehr kleines Feuersteinwerkzeug, z. B. als Pfeilspitze.'],
    ['Einbaum','Boot aus einem einzigen ausgehöhlten Baumstamm.'],
    ['Doggerland','Heute überflutetes Land zwischen Großbritannien und dem europäischen Festland.'],
    ['Abri','Felsdach, unter dem Menschen geschützt rasten konnten.']
  ],
  merksatz:'In der Mittelsteinzeit (Mitteleuropa ca. 9600–5500 v. Chr.) lebten die Menschen nach der Eiszeit in einer Waldlandschaft. Sie jagten mit Pfeil und Bogen, fischten, sammelten Haselnüsse und fuhren mit Einbäumen. Der Hund war bereits ihr Haustier. Steigende Meere veränderten die Landschaft.',
  quiz:[
    {f:'Was wuchs nach der Eiszeit in Mitteleuropa?', a:['Wüste','dichter Wald','Reisfelder','Palmen'], r:1, e:'Erst Birken und Kiefern, später Hasel und Eichenmischwald.'},
    {f:'Welche Waffe wurde zur wichtigsten Jagdwaffe im Wald?', a:['Faustkeil','Schwert','Pfeil und Bogen','Speerschleuder'], r:2, e:'Damit konnte man Tiere aus der Deckung heraus erlegen.'},
    {f:'Was ist ein Einbaum?', a:['ein Baumhaus','ein Boot aus einem Baumstamm','ein Werkzeug','ein Grab'], r:1, e:'Der älteste bekannte ist rund 10.000 Jahre alt.'},
    {f:'Welches ist das älteste Haustier des Menschen?', a:['die Katze','das Rind','der Hund','das Huhn'], r:2, e:'Er wurde schon gegen Ende der Eiszeit aus dem Wolf gezüchtet.'}
  ],
  sortieren:{items:[
    {t:'Doppelgrab mit Hund in Bonn-Oberkassel', j:-12000, jt:'vor ca. 14.000 J.'},
    {t:'Ende der Eiszeit', j:-9700, jt:'ca. 9700 v. Chr.'},
    {t:'Ältester bekannter Einbaum (Niederlande)', j:-8000, jt:'ca. 8000 v. Chr.'},
    {t:'Großbritannien wird endgültig eine Insel', j:-6000, jt:'ca. 6000 v. Chr.'},
    {t:'Erste Bauern in Süddeutschland', j:-5500, jt:'ca. 5500 v. Chr.'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle in jeder Lücke das passende Wort.', text:'Nach der {Eiszeit} wurde es wärmer und überall wuchs {Wald}. Statt Mammuts jagten die Menschen nun {Rothirsche} und Wildschweine. Ihre wichtigste Waffe war {Pfeil und Bogen}. Als Pfeilspitzen dienten kleine Feuersteine, die {Mikrolithen}. Auf Seen fuhren sie mit dem {Einbaum}. Ihr ältestes Haustier war der {Hund}.', extra:['Faustkeil','Kuh','Rentiere','Wüste']},
    {typ:'zuordnen', anweisung:'Ordne jedem Begriff die richtige Erklärung zu.', paare:[['Mikrolith','winzige Feuerstein-Pfeilspitze'],['Einbaum','Boot aus einem Baumstamm'],['Reuse','geflochtene Falle zum Fischfang'],['Abri','Felsdach als Rastplatz'],['Doggerland','überflutetes Land in der Nordsee']]},
    {typ:'kategorien', titel:'Eiszeit oder Mittelsteinzeit?', anweisung:'Ordne zu: Gehört das eher zur Eiszeit oder zur Mittelsteinzeit?', kategorien:['Eiszeit','Mittelsteinzeit'], items:[['Mammut und Wollnashorn',0],['dichter Eichenmischwald',1],['Kältesteppe ohne Bäume',0],['Jagd auf Rothirsch und Wildschwein',1],['Rentierherden in Süddeutschland',0],['Einbaum auf dem Federsee',1]]},
    {typ:'richtigfalsch', anweisung:'Entscheide: richtig oder falsch?', aussagen:[
      ['In der Mittelsteinzeit lebten die Menschen in Mitteleuropa schon als Bauern.', false, 'Sie waren noch Jäger, Fischer und Sammler. Bauern kamen erst um 5500 v. Chr.'],
      ['Der Hund ist älter als Haustier als Schaf und Ziege.', true, 'Er wurde schon in der Eiszeit gezähmt.'],
      ['Haselnüsse waren ein wichtiges Nahrungsmittel.', true, 'Sie ließen sich rösten und lagern.'],
      ['England war schon immer eine Insel.', false, 'Erst um 6000 v. Chr. wurde Doggerland endgültig überflutet.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab und unterstreiche die vier wichtigsten Fachbegriffe.', 'Erkläre in zwei Sätzen, warum die Menschen nach der Eiszeit neue Jagdwaffen brauchten.'],
  heftLoesung:'Statt großer Herden in offener Steppe gab es einzeln lebende Waldtiere; im dichten Wald braucht man eine leise Fernwaffe, die man aus der Deckung einsetzt (Pfeil und Bogen).',
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Der Hund in der Steinzeit', auftrag:'Fülle den Steckbrief mit Informationen aus dem Text aus. Zeichne einen Steinzeit-Hund dazu.', vorlageTitel:'Steckbrief: Hund', felder:['Abstammung','Seit wann Haustier','Ältester Fund in Deutschland','Aufgaben für den Menschen','Was der Fund aus Bonn verrät']},
    {typ:'textarbeit', stufe:2, titel:'Ein Lagerplatz am See', auftrag:'Lies den Text und bearbeite die Arbeitsschritte auf einem eigenen Blatt.', text:[
      'Im Frühjahr kehrt die Gruppe an das Ufer des Federsees zurück. Die Männer und Frauen bauen aus Stangen und Fellen ihre Hütten auf. Die Kinder sammeln trockenes Holz für das Feuer. Einige Jäger brechen mit Pfeil und Bogen in den Wald auf, wo sie Rothirsche vermuten. Am Ufer legen zwei Frauen geflochtene Reusen ins Wasser. Im Einbaum paddelt ein Junge hinaus, um Wasservögel zu beobachten.',
      'Am Abend sitzen alle am Feuer. Es gibt gebratenen Fisch und geröstete Haselnüsse aus dem letzten Herbst. Ein alter Mann zeigt den Kindern, wie man winzige Feuersteinspitzen schlägt. Der Hund liegt neben dem Feuer und hebt den Kopf, als im Wald ein Ast knackt.'
    ], herkunft:'Erzähltext, für diese Lernseite geschrieben (Darstellung, keine Quelle).', schritte:['Markiere (oder notiere) alle Tätigkeiten der Menschen.', 'Lege eine Tabelle an: Jagen – Fischen – Sammeln – Handwerk – Sonstiges.', 'Welche Aussagen im Text sind durch Funde belegbar, welche sind ausgedacht? Nenne je zwei Beispiele.', 'Schreibe die Geschichte weiter: Was passiert am nächsten Tag? (mind. 6 Sätze)'], erwartung:'Belegbar: Reusen, Einbäume, Mikrolithen, Haselnussschalen, Feuerstellen, Hundeknochen. Ausgedacht/nicht belegbar: wer welche Arbeit machte, Gedanken und Gefühle, Gespräche.'},
    {typ:'recherche', stufe:3, titel:'Doggerland – eine versunkene Welt', auftrag:'Recherchiere und gestalte ein Infoblatt (eine DIN-A4-Seite) mit Karte, Text und Quellenangaben.', fragen:['Wo lag Doggerland und wie groß war es?', 'Wie lebten die Menschen dort?', 'Wie und wann wurde es überflutet?', 'Was finden Fischer und Forschende heute auf dem Meeresgrund?', 'Was hat das mit dem heutigen Klimawandel zu tun?'], links:[KLEX('Nordsee'), {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „Doggerland“'}, {titel:'Kinderzeitmaschine: Steinzeit', url:'https://www.kinderzeitmaschine.de'}], erwartung:'Lage zwischen England, Niederlanden, Dänemark; Jäger und Fischer; Überflutung durch Meeresspiegelanstieg nach der Eiszeit, Abschluss um 6000 v. Chr. (auch Storegga-Tsunami um 6150 v. Chr.); Funde: Knochen, Werkzeuge in Fischernetzen; Bezug: steigender Meeresspiegel heute.'}
  ],
  lehrer:'Füllt die Lücke zwischen Eiszeit und Jungsteinzeit in Mitteleuropa; starker Bezug zum Landkreis Sigmaringen (Beuronien). Gegenwartsbezug Klimawandel/Meeresspiegel.',
  quellen:[
    {titel:'Landesamt für Denkmalpflege BW', url:'https://www.denkmalpflege-bw.de', info:'Mittelsteinzeit am Federsee'},
    {titel:'Federseemuseum Bad Buchau', url:'https://www.federseemuseum.de'},
    {titel:'LVR-LandesMuseum Bonn (Doppelgrab Oberkassel)', url:'https://landesmuseum-bonn.lvr.de'},
    {titel:'Hermann Parzinger: Die Kinder des Prometheus. München: C. H. Beck 2014, Kapitel zur Mittelsteinzeit'}
  ]
};

GB.themen['ur-tod'] = {
  mira:'Gräber sind für Archäologen ein Glücksfall. Wie Menschen mit ihren Toten umgehen, verrät viel darüber, <b>was sie glaubten</b> und <b>wie ihre Gemeinschaft aufgebaut war</b>. Manchmal erzählen Gräber aber auch von Gewalt.',
  miraStimmung:'ernst',
  bilder:['huenengrab','stonehenge'],
  text:[
    '## Die ersten Bestattungen',
    'Schon vor über **100.000 Jahren** begruben Neandertaler und frühe Homo sapiens manchmal ihre Toten. Das ist ein wichtiger Hinweis: Diese Menschen **trauerten** wohl und machten sich vielleicht Gedanken darüber, was nach dem Tod geschieht.',
    'In der Eiszeit wurden einige Tote reich geschmückt. In **Sungir** (Russland) fand man rund 34.000 Jahre alte Gräber, in denen Tausende **Perlen aus Mammutelfenbein** lagen – sie waren einst auf die Kleidung genäht. Häufig wurden Tote mit **rotem Ocker**, einem Farbpulver, bestreut. Die Farbe Rot stand vielleicht für Blut und Leben.',
    '## Gräber der ersten Bauern',
    'Die Bauern der Jungsteinzeit legten **Gräberfelder** neben ihren Dörfern an. Viele Tote wurden als **Hocker** bestattet: auf der Seite liegend, mit angezogenen Beinen, wie schlafend. Sie erhielten **Grabbeigaben**: Tongefäße (vielleicht mit Speisen), Schmuck aus Muscheln und Tierzähnen, bei Männern oft ein **Steinbeil**. Manche Muscheln stammten aus dem **Mittelmeer** – ein Hinweis auf weiten Tausch. Beigaben zeigen auch, dass manche Menschen **angesehener** waren als andere.',
    '## Großsteingräber',
    'Ab etwa **3500 v. Chr.** errichteten Bauern in Norddeutschland, Skandinavien, Frankreich und Großbritannien **Großsteingräber** (Megalithgräber, im Volksmund „Hünengräber“). Sie bestanden aus tonnenschweren Steinblöcken, die die Gletscher der Eiszeit liegen gelassen hatten. Darin wurden über lange Zeit **viele Tote einer Gemeinschaft** beigesetzt. Solche Bauten konnte nur eine große Gruppe gemeinsam errichten. Sie waren wohl auch Zeichen dafür, dass das Land dieser Gemeinschaft gehörte. Bekannt sind außerdem aufgerichtete Einzelsteine (**Menhire**) und Steinkreise wie **Stonehenge**.',
    '## Das Massengrab von Talheim',
    'Nicht alle Funde zeigen friedliche Bestattungen. 1983 fand ein Gärtner in **Talheim (Landkreis Heilbronn)** Menschenknochen. Archäologen legten ein Grab frei, in dem **34 Menschen** – Männer, Frauen und Kinder – um **5000 v. Chr.** achtlos in eine Grube geworfen worden waren. Viele Schädel zeigen Verletzungen durch **Steinbeile und Pfeile**, meist von hinten. Hier wurde offenbar eine ganze Dorfgemeinschaft getötet.',
    'Warum, wissen wir nicht sicher. Forschende vermuten **Streit um Land und Nahrung** in einer Zeit, in der die Bevölkerung gewachsen war. Ähnliche Funde gibt es auch an anderen Orten. Sie zeigen: Mit Sesshaftigkeit und Besitz kamen auch **Konflikte**, für die es noch keine Gerichte oder Gesetze gab.'
  ],
  einfach:[
    'Schon vor über 100.000 Jahren haben Menschen ihre **Toten begraben**. Sie haben wohl getrauert.',
    'Manche Tote bekamen **Schmuck** und Farbe mit ins Grab.',
    'Die ersten Bauern legten **Gräberfelder** an. Die Toten lagen oft auf der Seite mit angezogenen Beinen. Sie bekamen Töpfe, Schmuck oder Beile mit. Das nennt man **Grabbeigaben**.',
    'Später bauten Menschen **Großsteingräber** aus riesigen Steinen. Darin wurden viele Tote begraben.',
    'In **Talheim** bei Heilbronn fand man ein Grab mit 34 Menschen. Sie wurden um 5000 v. Chr. getötet. Vielleicht gab es Streit um Land. Schon in der Steinzeit gab es also **Gewalt**.'
  ],
  vertiefung:[
    {titel:'Was ein Skelett erzählt', text:[
      'Aus Knochen lesen Fachleute (Anthropologen) erstaunlich viel: das **Alter** beim Tod, das **Geschlecht**, die **Körpergröße**, Krankheiten, schwere Arbeit, verheilte Brüche und Mangelernährung. Über Zähne und Knochen lässt sich sogar feststellen, **wo ein Mensch aufgewachsen** ist.',
      'So weiß man zum Beispiel, dass Menschen der Jungsteinzeit oft unter Zahnproblemen litten – eine Folge der vielen Getreidekost.'
    ]}
  ],
  region:{titel:'Talheim – ein bedeutender Fund aus dem Land', text:'Das Massengrab von Talheim gehört zu den frühesten sicheren Belegen für Gewalt zwischen Gruppen in Europa. Die Knochen wurden genau untersucht; Funde dazu zeigt das **Landesmuseum Württemberg** in Stuttgart. Auch die **Gräberfelder der Bandkeramik**, etwa bei Stuttgart-Mühlhausen, verraten viel über das Leben der ersten Bauern im Südwesten.'},
  wusstest:[
    'Der Name „Hünengrab“ kommt von der alten Vorstellung, nur **Riesen (Hünen)** hätten so große Steine bewegen können.',
    'Für den Transport tonnenschwerer Steine nutzten Menschen vermutlich **Holzrollen, Schlitten, Hebel und Seile** – und sehr viele helfende Hände.',
    'Ein Grab ohne Beigaben bedeutet nicht unbedingt, dass jemand arm war: Kleidung, Speisen oder Holzgegenstände sind oft einfach **verrottet**.'
  ],
  quelle:{
    titel:'Ein Grab der Bandkeramik',
    einleitung:'Archäologen beschreiben ein Grab um 5000 v. Chr.: Ein Mann, etwa 35 Jahre alt, liegt auf der linken Seite, die Beine angewinkelt, den Kopf im Osten. Bei ihm liegen: ein geschliffenes Steinbeil, drei Pfeilspitzen aus Feuerstein, zwei verzierte Tongefäße, eine Kette aus durchbohrten Muschelschalen aus dem Mittelmeer.',
    fragen:['Zeichne eine Skizze des Grabes mit allen Beigaben.', 'Was verraten die Beigaben über das Leben dieses Mannes?', 'Warum gab man Toten wohl Gefäße mit ins Grab? Stelle eine Vermutung auf.', 'Was verrät die Muschelkette über Kontakte zu anderen Regionen?'],
    hilfe:'Beil: Holzarbeit/Rodung oder Waffe, vielleicht Zeichen eines angesehenen Mannes; Pfeilspitzen: Jäger/Krieger. Gefäße: vermutlich Speise und Trank für ein Leben nach dem Tod oder die Reise dorthin. Muscheln aus dem Mittelmeer: Tauschnetz über Hunderte Kilometer; wertvoller Schmuck. Alles bleibt Deutung.'
  },
  glossar:[
    ['Grabbeigaben','Gegenstände, die Toten ins Grab mitgegeben werden.'],
    ['Hockerbestattung','Bestattung auf der Seite liegend mit angezogenen Beinen.'],
    ['Großsteingrab','Grabanlage aus großen Steinblöcken für viele Tote (Megalithgrab, „Hünengrab“).'],
    ['Menhir','Einzelner, aufrecht gestellter großer Stein.'],
    ['Anthropologe','Fachmann, der u. a. Skelette untersucht.']
  ],
  merksatz:'Schon vor über 100.000 Jahren bestatteten Menschen ihre Toten. Grabbeigaben zeigen Glauben an ein Leben nach dem Tod und Unterschiede im Ansehen. Ab etwa 3500 v. Chr. entstanden Großsteingräber für ganze Gemeinschaften. Das Massengrab von Talheim (um 5000 v. Chr.) zeigt, dass es auch schon Gewalt zwischen Gruppen gab.',
  quiz:[
    {f:'Was sind Grabbeigaben?', a:['Blumen auf dem Friedhof','Gegenstände, die Toten mitgegeben wurden','Grabsteine mit Namen','Geld für den Totengräber'], r:1, e:'Sie verraten viel über Glauben und Ansehen.'},
    {f:'Wie wurden viele Tote der Jungsteinzeit bestattet?', a:['stehend','verbrannt in Urnen','auf der Seite mit angezogenen Beinen','im Wasser versenkt'], r:2, e:'Man nennt das Hockerbestattung.'},
    {f:'Woraus bestanden Großsteingräber?', a:['aus Ziegeln','aus tonnenschweren Steinblöcken','aus Holz','aus Bronze'], r:1, e:'Oft Findlinge, die Gletscher zurückgelassen hatten.'},
    {f:'Was zeigt der Fund von Talheim?', a:['ein Fest','Gewalt gegen eine ganze Gemeinschaft','eine Königsbestattung','eine Höhlenmalerei'], r:1, e:'34 Menschen wurden um 5000 v. Chr. getötet.'}
  ],
  sortieren:{items:[
    {t:'Erste Bestattungen von Menschen', j:-100000, jt:'vor über 100.000 J.'},
    {t:'Reich geschmückte Gräber von Sungir', j:-32000, jt:'vor ca. 34.000 J.'},
    {t:'Massengrab von Talheim', j:-5000, jt:'um 5000 v. Chr.'},
    {t:'Großsteingräber in Norddeutschland', j:-3500, jt:'ab ca. 3500 v. Chr.'},
    {t:'Entdeckung des Grabes von Talheim', j:1983, jt:'1983'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle in jeder Lücke das passende Wort.', text:'Die Bauern der Jungsteinzeit bestatteten ihre Toten oft als {Hocker}. Sie gaben ihnen {Grabbeigaben} wie Tongefäße und Schmuck mit. Muscheln aus dem {Mittelmeer} zeigen weiten Tausch. Später entstanden {Großsteingräber} für viele Tote. In {Talheim} fand man ein Massengrab mit 34 Menschen.', extra:['Pyramiden','Ostsee','Lascaux']},
    {typ:'zuordnen', anweisung:'Welcher Fund gehört zu welcher Aussage?', paare:[['Sungir','Tausende Elfenbeinperlen auf der Kleidung'],['Talheim','Massengrab um 5000 v. Chr.'],['Hünengrab','Grab aus riesigen Steinen'],['Menhir','einzelner aufrechter Stein'],['roter Ocker','Farbpulver auf den Toten']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Nur der Homo sapiens hat seine Toten bestattet.', false, 'Auch Neandertaler bestatteten manchmal ihre Toten.'],
      ['Grabbeigaben können zeigen, wie angesehen ein Mensch war.', true, 'Reiche und arme Gräber verraten Unterschiede.'],
      ['Großsteingräber wurden von Riesen gebaut.', false, 'Das ist eine alte Sage. Gebaut haben sie Gemeinschaften mit Rollen, Hebeln und Seilen.'],
      ['Wir wissen genau, warum die Menschen in Talheim getötet wurden.', false, 'Es gibt nur Vermutungen, z. B. Streit um Land.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erkläre: Was können Archäologen aus Gräbern lernen? Nenne mindestens drei Dinge.'],
  heftLoesung:'Glaubensvorstellungen (Leben nach dem Tod), Ansehen/Reichtum, Handel (Herkunft von Beigaben), Alter, Krankheiten, Ernährung, Herkunft, Gewalt.',
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Ein Grab für ein Museum', auftrag:'Zeichne das Grab aus der Quellenarbeit von oben (Draufsicht) wie Archäologen: mit Maßstab, Nordpfeil und nummerierten Beigaben. Schreibe eine Legende dazu.', kriterien:['Skelett in Hockerlage, Kopf im Osten','alle Beigaben eingezeichnet und nummeriert','Legende mit Erklärung','Nordpfeil und Maßstab']},
    {typ:'plakat', stufe:2, titel:'Großsteingräber', auftrag:'Gestalte ein Plakat (DIN A3) zu Großsteingräbern. Nutze den Text und eigene Recherche.', kriterien:['Überschrift und eine Skizze eines Großsteingrabs','Wann, wo und von wem gebaut?','Wie wurden die Steine bewegt? (Skizze)','Wozu dienten die Gräber?','mindestens zwei Quellenangaben'], links:[KLEX('Hünengrab'), {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „Megalithkultur“'}], erwartung:'Ca. 3500–2800 v. Chr. (Norddeutschland), Trichterbecherkultur, Findlinge aus der Eiszeit; Rollen, Schlitten, Hebel, Erdrampen; Kollektivgräber, Ahnenkult, Zeichen für Landbesitz.'},
    {typ:'schreiben', stufe:3, titel:'Der Fall Talheim', auftrag:'Schreibe einen Zeitungsartikel über den Fund von Talheim (Überschrift, Einleitung mit W-Fragen, Hauptteil, Schluss). Unterscheide klar zwischen dem, was sicher ist, und dem, was Forschende vermuten. Formuliere sachlich und respektvoll gegenüber den Toten.', kriterien:['Überschrift und Einleitung (Wer? Was? Wann? Wo?)','Fakten: Fundjahr, Anzahl, Alter, Verletzungen','Vermutungen deutlich als Vermutung gekennzeichnet („vermutlich“, „Forschende nehmen an“)','Schluss: Was lernen wir daraus?'], erwartung:'1983, Talheim (Lkr. Heilbronn), 34 Tote, um 5000 v. Chr., Verletzungen durch Beile/Pfeile; Vermutung: Konflikt um Land/Ressourcen am Ende der Bandkeramik.'}
  ],
  lehrer:'Sensibles Thema: Gewalt sachlich und altersgerecht behandeln. Gute Gelegenheit, die Unterscheidung Fakt/Deutung zu üben.',
  quellen:[
    {titel:'Landesmuseum Württemberg, Stuttgart (Jungsteinzeit)', url:'https://www.landesmuseum-stuttgart.de'},
    {titel:'Landesamt für Denkmalpflege BW', url:'https://www.denkmalpflege-bw.de'},
    {titel:'Joachim Wahl, Hans Günter König: Anthropologisch-traumatologische Untersuchung der menschlichen Skelettreste aus dem bandkeramischen Massengrab bei Talheim. In: Fundberichte aus Baden-Württemberg 12, 1987'},
    {titel:'Planet Wissen: Megalithkultur', url:'https://www.planet-wissen.de', info:'Suchbegriff „Megalith“'}
  ]
};
})();
