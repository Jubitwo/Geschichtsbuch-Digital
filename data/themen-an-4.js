/* Epoche 3: Antike – Teil 4 (Alltag, Limes, Christentum) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['an-alltag'] = {
  mira:'Stell dir eine Stadt mit einer Million Menschen vor – ohne Autos, ohne Strom, aber mit fließendem Wasser, Hochhäusern, Imbissbuden, Sportarenen und Staus. Willkommen in <b>Rom</b> zur Kaiserzeit!',
  bilder:['kolosseum','pompeji'],
  text:[
    '## Die Weltstadt Rom',
    'Im 1. und 2. Jahrhundert n. Chr. lebten in Rom wohl rund **eine Million Menschen** – keine Stadt in Europa war danach bis ins 19. Jahrhundert wieder so groß. Das Römische Reich reichte von Britannien bis nach Ägypten und Syrien; etwa **50 bis 60 Millionen** Menschen lebten darin.',
    '## Wohnen: Villa oder Mietskaserne',
    'Reiche Familien wohnten in einem **Stadthaus (domus)** mit Innenhof, Wandmalereien, Mosaiken, eigener Wasserleitung und vielen Sklaven. Auf dem Land besaßen sie Landhäuser (Villen). Die meisten Römer lebten aber in **Mietshäusern** (**insulae**) mit bis zu sechs Stockwerken. Unten lagen Läden und Werkstätten, oben enge, dunkle Wohnungen ohne Küche und Toilette. Die Häuser waren oft schlecht gebaut; **Einstürze** und **Brände** waren häufig. Gegessen wurde in Garküchen, Wasser holte man am Brunnen.',
    '## Familie',
    'An der Spitze der Familie stand der **pater familias**, der Vater. Er hatte rechtlich große Macht über Frau, Kinder und Sklaven. **Frauen** hatten keine politischen Rechte, waren aber freier als in Athen: Sie konnten Besitz haben, gingen aus, besuchten Thermen und Spiele. Kinder wohlhabender Familien gingen ab etwa sieben Jahren in eine **Schule** oder hatten Hauslehrer – oft griechische Sklaven. Sie lernten Lesen, Schreiben und Rechnen auf **Wachstafeln**. Die meisten Kinder armer Familien mussten früh mitarbeiten.',
    '## Brot und Spiele',
    'Die Kaiser sorgten dafür, dass die Bevölkerung Roms zufrieden blieb. Ärmere Bürger erhielten kostenlos **Getreide**. Und es gab Unterhaltung: Im **Circus Maximus** verfolgten über 150.000 Zuschauer **Wagenrennen**. Im **Kolosseum** (eröffnet 80 n. Chr.) sahen rund 50.000 Menschen **Tierhetzen** und **Gladiatorenkämpfe**. Gladiatoren waren meist Sklaven, Kriegsgefangene oder Verurteilte, manchmal auch Freiwillige. Nicht jeder Kampf endete tödlich – gut ausgebildete Gladiatoren waren teuer. Der Dichter Juvenal spottete, das Volk wolle nur noch **„Brot und Spiele“** (panem et circenses).',
    'Fast jeden Tag gingen Römer in die **Thermen**, große öffentliche Bäder mit Warm-, Lau- und Kaltbad, Sporthalle, Gärten und Bibliothek. Der Eintritt war billig. Thermen waren Treffpunkt für alle Schichten.',
    '## Sklaven',
    'Das Leben der Reichen beruhte auf der Arbeit von **Millionen Sklaven**. Sie waren meist Kriegsgefangene oder Kinder von Sklaven und galten rechtlich als **Sache**. Ihr Leben war sehr unterschiedlich: In Bergwerken und auf Landgütern war es oft grausam und kurz; als Hauslehrer, Ärzte oder Verwalter konnten Sklaven angesehen sein. Manche wurden **freigelassen**. **73–71 v. Chr.** führte der Gladiator **Spartacus** einen großen Sklavenaufstand an, der blutig niedergeschlagen wurde.',
    '## Was die Römer uns hinterließen',
    'Die Römer bauten ein **Straßennetz** von rund 80.000 Kilometern Hauptstraßen, **Aquädukte** (Wasserleitungen über Brücken), Brücken, Häfen und Kanalisation. Ihr **Recht** wirkt bis heute in unseren Gesetzen nach. Aus ihrer Sprache, dem **Latein**, entstanden Italienisch, Spanisch, Französisch, Portugiesisch und Rumänisch. Auch im Deutschen stecken viele lateinische Wörter, etwa **Mauer** (murus), **Fenster** (fenestra), **Keller** (cellarium), **Straße** (strata), **Ziegel** (tegula) und **Wein** (vinum).',
    '## Pompeji – eine Stadt im Moment eingefroren',
    'Im Jahr **79 n. Chr.** brach der Vulkan **Vesuv** aus und begrub die Stadt **Pompeji** unter meterhoher Asche. Dadurch blieb die Stadt wie in einem Moment erhalten: Häuser, Wandmalereien, Bäckereien mit Broten im Ofen, Wahlplakate und Kritzeleien an den Wänden. Für die Forschung ist Pompeji eine einzigartige Quelle für den römischen Alltag.'
  ],
  einfach:[
    'In Rom lebten etwa **eine Million Menschen**.',
    'Reiche wohnten in schönen **Häusern** mit Innenhof. Die meisten wohnten in hohen **Mietshäusern**. Dort war es eng, und es gab oft **Brände**.',
    'Der **Vater** bestimmte in der Familie. Frauen durften nicht wählen, aber mehr tun als in Athen.',
    'Die Kaiser gaben den Armen **Getreide** und veranstalteten **Spiele**: Wagenrennen und **Gladiatorenkämpfe** im **Kolosseum**.',
    'Die Römer gingen gern in die **Thermen** (Bäder).',
    'Es gab sehr viele **Sklaven**. Sie hatten keine Rechte.',
    'Die Römer bauten **Straßen** und **Wasserleitungen**. Viele deutsche Wörter kommen aus dem **Latein**: Mauer, Fenster, Keller, Straße.'
  ],
  vertiefung:[
    {titel:'Kritzeleien von Pompeji', text:[
      'An den Wänden Pompejis fand man Tausende **Graffiti**: Wahlaufrufe, Werbung für Gladiatorenspiele, Liebesbotschaften, Beschimpfungen und Witze. Eine Kritzelei lautet sinngemäß: „Ich wundere mich, Wand, dass du nicht eingestürzt bist, wo du so viel dummes Geschreibsel tragen musst.“',
      'Diese Inschriften sind besonders wertvoll, weil sie von **gewöhnlichen Menschen** stammen – nicht von Kaisern oder Schriftstellern.'
    ]}
  ],
  wusstest:[
    'Die Römer benutzten eine Art **Beton** (opus caementicium). Die Kuppel des **Pantheons** in Rom ist seit fast 1900 Jahren die größte unbewehrte Betonkuppel der Welt.',
    'Römische Wasserleitungen hatten oft ein so geringes Gefälle, dass das Wasser auf einem Kilometer nur **wenige Dezimeter** fiel.',
    'Öffentliche Toiletten in Rom hatten viele Sitze **nebeneinander**, ohne Trennwände – man unterhielt sich dabei.'
  ],
  quelle:{
    titel:'Seneca über den Lärm über einer Therme',
    text:'Ich wohne direkt über einem Bad. Stell dir alle Arten von Geräuschen vor, die einen hassen lassen könnten, Ohren zu haben! Wenn die Kräftigeren trainieren und Hanteln schwingen, höre ich ihr Stöhnen. … Dann der Ballspieler, der laut seine Treffer zählt. Dazu einer, der beim Baden seine eigene Stimme liebt, und die, die mit lautem Platschen ins Becken springen. Dazu der Getränkeverkäufer, der Wurstverkäufer, der Kuchenbäcker und alle Wirte der Garküchen, die ihre Waren mit ihren ganz eigenen Rufen anpreisen.',
    herkunft:'Lucius Annaeus Seneca (um 1–65 n. Chr.), Briefe an Lucilius 56; gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Welche Tätigkeiten in und um die Therme beschreibt Seneca?', 'Was erfährst du daraus über die Bedeutung der Thermen im römischen Alltag?', 'Seneca war ein reicher Philosoph. Wie wirkt seine Haltung zu dem Treiben?', 'Vergleiche mit einem heutigen Ort (Schwimmbad, Fitnessstudio, Bahnhof).'],
    hilfe:'Training mit Gewichten, Ballspiel, Massage, Baden, Springen, Verkäufer von Getränken, Würsten, Kuchen, Garküchen. Thermen = Freizeit-, Sport-, Hygiene- und Treffpunkt für viele Menschen, mit Imbiss. Seneca ist genervt, leicht spöttisch, will Ruhe zum Denken (Thema des Briefs: innere Ruhe trotz Lärm). Vergleich individuell.'
  },
  glossar:[
    ['Insula','Römisches Mietshaus mit mehreren Stockwerken.'],
    ['pater familias','Familienoberhaupt mit großer rechtlicher Macht.'],
    ['Thermen','Große öffentliche Badeanlagen der Römer.'],
    ['Gladiator','Kämpfer, der zur Unterhaltung des Publikums gegen Menschen oder Tiere kämpfte.'],
    ['Aquädukt','Römische Wasserleitung, teils über Brücken geführt.']
  ],
  merksatz:'Rom war zur Kaiserzeit eine Weltstadt mit rund einer Million Einwohnern. Reiche lebten in Stadthäusern, die meisten Menschen in engen Mietshäusern. Der Vater bestimmte die Familie; Frauen hatten keine politischen Rechte. Kostenloses Getreide und Spiele („Brot und Spiele“) sollten das Volk zufrieden halten. Der Reichtum beruhte auf der Arbeit vieler Sklaven. Straßen, Wasserleitungen, Recht und Sprache der Römer wirken bis heute.',
  quiz:[
    {f:'Wie viele Menschen lebten zur Kaiserzeit etwa in Rom?', a:['10.000','100.000','eine Million','zehn Millionen'], r:2, e:''},
    {f:'Was war eine insula?', a:['eine Insel','ein Mietshaus','ein Tempel','eine Therme'], r:1, e:''},
    {f:'Wofür wurde das Kolosseum gebaut?', a:['für Gladiatorenkämpfe und Tierhetzen','für Wagenrennen','als Kirche','als Markthalle'], r:0, e:''},
    {f:'Was bedeutet „Brot und Spiele“?', a:['ein Kochbuch','Die Kaiser hielten das Volk mit Essen und Unterhaltung zufrieden.','ein Brettspiel','eine Bäckerei'], r:1, e:''},
    {f:'Was geschah 79 n. Chr. in Pompeji?', a:['ein Erdbeben ohne Schaden','Der Vesuv begrub die Stadt unter Asche.','Die Stadt wurde gegründet.','Gladiatoren übernahmen die Stadt.'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Sklavenaufstand des Spartacus', j:-73, jt:'73–71 v. Chr.'},
    {t:'Großer Brand Roms unter Nero', j:64, jt:'64 n. Chr.'},
    {t:'Ausbruch des Vesuv, Untergang Pompejis', j:79, jt:'79 n. Chr.'},
    {t:'Eröffnung des Kolosseums', j:80, jt:'80 n. Chr.'},
    {t:'Bau der Caracalla-Thermen', j:216, jt:'um 216 n. Chr.'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Lateinische Wörter im Deutschen', anweisung:'Welches deutsche Wort stammt von welchem lateinischen Wort?', paare:[['murus','Mauer'],['fenestra','Fenster'],['cellarium','Keller'],['strata','Straße'],['tegula','Ziegel'],['vinum','Wein']]},
    {typ:'kategorien', titel:'Reich oder arm?', anweisung:'Wie lebten Reiche, wie Arme in Rom?', kategorien:['eher Reiche','eher Arme'], items:[['Stadthaus mit Innenhof und Mosaiken',0],['Wohnung im 5. Stock ohne Küche',1],['eigene Wasserleitung',0],['Wasser holen am Brunnen',1],['Hauslehrer für die Kinder',0],['kostenloses Getreide vom Staat',1],['Landvilla mit Sklaven',0]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die meisten Römer wohnten in einer {insula}. An der Spitze der Familie stand der {pater familias}. Im {Kolosseum} fanden Gladiatorenkämpfe statt. Zum Baden und Treffen ging man in die {Thermen}. Wasser brachten {Aquädukte} in die Stadt. 79 n. Chr. wurde {Pompeji} verschüttet.', extra:['domus','Senat','Circus','Karthago']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Jeder Gladiatorenkampf endete mit dem Tod.', false, 'Gut ausgebildete Gladiatoren waren teuer, viele Kämpfe endeten ohne Tod.'],
      ['Sklaven galten rechtlich als Sache.', true, ''],
      ['Französisch und Spanisch haben sich aus dem Latein entwickelt.', true, ''],
      ['Römische Frauen durften wählen.', false, 'Sie hatten keine politischen Rechte.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Notiere zehn Dinge aus deinem Alltag, die es schon bei den Römern gab oder die von ihnen stammen.'],
  blatt:[
    {typ:'zeichnen', stufe:1, titel:'Eine insula im Querschnitt', auftrag:'Zeichne ein römisches Mietshaus im Querschnitt mit fünf Stockwerken: Laden im Erdgeschoss, Wohnungen darüber. Beschrifte Gefahren und Probleme.', kriterien:['fünf Stockwerke','Laden/Werkstatt unten','enge Wohnungen oben','mind. drei Gefahren (Feuer, Einsturz, Lärm, Schmutz)']},
    {typ:'schreiben', stufe:2, titel:'Ein Tag in Rom', auftrag:'Schreibe eine Tagebuchseite eines römischen Jungen oder Mädchens (wähle reich oder arm). Baue Wohnen, Essen, Schule oder Arbeit, Thermen und Spiele ein.', kriterien:['klar reich oder arm','mind. fünf Fakten aus dem Text','mind. vier Fachbegriffe','Gefühle und Gedanken']},
    {typ:'recherche', stufe:3, titel:'Pompeji – eine Stadt erzählt', auftrag:'Recherchiere ein Haus, eine Bäckerei, eine Kneipe oder ein Graffito aus Pompeji. Erstelle eine Präsentationsfolie oder ein Plakat mit Bild (Quelle angeben) und Erklärung.', fragen:['Was ist zu sehen?', 'Wem gehörte es / wer schrieb es?', 'Was erfahren wir daraus über den Alltag?', 'Wie wurde es entdeckt und erhalten?'], links:[{titel:'Pompeii Sites (offizielle Seite des Archäologischen Parks)', url:'https://pompeiisites.org', info:'englisch/italienisch'}, KLEX('Pompeji'), PW('Pompeji')]}
  ],
  lehrer:'Gut für Gruppenarbeit (Wohnen, Familie, Freizeit, Sklaven). Gladiatoren-Klischees aus Filmen kritisch aufgreifen.',
  quellen:[
    {titel:'Karl-Wilhelm Weeber: Alltag im Alten Rom. Das Leben in der Stadt. Ein Lexikon. Düsseldorf: Artemis & Winkler'},
    {titel:'Seneca: Briefe an Lucilius (Reclam)'},
    PW('Alltag im alten Rom'),
    KLEX('Antikes Rom')
  ]
};

GB.themen['an-limes'] = {
  mira:'Römische Soldaten auf der Schwäbischen Alb, Thermen in Badenweiler, ein römischer Gutshof bei Hechingen – der Südwesten war fast 300 Jahre lang <b>römisch</b>. Quer durch unser Land lief die Grenze des Weltreichs: der <b>Limes</b>.',
  bilder:['limes_turm','villa_rustica'],
  text:[
    '## Die Römer kommen',
    '**15 v. Chr.** eroberten die Römer unter Kaiser Augustus das Alpenvorland bis zur **Donau**. Die neue Provinz hieß **Raetia**. Zunächst bildeten **Rhein und Donau** die Grenze; an der Donau entstanden Kastelle (befestigte Militärlager), zum Beispiel bei **Mengen-Ennetach** im Landkreis Sigmaringen.',
    'Um **73/74 n. Chr.** rückten die Römer über den Schwarzwald vor. Sie gründeten die Stadt **Arae Flaviae** – das heutige **Rottweil**, die älteste Stadt Baden-Württembergs. Um 100 n. Chr. verlief die Grenze am **Neckar** und durch den Odenwald. Um **159/160 n. Chr.** wurde sie noch einmal um bis zu 30 Kilometer nach Osten vorgeschoben.',
    '## Der Limes',
    'Die neue Grenze verband Rhein und Donau: der **Obergermanisch-Raetische Limes**. Er war rund **550 Kilometer** lang und reichte von Rheinbrohl am Rhein bis Eining an der Donau. Ein großer Teil verlief durch das heutige Baden-Württemberg, etwa bei **Osterburken, Welzheim, Lorch, Aalen** und **Rainau-Buch**. Im Norden bestand er aus einer **Palisade** aus Holzpfählen, später mit **Wall und Graben**; im raetischen Teil aus einer etwa drei Meter hohen **Steinmauer**, im Volksmund später „Teufelsmauer“ genannt. Alle paar hundert Meter stand ein **Wachturm**; dahinter lagen größere **Kastelle**.',
    'Der Limes war **keine unüberwindliche Festung**. Er sollte den Verkehr **kontrollieren**: Händler und Reisende durften an bewachten Durchgängen passieren und mussten **Zoll** zahlen. Kleine Raubzüge sollten verhindert, Angriffe früh gemeldet werden. Seit **2005** ist der Limes **UNESCO-Welterbe**.',
    '## Leben im römischen Südwesten',
    'Hinter dem Limes entwickelte sich ein reiches Leben. In **Aalen** stand das größte **Reiterkastell** nördlich der Alpen mit 1000 Reitern. Um die Kastelle entstanden Dörfer (**vici**) mit Handwerkern, Händlern, Wirten und den Familien der Soldaten. Es gab Städte wie **Rottenburg** (Sumelocenna), **Ladenburg** (Lopodunum) und Rottweil.',
    'Auf dem Land lagen Hunderte **römische Gutshöfe** (**villae rusticae**), die Getreide, Fleisch und Obst für die Soldaten produzierten. Ein großer Gutshof wurde bei **Hechingen-Stein** im Zollernalbkreis ausgegraben und teilweise rekonstruiert. Die Römer brachten **Obst** wie Kirschen, Pflaumen, Pfirsiche und Walnüsse, den **Weinbau**, Steinhäuser mit Ziegeldächern, Fußbodenheizungen und **Thermen** – etwa in **Badenweiler** und Baden-Baden (Aquae). Die einheimische, keltisch geprägte Bevölkerung übernahm viel von der römischen Lebensweise.',
    '## Das Ende der Römerzeit',
    'Im 3. Jahrhundert geriet das Römische Reich in eine schwere Krise mit Bürgerkriegen und Angriffen an vielen Grenzen. Germanische Kriegergruppen, die **Alamannen**, griffen immer wieder an. Um **259/260 n. Chr.** gaben die Römer das Gebiet hinter dem Limes auf und zogen sich an **Rhein, Bodensee, Iller und Donau** zurück („Limesfall“). Dort sicherten sie noch etwa 150 Jahre lang die Grenze. Im Land zwischen Rhein und Donau siedelten nun die **Alamannen** – sie sind die Vorfahren vieler heutiger Schwaben und Badener.'
  ],
  einfach:[
    '**15 v. Chr.** eroberten die Römer das Land bis zur **Donau**.',
    'Später kamen sie weiter nach Norden. Sie gründeten **Rottweil**. Es ist die älteste Stadt in Baden-Württemberg.',
    'Um 160 n. Chr. bauten die Römer eine lange Grenze: den **Limes**. Er war **550 km** lang, mit Zaun, Mauer und **Wachtürmen**.',
    'Der Limes sollte den Verkehr kontrollieren. Händler mussten **Zoll** zahlen.',
    'Hinter dem Limes gab es **Kastelle**, Dörfer, Städte und **Gutshöfe**. Die Römer brachten Kirschen, Wein und **Thermen**.',
    'Um **260 n. Chr.** zogen die Römer ab. Danach lebten hier die **Alamannen**.'
  ],
  vertiefung:[
    {titel:'Wie lebte ein Soldat am Limes?', text:[
      'Ein Legionär diente **25 Jahre**. Er bekam Sold, Unterkunft und Essen, musste aber seine Ausrüstung selbst bezahlen. Am Limes standen meist **Hilfstruppen** (auxilia) aus Nicht-Römern, zum Beispiel aus Gallien, Spanien oder Syrien. Nach ihrer Dienstzeit erhielten sie das **römische Bürgerrecht** – dokumentiert auf bronzenen Urkunden (Militärdiplomen), von denen einige in Baden-Württemberg gefunden wurden.',
      'Der Alltag bestand aus Wachdienst, Training, Bauarbeiten und Patrouillen. Briefe, Schuhe und Spielsteine, die Archäologen fanden, zeigen: Auch Soldaten hatten Heimweh und Langeweile.'
    ]}
  ],
  region:{titel:'Römer in deiner Nähe', text:'Römische Orte zum Besuchen: **Limesmuseum Aalen**, **Römermuseum Osterburken**, **Ostkastell Welzheim**, **Römisches Freilichtmuseum Hechingen-Stein** (Zollernalbkreis), **Römermuseum Mengen-Ennetach** (Landkreis Sigmaringen), **Dominikanermuseum Rottweil** mit dem Orpheus-Mosaik, **Römische Badruine Badenweiler**, **Sumelocenna-Museum Rottenburg**.'},
  wusstest:[
    'Das **Orpheus-Mosaik** aus Rottweil besteht aus rund 570.000 Steinchen.',
    'Wo römische Straßen verliefen, liegen heute oft noch Straßen – manche Bundesstraßen folgen alten **Römerstraßen**.',
    'Der Name **„Kastell“** lebt in vielen Ortsnamen und im Wort „Kasten“ weiter; das lateinische *castrum* steckt auch in „Kastell“ und englisch „castle“.'
  ],
  quelle:{
    titel:'Ein Wachturm am Limes',
    bild:'limes_turm',
    einleitung:'Das Bild zeigt einen Nachbau eines Limes-Wachturms bei Rheinbrohl, errichtet im 20. Jahrhundert. Die Römer bauten solche Türme etwa alle 500 bis 1000 Meter. Heute gehen Archäologen davon aus, dass dieser Nachbau in Teilen **nicht dem römischen Vorbild entspricht** – vor allem das Obergeschoss ist umstritten.',
    fragen:['Beschreibe den Turm: Material, Höhe (schätze), Eingang, Fenster.', 'Wie konnten die Soldaten Nachrichten zum nächsten Turm oder Kastell weitergeben?', 'Warum ist das Bild eine Darstellung und keine Quelle? Woher wissen Forscher, wie die Türme aussahen – und warum kann ein Nachbau trotzdem falsch sein?', 'Konnte so ein Limes einen großen Angriff aufhalten? Begründe.'],
    hilfe:'Stein oder Holz, ca. 8–10 m, Eingang im Obergeschoss (Leiter), Fensteröffnungen. Signale: Rufen, Hornsignale, Rauch, Feuer, Fackeln, Boten. Rekonstruktion = Darstellung; Grundlage: Fundamente, Ziegel, Darstellungen auf der Trajanssäule in Rom. Oben ist meist nichts erhalten → Forscher müssen ergänzen; neues Wissen kann alte Nachbauten widerlegen. Nein – zu wenige Soldaten pro Kilometer; der Limes diente Kontrolle und Frühwarnung.'
  },
  glossar:[
    ['Limes','Befestigte Grenze des Römischen Reiches; in Süddeutschland ca. 550 km lang.'],
    ['Kastell','Befestigtes römisches Militärlager.'],
    ['villa rustica','Römischer Gutshof auf dem Land.'],
    ['Raetia','Römische Provinz zwischen Alpen und Donau (ab 15 v. Chr.).'],
    ['Alamannen','Germanische Gruppen, die ab dem 3. Jh. den Südwesten besiedelten.']
  ],
  merksatz:'Ab 15 v. Chr. gehörte das Alpenvorland bis zur Donau zum Römischen Reich; später rückten die Römer bis zum Limes vor (um 160 n. Chr.). Der 550 km lange Obergermanisch-Raetische Limes kontrollierte die Grenze und ist UNESCO-Welterbe. Hinter ihm entstanden Kastelle, Städte wie Rottweil und Gutshöfe wie in Hechingen-Stein. Um 260 n. Chr. zogen sich die Römer zurück; die Alamannen besiedelten das Land.',
  quiz:[
    {f:'Welche ist die älteste Stadt Baden-Württembergs?', a:['Stuttgart','Rottweil','Ulm','Freiburg'], r:1, e:'Als Arae Flaviae um 73/74 n. Chr. gegründet.'},
    {f:'Wie lang war der Obergermanisch-Raetische Limes?', a:['55 km','550 km','5500 km','1000 km'], r:1, e:''},
    {f:'Was war die Hauptaufgabe des Limes?', a:['jeden Angriff abwehren','den Verkehr kontrollieren und Zoll erheben','Tiere fernhalten','die Römer einsperren'], r:1, e:''},
    {f:'Was ist eine villa rustica?', a:['eine Kirche','ein römischer Gutshof','ein Kastell','eine Therme'], r:1, e:''},
    {f:'Wer besiedelte das Land nach dem Rückzug der Römer?', a:['die Kelten','die Alamannen','die Griechen','die Perser'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Römer erobern das Alpenvorland bis zur Donau', j:-15, jt:'15 v. Chr.'},
    {t:'Gründung von Arae Flaviae (Rottweil)', j:74, jt:'um 73/74 n. Chr.'},
    {t:'Grenze am Neckar', j:100, jt:'um 100 n. Chr.'},
    {t:'Vorverlegung zum äußeren Limes', j:160, jt:'um 159/160 n. Chr.'},
    {t:'Rückzug der Römer („Limesfall“)', j:260, jt:'um 259/260 n. Chr.'},
    {t:'Limes wird UNESCO-Welterbe', j:2005, jt:'2005'}
  ]},
  aufgaben:[
    {typ:'zuordnen', titel:'Römische Orte im Land', anweisung:'Ordne den römischen Namen dem heutigen Ort zu.', paare:[['Arae Flaviae','Rottweil'],['Sumelocenna','Rottenburg am Neckar'],['Lopodunum','Ladenburg'],['Aquae','Baden-Baden']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die römische Grenze in Süddeutschland hieß {Limes}. Sie war rund 550 km lang und hatte viele {Wachtürme}. Soldaten wohnten in {Kastellen}. Auf dem Land lagen römische Gutshöfe, die {villae rusticae}. Um 260 n. Chr. zogen die Römer ab, und die {Alamannen} besiedelten das Land.', extra:['Agora','Pyramiden','Kelten']},
    {typ:'kategorien', titel:'Mitgebracht von den Römern?', anweisung:'Was brachten die Römer in den Südwesten, was gab es schon vorher?', kategorien:['von den Römern gebracht','gab es schon vorher'], items:[['Weinbau',0],['Getreideanbau',1],['Steinhäuser mit Ziegeldach',0],['Viehzucht',1],['Thermen mit Fußbodenheizung',0],['Eisenwerkzeuge',1],['Kirschen und Walnüsse',0]]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Der Limes war eine durchgehende hohe Steinmauer wie die Chinesische Mauer.', false, 'Er bestand großteils aus Palisade, Wall und Graben; nur der raetische Teil aus einer niedrigen Mauer.'],
      ['Am Limes dienten auch Soldaten aus Syrien oder Spanien.', true, 'In den Hilfstruppen.'],
      ['Die Alamannen sind Vorfahren vieler heutiger Schwaben und Badener.', true, ''],
      ['In Hechingen-Stein kann man einen römischen Gutshof besichtigen.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Karte Baden-Württembergs mit Rhein, Donau, Neckar, dem Limes und drei römischen Orten.'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Ein römischer Ort in meiner Nähe', auftrag:'Wähle einen Ort aus dem Kasten „Römer in deiner Nähe“ und erstelle einen Steckbrief (gern nach einem Besuch).', vorlageTitel:'Steckbrief: Römerort', felder:['Name heute / römischer Name','Lage (Landkreis)','Was war es? (Kastell, Gutshof, Stadt, Therme)','Aus welcher Zeit?','Was kann man heute sehen?','Interessantestes Fundstück']},
    {typ:'plakat', stufe:2, titel:'Der Limes in Baden-Württemberg', auftrag:'Gestalte ein Plakat zum Limes in unserem Land.', kriterien:['Karte mit Verlauf','Aufbau (Palisade, Graben, Mauer, Turm, Kastell) als Skizze','Aufgaben des Limes','Leben hinter dem Limes','Welterbe seit 2005','Quellenangaben'], links:[{titel:'Deutsche Limeskommission', url:'https://www.deutsche-limeskommission.de'}, {titel:'Limesmuseum Aalen', url:'https://www.limesmuseum.de'}, KLEX('Limes')]},
    {typ:'recherche', stufe:3, titel:'Die Alamannen', auftrag:'Recherchiere, wer die Alamannen waren, woher ihr Name kommt und wie man bis heute Spuren von ihnen findet (Ortsnamen auf -ingen, Gräberfelder). Schreibe einen Bericht mit Karte.', fragen:['Was bedeutet „Alamannen“?', 'Wann und wie besiedelten sie den Südwesten?', 'Was verraten Ortsnamen auf -ingen und -heim?', 'Welche Funde gibt es in deiner Region?'], links:[{titel:'Alamannenmuseum Ellwangen', url:'https://www.alamannenmuseum-ellwangen.de'}, {titel:'LEO-BW', url:'https://www.leo-bw.de'}, PW('Alamannen')], erwartung:'„Alle Männer“ = Zusammenschluss verschiedener Gruppen; ab 3. Jh.; Ortsnamen auf -ingen (Sigmaringen, Tübingen, Hechingen) oft alamannischen Ursprungs; Reihengräberfelder.'}
  ],
  lehrer:'Stärkster Regionalbezug der Epoche; Exkursion Hechingen-Stein oder Mengen-Ennetach (Landkreis Sigmaringen/Zollernalb). Übergang zum Mittelalter über die Alamannen.',
  quellen:[
    {titel:'Deutsche Limeskommission', url:'https://www.deutsche-limeskommission.de'},
    {titel:'Limesmuseum Aalen', url:'https://www.limesmuseum.de'},
    {titel:'Landesamt für Denkmalpflege BW: Römer in Baden-Württemberg', url:'https://www.denkmalpflege-bw.de'},
    {titel:'Dieter Planck (Hg.): Die Römer in Baden-Württemberg. Stuttgart: Theiss 2005'}
  ]
};

GB.themen['an-christentum'] = {
  mira:'Ein Wanderprediger aus einer Provinz am Rand des Reiches, hingerichtet wie ein Verbrecher. Wenige Jahrhunderte später ist sein Glaube die <b>Staatsreligion</b> des Römischen Reiches. Wie konnte das passieren?',
  bilder:['konstantin'],
  text:[
    '## Jesus von Nazareth',
    'In der römischen Provinz **Judäa** lebte zur Zeit des Kaisers Augustus und seines Nachfolgers Tiberius der jüdische Wanderprediger **Jesus von Nazareth**. Er predigte von der Liebe Gottes, von Nächstenliebe und Vergebung und wandte sich besonders den Armen, Kranken und Ausgestoßenen zu. Seine Anhänger hielten ihn für den **Messias** (griechisch: **Christus**, „der Gesalbte“), den von Gott gesandten Retter. Um **30 n. Chr.** wurde Jesus in Jerusalem auf Befehl des römischen Statthalters **Pontius Pilatus** gekreuzigt – eine Strafe für Aufrührer und Sklaven.',
    'Seine Anhänger verkündeten, er sei von den Toten **auferstanden**. Die Berichte über sein Leben, die **Evangelien**, wurden einige Jahrzehnte nach seinem Tod aufgeschrieben; sie sind Glaubenszeugnisse. Dass Jesus gelebt hat und hingerichtet wurde, gilt in der Geschichtswissenschaft als sicher; auch römische Schriftsteller wie Tacitus erwähnen ihn.',
    '## Die Botschaft verbreitet sich',
    'Zuerst glaubten vor allem Juden an Jesus als Messias. Der Missionar **Paulus** reiste dann durch Kleinasien und Griechenland bis nach Rom und gründete Gemeinden auch unter Nicht-Juden. Seine **Briefe** an diese Gemeinden gehören zu den ältesten christlichen Texten. Die guten **Straßen**, der **Frieden** im Reich und die gemeinsame **griechische Sprache** halfen bei der Verbreitung. Besonders in den **Städten** wuchsen die Gemeinden. Viele Menschen zog an: das Versprechen eines Lebens nach dem Tod, die Gleichheit aller vor Gott – ob Sklave oder Herr, Mann oder Frau – und die gegenseitige Hilfe in der Gemeinde.',
    '## Verfolgung',
    'Die Römer waren gegenüber fremden Religionen meist **tolerant**. Sie verlangten aber, dass alle den Staatsgöttern und dem **Kaiser** opferten, als Zeichen der Treue. Das verweigerten die Christen, weil sie nur an einen Gott glaubten. Viele Römer hielten sie deshalb für Staatsfeinde; über ihre geheimen Treffen kursierten böse Gerüchte. Nach dem großen Brand Roms **64 n. Chr.** ließ Kaiser **Nero** Christen als angebliche Brandstifter grausam hinrichten. Große, reichsweite **Verfolgungen** gab es unter den Kaisern **Decius** (250) und **Diokletian** (ab 303). Wer standhaft blieb und getötet wurde, galt den Christen als **Märtyrer** („Zeuge“).',
    '## Vom verfolgten zum herrschenden Glauben',
    'Die Wende brachte Kaiser **Konstantin**. Vor einer Schlacht an der **Milvischen Brücke** bei Rom 312 soll er ein Zeichen am Himmel gesehen haben und ließ ein christliches Symbol (das **Christogramm** aus den griechischen Buchstaben Chi und Rho) auf die Schilde malen. Er siegte. **313** erlaubte er mit seinem Mitkaiser allen Menschen, ihre Religion frei auszuüben (**Mailänder Vereinbarung**). Konstantin förderte die Christen, ließ Kirchen bauen und gründete eine neue Hauptstadt im Osten: **Konstantinopel** (330). Er ließ sich erst kurz vor seinem Tod 337 taufen.',
    '**380** erklärte Kaiser **Theodosius** das Christentum zur **Staatsreligion**. Kurz darauf (391/392) wurden die alten Kulte verboten – nun wurden Anhänger anderer Religionen benachteiligt und manchmal verfolgt. Die **Kirche** mit ihren **Bischöfen** wurde eine mächtige Einrichtung. Sie bewahrte nach dem Ende Westroms vieles vom antiken Wissen und prägte das kommende Mittelalter.'
  ],
  einfach:[
    '**Jesus von Nazareth** lebte in der römischen Provinz Judäa. Er predigte Nächstenliebe.',
    'Um **30 n. Chr.** wurde er von den Römern **gekreuzigt**. Seine Anhänger glaubten, dass er auferstanden ist.',
    'Der Missionar **Paulus** verbreitete den Glauben im ganzen Römischen Reich.',
    'Die Christen wollten nicht dem **Kaiser** opfern. Darum wurden sie oft **verfolgt**.',
    'Kaiser **Konstantin** erlaubte **313** den christlichen Glauben.',
    '**380** wurde das Christentum **Staatsreligion**. Jetzt wurden andere Religionen verboten.'
  ],
  vertiefung:[
    {titel:'Warum gerade das Christentum?', text:[
      'Im Römischen Reich gab es viele Religionen, die Erlösung versprachen. Forschende nennen mehrere Gründe für den Erfolg des Christentums: eine klare Botschaft für alle Menschen, eine starke **Gemeinschaft** mit Fürsorge für Arme, Kranke und Witwen, feste **Organisation** mit Bischöfen in den Städten – und schließlich die Unterstützung durch die **Kaiser**.',
      'Auch die Verfolgungen schwächten die Christen nicht, sondern machten die Märtyrer zu Vorbildern.'
    ]}
  ],
  welt:{titel:'Zwei Hauptstädte, zwei Kirchen', text:'Mit Rom im Westen und Konstantinopel im Osten entstanden zwei Zentren des Christentums. Daraus entwickelten sich später die **katholische** (lateinische) und die **orthodoxe** (griechische) Kirche, die sich 1054 endgültig trennten. Die orthodoxe Kirche prägt bis heute zum Beispiel Griechenland, Serbien, Russland und die Ukraine.'},
  wusstest:[
    'Das Fisch-Symbol der frühen Christen kommt vom griechischen Wort **ICHTHYS** („Fisch“) – die Anfangsbuchstaben von „Jesus Christus, Gottes Sohn, Retter“.',
    'Die Christen trafen sich anfangs in **Privathäusern**, nicht in Kirchen.',
    'Unsere Zeitrechnung „vor/nach Christi Geburt“ wurde erst um **525 n. Chr.** von einem Mönch erfunden – und er hat sich dabei wohl um einige Jahre verrechnet.'
  ],
  quelle:{
    titel:'Ein Statthalter fragt den Kaiser',
    text:'Bei denen, die mir als Christen angezeigt wurden, bin ich so vorgegangen: Ich habe sie gefragt, ob sie Christen seien. Wenn sie es zugaben, habe ich sie unter Androhung der Todesstrafe ein zweites und drittes Mal gefragt. Wer dabei blieb, den ließ ich hinrichten. Denn ich hatte keinen Zweifel: Was immer sie glauben, ihr Starrsinn und ihre unbeugsame Hartnäckigkeit verdienen Strafe. … Sie versicherten, ihre ganze Schuld bestehe darin, dass sie sich an einem bestimmten Tag vor Sonnenaufgang versammelten, Christus wie einem Gott Lieder sangen und sich durch Eid verpflichteten, keine Verbrechen zu begehen: keinen Diebstahl, keinen Raub, keinen Ehebruch, kein Wortbruch.',
    herkunft:'Plinius der Jüngere, Statthalter in Kleinasien, Brief an Kaiser Trajan (Briefe X, 96), um 112 n. Chr.; gekürzt und vereinfacht übersetzt für diese Lernseite.',
    fragen:['Wie ging Plinius gegen Christen vor?', 'Wofür bestrafte er sie eigentlich – für Verbrechen?', 'Was erfuhr Plinius über die Treffen der Christen?', 'Warum ist diese Quelle besonders wertvoll? (Tipp: Wer schreibt?)'],
    hilfe:'Mehrfaches Befragen, Androhung des Todes, Hinrichtung der Standhaften. Nicht für Verbrechen, sondern für das Bekenntnis und die „Hartnäckigkeit“ (Verweigerung von Opfern). Treffen früh am Morgen, Lieder für Christus, Eid auf moralisches Verhalten – harmlos. Wertvoll: Außensicht eines römischen Beamten, kein christlicher Text, früh (um 112), zeigt Rechtsunsicherheit.'
  },
  glossar:[
    ['Christus','Griechisch für „der Gesalbte“, Übersetzung von „Messias“.'],
    ['Evangelium','„Gute Nachricht“: Bericht über das Leben Jesu im Neuen Testament.'],
    ['Märtyrer','Mensch, der für seinen Glauben getötet wird.'],
    ['Christogramm','Christliches Zeichen aus den griechischen Buchstaben Chi (X) und Rho (P).'],
    ['Staatsreligion','Religion, die von einem Staat offiziell anerkannt und gefördert wird.']
  ],
  merksatz:'Jesus von Nazareth wurde um 30 n. Chr. in Jerusalem von den Römern gekreuzigt. Seine Anhänger, besonders Paulus, verbreiteten den christlichen Glauben im Römischen Reich. Weil Christen das Kaiseropfer verweigerten, wurden sie zeitweise verfolgt. Kaiser Konstantin erlaubte 313 das Christentum; 380 wurde es unter Theodosius Staatsreligion.',
  quiz:[
    {f:'In welcher römischen Provinz lebte Jesus?', a:['Gallien','Judäa','Raetia','Ägypten'], r:1, e:''},
    {f:'Warum wurden Christen verfolgt?', a:['Weil sie Steuern verweigerten','Weil sie nicht den Staatsgöttern und dem Kaiser opferten','Weil sie Rom angriffen','Weil sie Griechen waren'], r:1, e:''},
    {f:'Was bedeutet „Märtyrer“?', a:['Priester','Zeuge, der für seinen Glauben stirbt','Missionar','Kaiser'], r:1, e:''},
    {f:'Was geschah 313?', a:['Jesus wurde geboren.','Konstantin erlaubte die freie Religionsausübung.','Rom wurde christlich zerstört.','Die Bibel wurde geschrieben.'], r:1, e:''},
    {f:'Wann wurde das Christentum Staatsreligion?', a:['30 n. Chr.','64 n. Chr.','313','380'], r:3, e:''}
  ],
  sortieren:{items:[
    {t:'Kreuzigung Jesu', j:30, jt:'um 30 n. Chr.'},
    {t:'Christenverfolgung unter Nero', j:64, jt:'64 n. Chr.'},
    {t:'Brief des Plinius an Trajan', j:112, jt:'um 112 n. Chr.'},
    {t:'Große Verfolgung unter Diokletian', j:303, jt:'ab 303'},
    {t:'Mailänder Vereinbarung', j:313, jt:'313'},
    {t:'Christentum wird Staatsreligion', j:380, jt:'380'}
  ]},
  aufgaben:[
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Jesus wurde auf Befehl von {Pontius Pilatus} gekreuzigt. Der Missionar {Paulus} gründete viele Gemeinden. Die Christen weigerten sich, dem {Kaiser} zu opfern. Wer für den Glauben starb, galt als {Märtyrer}. Kaiser {Konstantin} erlaubte 313 das Christentum. 380 wurde es unter {Theodosius} Staatsreligion.', extra:['Augustus','Nero','Petrus','Caesar']},
    {typ:'kategorien', titel:'Gründe für die Ausbreitung', anweisung:'Was half der Ausbreitung, was behinderte sie?', kategorien:['half','behinderte'], items:[['gute Straßen und Frieden im Reich',0],['Verweigerung des Kaiseropfers wird bestraft',1],['griechische Sprache überall verständlich',0],['Gleichheit aller vor Gott',0],['Gerüchte über geheime Treffen',1],['Hilfe für Arme in der Gemeinde',0],['Verfolgung unter Diokletian',1]]},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Nero','Verfolgung nach dem Brand Roms'],['Plinius','fragt den Kaiser, wie er mit Christen umgehen soll'],['Konstantin','Sieg an der Milvischen Brücke'],['Theodosius','Christentum wird Staatsreligion'],['Paulus','Briefe an die Gemeinden']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Römer verboten grundsätzlich alle fremden Religionen.', false, 'Sie waren meist tolerant, verlangten aber das Kaiseropfer.'],
      ['Auch römische Schriftsteller erwähnen Jesus.', true, 'z. B. Tacitus.'],
      ['Nach 380 durften alle Religionen frei ausgeübt werden.', false, 'Nun wurden die alten Kulte verboten.'],
      ['Konstantin ließ sich kurz vor seinem Tod taufen.', true, '337.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne einen Zeitstrahl „Vom verfolgten Glauben zur Staatsreligion“ (30–380 n. Chr.) mit sechs Ereignissen.'],
  blatt:[
    {typ:'steckbrief', stufe:1, titel:'Kaiser Konstantin', auftrag:'Erstelle einen Steckbrief.', vorlageTitel:'Steckbrief: Konstantin', felder:['Lebensdaten','Wichtige Schlacht','Was er für die Christen tat','Neue Hauptstadt','Taufe','Warum er „der Große“ genannt wird'], links:[KLEX('Konstantin der Große')]},
    {typ:'schreiben', stufe:2, titel:'Antwortbrief des Kaisers', auftrag:'Kaiser Trajan antwortete Plinius wirklich. Schreibe seine Antwort, wie du sie dir vorstellst. Vergleiche danach mit der echten Antwort (Lehrkraft oder Recherche): Christen sollen nicht gesucht werden; wer angezeigt und überführt wird und nicht opfert, wird bestraft; anonyme Anzeigen gelten nicht.', kriterien:['Briefform','klare Regeln für Plinius','Vergleich mit der echten Antwort','eigene Bewertung: gerecht?']},
    {typ:'recherche', stufe:3, titel:'Religionsfreiheit damals und heute', auftrag:'Vergleiche die Mailänder Vereinbarung (313) mit Artikel 4 des Grundgesetzes (Glaubensfreiheit). Recherchiere außerdem ein Land, in dem heute Menschen wegen ihres Glaubens verfolgt werden. Schreibe einen kurzen Bericht.', fragen:['Was erlaubte die Mailänder Vereinbarung?', 'Was garantiert Art. 4 GG?', 'Warum ist Religionsfreiheit ein Menschenrecht?', 'Wo wird sie heute verletzt?'], links:[{titel:'Grundgesetz Art. 4 (Bundesministerium der Justiz)', url:'https://www.gesetze-im-internet.de/gg/art_4.html'}, {titel:'HanisauLand: Religionsfreiheit', url:'https://www.hanisauland.de'}]}
  ],
  lehrer:'Religionssensibel: historische und Glaubensaussagen unterscheiden. Plinius-Brief ist eine Schlüsselquelle (Außensicht). Übergang zur Zeitenwende „Das Ende Roms“.',
  quellen:[
    {titel:'Plinius der Jüngere: Briefe, Buch X (Reclam)'},
    {titel:'Tacitus: Annalen XV, 44 (Reclam)'},
    {titel:'Hartwin Brandt: Konstantin der Große. Der erste christliche Kaiser. München: C. H. Beck 2006'},
    PW('Christentum Rom'),
    KLEX('Christentum')
  ]
};
})();
