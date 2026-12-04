/* Geschichtsbuch digital – Gerüst: alle Epochen, Abschnitte, Themen und Zeitenwenden.
   Neue Epoche ausgearbeitet? Datei data/themen-<id>.js anlegen und bei der Epoche  datei:'themen-<id>.js'  eintragen.
   Jahreszahlen: negative Zahl = v. Chr. (nur für Sortierung/Maßstab), angezeigt wird immer der Text.
   Ausgearbeitete Themen stehen in eigenen Dateien (data/themen-*.js). */
window.GB = window.GB || {};
GB.themen = GB.themen || {};
GB.bilder = GB.bilder || {};
GB.lehrerHash = '19xv3vz'; /* Code wird nur als Prüfsumme gespeichert */

function T(id, j, jt, titel, teaser, f){ var t = {id:id, j:j, jahrText:jt, titel:titel, teaser:teaser}; if (f){ if (f.indexOf('w') > -1) t.welt = true; if (f.indexOf('r') > -1) t.region = true; } return t; }

GB.epochen = [
{
  id:'vorspann', datei:'themen-vorspann.js', titel:'Vorspann: Vom Urknall zum Menschen', farbe:'#9aa7c7', von:-13800000000, bis:-7000000,
  zeitText:'vor 13,8 Milliarden bis vor ca. 7 Millionen Jahren',
  kurz:'Bevor es Menschen gab, gab es Milliarden Jahre Erd- und Lebensgeschichte. Ein kurzer Anlauf, damit du die Größenordnungen verstehst.',
  beginn:'Mit dem **Urknall** vor etwa 13,8 Milliarden Jahren entstehen Raum, Zeit und Materie.',
  ende:'Vor etwa 7 Millionen Jahren trennen sich in Afrika die Entwicklungslinien von Schimpansen und Menschen. Ab hier beginnt die Geschichte der Menschheit.',
  abschnitte:[
    {id:'kosmos', titel:'Kosmos, Erde, Leben', zeitText:'13,8 Mrd. – 7 Mio. Jahre', themen:[
      T('vorspann',-13800000000,'vor 13,8 Mrd. Jahren bis heute','Die Menschheit im Kalender der Erdgeschichte','Wenn die Erdgeschichte ein einziges Jahr wäre: Wann tauchen wir Menschen auf?')
    ]}
  ]
},
{
  id:'ur', datei:['themen-ur.js','themen-ur-2.js','aufgaben-ur.js'], titel:'Ur- und Frühgeschichte', farbe:'#c99a5b', von:-7000000, bis:-15,
  zeitText:'vor ca. 7 Mio. Jahren bis ca. 3000 v. Chr. (in Mitteleuropa bis zur Römerzeit)',
  kurz:'Die längste Zeit der Menschheit: Menschen entstehen in Afrika, erobern die Welt, werden sesshaft und lernen Metalle zu nutzen – alles ohne Schrift.',
  einleitung:'Mehr als 99 Prozent der Menschheitsgeschichte gehören zur Ur- und Frühgeschichte. Weil es noch **keine Schrift** gab, kennen wir diese Zeit nur aus Funden: Knochen, Werkzeugen, Gräbern, Höhlenbildern. Sie wird nach dem wichtigsten Werkstoff eingeteilt: **Steinzeit, Bronzezeit, Eisenzeit**.',
  beginn:'Vor etwa 7 Millionen Jahren beginnen in Afrika Vormenschen, sich aufrecht fortzubewegen. Vor rund 3,3 Millionen Jahren stellen sie die ersten Steinwerkzeuge her.',
  ende:'Mit der **Erfindung der Schrift** um 3300 v. Chr. in Mesopotamien beginnt dort die „Geschichte“ im engeren Sinn. In Mitteleuropa schreiben erst die **Römer** über unsere Gegend – die Vorgeschichte endet hier also viel später.',
  mira:'Achtung, Zeitlupe! In dieser Epoche zählen wir nicht in Jahren, sondern in <b>Jahrtausenden und Jahrmillionen</b>. Und: Die Epochen überlappen sich je nach Weltregion. Während in Ägypten schon Pyramiden stehen, leben bei uns noch Bauern der Jungsteinzeit.',
  abschnitte:[
    {id:'altsteinzeit', titel:'Altsteinzeit', zeitText:'ca. 3,3 Mio. – 9600 v. Chr.', kurz:'Menschen leben als Jäger und Sammler, viele Jahrtausende davon in der Eiszeit.', themen:[
      T('ur-forschung',-3300000,'gilt für alle Zeiten','Spurensuche: Wie erforschen wir die Vorgeschichte?','Ohne Schrift keine Berichte. Wie Archäologen trotzdem herausfinden, wie Menschen vor Tausenden von Jahren lebten.'),
      T('ur-menschwerdung',-3200000,'ca. 7 Mio. – 300.000 Jahre vor heute','Die ersten Menschen: Ursprung in Afrika','Aufrechter Gang, Faustkeil und Feuer: Wie aus Vormenschen Menschen wurden – mit einem Fund aus Mauer bei Heidelberg.','r'),
      T('ur-sapiens',-300000,'ca. 300.000 – 40.000 Jahre vor heute','Homo sapiens und Neandertaler','Der moderne Mensch entsteht in Afrika und breitet sich über die Erde aus. In Europa trifft er auf den Neandertaler.'),
      T('ur-eiszeit',-40000,'ca. 115.000 – 11.700 Jahre vor heute','Jäger und Sammler in der Eiszeit','Mammut, Rentier und Feuerstein: So überlebten Menschen in der Kälte.'),
      T('ur-kunst',-40000,'ca. 40.000 – 15.000 Jahre vor heute','Die ältesten Kunstwerke der Welt','Löwenmensch, Venus und Flöten aus der Schwäbischen Alb – und die Höhlenbilder von Lascaux.','r')
    ]},
    {id:'jungsteinzeit', titel:'Mittel- und Jungsteinzeit', zeitText:'ca. 9600 – 2200 v. Chr.', kurz:'Nach der Eiszeit werden Menschen sesshaft: Ackerbau, Viehzucht und Dörfer verändern alles.', themen:[
      T('ur-revolution',-9600,'ab ca. 9600 v. Chr.','Die Neolithische Revolution','Im „Fruchtbaren Halbmond“ beginnen Menschen, Pflanzen anzubauen und Tiere zu züchten. Göbekli Tepe und Çatalhöyük.','w'),
      T('ur-mittelsteinzeit',-9000,'ca. 9600 – 5500 v. Chr. (Mitteleuropa)','Die Mittelsteinzeit: Jäger in einer neuen Welt','Nach der Eiszeit wächst Wald: Pfeil und Bogen, Einbaum und Haselnüsse – und Fundstellen im Oberen Donautal.','r'),
      T('ur-dorf',-5500,'ab ca. 5500 v. Chr.','Bauern in Mitteleuropa: Langhaus und Pfahlbau','Wie die Landwirtschaft zu uns kam – mit den Pfahlbauten am Bodensee und Federsee.','r'),
      T('ur-tod',-4000,'ca. 100.000 – 2000 v. Chr.','Gräber erzählen: Tod, Glaube und Konflikte','Wie Steinzeitmenschen ihre Toten bestatteten, warum sie Großsteingräber bauten – und was das Massengrab von Talheim verrät.','r'),
      T('ur-oetzi',-3300,'um 3300 v. Chr.','Ötzi – ein Mann aus der Kupferzeit','Die Gletschermumie aus den Alpen erzählt, wie Menschen vor über 5000 Jahren lebten – und starben.')
    ]},
    {id:'metallzeit', titel:'Bronze- und Eisenzeit', zeitText:'ca. 2200 v. Chr. – Christi Geburt (Mitteleuropa)', kurz:'Metall wird zum wichtigsten Werkstoff. Handel, Reichtum und Macht wachsen.', themen:[
      T('ur-bronze',-2200,'ca. 2200 – 800 v. Chr.','Die Bronzezeit: Metall, Handel und Macht','Bronze braucht Kupfer und Zinn aus fernen Ländern. Die Himmelsscheibe von Nebra zeigt, was diese Menschen wussten.'),
      T('ur-kelten',-800,'ca. 800 v. Chr. – Christi Geburt','Eisenzeit: Die Kelten im Südwesten','Fürsten, Gold und Lehmziegelmauern: Die Heuneburg an der Donau und das Fürstengrab von Hochdorf.','r')
    ]}
  ]
},
{
  id:'hochkulturen', datei:['themen-hk.js','themen-hk-2.js','themen-hk-3.js'], titel:'Frühe Hochkulturen', farbe:'#d9b44a', von:-3500, bis:-332,
  zeitText:'ca. 3500 – 332 v. Chr.',
  kurz:'An großen Flüssen entstehen Städte, Staaten, Schrift und Religionen mit Tempeln – zuerst in Mesopotamien und Ägypten.',
  beginn:'Wo Flüsse Bewässerung ermöglichen, wachsen Dörfer zu **Städten**. Um 3300 v. Chr. wird in Mesopotamien die **Schrift** erfunden.',
  mira:'Jetzt wird es <b>schriftlich</b>! Ab hier können wir zum ersten Mal lesen, was Menschen selbst aufgeschrieben haben: Listen, Gesetze, Gebete, Briefe. Aber Vorsicht: Auch Schriftquellen müssen wir kritisch prüfen. Wer schreibt – und warum?',
  ende:'Die alten Reiche geraten unter fremde Herrschaft: Persien erobert 539 v. Chr. Babylon, **Alexander der Große** 332 v. Chr. Ägypten. Die griechische Welt prägt nun den Mittelmeerraum.',
  abschnitte:[
    {id:'mesopotamien', titel:'Mesopotamien', zeitText:'ca. 3500 – 539 v. Chr.', themen:[
      T('hk-merkmale',-3500,'ab ca. 3500 v. Chr.','Was ist eine Hochkultur?','Städte, Herrscher, Schrift, Arbeitsteilung, Religion: Die Merkmale einer Hochkultur – und warum der Begriff umstritten ist.'),
      T('hk-mesopotamien',-3300,'ca. 3300 – 1750 v. Chr.','Mesopotamien: Städte, Keilschrift und Gesetze','Uruk, die Keilschrift und der Codex Hammurapi.')
    ]},
    {id:'aegypten', titel:'Ägypten', zeitText:'ca. 3100 – 332 v. Chr.', themen:[
      T('hk-nil',-3100,'ab ca. 3100 v. Chr.','Ägypten – ein Geschenk des Nils','Warum ein Fluss mitten in der Wüste ein Reich entstehen ließ.'),
      T('hk-pharao',-2600,'ca. 2600 v. Chr.','Pharao, Pyramiden und Gesellschaft','Wer baute die Pyramiden – und wie war die Gesellschaft aufgebaut?'),
      T('hk-religion',-2500,'ca. 3000 – 30 v. Chr.','Götter, Mumien und das Totengericht','Der Glaube an ein Leben nach dem Tod prägte das ganze Land.'),
      T('hk-hieroglyphen',-3200,'ab ca. 3200 v. Chr. / 1822 n. Chr.','Hieroglyphen – eine Schrift wird entschlüsselt','Wie Champollion mithilfe des Steins von Rosette die Hieroglyphen lesbar machte.')
    ]},
    {id:'hk-welt', titel:'Weltblick', zeitText:'ca. 2600 – 500 v. Chr.', themen:[
      T('hk-indus-china',-2600,'ca. 2600 – 1600 v. Chr.','Indus-Kultur und das alte China','Auch an Indus und Gelbem Fluss entstanden früh Städte und Schrift.','w'),
      T('hk-israel',-1000,'ca. 1000 – 500 v. Chr.','Das Volk Israel und der Glaube an einen Gott','Wie das Judentum entstand – die Grundlage auch für Christentum und Islam.','w')
    ]}
  ]
},
{
  id:'antike', datei:['themen-an.js','themen-an-2.js','themen-an-3.js','themen-an-4.js'], titel:'Antike: Griechen und Römer', farbe:'#7fa7b8', von:-800, bis:476,
  zeitText:'ca. 800 v. Chr. – 476 n. Chr.',
  kurz:'Griechen erfinden Demokratie, Philosophie und Theater, Römer bauen ein Weltreich – auch bei uns am Limes.',
  beginn:'Nach dem Zusammenbruch der bronzezeitlichen Reiche entstehen in Griechenland ab etwa 800 v. Chr. **Stadtstaaten**; die Griechen übernehmen das **Alphabet** der Phönizier.',
  mira:'Jetzt reisen wir ans Mittelmeer! Viele Wörter, Ideen und Bauwerke, die du jeden Tag benutzt, stammen aus dieser Zeit: Demokratie, Politik, Theater, Republik, Senat, Kalender, Straßen – und sogar das Wort „Kaiser“. Und die Römer waren auch bei uns, am <b>Limes</b>.',
  ende:'Das **Weströmische Reich** zerfällt unter dem Druck der Völkerwanderung. 476 n. Chr. setzt der germanische Heerführer Odoaker den letzten weströmischen Kaiser ab.',
  abschnitte:[
    {id:'griechen', titel:'Griechenland', zeitText:'ca. 800 – 146 v. Chr.', themen:[
      T('an-polis',-800,'ab ca. 800 v. Chr.','Die Polis: Stadtstaaten der Griechen','Viele kleine Staaten, eine gemeinsame Kultur – und Kolonien rund ums Mittelmeer.'),
      T('an-olympia',-776,'776 v. Chr.','Olympische Spiele und gemeinsame Götter','Was die Griechen trotz aller Streitigkeiten verband.'),
      T('an-athen',-508,'ab 508/507 v. Chr.','Athen erfindet die Demokratie','Volksversammlung, Losverfahren, Scherbengericht – und wer nicht mitbestimmen durfte.'),
      T('an-sparta',-700,'ca. 700 – 371 v. Chr.','Sparta – ein Staat von Kriegern','Erziehung zur Härte: das Gegenmodell zu Athen.'),
      T('an-perser',-490,'490 – 431 v. Chr.','Perserkriege und Blütezeit Athens','Marathon, Salamis und die Akropolis.'),
      T('an-alexander',-336,'336 – 323 v. Chr.','Alexander der Große und der Hellenismus','Ein Weltreich in zehn Jahren – und griechische Kultur bis nach Indien.')
    ]},
    {id:'roemer', titel:'Rom', zeitText:'753 v. Chr. – 476 n. Chr.', themen:[
      T('an-rom',-753,'753 v. Chr. (Sage) / 509 v. Chr.','Rom: Von der Sage zur Republik','Romulus und Remus, Könige und die Erfindung der Republik.'),
      T('an-republik',-367,'509 – 27 v. Chr.','Die Römische Republik','Senat, Konsuln, Patrizier und Plebejer – und der Weg zur Weltmacht.'),
      T('an-caesar',-44,'49 – 27 v. Chr.','Caesar, Augustus und das Ende der Republik','Bürgerkriege beenden die Republik; Augustus wird der erste Kaiser.'),
      T('an-alltag',100,'1. – 3. Jh. n. Chr.','Alltag im Römischen Reich','Thermen, Straßen, Sklaverei, Familie: Leben im Imperium.'),
      T('an-limes',85,'ca. 15 v. Chr. – 260 n. Chr.','Römer am Limes: Der Südwesten wird römisch','Kastelle, Gutshöfe und die Grenze quer durch Baden-Württemberg.','r'),
      T('an-christentum',313,'1. Jh. – 380 n. Chr.','Das Christentum breitet sich aus','Von der verfolgten Gruppe zur Staatsreligion.')
    ]}
  ]
},
{
  id:'mittelalter', datei:['themen-ma.js','themen-ma-2.js','themen-ma-3.js','themen-ma-4.js'], titel:'Mittelalter', farbe:'#9a6b8f', von:476, bis:1500,
  zeitText:'ca. 500 – 1500',
  kurz:'Kaiser und Papst, Ritter und Bauern, Klöster und Städte: tausend Jahre zwischen Antike und Neuzeit.',
  beginn:'Nach dem **Ende Westroms** (476) gründen germanische Völker neue Reiche. Das Reich der **Franken** wird das mächtigste.',
  mira:'Tausend Jahre – und eine Zeit voller Gegensätze: Kaiser und Päpste, Ritter und Bauern, Klöster und Städte, Kreuzzüge und Pest. Und überall bei uns im Südwesten findest du Spuren davon: Burgen auf der Alb, Klöster am Bodensee, Reichsstädte in Oberschwaben.',
  ende:'**Buchdruck** (um 1450), Fall **Konstantinopels** (1453), Fahrt des **Kolumbus** (1492) und **Reformation** (1517) verändern Wissen, Weltbild und Glauben.',
  abschnitte:[
    {id:'fruehma', titel:'Frühmittelalter', zeitText:'ca. 500 – 1050', themen:[
      T('ma-franken',482,'482 – 511','Chlodwig und das Reich der Franken','Ein König lässt sich taufen und gründet das mächtigste Reich Westeuropas.'),
      T('ma-islam',622,'ab 622','Entstehung und Ausbreitung des Islam','Mohammed, die Hidschra und ein Weltreich von Spanien bis Indien.','w'),
      T('ma-karl',800,'768 – 814','Karl der Große','Krieger, Reformer, Kaiser: Weihnachten 800 in Rom.'),
      T('ma-lehnswesen',900,'ab 8. Jh.','Lehnswesen und Grundherrschaft','Wer gab wem Land – und was musste man dafür tun?'),
      T('ma-staende',1000,'Mittelalter','Die Ständegesellschaft','Beten, kämpfen, arbeiten: Jeder hat seinen Platz.'),
      T('ma-kloster',724,'ab 6. Jh.','Leben im Kloster','Ora et labora – mit der Reichenau und Maulbronn.','r')
    ]},
    {id:'hochma', titel:'Hochmittelalter', zeitText:'ca. 1050 – 1250', themen:[
      T('ma-canossa',1077,'1075 – 1122','Kaiser gegen Papst: Der Gang nach Canossa','Der Investiturstreit: Wer darf Bischöfe einsetzen?'),
      T('ma-ritter',1150,'11. – 13. Jh.','Ritter und Burgen','Panzerreiter, Turniere und das Leben auf der Burg – auch auf der Schwäbischen Alb.','r'),
      T('ma-kreuzzuege',1096,'1096 – 1291','Die Kreuzzüge','Krieg im Namen der Religion – und Begegnungen zwischen Orient und Okzident.'),
      T('ma-stadt',1120,'ab 12. Jh.','Stadtluft macht frei','Märkte, Zünfte, Bürger: Städte verändern die Gesellschaft (z. B. Freiburg, gegründet 1120).','r'),
      T('ma-juden',1096,'Mittelalter','Jüdisches Leben im Mittelalter','Zusammenleben, Ausgrenzung und Verfolgung.')
    ]},
    {id:'spaetma', titel:'Spätmittelalter', zeitText:'ca. 1250 – 1500', themen:[
      T('ma-pest',1347,'1347 – 1352','Der Schwarze Tod','Die Pest tötet ein Drittel der Europäer – und verändert die Gesellschaft.'),
      T('ma-hanse',1356,'13. – 15. Jh.','Fernhandel und Hanse','Kaufleute verbinden Europa – von Lübeck bis Venedig.'),
      T('ma-welt',1400,'ca. 1200 – 1500','Weltblick: Mongolen, Mali und China','Was gleichzeitig außerhalb Europas geschah.','w')
    ]}
  ]
},
{
  id:'fruehneuzeit', datei:['themen-fn.js','themen-fn-2.js','themen-fn-3.js','themen-fn-4.js'], titel:'Frühe Neuzeit', farbe:'#5f8a5a', von:1450, bis:1789,
  zeitText:'ca. 1450/1500 – 1789',
  kurz:'Entdeckungen, Reformation und Aufklärung: Europa sieht sich und die Welt mit neuen Augen – mit schweren Folgen für andere Kontinente.',
  beginn:'Buchdruck, Renaissance, Entdeckungsfahrten und Reformation brechen das mittelalterliche Weltbild auf.',
  ende:'Die Ideen der **Aufklärung** führen zu Revolutionen: 1776 in Amerika, **1789 in Frankreich**.',
  mira:'Jetzt wird die Welt größer – und Europa unruhig. Mit dem Buchdruck verbreiten sich Ideen schneller als je zuvor, Schiffe erreichen neue Kontinente, die Kirche spaltet sich. Und bei uns in Oberschwaben schreiben Bauern 1525 Forderungen auf, die nach Freiheitsrechten klingen. Achte darauf, wer bei all dem gewinnt – und wer den Preis zahlt.',
  abschnitte:[
    {id:'aufbruch', titel:'Aufbruch in eine neue Zeit', zeitText:'ca. 1450 – 1550', themen:[
      T('fn-renaissance',1450,'ca. 1400 – 1600','Renaissance und Humanismus','Der Mensch im Mittelpunkt: Kunst, Wissenschaft und der Buchdruck.'),
      T('fn-entdeckungen',1492,'1492 – 1522','Die Europäer erkunden die Welt','Kolumbus, Vasco da Gama, Magellan – und warum sie lossegelten.'),
      T('fn-amerika',1519,'1519 – 1533','Azteken, Inka und die Eroberung Amerikas','Hochkulturen Amerikas und ihre Zerstörung durch die Konquistadoren.','w'),
      T('fn-reformation',1517,'1517','Martin Luther und die Reformation','Ein Mönch stellt die Kirche infrage – und spaltet die Christenheit.'),
      T('fn-bauernkrieg',1525,'1524/25','Der Bauernkrieg','Die Zwölf Artikel von Memmingen und der Aufstand in Oberschwaben.','r')
    ]},
    {id:'konfessionen', titel:'Kriege und Fürsten', zeitText:'ca. 1550 – 1750', themen:[
      T('fn-dreissig',1618,'1618 – 1648','Der Dreißigjährige Krieg','Ein Krieg verwüstet Mitteleuropa – und endet mit dem Westfälischen Frieden.'),
      T('fn-absolutismus',1661,'1661 – 1715','Ludwig XIV. und der Absolutismus','„Der Staat bin ich“? Versailles als Vorbild – auch für Ludwigsburg und Karlsruhe.','r'),
      T('fn-sklaverei',1600,'16. – 19. Jh.','Der transatlantische Sklavenhandel','Millionen Afrikaner werden verschleppt – ein Menschheitsverbrechen.','w')
    ]},
    {id:'aufklaerung', titel:'Aufklärung', zeitText:'ca. 1700 – 1789', themen:[
      T('fn-aufklaerung',1750,'ca. 1700 – 1800','Die Aufklärung','„Habe Mut, dich deines eigenen Verstandes zu bedienen!“ – Vernunft, Menschenrechte, Gewaltenteilung.'),
      T('fn-usa',1776,'1776 – 1787','Die Amerikanische Revolution','Die erste moderne Demokratie entsteht – aber nicht für alle.','w')
    ]}
  ]
},
{
  id:'revolutionen', datei:['themen-rv.js','themen-rv-2.js','themen-rv-3.js','themen-rv-4.js'], titel:'Revolutionen und Industrie: das 19. Jahrhundert', farbe:'#b5603f', von:1789, bis:1914,
  zeitText:'1789 – 1914',
  kurz:'Freiheit, Nation und Maschinen: Revolutionen verändern Politik und Arbeit, ein deutscher Nationalstaat entsteht.',
  beginn:'Die **Französische Revolution** 1789 stellt die Ständegesellschaft auf den Kopf; zur gleichen Zeit beginnt in England die **Industrialisierung**.',
  ende:'Nationalismus, Wettrüsten und Bündnisse führen **1914 in den Ersten Weltkrieg**.',
  mira:'Jetzt wird es schnell! In gut hundert Jahren ändert sich mehr als in den tausend Jahren davor: Könige verlieren ihre Macht, Fabriken und Eisenbahnen verändern das Leben, Deutschland wird ein Staat. Achte auf zwei Wörter, die dich durch das ganze Jahrhundert begleiten: <b>Einheit</b> und <b>Freiheit</b>. Und auf eine dunkle Seite: Europa unterwirft die Welt.',
  abschnitte:[
    {id:'revolution', titel:'Revolution und Napoleon', zeitText:'1789 – 1815', themen:[
      T('rv-frankreich',1789,'1789 – 1799','Die Französische Revolution','Bastille, Menschenrechte, Terror: Freiheit, Gleichheit, Brüderlichkeit.'),
      T('rv-napoleon',1799,'1799 – 1815','Napoleon verändert Europa','Ein General wird Kaiser und ordnet Deutschland neu.'),
      T('rv-bw',1806,'1803 – 1806','Baden und Württemberg entstehen','Aus vielen Kleinstaaten werden das Großherzogtum Baden und das Königreich Württemberg.','r')
    ]},
    {id:'nation', titel:'Einheit und Freiheit', zeitText:'1815 – 1871', themen:[
      T('rv-wien',1815,'1815','Wiener Kongress und Restauration','Die Fürsten ordnen Europa neu – und unterdrücken Freiheitsbewegungen.'),
      T('rv-1848',1848,'1848/49','Die Revolution 1848/49','Paulskirche, Grundrechte, Heckerzug und die Festung Rastatt.','r'),
      T('rv-reich',1871,'1864 – 1871','Die Gründung des Deutschen Kaiserreichs','Drei Kriege und eine Kaiserproklamation in Versailles.')
    ]},
    {id:'industrie', titel:'Industrie und Imperialismus', zeitText:'ca. 1830 – 1914', themen:[
      T('rv-industrie',1835,'ab ca. 1770 (England) / 1835 (Deutschland)','Die Industrielle Revolution','Dampfmaschine, Eisenbahn, Fabrik – und Erfinder aus dem Südwesten wie Daimler, Benz und Bosch.','r'),
      T('rv-sozial',1850,'19. Jh.','Die Soziale Frage','Kinderarbeit, Elend in den Städten – und wer Lösungen suchte.'),
      T('rv-kaiserreich',1890,'1871 – 1914','Leben im Kaiserreich','Obrigkeitsstaat, Militär, Bismarcks Sozialversicherung.'),
      T('rv-imperialismus',1884,'1880 – 1914','Imperialismus und Kolonialismus','Wettlauf um Afrika – und der Völkermord an Herero und Nama.','w')
    ]}
  ]
},
{
  id:'weimar', datei:['themen-wk.js','themen-wr.js','themen-wr-2.js'], titel:'Erster Weltkrieg und Weimarer Republik', farbe:'#7c7f5b', von:1914, bis:1933,
  zeitText:'1914 – 1933',
  kurz:'Der erste industrialisierte Krieg, das Ende der Monarchie und Deutschlands erste Demokratie – mit vielen Feinden.',
  beginn:'Das Attentat von **Sarajevo** im Juni 1914 löst eine Krise aus, die in einen Weltkrieg mündet.',
  ende:'Wirtschaftskrise und Feinde der Demokratie zerstören die Republik; am **30. Januar 1933** wird Hitler Reichskanzler.',
  mira:'Nur 19 Jahre – aber was für welche! Ein Weltkrieg, ein Kaiser, der flieht, Frauen, die zum ersten Mal wählen, Geld, das nichts mehr wert ist, Radio und Kino – und am Ende eine Demokratie, die zerstört wird. Achte darauf, <b>warum</b> die erste deutsche Demokratie scheiterte. Diese Frage ist bis heute wichtig.',
  abschnitte:[
    {id:'wk1', titel:'Erster Weltkrieg', zeitText:'1914 – 1918', themen:[
      T('wk1-verlauf',1914,'1914 – 1918','Der Erste Weltkrieg','Ursachen, Verlauf, Folgen der „Urkatastrophe des 20. Jahrhunderts“.'),
      T('wk1-front',1916,'1916','Krieg der Maschinen: Verdun und die Heimatfront','Stellungskrieg, Giftgas, Hunger zu Hause.'),
      T('wk1-russland',1917,'1917','Revolution in Russland','Der Zar stürzt, die Bolschewiki übernehmen die Macht.','w')
    ]},
    {id:'republik', titel:'Weimarer Republik', zeitText:'1918 – 1933', themen:[
      T('wr-revolution',1918,'1918/19','Novemberrevolution und Gründung der Republik','Der Kaiser dankt ab, Frauen wählen zum ersten Mal.'),
      T('wr-versailles',1919,'1919','Verfassung und Versailler Vertrag','Eine moderne Verfassung – und ein Friedensvertrag, der als Schmach empfunden wurde.'),
      T('wr-1923',1923,'1923','Krisenjahr 1923','Inflation, Ruhrbesetzung, Hitlerputsch.'),
      T('wr-zwanziger',1925,'1924 – 1929','Die „Goldenen Zwanziger“','Kino, Radio, neue Frauenrolle – und Stabilität auf Pump.'),
      T('wr-ende',1930,'1929 – 1933','Weltwirtschaftskrise und Ende der Republik','Arbeitslosigkeit, Radikalisierung, Präsidialkabinette.')
    ]}
  ]
},
{
  id:'ns', datei:['themen-ns.js','themen-ns-2.js','themen-ns-3.js'], titel:'Nationalsozialismus und Zweiter Weltkrieg', farbe:'#5a5a5a', von:1933, bis:1945,
  zeitText:'1933 – 1945',
  kurz:'Diktatur, Verfolgung, Krieg und Völkermord: das dunkelste Kapitel der deutschen Geschichte – und warum wir uns erinnern.',
  beginn:'Mit der Ernennung Hitlers zum Reichskanzler am 30. Januar 1933 beginnt der Umbau zur **Diktatur**.',
  ende:'Mit der **bedingungslosen Kapitulation** der Wehrmacht am 8. Mai 1945 endet der Krieg in Europa.',
  mira:'Diese Epoche ist anders als die anderen. Hier geht es um Verbrechen, die Menschen anderen Menschen angetan haben – geplant, mitten in Europa, auch in unseren Dörfern und Städten. Wir schauen genau hin: Wie konnte das geschehen? Wer hat mitgemacht, wer hat weggesehen, wer hat sich gewehrt? Nimm dir Zeit. Und wenn dich etwas sehr beschäftigt, sprich mit deiner Lehrkraft oder mit jemandem, dem du vertraust.',
  miraStimmung:'ernst',
  abschnitte:[
    {id:'diktatur', titel:'Die Diktatur', zeitText:'1933 – 1939', themen:[
      T('ns-macht',1933,'1933/34','Die Errichtung der Diktatur','Reichstagsbrand, Ermächtigungsgesetz, Gleichschaltung.'),
      T('ns-alltag',1935,'1933 – 1945','Jugend und Alltag im NS-Staat','Hitlerjugend, Propaganda und die „Volksgemeinschaft“.'),
      T('ns-verfolgung',1935,'1933 – 1939','Ausgrenzung und Verfolgung','Nürnberger Gesetze, Novemberpogrome 1938 – auch in den Synagogen unserer Region.','r')
    ]},
    {id:'krieg', titel:'Krieg und Völkermord', zeitText:'1939 – 1945', themen:[
      T('ns-krieg',1939,'1939 – 1945','Der Zweite Weltkrieg','Vom Überfall auf Polen bis zur Kapitulation.'),
      T('ns-holocaust',1941,'1941 – 1945','Der Holocaust','Der Mord an sechs Millionen europäischen Juden und an Sinti und Roma.'),
      T('ns-widerstand',1943,'1933 – 1945','Widerstand','Georg Elser aus Königsbronn, die Geschwister Scholl, Stauffenberg.','r'),
      T('ns-ende',1945,'1945','Kriegsende und Befreiung','Zerstörte Städte, Flucht und Vertreibung, Befreiung der Lager.')
    ]}
  ]
},
{
  id:'geteilt', datei:['themen-gt.js','themen-gt-2.js','themen-gt-3.js','themen-gt-4.js'], titel:'Geteilte Welt: Kalter Krieg und zwei deutsche Staaten', farbe:'#4f6f8f', von:1945, bis:1990,
  zeitText:'1945 – 1990',
  kurz:'Ost gegen West: Deutschland wird geteilt, Baden-Württemberg gegründet, eine Mauer gebaut – und schließlich friedlich eingerissen.',
  beginn:'Die Siegermächte teilen Deutschland in **Besatzungszonen**; aus Verbündeten werden Gegner im **Kalten Krieg**.',
  ende:'Friedliche Revolution in der DDR, **Mauerfall** am 9. November 1989 und **Deutsche Einheit** am 3. Oktober 1990.',
  mira:'Jetzt kommt Geschichte, die deine Großeltern und Eltern selbst erlebt haben. Frag sie ruhig: Wie war das mit der Mauer? Mit den ersten Gastarbeitern im Ort? Mit dem 9. November 1989? Diese Epoche zeigt zwei Wege nach 1945 – Demokratie im Westen, Diktatur im Osten – und wie sie 1990 friedlich wieder zusammenfanden. Und ganz nebenbei wird unser Bundesland gegründet.',
  abschnitte:[
    {id:'nachkrieg', titel:'Neuanfang', zeitText:'1945 – 1955', themen:[
      T('gt-besatzung',1945,'1945 – 1949','Deutschland unter den Besatzungsmächten','Potsdamer Konferenz, Entnazifizierung, Trümmerfrauen.'),
      T('gt-kalterkrieg',1947,'1947 – 1991','Der Kalte Krieg','Zwei Supermächte, zwei Systeme, Atombomben.','w'),
      T('gt-zweistaaten',1949,'1948/49','Zwei deutsche Staaten entstehen','Währungsreform, Berlin-Blockade, Grundgesetz und DDR-Verfassung.'),
      T('gt-bw',1952,'1952','Baden-Württemberg entsteht','Volksabstimmung und Gründung des Südweststaats – mit Hohenzollern.','r')
    ]},
    {id:'zweistaaten', titel:'Leben in Ost und West', zeitText:'1950 – 1980', themen:[
      T('gt-wirtschaftswunder',1955,'1950er Jahre','Wirtschaftswunder und Westbindung','Soziale Marktwirtschaft, Gastarbeiter, NATO.'),
      T('gt-ddr',1953,'1949 – 1989','Leben in der DDR und der 17. Juni 1953','SED-Diktatur, Stasi, Aufstand.'),
      T('gt-mauer',1961,'1961','Der Mauerbau','Eine Grenze mitten durch Berlin.'),
      T('gt-europa',1957,'1957','Die europäische Einigung beginnt','Römische Verträge: aus Feinden werden Partner.'),
      T('gt-wandel',1968,'1960er – 1970er','1968, Ostpolitik und Wandel','Protest, neue Ostpolitik, Gleichberechtigung.'),
      T('gt-dekolonisation',1960,'1945 – 1975','Dekolonisation','Afrika und Asien werden unabhängig.','w')
    ]},
    {id:'wende', titel:'Das Ende der Teilung', zeitText:'1985 – 1990', themen:[
      T('gt-1989',1989,'1989','Friedliche Revolution und Mauerfall','„Wir sind das Volk!“ – Montagsdemonstrationen und der 9. November.')
    ]}
  ]
},
{
  id:'gegenwart', datei:['themen-gw.js','themen-gw-2.js','themen-gw-3.js'], titel:'Gegenwart: Deutschland und die Welt seit 1990', farbe:'#3f8f8a', von:1990, bis:2026,
  zeitText:'1990 – heute',
  kurz:'Ein vereintes Deutschland in Europa, Globalisierung und digitale Welt – und große Aufgaben für deine Generation.',
  beginn:'Mit der **Deutschen Einheit** und dem Ende der Sowjetunion (1991) endet der Kalte Krieg.',
  ende:'Diese Epoche ist noch nicht zu Ende – du lebst mittendrin und schreibst sie mit.',
  mira:'Willkommen in deiner eigenen Zeit! Alles, was jetzt kommt, haben deine Eltern erlebt – und vieles erlebst du selbst: Smartphones, Corona, Klimawandel, Krieg in Europa. Geschichte ist nicht nur das, was lange her ist. Sie passiert jetzt. Und am Ende fragen wir: Was nimmst du aus sieben Millionen Jahren mit?',
  abschnitte:[
    {id:'einheit', titel:'Ein Land, ein Kontinent', zeitText:'seit 1990', themen:[
      T('gw-einheit',1990,'1990','Die Deutsche Einheit','Wiedervereinigung, Aufbau Ost und Unterschiede bis heute.'),
      T('gw-eu',1992,'seit 1992','Europäische Union und Euro','Vom Binnenmarkt zum Euro – Chancen und Krisen.')
    ]},
    {id:'welt', titel:'Eine vernetzte Welt', zeitText:'seit 1990', themen:[
      T('gw-jugoslawien',1991,'1991 – 1999','Kriege im zerfallenden Jugoslawien','Krieg in Europa und der Völkermord von Srebrenica.','w'),
      T('gw-global',1995,'seit 1990er','Globalisierung und digitale Revolution','Internet, Smartphone, weltweiter Handel.'),
      T('gw-terror',2001,'2001','Der 11. September und der Kampf gegen den Terror','Anschläge in den USA und Kriege in Afghanistan und Irak.','w'),
      T('gw-migration',2015,'seit 2015','Flucht und Migration','Warum Menschen ihre Heimat verlassen und wie Deutschland sich verändert.')
    ]},
    {id:'heute', titel:'Herausforderungen heute', zeitText:'seit 2020', themen:[
      T('gw-klima',2019,'seit 1990er','Klimawandel als Menschheitsaufgabe','Was Wissenschaft und Politik wissen – und tun.'),
      T('gw-pandemie',2020,'2020 – 2023','Die Corona-Pandemie','Wie ein Virus die Welt veränderte.'),
      T('gw-ukraine',2022,'seit 2014 / 2022','Russlands Krieg gegen die Ukraine','Krieg in Europa und die Folgen.','w'),
      T('gw-demokratie',2026,'heute','Demokratie heute – deine Verantwortung','Was du aus 7 Millionen Jahren Geschichte mitnehmen kannst.')
    ]}
  ]
}
];

