/* Epoche 10: Gegenwart – Teil 3 (Klima, Pandemie, Ukraine, Demokratie heute) */
(function(){
var KLEX = function(w){ return {titel:'Klexikon: ' + w, url:'https://klexikon.zum.de/index.php?search=' + encodeURIComponent(w), info:'Kinderlexikon'}; };
var PW = function(w){ return {titel:'Planet Wissen', url:'https://www.planet-wissen.de', info:'Suchbegriff „' + w + '“'}; };

GB.themen['gw-klima'] = {
  mira:'Erinnerst du dich an die Industrialisierung? Seit damals verbrennen Menschen Kohle, Öl und Gas – und die Erde wird wärmer. 2024 war das bisher wärmste Jahr seit Beginn der Messungen. Der Klimawandel ist vielleicht die größte Aufgabe, die eine Generation je hatte. Und es ist deine Generation, die am längsten mit den Folgen lebt – und die am meisten verändern kann.',
  bilder:['klimastreifen','fridays_for_future'],
  text:[
    '## Was passiert?',
    'Beim Verbrennen von **Kohle, Öl und Gas** entsteht **Kohlendioxid (CO₂)**. Zusammen mit anderen Treibhausgasen wie Methan verstärkt es den **Treibhauseffekt**: Die Erde gibt weniger Wärme ins All ab und erwärmt sich. Seit Beginn der Industrialisierung ist die durchschnittliche Temperatur der Erde um etwa **1,3 Grad** gestiegen; das Jahr **2024** lag sogar erstmals über **1,5 Grad**. In Deutschland ist es seit 1881 im Mittel sogar um fast **2 Grad** wärmer geworden. Die Wissenschaft ist sich einig: Der Mensch ist die Hauptursache.',
    '## Die Folgen',
    'Die Folgen spüren wir schon heute: mehr **Hitzetage** und Dürren, **Starkregen** und Überschwemmungen (wie 2021 im Ahrtal und in Nordrhein-Westfalen mit über 180 Toten), schmelzende **Gletscher** in den Alpen, steigender Meeresspiegel, Waldsterben durch Trockenheit und Borkenkäfer. In ärmeren Ländern verlieren Menschen ihre Lebensgrundlage – obwohl sie kaum zum Klimawandel beigetragen haben. Wissenschaftler warnen vor **Kipppunkten**, nach denen sich Veränderungen nicht mehr aufhalten lassen.',
    '## Was die Politik tut',
    'Schon **1992** einigten sich die Staaten der Welt in **Rio de Janeiro** auf eine Klimarahmenkonvention. **2015** beschlossen fast alle Staaten im **Pariser Klimaabkommen**, die Erwärmung auf deutlich unter **2 Grad**, möglichst **1,5 Grad** zu begrenzen. Deutschland will bis **2045** **klimaneutral** werden: nicht mehr Treibhausgase ausstoßen, als gebunden werden. Dafür werden Strom aus **Wind und Sonne** ausgebaut, Kohlekraftwerke abgeschaltet, Häuser gedämmt, Elektroautos und Wärmepumpen gefördert. 2021 urteilte das **Bundesverfassungsgericht**, dass der Klimaschutz auch die **Freiheit künftiger Generationen** schützen muss.',
    '## Junge Menschen werden laut',
    '**2018** begann die Schwedin **Greta Thunberg**, freitags vor dem Parlament für das Klima zu streiken. Daraus entstand die weltweite Bewegung **Fridays for Future**; 2019 demonstrierten in Deutschland an einem Tag über eine Million Menschen. Über den richtigen Weg wird heftig gestritten: Wie schnell muss es gehen? Wer bezahlt? Wie bleiben Arbeitsplätze erhalten? Klar ist: Klimaschutz ist eine Aufgabe für Politik, Wirtschaft – und jeden Einzelnen.'
  ],
  einfach:[
    'Menschen verbrennen **Kohle, Öl und Gas**. Dabei entsteht **CO₂**.',
    'Die Erde wird **wärmer**. Das ist der **Klimawandel**.',
    'Folgen: mehr **Hitze**, **Dürre**, **Starkregen**, schmelzende **Gletscher**.',
    '**2015** beschlossen die Staaten in **Paris**: Die Erwärmung soll möglichst unter **1,5 Grad** bleiben.',
    'Deutschland will bis **2045** **klimaneutral** werden.',
    'Junge Menschen demonstrieren bei **Fridays for Future**.'
  ],
  vertiefung:[
    {titel:'Die Klimastreifen', text:[
      'Der britische Klimaforscher **Ed Hawkins** erfand 2018 die „**Warming Stripes**“: Jedes Jahr ist ein Streifen; blau bedeutet kühler, rot wärmer als der Durchschnitt. Ohne eine einzige Zahl sieht man, wie sich die Erde seit dem 19. Jahrhundert erwärmt.',
      'Für jedes Land und viele Regionen gibt es eigene Streifen – auch für **Baden-Württemberg**. Man findet sie auf der Seite showyourstripes.info.'
    ]}
  ],
  region:{titel:'Klimawandel im Südwesten', text:'Baden-Württemberg gehört zu den wärmsten Regionen Deutschlands; am **Oberrhein** gibt es heute viel mehr heiße Tage als früher. Im **Schwarzwald** und auf der **Alb** leiden Fichtenwälder unter Trockenheit und Borkenkäfern. Der **Bodensee** erwärmt sich, was Fische und Wasserqualität verändert. Winzer ernten früher, in schneearmen Wintern fehlen Skisaisons im Schwarzwald. Baden-Württemberg hat ein eigenes **Klimaschutzgesetz** und will bis **2040** klimaneutral werden. **Freiburg** gilt als Vorreiter für Solarenergie – nicht zufällig in der Nähe von **Wyhl**, wo 1975 die Umweltbewegung begann.'},
  wusstest:[
    'Der CO₂-Gehalt der Luft lag vor der Industrialisierung bei etwa **280 ppm**; heute liegt er bei über **420 ppm** – so hoch wie seit Millionen Jahren nicht.',
    'Inzwischen stammt in Deutschland **mehr als die Hälfte** des Stroms aus erneuerbaren Energien wie Wind und Sonne.',
    'Auch Geschichte hilft: Klimaschwankungen wie die „Kleine Eiszeit“ (ca. 1300–1850) führten zu Missernten und Hunger – das siehst du an vielen Stellen in diesem Buch.'
  ],
  quelle:{
    titel:'Die Klimastreifen',
    bild:'klimastreifen',
    einleitung:'Jeder senkrechte Streifen steht für ein Jahr. Blau = kühler, Rot = wärmer als der langjährige Durchschnitt. Je dunkler, desto größer die Abweichung. Das Bild zeigt Streifen für mehrere Regionen bis 2017; die aktuellen Streifen für Deutschland und Baden-Württemberg findest du auf showyourstripes.info.',
    fragen:['Beschreibe, was du siehst (Farben am Anfang und am Ende).', 'Ab wann werden die roten Streifen häufiger?', 'Welche Ereignisse aus der Geschichte (Industrialisierung, Wirtschaftswunder) passen zu dieser Entwicklung?', 'Warum ist diese Darstellung so wirkungsvoll?'],
    hilfe:'Links überwiegend blau, rechts fast nur rot, besonders dunkelrot in den letzten Jahrzehnten. Ab etwa 1980/1990 deutlich mehr Rot. Industrialisierung (Kohle), Wirtschaftswunder (Autos, Konsum, Öl), Globalisierung – steigender Ausstoß von CO₂. Wirkung: einfach, ohne Zahlen verständlich, eindrucksvoll, weltweit vergleichbar.'
  },
  glossar:[
    ['Treibhauseffekt','Erwärmung der Erde, weil Gase in der Atmosphäre Wärme zurückhalten.'],
    ['CO₂','Kohlendioxid, wichtigstes vom Menschen verursachtes Treibhausgas.'],
    ['Pariser Klimaabkommen','Vertrag von 2015, die Erderwärmung auf deutlich unter 2 °C, möglichst 1,5 °C zu begrenzen.'],
    ['klimaneutral','Es werden nicht mehr Treibhausgase ausgestoßen, als gebunden werden.'],
    ['Kipppunkt','Grenze, ab der sich eine Veränderung im Klimasystem selbst verstärkt.']
  ],
  merksatz:'Durch das Verbrennen von Kohle, Öl und Gas seit der Industrialisierung ist die Erde um etwa 1,3 Grad wärmer geworden; 2024 war das bisher wärmste Jahr. Folgen sind Hitze, Dürre, Starkregen und schmelzende Gletscher – auch im Südwesten. Im Pariser Klimaabkommen 2015 einigte sich die Welt auf das 1,5-Grad-Ziel; Deutschland will bis 2045, Baden-Württemberg bis 2040 klimaneutral werden. Junge Menschen fordern mit Fridays for Future mehr Klimaschutz.',
  quiz:[
    {f:'Welches Gas trägt am meisten zum vom Menschen verursachten Klimawandel bei?', a:['Sauerstoff','CO₂','Stickstoff','Helium'], r:1, e:''},
    {f:'Was wurde 2015 in Paris beschlossen?', a:['der Euro','das Ziel, die Erwärmung möglichst auf 1,5 °C zu begrenzen','die Olympischen Spiele','ein Handelsabkommen'], r:1, e:''},
    {f:'Bis wann will Deutschland klimaneutral sein?', a:['2025','2030','2045','2100'], r:2, e:''},
    {f:'Wer begann 2018 die Schulstreiks fürs Klima?', a:['Greta Thunberg','Angela Merkel','Malala Yousafzai','Luisa Neubauer'], r:0, e:''},
    {f:'Welche Folge des Klimawandels gibt es im Schwarzwald?', a:['mehr Schnee','Trockenheit und Borkenkäfer in Fichtenwäldern','weniger Sonne','Vulkanausbrüche'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Beginn der Industrialisierung in Deutschland', j:1835, jt:'ab 1835'},
    {t:'Klimakonferenz von Rio', j:1992.4, jt:'1992'},
    {t:'Pariser Klimaabkommen', j:2015.95, jt:'2015'},
    {t:'Beginn von Fridays for Future', j:2018.65, jt:'2018'},
    {t:'Klimaurteil des Bundesverfassungsgerichts', j:2021.3, jt:'2021'},
    {t:'Erstes Jahr über 1,5 °C', j:2024.5, jt:'2024'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Ursache, Folge oder Lösung?', anweisung:'Ordne zu.', kategorien:['Ursache','Folge','Lösung'], items:[['Kohlekraftwerke',0],['Dürre im Sommer',1],['Solaranlagen',2],['viele Flugreisen',0],['Starkregen und Hochwasser',1],['Wärmepumpe statt Ölheizung',2],['schmelzende Alpengletscher',1],['Bus und Bahn statt Auto',2]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Beim Verbrennen von Kohle entsteht {CO₂}. Das verstärkt den {Treibhauseffekt}. 2015 wurde das Klimaabkommen von {Paris} beschlossen. Ziel ist, die Erwärmung möglichst auf {1,5} Grad zu begrenzen. Deutschland will bis 2045 {klimaneutral} werden. Die Jugendbewegung heißt Fridays for {Future}.', extra:['Sauerstoff','Ozonloch','Kyoto','3','klimafrei','Climate']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Greta Thunberg','Schulstreik fürs Klima'],['Ed Hawkins','Klimastreifen'],['Wyhl 1975','Beginn der Umweltbewegung im Südwesten'],['Ahrtal 2021','Flutkatastrophe'],['Paris 2015','Klimaabkommen']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Die Wissenschaft ist sich einig, dass der Mensch Hauptursache des aktuellen Klimawandels ist.', true, ''],
      ['Länder, die am wenigsten CO₂ ausstoßen, leiden am wenigsten.', false, 'Oft leiden gerade arme Länder besonders.'],
      ['Baden-Württemberg will früher klimaneutral werden als ganz Deutschland.', true, '2040.'],
      ['2024 war in Deutschland ein besonders kaltes Jahr.', false, 'Es war das wärmste seit Messbeginn.']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Wirkungskette: Kohle verbrennen → … → Folgen in Baden-Württemberg.'],
  blatt:[
    {typ:'recherche', stufe:1, titel:'Klimastreifen meiner Region', auftrag:'Suche auf showyourstripes.info die Klimastreifen für Deutschland und Baden-Württemberg. Male sie mit Buntstiften nach und schreibe drei Beobachtungen dazu.', fragen:['Welche Farben überwiegen früher, welche heute?','Wann begann die starke Erwärmung?','Was bedeutet das für deine Zukunft?'], links:[{titel:'Show Your Stripes', url:'https://showyourstripes.info', info:'englisch'}, {titel:'Deutscher Wetterdienst: Klima', url:'https://www.dwd.de'}]},
    {typ:'plakat', stufe:2, titel:'Klimaschutz an unserer Schule', auftrag:'Entwickle ein Plakat mit fünf konkreten, machbaren Ideen für mehr Klimaschutz an deiner Schule (z. B. Licht, Heizung, Mensa, Schulweg, Müll). Schätze, was jede Idee bringt.', kriterien:['fünf Ideen','realistisch','Begründung','Ansprechpartner (SMV, Schulleitung)']},
    {typ:'schreiben', stufe:3, titel:'Brief an die Zukunft', auftrag:'Schreibe einen Brief an dich selbst im Jahr 2050: Was weißt du heute über den Klimawandel? Was hoffst du, was fürchtest du, was willst du tun? Begründe mit Fakten aus diesem Thema.', kriterien:['Fakten','eigene Gefühle und Ziele','konkrete Vorsätze','Briefform']}
  ],
  lehrer:'Wissenschaftlicher Konsens klar, politische Wege kontrovers (Beutelsbacher Konsens). Bogen zur Industrialisierung und Wyhl. Keine Angstpädagogik – Handlungsmöglichkeiten betonen.',
  quellen:[
    {titel:'Deutscher Wetterdienst: Zeitreihen und Klimastatus', url:'https://www.dwd.de'},
    {titel:'IPCC – Weltklimarat (deutsche Zusammenfassungen: de-ipcc.de)', url:'https://www.de-ipcc.de'},
    {titel:'Copernicus Climate Change Service: Global Climate Highlights 2024', url:'https://climate.copernicus.eu', info:'englisch'},
    {titel:'Landesanstalt für Umwelt BW: Klimawandel in BW', url:'https://www.lubw.baden-wuerttemberg.de'},
    KLEX('Klimawandel')
  ]
};

GB.themen['gw-pandemie'] = {
  mira:'März 2020: Plötzlich sind die Schulen geschlossen. Du lernst am Küchentisch, Großeltern darf man nicht besuchen, im Supermarkt gibt es kein Klopapier. Ein neues Virus breitet sich auf der ganzen Welt aus. Die Corona-Pandemie hat das Leben aller verändert – und zeigt, wie Wissenschaft, Politik und Gesellschaft mit einer Krise umgehen.',
  bilder:['sars_cov_2','impfung'],
  text:[
    '## Ein neues Virus',
    'Ende **2019** wurden in der chinesischen Stadt **Wuhan** Fälle einer neuen Lungenkrankheit bekannt. Auslöser war ein neues Coronavirus, **SARS-CoV-2**; die Krankheit heißt **COVID-19**. Das Virus verbreitete sich über Reisende rasch weltweit. Am **27. Januar 2020** wurde in Bayern der erste Fall in Deutschland bestätigt. Am **11. März 2020** erklärte die Weltgesundheitsorganisation (WHO) die **Pandemie**.',
    '## Lockdown und Schulschließungen',
    'Um die Krankenhäuser vor Überlastung zu schützen, beschlossen Bund und Länder im **März 2020** strenge Maßnahmen: **Schulen und Kitas** wurden geschlossen, Geschäfte, Restaurants und Sportanlagen ebenfalls; es gab **Kontaktbeschränkungen**. Später kamen **Maskenpflicht**, Abstandsregeln und Tests. Die Grenzen zu Nachbarländern wurden zeitweise geschlossen. Viele Menschen arbeiteten im **Homeoffice**, Schüler lernten im **Fernunterricht** – oft mit schlechtem Internet und ohne genügend Geräte.',
    '## Der Impfstoff',
    'In Rekordzeit entwickelten Forschende **Impfstoffe**. Ein Durchbruch war der **mRNA-Impfstoff** des Mainzer Unternehmens **BioNTech**, gegründet von **Özlem Türeci** und **Uğur Şahin**, gemeinsam mit Pfizer. Ab **27. Dezember 2020** wurde in Deutschland geimpft. Die Impfung verhinderte nach Schätzungen weltweit Millionen Todesfälle. Im **Mai 2023** erklärte die WHO den internationalen Gesundheitsnotstand für beendet.',
    '## Folgen und Streit',
    'Weltweit wurden über **7 Millionen** Todesfälle offiziell gemeldet; die tatsächliche Zahl liegt wohl deutlich höher. In Deutschland starben über **180.000** Menschen mit oder an COVID-19. Die Pandemie traf Menschen sehr unterschiedlich: Kinder und Jugendliche litten unter Schulschließungen, Einsamkeit und Bewegungsmangel; Pflegekräfte und Ärzte arbeiteten bis zur Erschöpfung; viele Selbstständige verloren ihre Einnahmen. Über die richtigen Maßnahmen wurde heftig gestritten; es gab Demonstrationen gegen die Corona-Politik, zum Teil auch von Verschwörungsgläubigen und Rechtsextremen. Heute wird aufgearbeitet, welche Maßnahmen sinnvoll waren – etwa, ob die Schulen zu lange geschlossen waren.'
  ],
  einfach:[
    'Ende **2019** tauchte in China ein neues **Virus** auf: **SARS-CoV-2**.',
    '**2020** breitete es sich auf der ganzen Welt aus: eine **Pandemie**.',
    '**Schulen** und viele Geschäfte wurden geschlossen. Es gab **Masken** und **Abstand**.',
    'Forscher entwickelten schnell **Impfstoffe**, zum Beispiel **BioNTech** aus Mainz.',
    'Weltweit starben Millionen Menschen, in Deutschland über **180.000**.',
    'Über die richtigen Maßnahmen wurde viel **gestritten**.'
  ],
  vertiefung:[
    {titel:'Pandemien in der Geschichte', text:[
      'Corona war nicht die erste Pandemie. Du kennst aus diesem Buch die **Pest** im Mittelalter (1347–1351), der etwa ein Drittel der Menschen in Europa zum Opfer fiel. Die **Spanische Grippe** (1918–1920) tötete am Ende des Ersten Weltkriegs weltweit vermutlich 25 bis 50 Millionen Menschen.',
      'Auch die Reaktionen ähneln sich: Abschottung, Suche nach Sündenböcken (im Mittelalter wurden Juden ermordet!), Gerüchte – aber auch Zusammenhalt und Fortschritte der Medizin. Der große Unterschied heute: Wissenschaft kann Viren genau untersuchen und Impfstoffe entwickeln.'
    ]}
  ],
  region:{titel:'Corona im Südwesten', text:'Am **25. Februar 2020** wurde in **Göppingen** der erste Corona-Fall in Baden-Württemberg bestätigt. Das Tübinger Unternehmen **CureVac** entwickelte ebenfalls einen mRNA-Impfstoff; das **Universitätsklinikum Tübingen** und Forschende im Land testeten früh Medikamente und Impfstoffe. **Tübingen** wurde 2021 mit einem eigenen Testkonzept bundesweit bekannt. An der Grenze **Konstanz–Kreuzlingen** trennte im Frühjahr 2020 ein Zaun Familien und Paare. Schulen im ganzen Land stellten in kurzer Zeit auf Fernunterricht um.'},
  wusstest:[
    'Das Wort „**Pandemie**“ kommt aus dem Griechischen: pan = alles, demos = Volk.',
    'Özlem Türeci und Uğur Şahin, beide Kinder türkischer Einwanderer, erhielten 2021 das **Bundesverdienstkreuz**.',
    'Die mRNA-Technik wurde durch Corona so bekannt, dass ihre Erforscher Katalin Karikó und Drew Weissman 2023 den **Nobelpreis für Medizin** erhielten.'
  ],
  quelle:{
    titel:'Pandemie im Vergleich',
    bild:'sars_cov_2',
    einleitung:'Geschätzte Todesopfer großer Pandemien: Pest (1347–1351): ca. 25 Millionen in Europa (ein Drittel der Bevölkerung) · Spanische Grippe (1918–1920): ca. 25–50 Millionen weltweit · COVID-19 (2020–2023): über 7 Millionen offiziell gemeldet, nach WHO-Schätzungen der Übersterblichkeit vermutlich rund 15 Millionen oder mehr. Weltbevölkerung: 1350 ca. 400 Millionen · 1918 ca. 1,8 Milliarden · 2020 ca. 7,8 Milliarden.',
    fragen:['Vergleiche die Zahlen der drei Pandemien.', 'Berechne ungefähr den Anteil der Toten an der Weltbevölkerung bei der Spanischen Grippe und bei COVID-19.', 'Warum war COVID-19 im Verhältnis weniger tödlich?', 'Warum gibt es Unterschiede zwischen „gemeldeten“ und „geschätzten“ Toten?'],
    hilfe:'Pest: ein Drittel Europas; Spanische Grippe: am meisten absolute Tote; COVID-19: Millionen, aber kleinerer Anteil. Spanische Grippe: 25–50 Mio. / 1,8 Mrd. ≈ 1,4–2,8 %; COVID-19: 7–15 Mio. / 7,8 Mrd. ≈ 0,1–0,2 %. Gründe: Medizin, Intensivstationen, Impfstoffe, Hygiene, Wissen über Viren, Maßnahmen. Nicht alle Toten wurden getestet oder gemeldet; man vergleicht deshalb mit der normalen Sterblichkeit (Übersterblichkeit).'
  },
  glossar:[
    ['Pandemie','Weltweite Ausbreitung einer Infektionskrankheit.'],
    ['Lockdown','Weitgehendes Herunterfahren des öffentlichen Lebens.'],
    ['mRNA-Impfstoff','Neuer Impfstofftyp, der dem Körper einen Bauplan für ein Virus-Merkmal liefert.'],
    ['WHO','Weltgesundheitsorganisation der Vereinten Nationen.'],
    ['Übersterblichkeit','Mehr Todesfälle als in einem normalen Zeitraum zu erwarten.']
  ],
  merksatz:'Ende 2019 trat in China das neue Coronavirus SARS-CoV-2 auf; im März 2020 erklärte die WHO die Pandemie. Mit Lockdowns, Schulschließungen, Masken und Kontaktbeschränkungen wollte man die Krankenhäuser schützen. In Rekordzeit entstanden Impfstoffe, unter anderem der mRNA-Impfstoff von BioNTech aus Mainz; auch CureVac in Tübingen forschte. Weltweit starben Millionen Menschen, in Deutschland über 180.000. Die Maßnahmen waren umstritten und werden bis heute aufgearbeitet.',
  quiz:[
    {f:'Wie heißt die durch SARS-CoV-2 ausgelöste Krankheit?', a:['Grippe','COVID-19','Pest','Masern'], r:1, e:''},
    {f:'Wann erklärte die WHO die Pandemie?', a:['Dezember 2019','11. März 2020','Januar 2021','Mai 2023'], r:1, e:''},
    {f:'Welche Firma aus Mainz entwickelte einen mRNA-Impfstoff?', a:['Bosch','BioNTech','SAP','Bayer'], r:1, e:''},
    {f:'Wo wurde der erste Fall in Baden-Württemberg bestätigt?', a:['Göppingen','Sigmaringen','Ulm','Konstanz'], r:0, e:''},
    {f:'Welche frühere Pandemie tötete im Mittelalter ein Drittel der Europäer?', a:['Spanische Grippe','Pest','Cholera','Corona'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Pest in Europa', j:1348, jt:'1347–1351'},
    {t:'Spanische Grippe', j:1918.8, jt:'1918–1920'},
    {t:'Erster Corona-Fall in Deutschland', j:2020.07, jt:'Jan. 2020'},
    {t:'WHO erklärt Pandemie', j:2020.19, jt:'März 2020'},
    {t:'Beginn der Impfungen in Deutschland', j:2020.99, jt:'Dez. 2020'},
    {t:'Ende des Gesundheitsnotstands', j:2023.35, jt:'Mai 2023'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Maßnahmen und Folgen', anweisung:'Maßnahme oder Folge?', kategorien:['Maßnahme','Folge'], items:[['Schulschließung',0],['Lernrückstände',1],['Maskenpflicht',0],['Einsamkeit älterer Menschen',1],['Impfkampagne',0],['Lieferengpässe',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Das neue Virus heißt {SARS-CoV-2}. Die weltweite Ausbreitung nennt man {Pandemie}. Das Herunterfahren des öffentlichen Lebens nennt man {Lockdown}. BioNTech entwickelte einen {mRNA}-Impfstoff. Die Weltgesundheitsorganisation heißt {WHO}. In Tübingen forschte die Firma {CureVac}.', extra:['H1N1','Epidemie','Shutdown','DNA','UNO','SAP']},
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Özlem Türeci und Uğur Şahin','Gründer von BioNTech'],['Wuhan','erste bekannte Fälle'],['Göppingen','erster Fall in Baden-Württemberg'],['Konstanz–Kreuzlingen','Grenzzaun 2020'],['Katalin Karikó','Nobelpreis für mRNA-Forschung']]},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Corona war die erste Pandemie der Geschichte.', false, 'z. B. Pest, Spanische Grippe.'],
      ['Impfstoffe verhinderten nach Schätzungen Millionen Todesfälle.', true, ''],
      ['Die Pandemie traf alle Menschen gleich stark.', false, 'Sehr unterschiedlich (Alter, Beruf, Wohnsituation).'],
      ['Über die Corona-Maßnahmen wird bis heute diskutiert.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Vergleiche in einer Tabelle Pest, Spanische Grippe und Corona (Zeit, Opfer, Reaktionen).'],
  blatt:[
    {typ:'schreiben', stufe:1, titel:'Meine Corona-Zeit', auftrag:'Schreibe einen Bericht oder frage ältere Geschwister/Eltern: Wie war die Zeit der Schulschließungen? Was war schwer, was hast du gelernt? (Nur, was du teilen möchtest.)', kriterien:['konkrete Erinnerungen','Gefühle','was du daraus gelernt hast']},
    {typ:'recherche', stufe:2, titel:'Pandemien im Vergleich', auftrag:'Recherchiere eine frühere Pandemie (Pest, Cholera, Spanische Grippe) genauer und vergleiche Reaktionen der Menschen mit der Corona-Zeit.', fragen:['Ursachen','Zahl der Opfer','Maßnahmen','Sündenböcke und Gerüchte','Was ist heute anders?'], links:[KLEX('Spanische Grippe'), {titel:'Robert Koch-Institut', url:'https://www.rki.de'}]},
    {typ:'plakat', stufe:3, titel:'Gerüchte und Fakten', auftrag:'Sammle drei verbreitete Falschbehauptungen aus der Corona-Zeit und stelle sie auf einem Plakat Fakten mit Quellen gegenüber. Erkläre, warum sich Gerüchte in Krisen so schnell verbreiten.', kriterien:['drei Beispiele','seriöse Quellen','Erklärung','sachlicher Ton'], links:[{titel:'CORRECTIV Faktencheck', url:'https://correctiv.org/faktencheck'}, {titel:'klicksafe', url:'https://www.klicksafe.de'}]}
  ],
  lehrer:'Behutsam: Verluste und Belastungen in Familien möglich. Bogen zu Pest (Mittelalter) und Spanischer Grippe. Regionalbezug Göppingen, CureVac, Konstanz. Kontroverse Maßnahmen sachlich.',
  quellen:[
    {titel:'Robert Koch-Institut: COVID-19', url:'https://www.rki.de'},
    {titel:'WHO: COVID-19 Dashboard', url:'https://data.who.int', info:'englisch'},
    {titel:'bpb: Corona-Pandemie', url:'https://www.bpb.de'},
    PW('Pandemie'),
    KLEX('COVID-19')
  ]
};

GB.themen['gw-ukraine'] = {
  mira:'Am 24. Februar 2022 wachen Menschen in Kiew von Explosionen auf. Russland greift die Ukraine mit seiner ganzen Armee an. Krieg in Europa – das hatten viele nicht mehr für möglich gehalten. Millionen Menschen fliehen, auch nach Baden-Württemberg. Vielleicht sitzen in deiner Klasse Kinder aus der Ukraine. Dieses Thema ist Geschichte, die noch nicht zu Ende ist.',
  miraStimmung:'ernst',
  bilder:['ukraine_karte','kiew_maidan'],
  text:[
    '## Vorgeschichte',
    'Die **Ukraine** gehörte zur Sowjetunion und wurde **1991** unabhängig. 1994 gab sie im **Budapester Memorandum** ihre Atomwaffen ab; Russland, die USA und Großbritannien sicherten im Gegenzug ihre Grenzen zu. Viele Ukrainerinnen und Ukrainer wollten sich der **EU** annähern. Als der russlandnahe Präsident 2013 ein Abkommen mit der EU platzen ließ, protestierten Hunderttausende auf dem Kiewer Platz **Maidan**; der Präsident floh 2014. Russland **annektierte** daraufhin im **März 2014** völkerrechtswidrig die Halbinsel **Krim** und unterstützte bewaffnete Separatisten im **Donbas** im Osten der Ukraine. Dort herrschte seitdem Krieg mit über 14.000 Toten bis 2021.',
    '## Der Angriff 2022',
    'Am **24. Februar 2022** befahl der russische Präsident **Wladimir Putin** den Großangriff auf die gesamte Ukraine. Er bestritt das Existenzrecht der Ukraine als eigenständige Nation. Russische Truppen wollten Kiew schnell erobern, scheiterten aber am Widerstand der ukrainischen Armee und Bevölkerung. Nach ihrem Rückzug aus der Gegend um Kiew wurden in Orten wie **Butscha** Massaker an Zivilisten entdeckt. Russland greift seither immer wieder Städte, Kraftwerke und Wohnhäuser mit Raketen und Drohnen an. Der Internationale Strafgerichtshof erließ 2023 einen Haftbefehl gegen Putin wegen der Verschleppung ukrainischer Kinder.',
    '## Die Reaktion des Westens',
    'Die **EU**, die **USA** und viele andere Staaten verurteilten den Angriff als Bruch des **Völkerrechts**, verhängten **Sanktionen** gegen Russland und unterstützen die Ukraine mit Geld und Waffen. Bundeskanzler Olaf Scholz sprach drei Tage nach dem Angriff von einer „**Zeitenwende**“: Deutschland stellte 100 Milliarden Euro für die Bundeswehr bereit und lieferte erstmals Waffen in ein Kriegsgebiet. Weil Deutschland stark von russischem **Gas** abhängig war, kam es zu einer **Energiekrise** mit stark steigenden Preisen. **Finnland** (2023) und **Schweden** (2024) traten der NATO bei.',
    '## Folgen und Stand',
    'Der Krieg hat Zehntausende Soldaten und Zivilisten das Leben gekostet; genaue Zahlen sind schwer zu ermitteln. Millionen Menschen sind geflohen – über eine Million nach Deutschland. Russland hält Teile des Südens und Ostens der Ukraine besetzt. Es gab mehrfach Verhandlungen über einen Waffenstillstand. **Stand Ende 2026 dauert der Krieg an.** Wie er endet, wird die Zukunft Europas prägen. Informiere dich in aktuellen, seriösen Nachrichten über den neuesten Stand.'
  ],
  einfach:[
    'Die **Ukraine** ist seit **1991** ein unabhängiger Staat.',
    '**2014** besetzte Russland die **Krim** und unterstützte Kämpfer im Osten der Ukraine.',
    'Am **24. Februar 2022** griff Russland die ganze Ukraine an.',
    'Die Ukraine verteidigt sich. Viele Länder helfen ihr.',
    'Millionen Menschen sind **geflohen**, über eine Million nach Deutschland.',
    'Der Krieg dauert **noch an** (Stand Ende 2026).'
  ],
  vertiefung:[
    {titel:'Was ist eine „Zeitenwende“?', text:[
      'In diesem Geschichtsbuch hast du viele **Zeitenwenden** kennengelernt: Ereignisse, nach denen die Welt anders ist als vorher. Bundeskanzler Scholz benutzte das Wort am 27. Februar 2022 im Bundestag für den russischen Angriff: Die Zeit nach dem Kalten Krieg, in der viele glaubten, Krieg in Europa sei vorbei, sei zu Ende.',
      'Ob der Begriff passt, wird diskutiert. Klar ist: Fragen nach Sicherheit, Verteidigung, Energieversorgung und dem Verhältnis zu Russland stellen sich seitdem völlig neu – auch für deine Generation.'
    ]}
  ],
  region:{titel:'Ukrainerinnen und Ukrainer im Südwesten', text:'Nach dem 24. Februar 2022 kamen auch nach Baden-Württemberg viele Zehntausend Geflüchtete aus der Ukraine, vor allem Frauen, Kinder und ältere Menschen. Viele wurden zunächst privat aufgenommen; Schulen richteten Vorbereitungsklassen ein. Gemeinden, Kirchen und Vereine sammelten Hilfsgüter. Auch Unternehmen und Haushalte im Südwesten spürten die Folgen des Krieges, etwa durch hohe Energiepreise. Viele Städte im Land haben Partnerschaften oder Hilfsprojekte mit ukrainischen Städten.'},
  wusstest:[
    'Die Ukraine ist flächenmäßig das **größte Land**, das vollständig in Europa liegt.',
    'Die blau-gelbe Flagge der Ukraine steht für den blauen Himmel über gelben Weizenfeldern.',
    'Vor dem Krieg war die Ukraine einer der größten **Getreideexporteure** der Welt.'
  ],
  quelle:{
    titel:'Die Charta der Vereinten Nationen',
    text:'Art. 2 (4): Alle Mitglieder unterlassen in ihren internationalen Beziehungen jede gegen die territoriale Unversehrtheit oder die politische Unabhängigkeit eines Staates gerichtete oder sonst mit den Zielen der Vereinten Nationen unvereinbare Androhung oder Anwendung von Gewalt. … Art. 51: Diese Charta beeinträchtigt im Falle eines bewaffneten Angriffs gegen ein Mitglied der Vereinten Nationen keineswegs das naturgegebene Recht zur individuellen oder kollektiven Selbstverteidigung …',
    herkunft:'Charta der Vereinten Nationen vom 26. Juni 1945, Art. 2 Abs. 4 und Art. 51; amtliche deutsche Übersetzung, gekürzt.',
    fragen:['Was verbietet Artikel 2 Absatz 4?', 'Was erlaubt Artikel 51?', 'Wende die beiden Artikel auf den russischen Angriff von 2022 an.', 'Warum ist es so wichtig, dass Grenzen nicht mit Gewalt verschoben werden dürfen? Denke an die Geschichte in diesem Buch.'],
    hilfe:'Verbot von Gewalt oder Drohung gegen das Gebiet und die Unabhängigkeit anderer Staaten. Recht auf Selbstverteidigung, auch gemeinsam mit anderen (kollektiv). Russland verstößt gegen Art. 2 (4); die Ukraine verteidigt sich nach Art. 51, andere Staaten dürfen sie unterstützen. Geschichte: Eroberungskriege (Napoleon, Hitler) brachten Millionen Tote; die UNO-Charta (1945) war die Lehre daraus; ohne diese Regel gilt das Recht des Stärkeren.'
  },
  glossar:[
    ['Annexion','Gewaltsame Eingliederung eines fremden Gebiets in den eigenen Staat.'],
    ['Völkerrecht','Regeln für das Zusammenleben der Staaten.'],
    ['Sanktionen','Strafmaßnahmen, z. B. Handelsbeschränkungen, gegen einen Staat.'],
    ['Zeitenwende','Ereignis, nach dem eine neue Epoche beginnt.'],
    ['Maidan','Platz in Kiew, Ort der Proteste 2013/14.']
  ],
  merksatz:'Die Ukraine ist seit 1991 unabhängig. Nach den Maidan-Protesten 2014 annektierte Russland völkerrechtswidrig die Krim und unterstützte Separatisten im Donbas. Am 24. Februar 2022 begann Russland einen umfassenden Angriffskrieg gegen die Ukraine. Die EU, die USA und andere Staaten unterstützen die Ukraine und verhängten Sanktionen; Deutschland sprach von einer „Zeitenwende“. Millionen Menschen flohen, über eine Million nach Deutschland. Stand Ende 2026 dauert der Krieg an.',
  quiz:[
    {f:'Seit wann ist die Ukraine unabhängig?', a:['1945','1991','2014','2022'], r:1, e:''},
    {f:'Was geschah 2014?', a:['Russland annektierte die Krim.','Die Ukraine trat der EU bei.','Die Mauer fiel.','Die Ukraine wurde gegründet.'], r:0, e:''},
    {f:'Wann begann der russische Großangriff?', a:['11. September 2001','24. Februar 2022','9. November 1989','1. September 1939'], r:1, e:''},
    {f:'Was erlaubt Artikel 51 der UN-Charta?', a:['Angriffskriege','Selbstverteidigung','Annexionen','Sanktionen gegen Nachbarn'], r:1, e:''},
    {f:'Welche Länder traten nach 2022 der NATO bei?', a:['Österreich und Schweiz','Finnland und Schweden','Irland und Malta','Ukraine und Georgien'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Unabhängigkeit der Ukraine', j:1991.65, jt:'1991'},
    {t:'Budapester Memorandum', j:1994.95, jt:'1994'},
    {t:'Maidan-Proteste', j:2013.9, jt:'2013/14'},
    {t:'Annexion der Krim', j:2014.2, jt:'März 2014'},
    {t:'Russischer Großangriff', j:2022.15, jt:'24. Feb. 2022'},
    {t:'Finnland tritt der NATO bei', j:2023.26, jt:'2023'}
  ]},
  aufgaben:[
    {typ:'zuordnen', anweisung:'Ordne zu.', paare:[['Maidan','Proteste in Kiew 2013/14'],['Krim','2014 von Russland annektiert'],['Butscha','Massaker an Zivilisten 2022'],['Zeitenwende','Begriff von Bundeskanzler Scholz'],['Budapester Memorandum','Abgabe der Atomwaffen gegen Sicherheitszusagen']]},
    {typ:'kategorien', titel:'Folgen des Krieges', anweisung:'Folge für die Ukraine oder für Deutschland/Europa?', kategorien:['Ukraine','Deutschland/Europa'], items:[['zerstörte Städte und Kraftwerke',0],['hohe Energiepreise',1],['Millionen Vertriebene im eigenen Land',0],['NATO-Beitritt Finnlands und Schwedens',1],['besetzte Gebiete',0],['Sondervermögen für die Bundeswehr',1]]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Die Ukraine wurde {1991} unabhängig. 2014 annektierte Russland die {Krim}. Am 24. Februar 2022 begann der {Angriffskrieg}. Gewalt gegen andere Staaten verbietet die Charta der {Vereinten} Nationen. Viele Staaten verhängten {Sanktionen}. Scholz sprach von einer {Zeitenwende}.', extra:['1945','Sinai','Bürgerkrieg','Europäischen','Zölle','Wende']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Der Krieg in der Ukraine begann bereits 2014 im Donbas.', true, 'Der Großangriff folgte 2022.'],
      ['Nach dem Völkerrecht darf ein Staat Grenzen mit Gewalt verschieben.', false, ''],
      ['Über eine Million Menschen aus der Ukraine flohen nach Deutschland.', true, ''],
      ['Der Krieg war Ende 2026 beendet.', false, 'Er dauert an (Stand Ende 2026).']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Zeichne eine Karte der Ukraine mit Kiew, der Krim und dem Donbas.'],
  blatt:[
    {typ:'recherche', stufe:1, titel:'Nachrichten verfolgen', auftrag:'Verfolge eine Woche lang die Nachrichten zum Krieg in der Ukraine in einer seriösen Quelle (z. B. logo!, tagesschau.de, Deutschlandfunk Nova). Schreibe jeden Tag zwei Sätze auf. Vergleiche am Ende: Was hat sich verändert?', fragen:['Was ist passiert?','Wer berichtet?','Gibt es verschiedene Darstellungen?'], links:[{titel:'logo! (ZDF)', url:'https://www.zdf.de/kinder/logo'}, {titel:'tagesschau', url:'https://www.tagesschau.de'}]},
    {typ:'plakat', stufe:2, titel:'Krieg und Propaganda', auftrag:'Vergleiche, wie der Krieg in russischen Staatsmedien und in freien Medien dargestellt wird (Informationen dazu z. B. bei der bpb). Gestalte ein Plakat über Kriegspropaganda – mit Bezug zu früheren Kapiteln (1914, NS-Zeit).', kriterien:['Beispiele','historischer Vergleich','Merkmale von Propaganda','Tipps zum Erkennen'], links:[{titel:'bpb: Ukraine-Analysen', url:'https://www.bpb.de'}]},
    {typ:'schreiben', stufe:3, titel:'Was lernen wir aus der Geschichte?', auftrag:'Schreibe eine Erörterung: „Was können wir aus der Geschichte für den Umgang mit dem Krieg in der Ukraine lernen?“ Beziehe mindestens zwei frühere Themen ein (z. B. Appeasement 1938, Kalter Krieg, Jugoslawien).', kriterien:['mind. zwei historische Vergleiche','Unterschiede beachten','eigene Position','sachlich']}
  ],
  lehrer:'Sehr sensibel: ukrainische (und russischsprachige) Schülerinnen und Schüler in der Klasse. Aktuelle Entwicklung vor Einsatz prüfen; der Text nennt den Stand Ende 2026. Keine Pauschalurteile über Russen.',
  quellen:[
    {titel:'bpb: Ukraine-Analysen', url:'https://www.bpb.de/themen/europa/ukraine-analysen'},
    {titel:'Auswärtiges Amt: Ukraine', url:'https://www.auswaertiges-amt.de'},
    {titel:'Charta der Vereinten Nationen (deutsch)', url:'https://unric.org/de/charta'},
    {titel:'Andreas Kappeler: Kleine Geschichte der Ukraine. München: C. H. Beck'},
    KLEX('Ukraine')
  ]
};

GB.themen['gw-demokratie'] = {
  mira:'Wir sind am Ende unserer Zeitreise angekommen – sieben Millionen Jahre, von den ersten aufrecht gehenden Vormenschen bis heute. Was nimmst du mit? Vielleicht dies: Freiheit, Menschenrechte und Demokratie sind nicht selbstverständlich. Menschen haben sie erkämpft – und sie können wieder verloren gehen. Ab 16 darfst du in Baden-Württemberg den Landtag wählen. Jetzt bist du dran.',
  miraStimmung:'staunt',
  bilder:['landtag_bw','wahlurne'],
  text:[
    '## Was die Geschichte lehrt',
    'In diesem Buch hast du gesehen, wie lange Menschen ohne Mitbestimmung lebten: unter Pharaonen, Königen, Fürsten, Diktatoren. Die Idee, dass **alle Menschen gleich an Würde und Rechten** sind, wurde Schritt für Schritt erkämpft: von den Bauern 1525, den Aufklärern, den Revolutionären von 1789 und 1848, den Frauen, die um ihr Wahlrecht kämpften, den Widerstandskämpfern gegen Hitler, den Demonstrierenden von 1989. Und du hast gesehen, wie schnell eine Demokratie zerstört werden kann – 1933 in nur wenigen Monaten.',
    '## Die Demokratie des Grundgesetzes',
    'Das **Grundgesetz** zieht Lehren aus dieser Geschichte: Die **Würde des Menschen** steht an erster Stelle. **Grundrechte** schützen jeden Einzelnen vor dem Staat. **Gewaltenteilung** verhindert, dass jemand zu viel Macht bekommt. Freie **Wahlen**, **Pressefreiheit** und unabhängige **Gerichte** sorgen für Kontrolle. Die **wehrhafte Demokratie** kann sich gegen ihre Feinde schützen, etwa durch Parteiverbote. Seit 1949 gibt es in Deutschland – seit 1990 in ganz Deutschland – die längste Zeit von Frieden, Freiheit und Wohlstand in der deutschen Geschichte.',
    '## Demokratie unter Druck',
    'Doch auch heute steht die Demokratie unter Druck: Weltweit gewinnen **autoritäre** Regierungen an Einfluss. Auch in Deutschland gibt es **Extremisten**, die die Demokratie ablehnen. **Hass und Hetze** im Netz, **Desinformation** und Verschwörungserzählungen vergiften Debatten. Politikerinnen und Politiker, vor allem in Gemeinden, werden bedroht. Viele Menschen haben das Gefühl, dass „die da oben“ sie nicht hören. Demokratie lebt davon, dass Menschen mitmachen, Kompromisse suchen und andere Meinungen aushalten.',
    '## Deine Möglichkeiten',
    'In **Baden-Württemberg** darfst du ab **16** bei **Kommunalwahlen** und seit **2026** auch bei der **Landtagswahl** wählen; bei der **Europawahl** ebenfalls ab 16, bei der **Bundestagswahl** ab 18. Du kannst dich in der **SMV** engagieren, in Jugendgemeinderäten, Vereinen, Initiativen oder Parteien. Du kannst Petitionen unterschreiben, demonstrieren, Leserbriefe schreiben, dich informieren und mit anderen diskutieren. Und du kannst **Zivilcourage** zeigen, wenn jemand ausgegrenzt oder angegriffen wird. Geschichte ist nicht vorbei – sie wird jeden Tag gemacht. Auch von dir.'
  ],
  einfach:[
    'In der Geschichte haben Menschen lange **ohne Mitbestimmung** gelebt.',
    '**Freiheit** und **Menschenrechte** wurden mühsam **erkämpft**.',
    'Demokratie kann auch **zerstört** werden – wie 1933.',
    'Das **Grundgesetz** schützt die **Würde** jedes Menschen und die Demokratie.',
    'Heute ist die Demokratie wieder unter **Druck**, z. B. durch **Hass im Netz** und **Extremisten**.',
    'In Baden-Württemberg darfst du ab **16** den **Landtag** wählen.',
    '**Mach mit!** In der Schule, im Verein, im Netz und bei Wahlen.'
  ],
  vertiefung:[
    {titel:'Der Beutelsbacher Konsens – Streit gehört dazu', text:[
      '1976 trafen sich Fachleute für politische Bildung in **Beutelsbach** (Remstal) und einigten sich auf drei Grundsätze für den Unterricht: 1. Lehrkräfte dürfen Schülerinnen und Schüler nicht mit ihrer Meinung **überwältigen**. 2. Was in Wissenschaft und Politik **umstritten** ist, muss auch im Unterricht umstritten erscheinen. 3. Schülerinnen und Schüler sollen lernen, ihre eigenen Interessen zu erkennen und zu vertreten.',
      'Dieser „**Beutelsbacher Konsens**“ aus Baden-Württemberg gilt bis heute in ganz Deutschland. Er bedeutet nicht, dass alles gleich gültig ist: Menschenwürde und Demokratie sind nicht verhandelbar. Aber innerhalb dieses Rahmens gehört Streit zur Demokratie.'
    ]}
  ],
  region:{titel:'Demokratie in Baden-Württemberg', text:'Baden-Württemberg hat eine besondere Tradition der Bürgerbeteiligung: Seit 2015 gibt es mehr Möglichkeiten für **Volksbegehren** und **Bürgerentscheide**. Viele Gemeinden haben **Jugendgemeinderäte**. Bei der **Landtagswahl am 8. März 2026** durften erstmals schon **16-Jährige** wählen. Im **Mai 2026** wählte der Landtag **Cem Özdemir** (Grüne) zum Ministerpräsidenten; er regiert mit einer Koalition aus Grünen und CDU – als erster Ministerpräsident mit türkischen Wurzeln in Deutschland. Orte der Demokratiegeschichte im Land laden zum Besuch ein: die Erinnerungsstätte für die Freiheitsbewegungen in Rastatt, das Hambacher-Fest-Erbe am Oberrhein, das Haus der Geschichte in Stuttgart.'},
  wusstest:[
    'Nach dem **Demokratieindex** der Zeitschrift The Economist leben weniger als **10 %** der Weltbevölkerung in einer „vollständigen Demokratie“.',
    'Der **15. September** ist der Internationale Tag der Demokratie.',
    'In Baden-Württemberg können Jugendliche über den Landesjugendring und Jugendgemeinderäte direkt mitreden.'
  ],
  quelle:{
    titel:'„Die Würde des Menschen ist unantastbar“ – ein Rückblick',
    bild:'landtag_bw',
    einleitung:'Erinnere dich an Quellen aus diesem Buch: die Zwölf Artikel der Bauern (1525) · die Unabhängigkeitserklärung der USA (1776) · die Erklärung der Menschen- und Bürgerrechte (1789) · die Grundrechte der Paulskirche (1848) · die Weimarer Verfassung (1919) · das Ermächtigungsgesetz und Otto Wels (1933) · das Grundgesetz (1949) · „Wir sind das Volk!“ (1989).',
    fragen:['Wähle drei dieser Quellen und erkläre, welche Rechte oder Freiheiten jeweils gefordert oder verwirklicht wurden.', 'Welche Rückschläge gab es? Nenne zwei Beispiele.', 'Welches Recht aus dem Grundgesetz ist dir persönlich am wichtigsten? Warum?', 'Was würdest du in 100 Jahren gerne im Geschichtsbuch über deine Generation lesen?'],
    hilfe:'Zwölf Artikel: Freiheit, Abschaffung der Leibeigenschaft; 1776: Leben, Freiheit, Streben nach Glück, Volkssouveränität; 1789: Freiheit und Gleichheit; 1848: Grundrechte, Ende der Standesvorrechte; 1919: Frauenwahlrecht, Republik; 1949: Menschenwürde, Ewigkeitsklausel; 1989: Freiheit, Demokratie. Rückschläge: Niederschlagung des Bauernkriegs, Scheitern von 1848, Ende von Weimar 1933, Diktatur in der DDR. Persönlich: eigene Begründung. Zukunft: eigene Gedanken (z. B. Klimaschutz geschafft, Frieden gesichert, Demokratie verteidigt).'
  },
  glossar:[
    ['Demokratie','Herrschaft des Volkes durch freie Wahlen, Grundrechte und Gewaltenteilung.'],
    ['wehrhafte Demokratie','Demokratie, die sich gegen ihre Feinde schützen kann.'],
    ['Desinformation','Absichtlich verbreitete falsche Informationen.'],
    ['Zivilcourage','Mut, für andere und für Werte öffentlich einzutreten.'],
    ['Beutelsbacher Konsens','Grundsätze der politischen Bildung (1976).']
  ],
  merksatz:'Die Geschichte zeigt: Freiheit, Menschenrechte und Demokratie wurden über Jahrhunderte erkämpft und können verloren gehen, wie 1933. Das Grundgesetz schützt die Würde des Menschen, die Grundrechte und die Demokratie. Heute steht die Demokratie durch Extremismus, Desinformation und Hass unter Druck. In Baden-Württemberg dürfen Jugendliche ab 16 bei Kommunal-, Landtags- und Europawahlen wählen. Demokratie lebt vom Mitmachen – auch von dir.',
  quiz:[
    {f:'Was steht in Artikel 1 des Grundgesetzes?', a:['Alle Staatsgewalt geht vom Volke aus.','Die Würde des Menschen ist unantastbar.','Männer und Frauen sind gleichberechtigt.','Die Bundesrepublik ist ein Bundesstaat.'], r:1, e:''},
    {f:'Ab wann darf man in Baden-Württemberg den Landtag wählen?', a:['ab 14','ab 16','ab 18','ab 21'], r:1, e:''},
    {f:'Was ist „wehrhafte Demokratie“?', a:['Eine Demokratie mit großer Armee','Eine Demokratie, die sich gegen ihre Feinde schützen kann','Eine Diktatur','Eine Monarchie'], r:1, e:''},
    {f:'Was ist Zivilcourage?', a:['Mut, für andere und Werte einzutreten','eine Partei','ein Gesetz','ein Wahlverfahren'], r:0, e:''},
    {f:'Wo wurde 1976 der Beutelsbacher Konsens beschlossen?', a:['in Berlin','in Beutelsbach (Remstal)','in Bonn','in Brüssel'], r:1, e:''}
  ],
  sortieren:{items:[
    {t:'Zwölf Artikel der Bauern', j:1525.2, jt:'1525'},
    {t:'Menschen- und Bürgerrechte in Frankreich', j:1789.6, jt:'1789'},
    {t:'Grundrechte der Paulskirche', j:1848.95, jt:'1848'},
    {t:'Frauenwahlrecht in Deutschland', j:1918.9, jt:'1918/19'},
    {t:'Grundgesetz', j:1949.39, jt:'1949'},
    {t:'Friedliche Revolution', j:1989.8, jt:'1989'},
    {t:'Landtagswahl ab 16 in Baden-Württemberg', j:2026.18, jt:'2026'}
  ]},
  aufgaben:[
    {typ:'kategorien', titel:'Demokratie oder Diktatur?', anweisung:'Woran erkennt man was?', kategorien:['Merkmal einer Demokratie','Merkmal einer Diktatur'], items:[['freie, geheime Wahlen',0],['Geheimpolizei überwacht die Bürger',1],['unabhängige Gerichte',0],['nur eine erlaubte Partei',1],['Pressefreiheit',0],['Zensur',1],['Gewaltenteilung',0],['Herrscher steht über dem Gesetz',1]]},
    {typ:'zuordnen', titel:'Mitmachen', anweisung:'Wo kannst du mitbestimmen?', paare:[['SMV','Schülermitverantwortung in der Schule'],['Jugendgemeinderat','Mitbestimmung in der Gemeinde'],['Landtagswahl','ab 16 in Baden-Württemberg'],['Bundestagswahl','ab 18'],['Petition','Bitte oder Forderung an Parlament oder Behörde']]},
    {typ:'lueckentext', anweisung:'Wähle das passende Wort.', text:'Artikel 1 des Grundgesetzes schützt die {Würde} des Menschen. Die Trennung der Staatsgewalten heißt {Gewaltenteilung}. 1933 wurde die Demokratie in wenigen {Monaten} zerstört. Absichtlich falsche Informationen nennt man {Desinformation}. In Baden-Württemberg darf man den Landtag ab {16} wählen. Mut, für andere einzutreten, heißt {Zivilcourage}.', extra:['Freiheit','Gleichschaltung','Jahrzehnten','Werbung','18','Übermut']},
    {typ:'richtigfalsch', anweisung:'Richtig oder falsch?', aussagen:[
      ['Demokratie ist selbstverständlich und kann nicht verloren gehen.', false, 'Die Geschichte zeigt das Gegenteil (1933).'],
      ['Die meisten Menschen der Welt leben in vollständigen Demokratien.', false, 'Nur ein kleinerer Teil.'],
      ['Streit und Kompromisse gehören zur Demokratie.', true, ''],
      ['Bei der Landtagswahl 2026 durften in Baden-Württemberg erstmals 16-Jährige wählen.', true, '']
    ]}
  ],
  heft:['Schreibe den Merksatz ab.', 'Schreibe auf: Die drei wichtigsten Dinge, die ich aus diesem Geschichtsbuch mitnehme.'],
  blatt:[
    {typ:'plakat', stufe:1, titel:'Meine Zeitleiste der Freiheit', auftrag:'Gestalte eine große Zeitleiste „Der Weg zu Freiheit und Demokratie“ mit mindestens zehn Stationen aus diesem Geschichtsbuch – mit Fortschritten (grün) und Rückschlägen (rot).', kriterien:['mind. zehn Stationen','grün und rot','kurze Erklärungen','Bezug zu heute']},
    {typ:'recherche', stufe:2, titel:'Demokratie vor Ort', auftrag:'Finde heraus, wie du in deiner Gemeinde mitbestimmen kannst: Gibt es einen Jugendgemeinderat? Wann ist die nächste Wahl? Besuche (wenn möglich) eine Gemeinderatssitzung und berichte.', fragen:['Wer sitzt im Gemeinderat?','Welche Themen werden besprochen?','Wie können Jugendliche mitreden?'], links:[{titel:'Landeszentrale für politische Bildung BW', url:'https://www.lpb-bw.de'}, {titel:'Dachverband der Jugendgemeinderäte BW', url:'https://www.jugendgemeinderat.de'}, {titel:'Landtag von Baden-Württemberg', url:'https://www.landtag-bw.de'}]},
    {typ:'schreiben', stufe:3, titel:'Rede an meine Generation', auftrag:'Schreibe eine Rede (ca. eine Seite) zum Thema: „Was wir aus der Geschichte lernen können – und was wir jetzt tun müssen.“ Beziehe mindestens drei Epochen aus diesem Buch ein.', kriterien:['mind. drei Epochen','klare Botschaft','Bezug zur Gegenwart','überzeugende Sprache']}
  ],
  lehrer:'Abschlussthema mit Rückbezug auf das gesamte Buch. Beutelsbacher Konsens (BW). Wahlalter 16 (Landtagswahl 2026) als Motivation; neutral bei Parteien.',
  quellen:[
    {titel:'Landeszentrale für politische Bildung Baden-Württemberg', url:'https://www.lpb-bw.de'},
    {titel:'Grundgesetz (Bundestag)', url:'https://www.bundestag.de/gg'},
    {titel:'Landesregierung Baden-Württemberg', url:'https://www.baden-wuerttemberg.de'},
    {titel:'bpb: Demokratie', url:'https://www.bpb.de'},
    KLEX('Demokratie')
  ]
};
})();
