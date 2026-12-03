/* Epoche 4: Mittelalter – Teil 2 (Lehnswesen, Ständegesellschaft, Kloster) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['ma-lehnswesen'] = {
  mira:'Wie regiert man ein riesiges Reich ohne Hauptstadt, ohne Telefon und fast ohne Geld? Die Antwort des Mittelalters: mit <b>Land</b> und <b>Treue</b>. Wer Land bekam, schuldete dem Geber Gefolgschaft. Und wer das Land bearbeitete, war vom Herrn abhängig.',
  bilder:['sachsenspiegel'],
  text:[
    '## Land statt Lohn',
    'Im frühen Mittelalter gab es kaum Geld und keine bezahlten Beamten. Der wertvollste Besitz war **Land**. Der König brauchte aber Krieger für seine Feldzüge und Helfer, die in seinem Namen regierten. Er gab deshalb Land an mächtige Männer weiter – nicht als Geschenk, sondern **geliehen**: als **Lehen**. Dafür schworen sie ihm **Treue** und versprachen „**Rat und Hilfe**“, vor allem **Kriegsdienst** mit gepanzerten Reitern.',
    '## Herr und Vasall',
    'Wer ein Lehen vergab, hieß **Lehnsherr**; wer es empfing, hieß **Vasall** oder Lehnsmann. Bei einer feierlichen Zeremonie legte der Vasall seine gefalteten Hände in die Hände des Herrn (**Handgang**) und schwor den **Treueid**. Der Herr versprach im Gegenzug **Schutz**. Diese Bindung galt auf **Gegenseitigkeit**: Brach der Herr die Treue, durfte auch der Vasall sich lossagen.',
    'Die **Kronvasallen** – Herzöge, Grafen, Bischöfe und Äbte – vergaben selbst wieder Teile ihres Landes an eigene Vasallen, die **Untervasallen**, oft **Ritter**. So entstand eine Art **Lehnspyramide**. Mit der Zeit wurden die Lehen **erblich**. Die großen Vasallen wurden dadurch immer mächtiger und unabhängiger vom König. Weil die Herrschaft auf persönlichen Beziehungen beruhte, nennt man das Reich einen **Personenverbandsstaat**.',
    '## Die Grundherrschaft',
    'Das Land bewirtschafteten die Herren nicht selbst. Es gehörte zu einer **Grundherrschaft**: Ein **Grundherr** (ein Adliger, ein Kloster oder ein Bischof) besaß das Land; darauf lebten **abhängige Bauern**, die **Hörigen** oder **Leibeigenen**. Sie bekamen ein Stück Land zur Bewirtschaftung und den **Schutz** des Herrn. Dafür mussten sie **Abgaben** leisten – einen Teil der Ernte, Eier, Hühner, Käse, Flachs – und **Frondienste** auf den Feldern des Herrn, beim Bau oder als Fuhrdienst. Sie durften ohne Erlaubnis nicht wegziehen oder heiraten. Der Grundherr war oft auch ihr **Richter**. Zusätzlich verlangte die Kirche den **Zehnten**, ein Zehntel der Ernte.',
    'Viele Bauern hatten sich freiwillig in diese Abhängigkeit begeben: In unsicheren Zeiten bot ein mächtiger Herr **Schutz** vor Überfällen und vor dem Kriegsdienst, der für Kleinbauern ruinös war.',
    '## Neue Technik auf dem Acker',
    'Ab dem 8./9. Jahrhundert setzte sich die **Dreifelderwirtschaft** durch: Das Ackerland wurde in drei Teile geteilt – eines mit **Wintergetreide** (Roggen, Weizen), eines mit **Sommergetreide** (Hafer, Gerste) und eines lag **brach**, damit sich der Boden erholte. Jedes Jahr wechselte man. So wurden die Ernten größer. Später verbreiteten sich der **schwere Räderpflug** mit Eisenschar, das **Kummet** für Pferde und **Wassermühlen**.'
  ],
  einfach:[
    'Im Mittelalter gab es wenig Geld. Der König gab darum **Land** an mächtige Männer. Das hieß **Lehen**.',
    'Wer ein Lehen bekam, war ein **Vasall**. Er musste dem König **treu** sein und für ihn **kämpfen**.',
    'Vasallen gaben auch selbst Land an andere weiter, zum Beispiel an **Ritter**. So entstand eine **Lehnspyramide**.',
    'Das Land bearbeiteten **Bauern**. Sie gehörten zu einem **Grundherrn**.',
    'Die Bauern mussten **Abgaben** geben und **Frondienste** leisten. Dafür bekamen sie **Schutz**.',
    'Mit der **Dreifelderwirtschaft** wurden die Ernten größer.'
  ],
  vertiefung:[
    {titel:'Der Sachsenspiegel', text:[
      'Um 1220–1235 schrieb der Ritter **Eike von Repgow** das geltende Recht in Sachsen auf: den **Sachsenspiegel**. Es ist eines der ältesten Rechtsbücher in deutscher Sprache. Einige Handschriften, etwa die in **Heidelberg**, sind mit farbigen Bildern ausgeschmückt, die das Recht für Menschen erklären, die nicht lesen konnten.',
      'Darin steht zum Beispiel die **„Heerschildordnung“**: eine Rangordnung von König über Fürsten bis zu einfachen Rittern, die zeigt, wer von wem Lehen empfangen durfte.'
    ]}
  ],
  wusstest:[
    'Das Wort **„Feudalismus“** kommt vom lateinischen *feudum* = Lehen.',
    'Bauern mussten manchmal beim Tod des Familienoberhaupts das **beste Stück Vieh** an den Grundherrn abgeben (Besthaupt).',
    'Im Mittelalter lebten etwa **90 Prozent** der Menschen auf dem Land.'
  ],
  quelle:{
    titel:'Eine Ergebungsformel',
    text:'Dem großmächtigen Herrn N. Ich, N. Da allen bekannt ist, dass ich nichts habe, womit ich mich ernähren und kleiden kann, habe ich Eure Güte gebeten, mich Eurem Schutz zu übergeben. Das habe ich getan: Ihr sollt mir mit Nahrung und Kleidung helfen, soweit ich Euch diene. Ich aber soll, solange ich lebe, Euch dienen und gehorchen, wie es ein Freier tun kann, und soll mich zu meinen Lebzeiten Eurer Gewalt und Eurem Schutz nicht entziehen.',
    herkunft:'Formel aus der Sammlung von Tours (Formulae Turonenses), 8. Jahrhundert; vereinfacht übersetzt für diese Lernseite. N. steht für einen einzusetzenden Namen.',
    fragen:['Warum begibt sich der Schreiber in die Abhängigkeit eines Herrn?', 'Was verspricht der Herr, was der Mann?', 'Warum steht statt eines Namens nur „N.“? Was sagt das über die Häufigkeit solcher Verträge?', 'Ist diese Abhängigkeit freiwillig? Begründe.'],
    hilfe:'Armut: keine Mittel für Nahrung und Kleidung. Herr: Unterhalt und Schutz; Mann: lebenslanger Dienst und Gehorsam, bleibt aber persönlich frei. „N.“ = Mustervorlage, die immer wieder benutzt wurde → häufig. Formal freiwillig, tatsächlich durch Not erzwungen.'
  },
  glossar:[
    ['Lehen','Land oder Amt, das ein Herr gegen Treue und Dienst verleiht (lat. feudum).'],
    ['Vasall','Empfänger eines Lehens, dem Lehnsherrn zu Treue und Dienst verpflichtet.'],
    ['Grundherrschaft','Herrschaft eines Grundherrn über Land und die darauf lebenden abhängigen Bauern.'],
    ['Frondienst','Pflichtarbeit der Bauern für den Grundherrn.'],
    ['Dreifelderwirtschaft','Anbausystem mit Wechsel von Wintergetreide, Sommergetreide und Brache.']
  ],
  merksatz:'Im Lehnswesen verlieh der König Land (Lehen) an Vasallen, die ihm dafür Treue und Kriegsdienst schuldeten; diese gaben Lehen an Untervasallen weiter. In der Grundherrschaft bewirtschafteten abhängige Bauern das Land eines Grundherrn und leisteten Abgaben und Frondienste, erhielten dafür Schutz. Die Dreifelderwirtschaft steigerte die Ernten.',
  quiz:[
    {f:'Was ist ein Lehen?', a:['ein Geschenk für immer','verliehenes Land gegen Treue und Dienst','eine Steuer','eine Burg'], r:1, e:''},
    {f:'Was schuldete ein Vasall seinem Herrn?', a:['nur Geld','Treue, Rat und Hilfe, vor allem Kriegsdienst','nichts','Gebete'], r:1, e:''},
    {f:'Was bekamen abhängige Bauern vom Grundherrn?', a:['Lohn in Geld','Land zur Bewirtschaftung und Schutz','ein Pferd','Bildung'], r:1, e:''},
    {f:'Was bedeutet „Brache“ in der Dreifelderwirtschaft?', a:['Das Feld wird gepflügt.','Das Feld ruht ein Jahr.','Das Feld wird verkauft.','Das Feld wird bewässert.'], r:1, e:''}
  ],
  sortieren:{anweisung:'Ordne die Lehnspyramide von oben (höchster Rang) nach unten.', items:[
    {t:'König', j:1, jt:'Stufe 1'},
    {t:'Kronvasallen: Herzöge, Grafen, Bischöfe', j:2, jt:'Stufe 2'},
    {t:'Untervasallen: Ritter', j:3, jt:'Stufe 3'},
    {t:'abhängige Bauern (Hörige)', j:4, jt:'Stufe 4'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Der König verlieh Land als {Lehen}. Der Empfänger hieß {Vasall}. Er legte die Hände in die Hände des Herrn und schwor den {Treueid}. Die Bauern lebten in einer {Grundherrschaft}. Sie mussten {Abgaben} leisten und {Frondienste} verrichten.', extra:['Steuer','Pharao','Sklaven']},
    {typ:'kategorien', titel:'Lehnswesen oder Grundherrschaft?', anweisung:'Wozu gehört was?', kategorien:['Lehnswesen','Grundherrschaft'], items:[['Treueid und Handgang',0],['Frondienst auf dem Herrenacker',1],['Kriegsdienst als Panzerreiter',0],['Abgabe von Eiern und Hühnern',1],['Kronvasall erhält ein Herzogtum',0],['Heiratserlaubnis vom Herrn',1]]},
    {typ:'zuordnen', titel:'Dreifelderwirtschaft', anweisung:'Was wächst im ersten Jahr auf welchem Feld?', paare:[['Feld 1','Wintergetreide (Roggen, Weizen)'],['Feld 2','Sommergetreide (Hafer, Gerste)'],['Feld 3','Brache (Erholung)']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Lehen wurden mit der Zeit erblich.', true, ''],
      ['Die Treuepflicht galt nur für den Vasallen, nicht für den Herrn.', false, 'Sie galt gegenseitig.'],
      ['Abhängige Bauern durften jederzeit wegziehen.', false, 'Sie brauchten die Erlaubnis des Herrn.'],
      ['Der Zehnte war eine Abgabe an die Kirche.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne die Lehnspyramide und schreibe an die Pfeile, was jede Gruppe gibt und bekommt.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Ein Jahr auf dem Fronhof', auftrag:'Zeichne einen Jahreskreis mit den Arbeiten eines abhängigen Bauern (Pflügen, Säen, Ernten, Dreschen, Frondienst, Abgaben).', kriterien:['vier Jahreszeiten','mind. sechs Tätigkeiten','Abgaben und Frondienst eingezeichnet']},
    {typ:'schreiben', stufe:2, titel:'Szene: Der Handgang', auftrag:'Schreibe als kleines Theaterstück, wie ein junger Ritter von einem Grafen ein Lehen empfängt. Baue Handgang, Treueid und die gegenseitigen Pflichten ein.', kriterien:['Rollen: Graf, Ritter, Zeugen','Handgang und Eid','Pflichten beider Seiten genannt','passende Fachbegriffe']},
    {typ:'textarbeit', stufe:3, titel:'Bilder des Sachsenspiegels deuten', auftrag:'Recherchiere Bilder aus der Heidelberger Bilderhandschrift des Sachsenspiegels (online frei verfügbar). Wähle drei Bilder und erkläre, welche Rechtsregel sie zeigen.', schritte:['Beschreibe das Bild genau (Personen, Gesten, Gegenstände).', 'Welche Regel könnte es zeigen?', 'Warum war es sinnvoll, das Recht in Bildern darzustellen?'], links:[{titel:'Heidelberger historische Bestände digital: Cod. Pal. germ. 164', url:'https://digi.ub.uni-heidelberg.de/diglit/cpg164'}]}
  ],
  lehrer:'Abstraktes Thema; Lehnspyramide als Schaubild sichern. Kategorien-Übung trennt Lehnswesen und Grundherrschaft (häufige Verwechslung).',
  quellen:[
    {titel:'Universitätsbibliothek Heidelberg: Sachsenspiegel (Cod. Pal. germ. 164) digital', url:'https://digi.ub.uni-heidelberg.de/diglit/cpg164'},
    {titel:'Werner Rösener: Bauern im Mittelalter. München: C. H. Beck, 4. Aufl. 1991'},
    PW('Lehnswesen'),
    KLEX('Lehnswesen')
  ]
};

GB.themen['ma-staende'] = {
  mira:'Im Mittelalter war für die meisten Menschen schon bei der Geburt klar, wo ihr Platz im Leben ist. Wer als Bauernkind geboren wurde, blieb Bauer. Und das galt nicht als ungerecht, sondern als <b>Gottes Ordnung</b>.',
  bilder:['drei_staende'],
  text:[
    '## Drei Stände nach Gottes Plan',
    'Um 1025 schrieb Bischof **Adalbero von Laon**, die Gesellschaft bestehe aus drei Gruppen: **Die einen beten, die anderen kämpfen, die dritten arbeiten.** Diese Gruppen nennt man **Stände**. Nach mittelalterlicher Vorstellung hatte **Gott** diese Ordnung so gewollt. Jeder Stand hatte seine Aufgabe, und alle brauchten einander – wie die Teile eines Körpers.',
    '**Der erste Stand: der Klerus.** Dazu gehörten Papst, Bischöfe, Priester, Mönche und Nonnen. Ihre Aufgabe war das **Gebet** für das Seelenheil aller Menschen. Bischöfe und Äbte waren oft auch reiche Grundherren und mächtige Politiker.',
    '**Der zweite Stand: der Adel.** Dazu gehörten König, Herzöge, Grafen und Ritter. Ihre Aufgabe war das **Kämpfen**: Sie sollten das Land, die Kirche und die Schwachen **schützen**. Sie besaßen Land und herrschten über die Bauern.',
    '**Der dritte Stand: die Bauern.** Sie waren mit etwa **neun von zehn** Menschen die große Mehrheit. Ihre Aufgabe war das **Arbeiten**: Sie ernährten mit ihrer Arbeit alle anderen. Sie hatten die wenigsten Rechte. Später zählten auch die **Bürger** der Städte zum dritten Stand.',
    '## Geburt bestimmt das Leben',
    'In welchen Stand man gehörte, entschied meist die **Geburt**. Ein Aufstieg war kaum möglich. Eine Ausnahme war die **Kirche**: Begabte Kinder einfacher Herkunft konnten Mönch, Priester oder selten sogar Bischof werden. Jeder Stand hatte eigene **Rechte**, eigene **Kleidung** und eigene **Pflichten**. Kleiderordnungen schrieben später genau vor, wer welche Stoffe und Farben tragen durfte.',
    '## Frauen im Mittelalter',
    'Frauen standen unter der Vormundschaft ihres Vaters oder Ehemanns. Bäuerinnen arbeiteten auf dem Feld, im Haus und im Stall – oft genauso schwer wie die Männer. Adlige Frauen verwalteten Burgen und Güter, wenn ihre Männer im Krieg waren. Im Kloster konnten Frauen lernen, lesen und schreiben; manche **Äbtissinnen** waren sehr gebildet und mächtig, wie die Gelehrte **Hildegard von Bingen** (1098–1179).',
    '## Leben und Sterben',
    'Das Leben war für die meisten Menschen hart. Viele Kinder starben früh; die durchschnittliche Lebenserwartung war niedrig, auch wenn Erwachsene durchaus alt werden konnten. Missernten führten zu **Hungersnöten**. Der Glaube spielte im Alltag eine riesige Rolle: Kirchenglocken bestimmten den Tagesablauf, kirchliche Feste das Jahr. Viele Menschen hatten Angst vor der **Hölle** und hofften auf das Paradies.'
  ],
  einfach:[
    'Im Mittelalter gab es drei **Stände**: Die einen **beten**, die anderen **kämpfen**, die dritten **arbeiten**.',
    'Der **Klerus** betete. Dazu gehörten Priester, Mönche und Nonnen.',
    'Der **Adel** kämpfte und schützte das Land.',
    'Die **Bauern** arbeiteten. Sie waren die meisten Menschen.',
    'Die Menschen glaubten: **Gott** hat diese Ordnung so gewollt.',
    'Meist entschied die **Geburt**, zu welchem Stand man gehörte.',
    'Frauen hatten weniger Rechte. Im **Kloster** konnten sie lernen.'
  ],
  vertiefung:[
    {titel:'Wie alt wurden Menschen im Mittelalter?', text:[
      'Oft liest man, die Menschen seien im Mittelalter nur 30 Jahre alt geworden. Das ist ein **Durchschnittswert**, der vor allem durch die vielen gestorbenen **Säuglinge und Kinder** so niedrig ist.',
      'Wer die Kindheit überlebte, konnte durchaus 50, 60 oder 70 Jahre alt werden. Gefährlich blieben aber Seuchen, Kriege, Unfälle und für Frauen die **Geburten**.'
    ]}
  ],
  wusstest:[
    'Das Wort **„Klerus“** kommt vom griechischen *kleros* = „Los, Anteil“ – gemeint ist: der Anteil, der Gott gehört.',
    'Im Mittelalter begann der Tag mit dem **Sonnenaufgang**; die Stunden waren im Sommer länger als im Winter.',
    'Kinder galten früh als **kleine Erwachsene** und arbeiteten mit, sobald sie konnten.'
  ],
  quelle:{
    titel:'„Du bete, du schütze, du arbeite!“',
    bild:'drei_staende',
    einleitung:'Der Holzschnitt stammt aus einem Buch von Johannes Lichtenberger (1488). Darüber steht auf Latein: „Tu supplex ora – tu protege – tuque labora“ (Du bete demütig – du schütze – und du arbeite).',
    fragen:['Beschreibe die Personen: Wen erkennst du an Kleidung und Gegenständen?', 'Wer gibt die Befehle? (Tipp: Schau nach oben.)', 'Welche Vorstellung von Gesellschaft drückt das Bild aus?', 'Wer könnte ein Interesse daran gehabt haben, diese Ordnung als gottgewollt darzustellen?'],
    hilfe:'Oben Christus, der den Ständen ihre Aufgaben zuweist; links Klerus (Papst, Geistliche), rechts Adel (Kaiser, Fürsten mit Schwert), unten Bauern mit Werkzeugen. Ordnung ist von Gott gegeben, unveränderlich, jeder hat seine Aufgabe. Interesse: Klerus und Adel – die Ordnung sicherte ihre Vorrechte und rechtfertigte die Arbeit der Bauern für sie.'
  },
  glossar:[
    ['Stand','Gesellschaftliche Gruppe mit gleichen Rechten und Pflichten, meist durch Geburt bestimmt.'],
    ['Klerus','Der geistliche Stand: Geistliche, Mönche und Nonnen.'],
    ['Adel','Der kriegerische, herrschende Stand mit Landbesitz.'],
    ['Ständegesellschaft','Gesellschaft, die in Stände mit festen Rechten und Pflichten gegliedert ist.'],
    ['Äbtissin','Leiterin eines Frauenklosters.']
  ],
  merksatz:'Die mittelalterliche Gesellschaft war in drei Stände gegliedert: Klerus (beten), Adel (kämpfen) und Bauern (arbeiten). Diese Ordnung galt als gottgewollt; die Zugehörigkeit bestimmte meist die Geburt. Der dritte Stand war die große Mehrheit mit den wenigsten Rechten. Frauen standen unter der Vormundschaft der Männer, konnten aber im Kloster Bildung erlangen.',
  quiz:[
    {f:'Welche Aufgabe hatte der Adel nach der Ständelehre?', a:['beten','kämpfen und schützen','arbeiten','handeln'], r:1, e:''},
    {f:'Wer gehörte zum ersten Stand?', a:['Ritter','Bauern','Geistliche','Kaufleute'], r:2, e:''},
    {f:'Wie wurde die Ständeordnung begründet?', a:['durch Wahlen','als von Gott gewollt','durch Verträge','gar nicht'], r:1, e:''},
    {f:'Wo konnten Frauen im Mittelalter am ehesten Bildung erlangen?', a:['auf der Burg','im Kloster','auf dem Markt','auf dem Feld'], r:1, e:''}
  ],
  sortieren:{anweisung:'Ordne die Gruppen nach ihrer Größe – die kleinste nach oben.', items:[
    {t:'Klerus (Geistliche)', j:1, jt:'sehr klein'},
    {t:'Adel', j:2, jt:'klein'},
    {t:'Bauern', j:3, jt:'etwa 90 %'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Welcher Stand?', anweisung:'Ordne die Personen zu.', kategorien:['Klerus','Adel','Bauern'], items:[['Äbtissin',0],['Graf',1],['Magd',2],['Pfarrer',0],['Ritter',1],['Höriger',2],['Bischof',0],['Herzog',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Bischof Adalbero teilte die Gesellschaft in drei {Stände}. Der {Klerus} sollte beten. Der {Adel} sollte kämpfen. Die {Bauern} sollten arbeiten. Diese Ordnung galt als von {Gott} gewollt. Meist bestimmte die {Geburt} den Stand.', extra:['Bürger','Wahl','König']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Ein Bauernkind konnte leicht Ritter werden.', false, 'Aufstieg war kaum möglich.'],
      ['Über die Kirche war ein Aufstieg manchmal möglich.', true, ''],
      ['Die meisten Erwachsenen im Mittelalter starben mit 30.', false, 'Der niedrige Durchschnitt kommt von der hohen Kindersterblichkeit.'],
      ['Hildegard von Bingen war eine gebildete Äbtissin.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne die Ständepyramide und schreibe zu jedem Stand Aufgabe, Rechte und ein Beispiel.'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Hildegard von Bingen', auftrag:'Erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Hildegard von Bingen', felder:['Lebensdaten','Stand / Lebensform','Wo sie lebte','Was sie schrieb und erforschte','Warum sie besonders war'], links:[KLEX('Hildegard von Bingen'), PW('Hildegard von Bingen')]},
    {typ:'schreiben', stufe:2, titel:'Drei Leben, ein Tag', auftrag:'Schreibe drei kurze Tagesberichte desselben Tages im Jahr 1200: von einer Bäuerin, einem Ritter und einem Mönch.', kriterien:['jeweils Arbeit, Essen, Kleidung, Sorgen','Unterschiede deutlich','Bezug zur Ständeordnung']},
    {typ:'textarbeit', stufe:3, titel:'Ist eine Ständegesellschaft gerecht?', auftrag:'Untersuche die Ständeordnung kritisch.', schritte:['Wie wurde sie im Mittelalter begründet? (Gott, Körper-Vergleich)', 'Wer profitierte, wer nicht?', 'Vergleiche mit Artikel 3 des Grundgesetzes („Alle Menschen sind vor dem Gesetz gleich …“).', 'Gibt es heute noch Bereiche, in denen Herkunft über Chancen entscheidet? Begründe.'], links:[{titel:'Grundgesetz Art. 3', url:'https://www.gesetze-im-internet.de/gg/art_3.html'}]}
  ],
  lehrer:'Bildquelle Lichtenberger 1488 (spätes Mittelalter) – Hinweis auf die späte Entstehung. Gegenwartsbezug Bildungsgerechtigkeit (Profi-Aufgabe).',
  quellen:[
    {titel:'Otto Gerhard Oexle: Die funktionale Dreiteilung der Gesellschaft bei Adalbero von Laon. In: Frühmittelalterliche Studien 12 (1978)'},
    {titel:'Hans-Werner Goetz: Leben im Mittelalter vom 7. bis zum 13. Jahrhundert. München: C. H. Beck, 7. Aufl. 2002'},
    PW('Mittelalter Gesellschaft'),
    KLEX('Mittelalter')
  ]
};

GB.themen['ma-kloster'] = {
  mira:'Ohne Klöster wüssten wir viel weniger über die Antike. In ihren Schreibstuben schrieben Mönche jahrhundertelang Bücher von Hand ab. Und eines der berühmtesten Klöster Europas liegt auf einer Insel im <b>Bodensee</b>.',
  bilder:['reichenau','maulbronn'],
  text:[
    '## Beten und arbeiten',
    'Schon in der Spätantike zogen sich manche Christen aus der Welt zurück, um ganz für Gott zu leben. Der Italiener **Benedikt von Nursia** gründete um **529** das Kloster **Monte Cassino** und schrieb eine Regel für das Zusammenleben: die **Benediktsregel**. Ihr Grundsatz lautet **„Ora et labora“** – **„Bete und arbeite“**. Fast alle Klöster des Abendlands übernahmen sie.',
    'Wer Mönch oder Nonne wurde, legte drei **Gelübde** ab: **Armut** (kein persönlicher Besitz), **Keuschheit** (keine Ehe) und **Gehorsam** gegenüber dem **Abt** bzw. der **Äbtissin**. Der Tag war streng geregelt: Siebenmal am Tag und einmal in der Nacht versammelten sich die Mönche zum **Stundengebet** in der Kirche. Dazwischen arbeiteten sie, lasen in der Bibel und schwiegen viel. Die Mahlzeiten waren einfach; Fleisch von Vierbeinern war meist verboten.',
    '## Klöster als Zentren der Kultur',
    'Klöster waren viel mehr als Orte des Gebets. In der **Schreibstube** (Skriptorium) schrieben Mönche Bibeln, Gebetbücher, aber auch Werke antiker Schriftsteller mit Feder und Tinte auf **Pergament** (bearbeitete Tierhaut) ab und schmückten sie mit Bildern (**Buchmalerei**). Eine einzige Bibel konnte Jahre dauern. Klöster hatten **Schulen**, **Bibliotheken**, **Krankenstuben** mit Kräutergärten, nahmen **Pilger und Arme** auf und waren große **Landwirtschaftsbetriebe** mit Handwerkern, Mühlen und Fischteichen. Viele Klöster waren reiche Grundherren.',
    '## Die Klosterinsel Reichenau',
    'Im Jahr **724** gründete der Wandermönch **Pirmin** auf der Insel **Reichenau** im Bodensee ein Kloster. Unter den Karolingern wurde es eines der wichtigsten Klöster Europas. Hier entstanden einige der prächtigsten **Handschriften** des Mittelalters; sie gehören heute zum **Weltdokumentenerbe**. Der Mönch und Abt **Walahfrid Strabo** schrieb im 9. Jahrhundert ein Gedicht über seinen Klostergarten mit Heilpflanzen, den „Hortulus“. Die drei romanischen Kirchen der Insel sind über tausend Jahre alt. Seit **2000** ist die Klosterinsel **UNESCO-Welterbe**.',
    '## Reform: Zisterzienser',
    'Im Lauf der Zeit wurden viele Klöster reich und bequem. Reformbewegungen wollten zurück zur strengen Regel. Ab 1098 entstand der Orden der **Zisterzienser**. Sie bauten ihre Klöster bewusst in abgelegenen Tälern, verzichteten auf Prunk und waren hervorragende Landwirte, Wasserbauer und Fischzüchter. Das Zisterzienserkloster **Maulbronn** (gegründet 1147) ist eines der am besten erhaltenen Klöster des Mittelalters nördlich der Alpen und ebenfalls **UNESCO-Welterbe**.',
    'Im 13. Jahrhundert kamen die **Bettelorden** hinzu, etwa die **Franziskaner**: Sie lebten in den Städten, besaßen gar nichts und predigten dem Volk.'
  ],
  einfach:[
    'Mönche und Nonnen lebten im **Kloster**. Ihre Regel hieß „**Bete und arbeite**“ (ora et labora).',
    'Sie versprachen **Armut**, kein Heiraten und **Gehorsam** gegenüber dem **Abt**.',
    'Mehrmals am Tag beteten sie in der Kirche.',
    'In der **Schreibstube** schrieben Mönche Bücher von Hand ab. So blieben viele alte Texte erhalten.',
    'Klöster hatten **Schulen**, Gärten, Krankenstuben und halfen **Armen**.',
    'Die **Klosterinsel Reichenau** im Bodensee wurde 724 gegründet. Sie ist **UNESCO-Welterbe**. Auch das Kloster **Maulbronn** ist Welterbe.'
  ],
  vertiefung:[
    {titel:'Wie entstand ein Buch?', text:[
      'Für eine große Bibel brauchte man die Häute von **Hunderten Schafen oder Kälbern**. Sie wurden gewässert, gekalkt, abgeschabt, gespannt und getrocknet: Das ergab **Pergament**.',
      'Tinte wurde aus **Galläpfeln** und Eisensalz oder aus Ruß hergestellt, Farben aus Mineralien und Pflanzen, manchmal kam **Blattgold** dazu. Geschrieben wurde mit Gänsefedern. Am Ende eines Buches notierten manche Schreiber Seufzer wie: „Drei Finger schreiben, aber der ganze Körper leidet.“'
    ]}
  ],
  region:{titel:'Klosterland Baden-Württemberg', text:'Neben der **Reichenau** und **Maulbronn** gibt es viele bedeutende Klöster im Land: **Salem**, **Weingarten**, **Zwiefalten** und **Ochsenhausen** in Oberschwaben, **Bebenhausen** bei Tübingen und **St. Peter** im Schwarzwald. Im Oberen Donautal liegt die **Erzabtei Beuron** (Landkreis Sigmaringen), in der bis heute Benediktinermönche nach der Regel des heiligen Benedikt leben.'},
  wusstest:[
    'Viele Klöster brauten **Bier** – auch weil es während der Fastenzeit als „flüssiges Brot“ erlaubt war.',
    'Zur Zeit des Schweigens benutzten Mönche eine **Zeichensprache**: Für „Brot“ formte man mit den Händen einen Kreis.',
    'Der **St. Galler Klosterplan** (um 820) entstand auf der Reichenau und ist der älteste erhaltene Bauplan des Mittelalters.'
  ],
  quelle:{
    titel:'Aus der Regel des heiligen Benedikt',
    text:'Müßiggang ist der Feind der Seele. Deshalb sollen sich die Brüder zu bestimmten Zeiten mit Handarbeit, zu bestimmten Stunden mit heiliger Lesung beschäftigen. (Kap. 48) … Vor allem muss das Laster des Eigentums mit der Wurzel ausgerottet werden. Keiner darf sich herausnehmen, ohne Erlaubnis des Abtes etwas zu verschenken oder anzunehmen oder etwas als Eigentum zu besitzen, gar nichts, weder Buch noch Schreibtafel noch Griffel. (Kap. 33) … Alle Fremden, die kommen, sollen aufgenommen werden wie Christus. (Kap. 53)',
    herkunft:'Regula Benedicti, um 540; Auswahl, vereinfacht übersetzt für diese Lernseite.',
    fragen:['Welche Regeln enthält der Text? Ordne sie den drei Gelübden zu.', 'Warum sollten die Mönche ständig beschäftigt sein?', 'Was bedeutet die Regel zu Fremden für die Menschen außerhalb des Klosters?', 'Welche dieser Regeln findest du heute noch sinnvoll? Begründe.'],
    hilfe:'Arbeit und Lesung (Tagesordnung), kein Eigentum (Armut), Erlaubnis des Abtes (Gehorsam), Gastfreundschaft. Müßiggang führt zu Sünde, Arbeit dient Gott und der Gemeinschaft. Klöster als Herbergen für Pilger, Reisende, Arme. Eigene Meinung.'
  },
  glossar:[
    ['Kloster','Gemeinschaft von Mönchen oder Nonnen mit gemeinsamen Gebäuden und einer Regel.'],
    ['Abt / Äbtissin','Leiter / Leiterin eines Klosters.'],
    ['Gelübde','Feierliches Versprechen: Armut, Keuschheit, Gehorsam.'],
    ['Skriptorium','Schreibstube eines Klosters.'],
    ['Pergament','Schreibmaterial aus bearbeiteter Tierhaut.']
  ],
  merksatz:'Nach der Regel Benedikts („Bete und arbeite“, um 529/540) lebten Mönche und Nonnen in Armut, Keuschheit und Gehorsam. Klöster waren Zentren von Glauben, Bildung, Buchkunst, Krankenpflege und Landwirtschaft; ihre Schreibstuben bewahrten das antike Wissen. In Baden-Württemberg sind die Klosterinsel Reichenau (gegründet 724) und das Zisterzienserkloster Maulbronn UNESCO-Welterbe.',
  quiz:[
    {f:'Wie lautet der Grundsatz der Benediktsregel?', a:['Kämpfe und siege','Bete und arbeite','Lies und schreibe','Kaufe und verkaufe'], r:1, e:''},
    {f:'Welches Gelübde gehört NICHT dazu?', a:['Armut','Gehorsam','Keuschheit','Reichtum'], r:3, e:''},
    {f:'Was geschah im Skriptorium?', a:['Brot backen','Bücher abschreiben','Kranke pflegen','Bier brauen'], r:1, e:''},
    {f:'Wer gründete das Kloster Reichenau?', a:['Karl der Große','Pirmin','Benedikt','Gallus'], r:1, e:'724.'},
    {f:'Welcher Orden baute seine Klöster bewusst in abgelegenen Tälern?', a:['Zisterzienser','Franziskaner','Templer','Benediktiner von Monte Cassino'], r:0, e:'z. B. Maulbronn.'}
  ],
  sortieren:{items:[
    {t:'Benedikt gründet Monte Cassino', j:529, jt:'um 529'},
    {t:'Pirmin gründet das Kloster Reichenau', j:724, jt:'724'},
    {t:'St. Galler Klosterplan entsteht', j:820, jt:'um 820'},
    {t:'Gründung des Zisterzienserordens', j:1098, jt:'1098'},
    {t:'Gründung des Klosters Maulbronn', j:1147, jt:'1147'},
    {t:'Reichenau wird UNESCO-Welterbe', j:2000, jt:'2000'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Räume im Kloster', anweisung:'Wozu diente welcher Raum?', paare:[['Skriptorium','Bücher abschreiben'],['Refektorium','gemeinsam essen'],['Dormitorium','schlafen'],['Kreuzgang','Wandelgang um den Innenhof'],['Infirmarium','Kranke pflegen']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Benedikt von Nursia schrieb eine {Regel} für Mönche. Ihr Grundsatz heißt „{ora et labora}“. Ein Kloster wird von einem {Abt} geleitet. Bücher schrieb man auf {Pergament}. Die Klosterinsel {Reichenau} liegt im Bodensee. Das Kloster {Maulbronn} gehört den Zisterziensern.', extra:['Papyrus','Pirmin','Beuron']},
    {typ:'kategorien', titel:'Aufgaben eines Klosters', anweisung:'Für wen war die Aufgabe vor allem da?', kategorien:['für die Mönche selbst','für Menschen außerhalb'], items:[['Stundengebet',0],['Herberge für Pilger',1],['Krankenpflege für Arme',1],['Gemeinsame Mahlzeiten mit Lesung',0],['Klosterschule für Kinder des Adels',1],['Lesen in der Bibel',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Mönche durften persönlichen Besitz haben.', false, 'Das Gelübde der Armut verbot das.'],
      ['Ohne die Klöster wären viele antike Texte verloren gegangen.', true, ''],
      ['In der Erzabtei Beuron leben bis heute Mönche.', true, ''],
      ['Nur Männer konnten im Mittelalter ins Kloster gehen.', false, 'Es gab viele Frauenklöster.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Erstelle einen Tagesplan eines Mönchs (Gebetszeiten, Arbeit, Essen, Schlaf).'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Eine Initiale gestalten', auftrag:'Gestalte den Anfangsbuchstaben deines Namens wie eine mittelalterliche Initiale: groß, mit Ranken, Tieren oder Figuren und Gold- oder Gelbtönen. Schreibe darunter einen Satz in Schönschrift.', kriterien:['großer, verzierter Buchstabe','Rahmen oder Ranken','Farbe','Schönschrift-Zeile']},
    {typ:'plakat', stufe:2, titel:'Die Klosterinsel Reichenau', auftrag:'Gestalte ein Plakat zur Reichenau.', kriterien:['Lage (Karte Bodensee)','Gründung und Gründer','die drei Kirchen','Buchmalerei','Walahfrids Klostergarten','Welterbe seit 2000','Quellenangaben'], links:[{titel:'Klosterinsel Reichenau (UNESCO)', url:'https://www.reichenau.de'}, KLEX('Reichenau')]},
    {typ:'recherche', stufe:3, titel:'Ein Kloster in meiner Region', auftrag:'Recherchiere ein Kloster in deiner Nähe (z. B. Beuron, Inzigkofen, Salem, Zwiefalten, Weingarten, Heiligkreuztal). Erstelle eine Infoseite.', fragen:['Wann und von wem gegründet?', 'Welcher Orden?', 'Was ist heute dort (Kirche, Museum, Schule, Mönche)?', 'Eine besondere Geschichte oder ein Kunstwerk'], links:[{titel:'LEO-BW', url:'https://www.leo-bw.de'}, {titel:'Klöster in Baden-Württemberg', url:'https://www.kloester-bw.de'}]}
  ],
  lehrer:'Starker Regionalbezug (Reichenau, Maulbronn, Beuron). Fächerverbindung Kunst (Initiale) und Religion.',
  quellen:[
    {titel:'Die Benediktsregel, lat./dt. (Beuroner Kunstverlag)'},
    {titel:'Klöster in Baden-Württemberg (Landesportal)', url:'https://www.kloester-bw.de'},
    {titel:'UNESCO: Monastic Island of Reichenau', url:'https://whc.unesco.org/en/list/974', info:'englisch'},
    PW('Klöster Mittelalter')
  ]
};
})();