/* Zeitenwenden: Ereignisse, die eine neue Epoche langsam einläuten */
GB.wenden = [
{ id:'w-mensch', von:'vorspann', zu:'ur', titel:'Ein Affe richtet sich auf', zeitText:'vor ca. 7 – 3 Mio. Jahren',
  text:'In Afrika wird das Klima trockener, Wälder weichen Graslandschaften. Einige Menschenaffen beginnen, aufrecht zu gehen.',
  ereignisse:[
    {jahrText:'vor ca. 7 Mio. J.', titel:'Trennung der Linien', text:'Die Entwicklungslinien, die zu Schimpansen und zu Menschen führen, trennen sich in Afrika.'},
    {jahrText:'vor ca. 3,6 Mio. J.', titel:'Fußspuren von Laetoli', text:'In Tansania hinterlassen aufrecht gehende Vormenschen Fußspuren in Vulkanasche.'},
    {jahrText:'vor ca. 3,3 Mio. J.', titel:'Erste Steinwerkzeuge', text:'In Kenia stellen Vormenschen die ältesten bekannten Steinwerkzeuge her.', thema:'ur-menschwerdung'}
  ],
  vorher:['Menschenaffen leben in den Bäumen', 'keine Werkzeuge aus Stein'], nachher:['aufrechter Gang', 'Werkzeuge erweitern die Möglichkeiten'] },
{ id:'w-schrift', von:'ur', zu:'hochkulturen', titel:'Stadt und Schrift', zeitText:'ca. 4000 – 3000 v. Chr.',
  text:'An Euphrat, Tigris und Nil wachsen Dörfer zu Städten. Um Vorräte und Abgaben zu verwalten, erfinden Menschen die Schrift – damit beginnt die schriftliche Überlieferung.',
  ereignisse:[
    {jahrText:'ca. 4000 v. Chr.', titel:'Bewässerung', text:'Gemeinsam angelegte Kanäle machen große Ernten möglich – das braucht Planung und Leitung.'},
    {jahrText:'ca. 3500 v. Chr.', titel:'Uruk wird Großstadt', text:'In Mesopotamien entsteht mit Uruk eine der ersten Städte mit Tempeln und Verwaltung.', thema:'hk-mesopotamien'},
    {jahrText:'ca. 3300 v. Chr.', titel:'Erfindung der Schrift', text:'Tontafeln aus Uruk tragen die ältesten Schriftzeichen – zuerst Listen von Waren.'},
    {jahrText:'ca. 3100 v. Chr.', titel:'Ein Staat am Nil', text:'Ober- und Unterägypten werden zu einem Reich vereinigt.', thema:'hk-nil'}
  ],
  vorher:['Dörfer, Selbstversorgung', 'Wissen wird mündlich weitergegeben', 'kaum Herrschaft über große Gebiete'],
  nachher:['Städte mit Tausenden Menschen', 'Schrift, Verwaltung, Gesetze', 'Herrscher, Beamte, Priester, Spezialisten'] },
{ id:'w-antike', von:'hochkulturen', zu:'antike', titel:'Neue Mächte am Mittelmeer', zeitText:'ca. 1200 – 750 v. Chr.',
  text:'Um 1200 v. Chr. brechen mehrere bronzezeitliche Reiche zusammen. Danach entstehen neue Gemeinschaften – Händler, Seefahrer und Stadtstaaten prägen das Mittelmeer.',
  ereignisse:[
    {jahrText:'ca. 1200 v. Chr.', titel:'Zusammenbruch der Bronzezeit-Reiche', text:'Im östlichen Mittelmeer gehen Reiche wie das der Hethiter unter; die Ursachen sind bis heute umstritten.'},
    {jahrText:'ca. 800 v. Chr.', titel:'Das Alphabet', text:'Die Griechen übernehmen die Buchstabenschrift der Phönizier und ergänzen Vokale.'},
    {jahrText:'776 v. Chr.', titel:'Erste Olympische Spiele', text:'Nach antiker Überlieferung finden die ersten Spiele in Olympia statt.', thema:'an-olympia'},
    {jahrText:'753 v. Chr.', titel:'Gründung Roms (Sage)', text:'Der Sage nach gründet Romulus die Stadt Rom.', thema:'an-rom'}
  ],
  vorher:['Große Königreiche mit Gott-Königen', 'Schrift nur für wenige Schreiber'], nachher:['viele selbstständige Stadtstaaten', 'Alphabet – Schrift für viele'] },
{ id:'w-rom', von:'antike', zu:'mittelalter', titel:'Das Ende Roms', zeitText:'375 – 511',
  text:'Das Römische Reich zerfällt nicht an einem Tag. Über hundert Jahre lang verändern Völkerwanderung, Christentum und Reichsteilung die Welt am Mittelmeer.',
  ereignisse:[
    {jahrText:'375', titel:'Beginn der Völkerwanderung', text:'Die Hunnen dringen nach Westen vor; germanische Völker weichen ins Römische Reich aus.'},
    {jahrText:'380', titel:'Christentum wird Staatsreligion', text:'Kaiser Theodosius erklärt das Christentum zur Staatsreligion.', thema:'an-christentum'},
    {jahrText:'395', titel:'Teilung des Reiches', text:'Das Reich wird endgültig in eine West- und eine Osthälfte geteilt. Ostrom besteht bis 1453 weiter.'},
    {jahrText:'410', titel:'Plünderung Roms', text:'Westgoten plündern die Stadt Rom – ein Schock für die antike Welt.'},
    {jahrText:'476', titel:'Absetzung des letzten Kaisers', text:'Odoaker setzt Romulus Augustulus ab: das Ende Westroms.'},
    {jahrText:'um 500', titel:'Taufe Chlodwigs', text:'Der Frankenkönig wird katholisch – die Franken werden zur führenden Macht.', thema:'ma-franken'}
  ],
  vorher:['ein Reich, eine Verwaltung, Städte mit Wasserleitungen', 'viele Religionen, Kaiserkult'],
  nachher:['germanische Königreiche', 'Kirche und Klöster bewahren das Wissen', 'Leben vor allem auf dem Land'] },
{ id:'w-neuzeit', von:'mittelalter', zu:'fruehneuzeit', titel:'Druck, Entdeckung, Reformation', zeitText:'ca. 1450 – 1520',
  text:'Innerhalb von siebzig Jahren verändern Erfindungen, Entdeckungen und neue Glaubensideen das Denken in Europa grundlegend.',
  ereignisse:[
    {jahrText:'um 1450', titel:'Buchdruck', text:'Johannes Gutenberg erfindet in Mainz den Druck mit beweglichen Metalllettern. Wissen verbreitet sich schnell.', thema:'fn-renaissance'},
    {jahrText:'1453', titel:'Fall Konstantinopels', text:'Die Osmanen erobern die Hauptstadt Ostroms. Griechische Gelehrte fliehen nach Italien.'},
    {jahrText:'1492', titel:'Kolumbus erreicht Amerika', text:'Ein „neuer“ Kontinent verändert das Weltbild der Europäer – mit verheerenden Folgen für die Bewohner Amerikas.', thema:'fn-entdeckungen'},
    {jahrText:'1517', titel:'Luthers Thesen', text:'Martin Luther kritisiert den Ablasshandel. Die Reformation beginnt.', thema:'fn-reformation'}
  ],
  vorher:['Bücher werden von Hand abgeschrieben', 'Europa kennt nur Europa, Asien, Afrika', 'eine Kirche im Westen'],
  nachher:['gedruckte Bücher und Flugblätter', 'weltweite Seewege', 'Katholiken und Protestanten'] },
{ id:'w-revolution', von:'fruehneuzeit', zu:'revolutionen', titel:'Das Zeitalter der Revolutionen beginnt', zeitText:'ca. 1769 – 1789',
  text:'Neue Maschinen und neue politische Ideen kommen fast gleichzeitig auf. Beide werden die Welt umkrempeln.',
  ereignisse:[
    {jahrText:'1769', titel:'Watts Dampfmaschine', text:'James Watt lässt seine verbesserte Dampfmaschine patentieren.', thema:'rv-industrie'},
    {jahrText:'1776', titel:'Unabhängigkeitserklärung', text:'Die 13 Kolonien erklären sich von Großbritannien unabhängig – mit Berufung auf Menschenrechte.', thema:'fn-usa'},
    {jahrText:'1789', titel:'Sturm auf die Bastille', text:'In Paris beginnt die Französische Revolution.', thema:'rv-frankreich'}
  ],
  vorher:['Herrscher „von Gottes Gnaden“', 'Handarbeit, Wasser- und Muskelkraft'],
  nachher:['Volkssouveränität und Verfassungen', 'Maschinen und Fabriken'] },
{ id:'w-wk1', von:'revolutionen', zu:'weimar', titel:'Der Weg in den Krieg', zeitText:'1890 – 1914',
  text:'Wettrüsten, Bündnisse und Nationalismus machen Europa zu einem Pulverfass.',
  ereignisse:[
    {jahrText:'1890', titel:'Bismarcks Entlassung', text:'Kaiser Wilhelm II. beginnt eine Politik des „Platzes an der Sonne“.'},
    {jahrText:'1898 – 1912', titel:'Flottenrüsten', text:'Deutschland baut eine Kriegsflotte und provoziert Großbritannien.'},
    {jahrText:'28. Juni 1914', titel:'Attentat von Sarajevo', text:'Der österreichische Thronfolger wird ermordet.', thema:'wk1-verlauf'},
    {jahrText:'August 1914', titel:'Kriegserklärungen', text:'Innerhalb weniger Tage befinden sich die Großmächte im Krieg.'}
  ],
  vorher:['Monarchien in ganz Europa', 'Glaube an Fortschritt'], nachher:['Massentod an der Front', 'Ende der Kaiserreiche 1917/18'] },
{ id:'w-ns', von:'weimar', zu:'ns', titel:'Das Ende der Demokratie', zeitText:'1929 – 1933',
  text:'Die Weltwirtschaftskrise trifft eine junge Demokratie, die viele Gegner hat. In wenigen Jahren wird sie zerstört.',
  ereignisse:[
    {jahrText:'Oktober 1929', titel:'Börsenkrach in New York', text:'Die Weltwirtschaftskrise beginnt; in Deutschland steigt die Arbeitslosigkeit auf über sechs Millionen.', thema:'wr-ende'},
    {jahrText:'1930', titel:'Präsidialkabinette', text:'Regierungen regieren mit Notverordnungen des Reichspräsidenten statt mit dem Parlament.'},
    {jahrText:'Juli 1932', titel:'NSDAP stärkste Partei', text:'Die Nationalsozialisten werden bei der Reichstagswahl stärkste Kraft.'},
    {jahrText:'30. Januar 1933', titel:'Hitler wird Reichskanzler', text:'Reichspräsident Hindenburg ernennt Hitler zum Reichskanzler.', thema:'ns-macht'}
  ],
  vorher:['Parlament, Parteien, Pressefreiheit'], nachher:['Ein-Parteien-Staat, Terror, Verfolgung'] },
{ id:'w-teilung', von:'ns', zu:'geteilt', titel:'Vom Kriegsende zur Teilung', zeitText:'1945 – 1949',
  text:'Die Sieger sind sich bald nicht mehr einig. Aus den Besatzungszonen werden zwei deutsche Staaten.',
  ereignisse:[
    {jahrText:'8. Mai 1945', titel:'Kapitulation', text:'Der Krieg in Europa endet; Deutschland wird befreit und besetzt.', thema:'ns-ende'},
    {jahrText:'1945', titel:'Potsdamer Konferenz', text:'Die Siegermächte beschließen Entmilitarisierung, Entnazifizierung, Demokratisierung.', thema:'gt-besatzung'},
    {jahrText:'1948', titel:'Währungsreform und Berlin-Blockade', text:'Neue D-Mark im Westen; die Sowjetunion blockiert West-Berlin.'},
    {jahrText:'1949', titel:'BRD und DDR', text:'Im Mai tritt das Grundgesetz in Kraft, im Oktober wird die DDR gegründet.', thema:'gt-zweistaaten'}
  ],
  vorher:['Diktatur und Krieg'], nachher:['Demokratie im Westen, SED-Diktatur im Osten'] },
{ id:'w-einheit', von:'geteilt', zu:'gegenwart', titel:'Die Mauer fällt', zeitText:'1985 – 1991',
  text:'Reformen in der Sowjetunion und mutige Menschen in der DDR beenden die Teilung friedlich.',
  ereignisse:[
    {jahrText:'1985', titel:'Gorbatschow', text:'Der neue Parteichef der Sowjetunion leitet Reformen ein („Glasnost“, „Perestroika“).'},
    {jahrText:'Herbst 1989', titel:'Montagsdemonstrationen', text:'In Leipzig und anderen Städten demonstrieren Zehntausende friedlich.', thema:'gt-1989'},
    {jahrText:'9. November 1989', titel:'Mauerfall', text:'Die Grenze in Berlin wird geöffnet.'},
    {jahrText:'3. Oktober 1990', titel:'Deutsche Einheit', text:'Die DDR tritt der Bundesrepublik bei.', thema:'gw-einheit'},
    {jahrText:'Dezember 1991', titel:'Ende der Sowjetunion', text:'Die Sowjetunion löst sich auf; der Kalte Krieg ist vorbei.'}
  ],
  vorher:['Ost und West, Mauer und Stacheldraht'], nachher:['vereintes Deutschland, offenes Europa'] }
];
