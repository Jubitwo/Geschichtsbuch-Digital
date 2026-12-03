/* Geschichtsbuch digital – App-Logik (ohne externe Bibliotheken) */
(function(){
  'use strict';
  var GB = window.GB;
  var app = document.getElementById('app');

  /* ---------- Speicher (nur lokal im Browser) ---------- */
  var store = {
    get: function(k, d){ try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
    set: function(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
  };
  var P = store.get('gbd-fortschritt', {});
  function saveP(){ store.set('gbd-fortschritt', P); }
  function tp(id){ return P[id] || (P[id] = {}); }
  function uebAnzahl(id){ var t = GB.themen[id]; return t && t.aufgaben ? t.aufgaben.length : 0; }
  function uebGeloest(id){ var p = P[id]; if (!p || !p.ueb) return 0; var n = 0; for (var k in p.ueb) if (p.ueb[k]) n++; return n; }
  function istFertig(id){ var p = P[id]; if (!(p && p.quiz && p.quiz.ok && p.sort)) return false; var t = GB.themen[id]; return !t || uebGeloest(id) >= uebAnzahl(id); }
  var einfach = store.get('gbd-einfach', false);

  /* ---------- Hilfen ---------- */
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  // erlaubt **fett** in Datentexten
  function fmt(s){ return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function el(html){ var d = document.createElement('div'); d.innerHTML = html; return d; }
  function shuffle(a){ a = a.slice(); for (var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function epoche(id){ for (var i = 0; i < GB.epochen.length; i++) if (GB.epochen[i].id === id) return GB.epochen[i]; return null; }
  function wende(id){ for (var i = 0; i < GB.wenden.length; i++) if (GB.wenden[i].id === id) return GB.wenden[i]; return null; }
  function wendeNach(epId){ for (var i = 0; i < GB.wenden.length; i++) if (GB.wenden[i].von === epId) return GB.wenden[i]; return null; }
  function wendeVor(epId){ for (var i = 0; i < GB.wenden.length; i++) if (GB.wenden[i].zu === epId) return GB.wenden[i]; return null; }

  // Flache Themenliste in Lesereihenfolge (roter Faden)
  var REIHE = [], STUB = {};
  GB.epochen.forEach(function(e){
    e.abschnitte.forEach(function(a){
      a.themen.forEach(function(t){
        t.epoche = e.id; t.abschnitt = a.id;
        STUB[t.id] = t; REIHE.push(t.id);
      });
    });
  });
  function voll(id){ return GB.themen[id] || null; }
  // Themen-Dateien werden erst geladen, wenn eine Epoche gebraucht wird (schneller Start am Handy)
  var geladen = {};
  function ladeEpoche(e){
    return new Promise(function(res){
      if (!e || !e.datei || geladen[e.id]) return res();
      var liste = [].concat(e.datei), offen = liste.length;
      liste.forEach(function(d){
        var sc = document.createElement('script'); sc.async = false; sc.src = 'data/' + d;
        sc.onload = sc.onerror = function(){ if (--offen === 0){ geladen[e.id] = true; res(); } };
        document.head.appendChild(sc);
      });
    });
  }
  function ladeAlle(){ return Promise.all(GB.epochen.map(ladeEpoche)); }
  function themenVon(ep){ var r = []; ep.abschnitte.forEach(function(a){ a.themen.forEach(function(t){ r.push(t.id); }); }); return r; }
  function epFortschritt(ep){
    var ids = themenVon(ep), fertig = 0, verfuegbar = 0;
    ids.forEach(function(id){ if (voll(id)) verfuegbar++; if (istFertig(id)) fertig++; });
    return {gesamt: ids.length, fertig: fertig, verfuegbar: verfuegbar};
  }
  function talk(text, stimmung){
    return '<div class="talk"><div class="fig">' + FIG.mira(stimmung) + '</div><div class="bubble">' + text + '</div></div>';
  }
  function setEp(ep){ document.documentElement.style.setProperty('--ep', ep ? ep.farbe : '#e3a72f'); }

  /* ---------- Bilder ---------- */
  function commonsSeite(datei){ return 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(datei.replace(/ /g, '_')); }
  function bild(key, label){
    var b = GB.bilder[key]; if (!b) return '';
    var c = (GB.credits || {})[key];
    var src = c && c.lokal ? c.lokal : 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(b.datei) + '?width=900';
    var credit = c
      ? 'Bild: ' + esc(c.urheber || 'unbekannt') + ' · Lizenz: ' + (c.lizenzUrl ? '<a href="' + esc(c.lizenzUrl) + '" target="_blank" rel="noopener">' + esc(c.lizenz) + '</a>' : esc(c.lizenz || 'siehe Dateiseite')) +
        (c.seite ? ' · Quelle: <a href="' + esc(c.seite) + '" target="_blank" rel="noopener">Wikimedia Commons</a>' : '')
      : 'Quelle: <a href="' + commonsSeite(b.datei) + '" target="_blank" rel="noopener">Wikimedia Commons, Datei „' + esc(b.datei) + '“</a> (Urheber und Lizenz auf der Dateiseite)';
    return '<figure class="fund"><span class="caption fund-label">' + esc(label || 'Fundstück') + '</span><div class="imgwrap">' +
      '<img loading="lazy" src="' + esc(src) + '" alt="' + esc(b.alt) + '" onerror="this.outerHTML=\'<div class=imgfail>Bild noch nicht geladen – Lehrkraft: „Bilder laden“ ausführen.</div>\'">' +
      '</div><figcaption>' + fmt(b.titel) + '<span class="credit">' + credit + '</span></figcaption></figure>';
  }

  /* ---------- Ansicht: Makro ---------- */
  function renderMakro(){
    setEp(null);
    var gesamt = 0, fertig = 0, bereit = 0;
    GB.epochen.forEach(function(e){ var f = epFortschritt(e); gesamt += f.gesamt; fertig += f.fertig; if (e.datei) bereit++; });
    var letztes = store.get('gbd-letztes', null);
    // logarithmischer Überblicks-Maßstab (Jahre vor heute)
    var jetzt = new Date().getFullYear();
    function vh(j){ return Math.max(1, jetzt - j); }
    var lo = Math.log10(vh(GB.epochen[1].von)), hi = 0;
    var eps = GB.epochen.slice(1);
    var scale = eps.map(function(e, i){
      var bis = i < eps.length - 1 ? eps[i + 1].von : jetzt;
      var w = (Math.log10(vh(e.von)) - Math.log10(vh(bis))) / (lo - hi) * 100;
      return '<a href="#/epoche/' + e.id + '" title="' + esc(e.titel) + '" style="width:' + Math.max(w, 2).toFixed(2) + '%;background:' + e.farbe + '"></a>';
    }).join('');

    var h = '<section class="hero"><span class="caption red">Zeitreise</span>' +
      '<h1>Von den ersten Menschen bis heute</h1>' +
      '<p>Dieses Geschichtsbuch führt dich wie ein Comic durch die Menschheitsgeschichte: erst der große Überblick, dann die einzelnen Epochen, dann jedes Thema im Detail. ' +
      'Zwischen den Epochen findest du <b>Zeitenwenden</b>: Ereignisse, die eine neue Zeit langsam ankündigen.</p>' +
      '<div class="stats"><span class="stat">' + GB.epochen.length + ' Epochen</span><span class="stat">' + gesamt + ' Themen</span><span class="stat">' + fertig + ' von dir erledigt</span><span class="stat">' + bereit + ' Epochen schon ausgearbeitet</span></div>' +
      '<p style="margin-top:1rem">' + (letztes && STUB[letztes] ? '<a class="btn" href="#/thema/' + letztes + '">Weiterlernen: ' + esc(STUB[letztes].titel) + ' ›</a> ' : '<a class="btn" href="#/thema/' + REIHE[0] + '">Zeitreise starten ›</a> ') +
      '<a class="btn ghost" href="#/hilfe">So lernst du hier</a></p></section>';
    h += talk('Hallo, ich bin <b>Mira</b>, Zeitreporterin. Ich begleite dich durch alle Epochen. Unten siehst du den <b>großen Zeitstrahl</b>. Tippe eine Epoche an, um hineinzuzoomen. Die gestreiften Felder dazwischen sind die <b>Zeitenwenden</b>.');
    h += '<div class="scale" aria-label="Überblicksbalken der Epochen">' + scale + '</div>' +
      '<p class="scale-legend">Überblicksbalken mit „Lupen-Maßstab“ (logarithmisch): Je näher an heute, desto stärker vergrößert. In echtem Maßstab wäre die Zeit seit Erfindung der Schrift nur ein hauchdünner Strich ganz rechts.</p>';
    h += '<div class="spine">';
    GB.epochen.forEach(function(e, i){
      var f = epFortschritt(e);
      var pct = f.gesamt ? Math.round(f.fertig / f.gesamt * 100) : 0;
      h += '<a class="ep-card" style="--ep:' + e.farbe + '" href="#/epoche/' + e.id + '">' +
        '<div class="ico">' + FIG.icon(e.id) + '</div><div>' +
        '<span class="zeit">' + esc(e.zeitText) + '</span>' +
        '<h2>' + (i ? i + '. ' : '') + esc(e.titel) + (e.datei ? '' : '<span class="badge wip">in Arbeit</span>') + '</h2>' +
        '<p>' + fmt(e.kurz) + '</p>' +
        '<div class="prog" aria-hidden="true"><i style="width:' + pct + '%"></i></div>' +
        '<span class="prog-label">' + f.fertig + ' von ' + f.gesamt + ' Themen erledigt</span></div></a>';
      var w = wendeNach(e.id);
      if (w){
        h += '<a class="wende" href="#/wende/' + w.id + '"><span class="caption red">Zeitenwende</span> <b>' + esc(w.titel) + '</b> <span class="muted">(' + esc(w.zeitText) + ')</span>' +
          '<div class="chips">' + w.ereignisse.slice(0, 4).map(function(x){ return '<span class="chip"><b>' + esc(x.jahrText) + '</b> ' + esc(x.titel) + '</span>'; }).join('') + '</div></a>';
      }
    });
    h += '</div>';
    app.innerHTML = h;
  }

  /* ---------- Ansicht: Meso (Epoche) ---------- */
  function renderEpoche(id){
    var e = epoche(id); if (!e) return notFound();
    setEp(e);
    var idx = GB.epochen.indexOf(e);
    var wv = wendeVor(e.id), wn = wendeNach(e.id);
    var h = '<div class="crumbs"><a href="#/">Zeitstrahl</a> › ' + esc(e.titel) + '</div>' +
      '<section class="panel ep-head" style="--ep:' + e.farbe + '"><span class="caption">' + (idx ? 'Epoche ' + idx : 'Vorspann') + ' · ' + esc(e.zeitText) + '</span>' +
      '<h1>' + esc(e.titel) + '</h1><p>' + fmt(e.einleitung || e.kurz) + '</p>' +
      '<div class="grund"><div><b>Warum beginnt sie?</b><br>' + fmt(e.beginn) + '</div><div><b>Warum endet sie?</b><br>' + fmt(e.ende) + '</div></div></section>';
    if (e.mira) h += talk(e.mira);
    if (wv) h += '<a class="wende" href="#/wende/' + wv.id + '"><span class="caption red">Zeitenwende davor</span> <b>' + esc(wv.titel) + '</b> <span class="muted">– so beginnt diese Epoche</span></a>';
    e.abschnitte.forEach(function(a){
      h += '<div class="abschnitt"><h2>' + esc(a.titel) + '</h2><span class="zeit">' + esc(a.zeitText) + '</span>' + (a.kurz ? '<p>' + fmt(a.kurz) + '</p>' : '') + '<div class="tl">';
      a.themen.forEach(function(t){
        var v = voll(t.id);
        var cls = 'node' + (istFertig(t.id) ? ' done' : '') + (v ? '' : ' wip') + (t.welt ? ' welt' : '');
        h += '<a class="' + cls + '" href="#/thema/' + t.id + '"><span class="jahr">' + esc(t.jahrText) + '</span>' +
          '<h3>' + esc(t.titel) + (t.welt ? '<span class="badge">Weltblick</span>' : '') + (t.region ? '<span class="badge">Region</span>' : '') +
          (v ? (istFertig(t.id) ? '<span class="badge ok">erledigt</span>' : '') : '<span class="badge wip">in Arbeit</span>') + '</h3>' +
          '<p>' + fmt(t.teaser) + '</p></a>';
      });
      h += '</div></div>';
    });
    if (wn) h += '<a class="wende" href="#/wende/' + wn.id + '"><span class="caption red">Zeitenwende danach</span> <b>' + esc(wn.titel) + '</b> <span class="muted">– so endet diese Epoche</span></a>';
    h += '<div class="pager">' + (idx > 0 ? '<a class="btn ghost" href="#/epoche/' + GB.epochen[idx - 1].id + '">‹ ' + esc(GB.epochen[idx - 1].titel) + '</a>' : '<span></span>') +
      (idx < GB.epochen.length - 1 ? '<a class="btn" href="#/epoche/' + GB.epochen[idx + 1].id + '">' + esc(GB.epochen[idx + 1].titel) + ' ›</a>' : '') + '</div>';
    app.innerHTML = h;
  }

  /* ---------- Ansicht: Zeitenwende ---------- */
  function renderWende(id){
    var w = wende(id); if (!w) return notFound();
    var a = epoche(w.von), b = epoche(w.zu);
    setEp(b);
    var h = '<div class="crumbs"><a href="#/">Zeitstrahl</a> › Zeitenwende</div>' +
      '<section class="panel"><span class="caption red">Zeitenwende · ' + esc(w.zeitText) + '</span><h1>' + esc(w.titel) + '</h1>' +
      '<p>Von <a href="#/epoche/' + a.id + '">' + esc(a.titel) + '</a> zu <a href="#/epoche/' + b.id + '">' + esc(b.titel) + '</a></p><p>' + fmt(w.text) + '</p></section>';
    h += talk('Epochen enden nicht an einem einzigen Tag. Viele Ereignisse <b>häufen sich</b>, bis die Welt sich so stark verändert hat, dass Historiker von einer neuen Zeit sprechen. Die Jahreszahlen sind <b>Wegmarken</b>, keine Schalter.', 'ernst');
    h += '<ol class="wende-tl">' + w.ereignisse.map(function(x){
      var link = x.thema ? ' <a href="#/thema/' + x.thema + '">→ zum Thema</a>' : '';
      return '<li><span class="jahr">' + esc(x.jahrText) + '</span><h3>' + esc(x.titel) + '</h3><p>' + fmt(x.text) + link + '</p></li>';
    }).join('') + '</ol>';
    if (w.vorher){
      h += '<div class="vergleich"><div><h3>Vorher</h3><ul>' + w.vorher.map(function(x){ return '<li>' + fmt(x) + '</li>'; }).join('') +
        '</ul></div><div><h3>Nachher</h3><ul>' + w.nachher.map(function(x){ return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div></div>';
    }
    h += '<div class="pager"><a class="btn ghost" href="#/epoche/' + a.id + '">‹ ' + esc(a.titel) + '</a><a class="btn" href="#/epoche/' + b.id + '">' + esc(b.titel) + ' ›</a></div>';
    app.innerHTML = h;
  }

  /* ---------- Ansicht: Mikro (Thema) ---------- */
  function renderThema(id){
    var s = STUB[id]; if (!s) return notFound();
    var e = epoche(s.epoche); setEp(e);
    var t = voll(id);
    var pos = REIHE.indexOf(id);
    var prev = pos > 0 ? STUB[REIHE[pos - 1]] : null, next = pos < REIHE.length - 1 ? STUB[REIHE[pos + 1]] : null;
    var abschnitt = e.abschnitte.filter(function(a){ return a.id === s.abschnitt; })[0];
    var h = '<div class="crumbs"><a href="#/">Zeitstrahl</a> › <a href="#/epoche/' + e.id + '">' + esc(e.titel) + '</a> › ' + esc(abschnitt.titel) + '</div>';
    h += '<section class="t-head"><span class="caption">' + esc(abschnitt.titel) + '</span><h1>' + esc(s.titel) + '</h1><div class="jahr">' + esc(s.jahrText) + '</div>';
    if (t){
      h += '<nav class="toc" aria-label="Inhalt"><a href="#text">Text</a>' + (t.quelle ? '<a href="#quelle">Quelle</a>' : '') + '<a href="#merk">Merksatz</a><a href="#aufgaben">Aufgaben</a><a href="#nachweise">Quellen</a></nav>';
    }
    h += '</section>';

    if (!t){
      h += talk('Dieses Kapitel schreibe ich gerade noch. Worum es gehen wird: <b>' + esc(s.teaser) + '</b>', 'ernst');
      h += navThema(s, prev, next);
      app.innerHTML = h; return;
    }

    h += talk(t.mira, t.miraStimmung);
    if (t.bilder && t.bilder[0]) h += bild(t.bilder[0], 'Fundstück');
    h += '<section id="text"><p class="einfach-hinweis">' + (einfach ? 'Du liest gerade die Fassung in <b>einfacher Sprache</b>.' : 'Zu schwer? Oben „Einfache Sprache“ antippen.') + '</p>';
    h += '<div class="text">' + (einfach && t.einfach ? t.einfach : t.text).map(function(p){
      if (p.indexOf('## ') === 0) return '<h3>' + esc(p.slice(3)) + '</h3>';
      return '<p>' + fmt(p) + '</p>';
    }).join('') + '</div>';
    if (t.bilder && t.bilder.length > 1){
      h += '<div class="gallery">' + t.bilder.slice(1).map(function(k){ return bild(k, 'Fundstück'); }).join('') + '</div>';
    }
    (t.vertiefung || []).forEach(function(v){
      h += '<details class="mehr"><summary>Mehr wissen: ' + esc(v.titel) + '</summary><div>' + v.text.map(function(p){ return '<p>' + fmt(p) + '</p>'; }).join('') + '</div></details>';
    });
    if (t.wusstest) h += '<div class="box wusst"><span class="caption">Wusstest du?</span><ul>' + t.wusstest.map(function(w){ return '<li>' + fmt(w) + '</li>'; }).join('') + '</ul></div>';
    if (t.region) h += '<div class="box region"><span class="caption teal">Bei uns in Baden-Württemberg</span><h3>' + esc(t.region.titel) + '</h3><p>' + fmt(t.region.text) + '</p></div>';
    if (t.welt) h += '<div class="box welt"><span class="caption teal">Weltblick</span><h3>' + esc(t.welt.titel) + '</h3><p>' + fmt(t.welt.text) + '</p></div>';
    h += '</section>';

    if (t.quelle){
      var q = t.quelle;
      h += '<section id="quelle" class="box quelle"><span class="caption red">Quellenarbeit</span><h3>' + esc(q.titel) + '</h3>' +
        (q.einleitung ? '<p>' + fmt(q.einleitung) + '</p>' : '') +
        (q.bild ? bild(q.bild, 'Quelle') : '') +
        (q.text ? '<div class="quote">' + fmt(q.text) + '</div><p class="muted" style="font-size:.85rem">' + fmt(q.herkunft || '') + '</p>' : '') +
        '<ol>' + q.fragen.map(function(f){ return '<li>' + fmt(f) + '</li>'; }).join('') + '</ol>' +
        '<button class="btn small ghost" type="button" data-quelle>Lösungshilfe anzeigen</button><div class="feedback" hidden data-quelle-hilfe>' + fmt(q.hilfe) + '</div></section>';
    }

    if (t.glossar && t.glossar.length){
      h += '<section class="box"><span class="caption">Wichtige Begriffe</span><dl class="glossar">' + t.glossar.map(function(g){ return '<dt>' + esc(g[0]) + '</dt><dd>' + fmt(g[1]) + '</dd>'; }).join('') + '</dl></section>';
    }
    h += '<section id="merk" class="box merk"><span class="caption red">Merksatz</span><p>' + fmt(t.merksatz) + '</p></section>';

    var nr = 0;
    h += '<section id="aufgaben"><h2>Aufgaben</h2><div class="teil"><span class="caption teal">A · Digital üben</span> <span class="muted">Alle lösen = Thema erledigt</span></div>';
    h += '<div class="aufgabe" id="quiz"><h3><span class="nr">' + (++nr) + '</span> Quiz</h3><div data-quiz></div></div>';
    h += '<div class="aufgabe" id="sort"><h3><span class="nr">' + (++nr) + '</span> Zeitstrahl ordnen</h3><p>' + fmt(t.sortieren.anweisung || 'Bringe die Ereignisse in die richtige zeitliche Reihenfolge – das älteste nach oben.') + '</p><div data-sort></div></div>';
    (t.aufgaben || []).forEach(function(a, i){
      h += '<div class="aufgabe"><h3><span class="nr">' + (++nr) + '</span> ' + esc(UEB_NAME[a.typ] || 'Übung') + (a.titel ? ': ' + esc(a.titel) : '') + '</h3>' + (a.anweisung ? '<p>' + fmt(a.anweisung) + '</p>' : '') + '<div data-ueb="' + i + '"></div></div>';
    });
    h += '<div data-done></div>';
    h += '<div class="teil"><span class="caption red">B · Auf dein Blatt</span> <span class="muted">Ein eigenes Blatt oder ins Heft – zeige es deiner Lehrkraft</span></div>';
    h += '<p class="stufen"><span class="stufe s1">● Basis</span> <span class="stufe s2">●● Standard</span> <span class="stufe s3">●●● Profi</span> – wähle mindestens eine Aufgabe, gern mehr.</p>';
    h += '<div class="aufgabe blatt"><h3><span class="nr">' + (++nr) + '</span> Ins Heft <span class="stufe s1">●</span></h3><ol class="heft">' + t.heft.map(function(x){ return '<li>' + fmt(x) + '</li>'; }).join('') + '</ol></div>';
    (t.blatt || []).forEach(function(b, i){ h += blattKarte(b, ++nr, id + '-' + i); });
    h += '</section>';

    h += '<section id="nachweise" class="box"><span class="caption">Quellen und Weiterlesen</span><ul class="quellen">' + t.quellen.map(function(q){
      return '<li>' + (q.url ? '<a href="' + esc(q.url) + '" target="_blank" rel="noopener">' + esc(q.titel) + '</a>' : esc(q.titel)) + (q.info ? ' – ' + esc(q.info) : '') + '</li>';
    }).join('') + '</ul></section>';
    h += navThema(s, prev, next);
    app.innerHTML = h;

    tp(id).gelesen = true; saveP(); store.set('gbd-letztes', id);
    aktNext = nextLink(s, next);
    var qh = app.querySelector('[data-quelle]');
    if (qh) qh.addEventListener('click', function(){ var d = app.querySelector('[data-quelle-hilfe]'); d.hidden = !d.hidden; });
    baueQuiz(app.querySelector('[data-quiz]'), t.quiz, id);
    baueSort(app.querySelector('[data-sort]'), t.sortieren.items, id);
    (t.aufgaben || []).forEach(function(a, i){ baueUebung(app.querySelector('[data-ueb="' + i + '"]'), a, id, i); });
    app.querySelectorAll('[data-druck]').forEach(function(b){ b.addEventListener('click', function(){
      var karte = document.getElementById(b.dataset.druck);
      karte.classList.add('druck-aktiv'); document.body.classList.add('druck-einzeln');
      window.print();
      setTimeout(function(){ karte.classList.remove('druck-aktiv'); document.body.classList.remove('druck-einzeln'); }, 500);
    }); });
    zeigeDone(id);
  }

  /* ---------- Blatt-Aufgaben (analog) ---------- */
  var BLATT = {
    steckbrief: ['Steckbrief', '🪪'], plakat: ['Plakat', '🖼️'], textarbeit: ['Textarbeit', '📄'],
    recherche: ['Recherche', '🔎'], schreiben: ['Schreibaufgabe', '✍️'], zeichnen: ['Zeichnen', '✏️']
  };
  function blattKarte(b, nr, kid){
    var art = BLATT[b.typ] || ['Aufgabe', '📝'];
    var st = b.stufe || 2;
    var h = '<div class="aufgabe blatt" id="blatt-' + kid + '"><h3><span class="nr">' + nr + '</span> ' + art[1] + ' ' + esc(art[0]) + ': ' + esc(b.titel) +
      ' <span class="stufe s' + st + '">' + '●●●'.slice(0, st) + '</span></h3>';
    h += '<p>' + fmt(b.auftrag) + '</p>';
    if (b.text) h += '<div class="lesetext">' + [].concat(b.text).map(function(p){ return '<p>' + fmt(p) + '</p>'; }).join('') + (b.herkunft ? '<p class="muted" style="font-size:.8rem">' + fmt(b.herkunft) + '</p>' : '') + '</div>';
    if (b.schritte) h += '<ol class="schritte">' + b.schritte.map(function(x){ return '<li>' + fmt(x) + '</li>'; }).join('') + '</ol>';
    if (b.felder) h += '<div class="vorlage"><div class="vorlage-kopf">' + esc(b.vorlageTitel || art[0]) + '</div>' + b.felder.map(function(f){ return '<div class="feld"><b>' + esc(f) + ':</b><span></span></div>'; }).join('') + '</div>';
    if (b.kriterien) h += '<p><b>Darauf achten:</b></p><ul class="check">' + b.kriterien.map(function(x){ return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul>';
    if (b.fragen) h += '<p><b>Leitfragen:</b></p><ol>' + b.fragen.map(function(x){ return '<li>' + fmt(x) + '</li>'; }).join('') + '</ol>';
    if (b.links) h += '<p><b>Gute Seiten zum Recherchieren:</b></p><ul class="quellen">' + b.links.map(function(l){ return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.titel) + '</a>' + (l.info ? ' – ' + esc(l.info) : '') + '</li>'; }).join('') + '</ul>' +
      '<p class="muted" style="font-size:.85rem">Notiere zu jeder Information, woher du sie hast (Seite + Datum). Schreibe nicht ab, sondern mit eigenen Worten.</p>';
    h += '<button class="btn small ghost" type="button" data-druck="blatt-' + kid + '">Vorlage drucken</button></div>';
    return h;
  }

  /* ---------- Digitale Übungen ---------- */
  var UEB_NAME = {lueckentext: 'Lückentext', zuordnen: 'Zuordnen', richtigfalsch: 'Richtig oder falsch?', kategorien: 'Sortieren'};
  function geloest(id, i){ var p = tp(id); p.ueb = p.ueb || {}; p.ueb[i] = true; saveP(); zeigeDone(id); }
  function pruefButton(box, fn){
    var w = document.createElement('div'); w.className = 'pruefen';
    w.innerHTML = '<button type="button" class="btn small">Prüfen</button> <span role="status"></span>';
    box.appendChild(w); w.querySelector('button').addEventListener('click', function(){ var r = fn(); w.querySelector('span').textContent = r; });
  }
  function optionen(liste, gewaehlt){
    return '<option value="">– wählen –</option>' + liste.map(function(o){ return '<option' + (o === gewaehlt ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('');
  }
  function baueUebung(box, a, id, i){
    if (a.typ === 'lueckentext'){
      var luecken = [];
      var html = esc(a.text).replace(/\{(.+?)\}/g, function(_, w){ luecken.push(w); return '%%' + (luecken.length - 1) + '%%'; });
      var auswahl = shuffle(luecken.concat(a.extra || []).filter(function(x, k, arr){ return arr.indexOf(x) === k; }));
      html = html.replace(/%%(\d+)%%/g, function(_, k){ return '<select class="gap" data-k="' + k + '" aria-label="Lücke ' + (+k + 1) + '">' + optionen(auswahl) + '</select>'; });
      box.innerHTML = '<p class="lt">' + html + '</p>';
      pruefButton(box, function(){
        var ok = 0; box.querySelectorAll('.gap').forEach(function(sel){ var r = sel.value === luecken[+sel.dataset.k]; sel.classList.toggle('right', r); sel.classList.toggle('wrong', !r); if (r) ok++; });
        if (ok === luecken.length){ geloest(id, i); return '✔ Alles richtig!'; }
        return ok + ' von ' + luecken.length + ' richtig – korrigiere die roten Lücken.';
      });
    } else if (a.typ === 'zuordnen'){
      var rechts = shuffle(a.paare.map(function(x){ return x[1]; }));
      box.innerHTML = '<div class="zuo">' + a.paare.map(function(x, k){
        return '<div class="zuo-zeile"><span class="zuo-l">' + fmt(x[0]) + '</span><select data-k="' + k + '" aria-label="Zuordnung zu ' + esc(x[0]) + '">' + optionen(rechts) + '</select></div>';
      }).join('') + '</div>';
      pruefButton(box, function(){
        var ok = 0; box.querySelectorAll('select').forEach(function(sel){ var r = sel.value === a.paare[+sel.dataset.k][1]; sel.classList.toggle('right', r); sel.classList.toggle('wrong', !r); if (r) ok++; });
        if (ok === a.paare.length){ geloest(id, i); return '✔ Alles richtig zugeordnet!'; }
        return ok + ' von ' + a.paare.length + ' richtig.';
      });
    } else if (a.typ === 'richtigfalsch' || a.typ === 'kategorien'){
      var kat = a.typ === 'richtigfalsch' ? ['richtig', 'falsch'] : a.kategorien;
      var items = a.typ === 'richtigfalsch' ? a.aussagen.map(function(x){ return {t: x[0], k: x[1] ? 0 : 1, e: x[2]}; }) : shuffle(a.items.map(function(x){ return {t: x[0], k: x[1]}; }));
      var antw = {};
      box.innerHTML = '<div class="rf">' + items.map(function(x, k){
        return '<div class="rf-zeile" data-k="' + k + '"><span class="rf-t">' + fmt(x.t) + '</span><span class="rf-b">' +
          kat.map(function(c, ci){ return '<button type="button" class="opt" data-c="' + ci + '">' + esc(c) + '</button>'; }).join('') + '</span><div class="feedback" hidden></div></div>';
      }).join('') + '</div>';
      box.querySelectorAll('.rf-zeile').forEach(function(z){
        z.querySelectorAll('button').forEach(function(b){ b.addEventListener('click', function(){
          z.querySelectorAll('button').forEach(function(o){ o.classList.remove('sel', 'right', 'wrong'); });
          b.classList.add('sel'); antw[z.dataset.k] = +b.dataset.c; z.querySelector('.feedback').hidden = true;
        }); });
      });
      pruefButton(box, function(){
        var ok = 0;
        box.querySelectorAll('.rf-zeile').forEach(function(z){
          var k = z.dataset.k, x = items[k], g = antw[k], sel = z.querySelector('button.sel');
          if (g === undefined) return;
          var r = g === x.k; if (r) ok++;
          if (sel){ sel.classList.add(r ? 'right' : 'wrong'); }
          if (x.e){ var fb = z.querySelector('.feedback'); fb.hidden = false; fb.innerHTML = (r ? '✔ ' : '✘ ') + fmt(x.e); }
        });
        if (ok === items.length){ geloest(id, i); return '✔ Alles richtig!'; }
        return ok + ' von ' + items.length + ' richtig.';
      });
    }
  }
  function nextLink(s, next){
    if (!next) return '';
    if (next.epoche !== s.epoche){ var w = wendeNach(s.epoche); if (w) return '<a class="btn" href="#/wende/' + w.id + '">Zeitenwende: ' + esc(w.titel) + ' ›</a>'; }
    return '<a class="btn" href="#/thema/' + next.id + '">' + esc(next.titel) + ' ›</a>';
  }
  function navThema(s, prev, next){
    var zur = '';
    if (prev && prev.epoche !== s.epoche){ var w = wendeVor(s.epoche); if (w) zur = '<a class="btn ghost" href="#/wende/' + w.id + '">‹ Zeitenwende: ' + esc(w.titel) + '</a>'; }
    if (!zur) zur = prev ? '<a class="btn ghost" href="#/thema/' + prev.id + '">‹ ' + esc(prev.titel) + '</a>' : '<span></span>';
    return '<div class="pager">' + zur + nextLink(s, next) + '</div>';
  }
  var aktNext = '';
  function zeigeDone(id){
    var d = app.querySelector('[data-done]'); if (!d) return;
    if (istFertig(id) && !tp(id).datum){ tp(id).datum = new Date().toLocaleDateString('de-DE'); saveP(); }
    d.innerHTML = istFertig(id) ? '<div class="done-banner" role="status">✔ Thema erledigt – stark!</div><p>' + aktNext + '</p>' :
      '<p class="muted" style="font-size:.9rem">Fortschritt: Quiz ' + (P[id] && P[id].quiz && P[id].quiz.ok ? '✔' : '–') + ' · Zeitstrahl ' + (P[id] && P[id].sort ? '✔' : '–') + ' · Übungen ' + uebGeloest(id) + '/' + uebAnzahl(id) + '. Erledigt ist das Thema, wenn alles im Teil A gelöst ist.</p>';
  }

  function baueQuiz(box, fragen, id){
    var richtig = 0, beantwortet = 0;
    fragen.forEach(function(f, i){
      var q = el('<div class="q"><div class="q-frage">' + (i + 1) + '. ' + fmt(f.f) + '</div><div class="opts"></div><div class="feedback" role="status" hidden></div></div>').firstChild;
      var opts = q.querySelector('.opts');
      var reihen = shuffle(f.a.map(function(t, k){ return {t: t, k: k}; }));
      reihen.forEach(function(o){
        var b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.innerHTML = fmt(o.t);
        b.addEventListener('click', function(){
          var alle = opts.querySelectorAll('button');
          for (var n = 0; n < alle.length; n++) alle[n].disabled = true;
          beantwortet++;
          if (o.k === f.r){ b.classList.add('right'); richtig++; }
          else {
            b.classList.add('wrong');
            for (var m = 0; m < alle.length; m++) if (alle[m].dataset.k == f.r) alle[m].classList.add('right');
          }
          var fb = q.querySelector('.feedback'); fb.hidden = false; fb.innerHTML = (o.k === f.r ? '✔ Richtig! ' : '✘ Nicht ganz. ') + fmt(f.e || '');
          if (beantwortet === fragen.length) fertig();
        });
        b.dataset.k = o.k;
        opts.appendChild(b);
      });
      box.appendChild(q);
    });
    var res = document.createElement('div'); box.appendChild(res);
    function fertig(){
      var ok = richtig / fragen.length >= 0.75;
      var p = tp(id); p.quiz = {richtig: richtig, von: fragen.length, ok: ok || (p.quiz && p.quiz.ok)}; saveP();
      res.innerHTML = '<p class="score">' + richtig + ' von ' + fragen.length + ' richtig</p>' + (ok ? '<p>Super – Quiz bestanden.</p>' : '<p>Für „bestanden“ brauchst du mindestens drei Viertel. Lies den Text noch einmal und versuche es erneut.</p>') +
        '<button type="button" class="btn small ghost">Quiz neu starten</button>';
      res.querySelector('button').addEventListener('click', function(){ box.innerHTML = ''; baueQuiz(box, fragen, id); });
      zeigeDone(id);
    }
  }

  function baueSort(box, items, id){
    var liste = shuffle(items);
    // nicht schon richtig sortiert starten
    if (liste.every(function(x, i){ return i === 0 || liste[i - 1].j <= x.j; })) liste.reverse();
    function draw(checked){
      box.innerHTML = '<ol class="sortlist' + (checked ? ' checked' : '') + '">' + liste.map(function(x, i){
        return '<li data-i="' + i + '"><button class="mv" type="button" data-up="' + i + '" aria-label="nach oben">▲</button><button class="mv" type="button" data-down="' + i + '" aria-label="nach unten">▼</button><span class="t">' + fmt(x.t) + ' <span class="yr">(' + esc(x.jt) + ')</span></span></li>';
      }).join('') + '</ol><button type="button" class="btn small" data-check>Prüfen</button> <span data-msg role="status"></span>';
      box.querySelectorAll('[data-up]').forEach(function(b){ b.addEventListener('click', function(){ var i = +b.dataset.up; if (i > 0){ var t = liste[i]; liste[i] = liste[i - 1]; liste[i - 1] = t; draw(); } }); });
      box.querySelectorAll('[data-down]').forEach(function(b){ b.addEventListener('click', function(){ var i = +b.dataset.down; if (i < liste.length - 1){ var t = liste[i]; liste[i] = liste[i + 1]; liste[i + 1] = t; draw(); } }); });
      box.querySelector('[data-check]').addEventListener('click', pruefen);
    }
    function pruefen(){
      var soll = items.slice().sort(function(a, b){ return a.j - b.j; });
      var alles = true;
      draw(true);
      box.querySelectorAll('li').forEach(function(li, i){ var ok = liste[i].j === soll[i].j; li.classList.add(ok ? 'ok' : 'no'); if (!ok) alles = false; });
      box.querySelector('[data-msg]').textContent = alles ? '✔ Perfekt sortiert!' : '✘ Noch nicht ganz – die Jahreszahlen helfen dir. Verschiebe und prüfe erneut.';
      if (alles){ tp(id).sort = true; saveP(); zeigeDone(id); }
    }
    draw();
  }

  /* ---------- Lexikon ---------- */
  function renderGlossar(){
    setEp(null);
    var alle = [];
    REIHE.forEach(function(id){ var t = voll(id); if (t && t.glossar) t.glossar.forEach(function(g){ alle.push({b: g[0], e: g[1], id: id, titel: STUB[id].titel}); }); });
    alle.sort(function(a, b){ return a.b.localeCompare(b.b, 'de'); });
    app.innerHTML = '<section class="panel"><span class="caption">Lexikon</span><h1>Wichtige Begriffe</h1><p>Alle Fachbegriffe der ausgearbeiteten Kapitel von A bis Z.</p>' +
      '<dl class="glossar">' + alle.map(function(g){ return '<dt>' + esc(g.b) + '</dt><dd>' + fmt(g.e) + ' <a href="#/thema/' + g.id + '">(' + esc(g.titel) + ')</a></dd>'; }).join('') + '</dl></section>';
  }

  /* ---------- Bild- und Textnachweise ---------- */
  function renderNachweis(){
    setEp(null);
    var rows = Object.keys(GB.bilder).map(function(k){
      var b = GB.bilder[k], c = (GB.credits || {})[k];
      return '<tr><td>' + esc(b.titel.replace(/\*\*/g, '')) + '</td><td>' + (c ? esc(c.urheber) : '–') + '</td><td>' + (c ? esc(c.lizenz) : 'siehe Dateiseite') + '</td><td>' + ((c && !c.seite) ? esc(c.datei) : '<a href="' + esc(c ? c.seite : commonsSeite(b.datei)) + '" target="_blank" rel="noopener">' + esc(c ? c.datei : b.datei) + '</a>') + '</td></tr>';
    }).join('');
    app.innerHTML = '<section class="panel"><span class="caption">Nachweise</span><h1>Bild- und Textquellen</h1>' +
      '<p>Alle Fotos stammen von <b>Wikimedia Commons</b> und stehen unter freien Lizenzen oder sind gemeinfrei. Die Zeichnungen (Mira, Symbole, Europaflagge, Gestaltung) sind eigene Werke dieser Seite. ' +
      'Die Texte wurden für diese Lernseite selbst geschrieben; die verwendeten Quellen stehen am Ende jedes Themas.</p>' +
      '<div style="overflow-x:auto"><table><thead><tr><th>Bild</th><th>Urheber</th><th>Lizenz</th><th>Datei</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>';
  }

  /* ---------- Lehrerbereich ---------- */
  function renderLehrer(){
    setEp(null);
    var ok = false; try { ok = sessionStorage.getItem('gbd-lehrer') === '1'; } catch(e){}
    if (!ok){
      app.innerHTML = '<section class="panel gate"><span class="caption">Lehrerbereich</span><h1>Für Lehrkräfte</h1>' +
        '<p>Hier stehen Lösungen und Stundenhinweise. Bitte Code eingeben.</p><input type="password" id="lcode" autocomplete="off" aria-label="Code"><button class="btn" id="lgo" type="button">Öffnen</button><p class="muted" style="font-size:.8rem">Hinweis: Der Code hält nur neugierige Blicke ab. Er ist kein echter Schutz, weil die Seite öffentlich ist.</p></section>';
      function go(){ if (hash(document.getElementById('lcode').value.trim().toLowerCase()) === GB.lehrerHash){ try { sessionStorage.setItem('gbd-lehrer', '1'); } catch(e){} renderLehrer(); } else alert('Code falsch.'); }
      document.getElementById('lgo').addEventListener('click', go);
      document.getElementById('lcode').addEventListener('keydown', function(ev){ if (ev.key === 'Enter') go(); });
      return;
    }
    var h = '<section class="panel"><span class="caption">Lehrerbereich</span><h1>Lösungen & Stundenhinweise</h1>' +
      '<p>Jedes Thema ist für etwa <b>eine Unterrichtsstunde</b> (45 min) im Selbstlernmodus gedacht. Ein Thema gilt als „erledigt“, wenn das Quiz mit mindestens 75 % bestanden und der Zeitstrahl richtig sortiert ist. Der Fortschritt wird nur auf dem Gerät der Schülerin oder des Schülers gespeichert (keine Anmeldung, keine Datenübertragung).</p>' +
      '<button class="btn small ghost" type="button" onclick="window.print()">Drucken</button></section>';
    GB.epochen.forEach(function(e){
      var ids = themenVon(e).filter(voll); if (!ids.length) return;
      h += '<section class="panel"><h2>' + esc(e.titel) + '</h2>';
      ids.forEach(function(id){
        var t = voll(id);
        h += '<h3>' + esc(STUB[id].titel) + '</h3>' + (t.lehrer ? '<p><b>Stundenhinweis:</b> ' + fmt(t.lehrer) + '</p>' : '') +
          '<p><b>Quiz:</b></p><ol>' + t.quiz.map(function(q){ return '<li>' + fmt(q.f) + ' → <b>' + fmt(q.a[q.r]) + '</b></li>'; }).join('') + '</ol>' +
          '<p><b>Zeitstrahl:</b> ' + t.sortieren.items.slice().sort(function(a, b){ return a.j - b.j; }).map(function(x){ return esc(x.t) + ' (' + esc(x.jt) + ')'; }).join(' → ') + '</p>' +
          (t.quelle ? '<p><b>Quellenarbeit – Erwartungshorizont:</b> ' + fmt(t.quelle.hilfe) + '</p>' : '') +
          (t.heftLoesung ? '<p><b>Heftaufträge – Erwartungshorizont:</b> ' + fmt(t.heftLoesung) + '</p>' : '') +
          (t.aufgaben || []).map(function(a){
            var l = a.typ === 'lueckentext' ? (a.text.match(/\{(.+?)\}/g) || []).map(function(x){ return x.slice(1, -1); }).join(' · ')
              : a.typ === 'zuordnen' ? a.paare.map(function(x){ return x[0] + ' → ' + x[1]; }).join(' · ')
              : a.typ === 'richtigfalsch' ? a.aussagen.map(function(x, k){ return (k + 1) + ') ' + (x[1] ? 'r' : 'f'); }).join(' ')
              : a.items.map(function(x){ return x[0] + ' → ' + a.kategorien[x[1]]; }).join(' · ');
            return '<p><b>' + esc(UEB_NAME[a.typ]) + (a.titel ? ' (' + esc(a.titel) + ')' : '') + ':</b> ' + fmt(l) + '</p>';
          }).join('') +
          (t.blatt || []).filter(function(b){ return b.erwartung; }).map(function(b){ return '<p><b>' + esc((BLATT[b.typ] || ['Aufgabe'])[0]) + ' „' + esc(b.titel) + '“ – Erwartung:</b> ' + fmt(b.erwartung) + '</p>'; }).join('');
      });
      h += '</section>';
    });
    app.innerHTML = h;
  }

  function hash(str){ var x = 5381; for (var i = 0; i < str.length; i++){ x = ((x * 33) ^ str.charCodeAt(i)) >>> 0; } return x.toString(36); }

  /* ---------- So lernst du hier ---------- */
  function renderHilfe(){
    setEp(null);
    app.innerHTML = '<section class="panel"><span class="caption">Anleitung</span><h1>So lernst du hier</h1>' +
      '<ol class="heft">' +
      '<li><b>Überblick holen:</b> Auf der Startseite siehst du alle Epochen. Die gestreiften Felder dazwischen sind <b>Zeitenwenden</b>: Hier erfährst du, wie eine neue Zeit langsam beginnt.</li>' +
      '<li><b>Epoche öffnen:</b> Lies zuerst „Warum beginnt sie? Warum endet sie?“. Dann arbeitest du die Themen <b>von oben nach unten</b> durch.</li>' +
      '<li><b>Thema bearbeiten (ca. 45 Minuten):</b> Sprechblase lesen → Text lesen (bei Bedarf „Einfache Sprache“) → Fundstücke ansehen → Quellenarbeit erst selbst lösen, dann die Lösungshilfe vergleichen → Merksatz ins Heft.</li>' +
      '<li><b>Aufgaben:</b> Quiz (mind. 75 % richtig), Zeitstrahl ordnen, Heftauftrag. Dann ist das Thema <b>erledigt</b> ✔.</li>' +
      '<li><b>Fachbegriffe</b> findest du jederzeit im <a href="#/lexikon">Lexikon</a>.</li>' +
      '<li><b>Lernstand zeigen:</b> Unter <a href="#/lernstand">Mein Lernstand</a> trägst du deinen Namen ein und zeigst oder druckst die Übersicht für deine Lehrkraft.</li>' +
      '</ol><p class="muted">Dein Fortschritt wird nur auf diesem Gerät gespeichert. Nutze möglichst immer dasselbe Gerät und denselben Browser.</p>' +
      '<a class="btn" href="#/">Zum Zeitstrahl ›</a></section>';
  }

  /* ---------- Mein Lernstand ---------- */
  function renderLernstand(){
    setEp(null);
    var name = store.get('gbd-name', '');
    var h = '<section class="panel"><span class="caption">Mein Lernstand</span><h1>Das habe ich geschafft</h1>' +
      '<label>Mein Name: <input id="lsname" value="' + esc(name) + '" style="font:inherit;padding:.3rem .5rem;border:3px solid #1b1b1f;width:100%;max-width:320px"></label>' +
      '<p class="muted" style="font-size:.85rem">Stand: ' + new Date().toLocaleDateString('de-DE') + ' · Der Name bleibt nur auf diesem Gerät.</p>' +
      '<button class="btn small ghost" type="button" onclick="window.print()">Drucken / als PDF sichern</button></section>';
    var summe = 0;
    GB.epochen.forEach(function(e){
      var ids = themenVon(e).filter(function(id){ return P[id] && (P[id].quiz || P[id].sort || P[id].ueb); });
      if (!ids.length) return;
      h += '<section class="panel"><h2>' + esc(e.titel) + '</h2><div style="overflow-x:auto"><table><thead><tr><th>Thema</th><th>Quiz</th><th>Zeitstrahl</th><th>Übungen</th><th>Erledigt</th></tr></thead><tbody>' +
        ids.map(function(id){ var p = P[id]; if (istFertig(id)) summe++;
          return '<tr><td>' + esc(STUB[id].titel) + '</td><td>' + (p.quiz ? p.quiz.richtig + '/' + p.quiz.von : '–') + '</td><td>' + (p.sort ? '✔' : '–') + '</td><td>' + uebGeloest(id) + '/' + uebAnzahl(id) + '</td><td>' + (istFertig(id) ? '✔ ' + esc(p.datum || '') : '') + '</td></tr>'; }).join('') +
        '</tbody></table></div></section>';
    });
    if (!summe && h.indexOf('<table') < 0) h += talk('Hier erscheint deine Übersicht, sobald du die ersten Aufgaben gelöst hast. <a href="#/">Los geht\'s!</a>');
    app.innerHTML = h;
    document.getElementById('lsname').addEventListener('input', function(ev){ store.set('gbd-name', ev.target.value); });
  }

  function notFound(){ setEp(null); app.innerHTML = '<section class="panel"><h1>Nicht gefunden</h1><p><a href="#/">Zurück zum Zeitstrahl</a></p></section>'; }

  /* ---------- Router ---------- */
  function route(){
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/');
    var bedarf = Promise.resolve();
    if (parts[0] === 'epoche') bedarf = ladeEpoche(epoche(parts[1]));
    else if (parts[0] === 'thema' && STUB[parts[1]]) bedarf = ladeEpoche(epoche(STUB[parts[1]].epoche));
    else if (parts[0] === 'glossar' || parts[0] === 'lexikon' || parts[0] === 'lehrer' || parts[0] === 'lernstand' || !h) bedarf = ladeAlle();
    bedarf.then(function(){
      if (!h) renderMakro();
      else if (parts[0] === 'epoche') renderEpoche(parts[1]);
      else if (parts[0] === 'thema') renderThema(parts[1]);
      else if (parts[0] === 'wende') renderWende(parts[1]);
      else if (parts[0] === 'glossar' || parts[0] === 'lexikon') renderGlossar();
      else if (parts[0] === 'lehrer') renderLehrer();
      else if (parts[0] === 'bildnachweis') renderNachweis();
      else if (parts[0] === 'lernstand') renderLernstand();
      else if (parts[0] === 'hilfe') renderHilfe();
      else notFound();
      window.scrollTo(0, 0);
      app.focus({preventScroll: true});
    });
  }
  window.addEventListener('hashchange', route);

  var eb = document.getElementById('einfachBtn');
  function syncEinfach(){ eb.setAttribute('aria-pressed', einfach ? 'true' : 'false'); }
  eb.addEventListener('click', function(){ einfach = !einfach; store.set('gbd-einfach', einfach); syncEinfach(); route(); });
  syncEinfach();
  document.getElementById('resetBtn').addEventListener('click', function(){
    if (confirm('Deinen gesamten Lernfortschritt auf diesem Gerät löschen?')){ P = {}; saveP(); route(); }
  });
  route();
})();
