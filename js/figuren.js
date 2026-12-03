/* Eigene SVG-Zeichnungen: Begleitfigur „Mira“ und Epochen-Symbole */
window.FIG = (function(){
  var ink = '#1b1b1f';
  // Mira Zeitlos – Zeitreporterin mit Notizbuch (eigene Figur)
  function mira(stimmung){
    var mund = stimmung === 'staunt'
      ? '<ellipse cx="60" cy="70" rx="4" ry="5" fill="'+ink+'"/>'
      : stimmung === 'ernst'
        ? '<path d="M53 71 Q60 69 67 71" stroke="'+ink+'" stroke-width="3" fill="none" stroke-linecap="round"/>'
        : '<path d="M51 68 Q60 77 69 68" stroke="'+ink+'" stroke-width="3" fill="none" stroke-linecap="round"/>';
    return '<svg viewBox="0 0 120 150" role="img" aria-label="Mira, die Zeitreporterin" xmlns="http://www.w3.org/2000/svg">'+
      // Jacke
      '<path d="M18 150 Q20 104 60 100 Q100 104 102 150 Z" fill="#2e6e72" stroke="'+ink+'" stroke-width="4"/>'+
      '<path d="M60 100 L48 150 M60 100 L72 150" stroke="'+ink+'" stroke-width="3"/>'+
      // Halstuch
      '<path d="M44 96 Q60 108 76 96 L72 112 Q60 118 48 112 Z" fill="#c4432d" stroke="'+ink+'" stroke-width="3.5"/>'+
      // Hals
      '<rect x="52" y="82" width="16" height="16" fill="#d9a77e" stroke="'+ink+'" stroke-width="3.5"/>'+
      // Haare hinten
      '<path d="M28 58 Q26 18 60 16 Q96 18 92 60 L94 84 Q84 80 82 70 L38 70 Q36 82 26 84 Z" fill="#2b2220" stroke="'+ink+'" stroke-width="4"/>'+
      // Gesicht
      '<path d="M36 50 Q36 86 60 88 Q84 86 84 50 Q84 30 60 30 Q36 30 36 50 Z" fill="#e3b48c" stroke="'+ink+'" stroke-width="4"/>'+
      // Pony
      '<path d="M34 50 Q40 24 64 24 Q86 26 86 50 Q74 36 58 40 Q46 42 34 50 Z" fill="#2b2220" stroke="'+ink+'" stroke-width="3.5"/>'+
      // Brille
      '<circle cx="49" cy="56" r="8" fill="#fff" fill-opacity=".35" stroke="'+ink+'" stroke-width="3"/>'+
      '<circle cx="71" cy="56" r="8" fill="#fff" fill-opacity=".35" stroke="'+ink+'" stroke-width="3"/>'+
      '<path d="M57 56 L63 56" stroke="'+ink+'" stroke-width="3"/>'+
      '<circle cx="49" cy="57" r="2.6" fill="'+ink+'"/><circle cx="71" cy="57" r="2.6" fill="'+ink+'"/>'+
      // Nase, Schatten
      '<path d="M60 60 L57 66 L61 66" stroke="'+ink+'" stroke-width="2.5" fill="none" stroke-linejoin="round"/>'+
      '<path d="M78 66 Q76 80 64 85" stroke="'+ink+'" stroke-width="2" fill="none" opacity=".5"/>'+
      mund+
      // Stift hinterm Ohr
      '<path d="M84 40 L98 26" stroke="#e3a72f" stroke-width="5" stroke-linecap="round"/><path d="M84 40 L98 26" stroke="'+ink+'" stroke-width="1.5"/>'+
      // Notizbuch
      '<g transform="rotate(-12 30 128)"><rect x="12" y="112" width="34" height="28" fill="#e3a72f" stroke="'+ink+'" stroke-width="3.5"/>'+
      '<path d="M18 120 H40 M18 126 H40 M18 132 H34" stroke="'+ink+'" stroke-width="2"/></g>'+
      '</svg>';
  }

  var S = 'stroke="'+ink+'" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  var icons = {
    vorspann: '<circle cx="32" cy="32" r="10" fill="#fff" '+S+'/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M13 51l6-6M45 19l6-6" '+S+' fill="none"/>',
    ur: '<path d="M32 6 C44 14 50 30 46 48 C42 58 22 58 18 48 C14 30 20 14 32 6 Z" fill="#cdbb9a" '+S+'/><path d="M32 14 L28 30 L34 40 L30 52" fill="none" '+S+'/>',
    hochkulturen: '<path d="M6 54 L32 10 L58 54 Z" fill="#e8c77a" '+S+'/><path d="M19 32 H45 M12 43 H52" '+S+' fill="none"/>',
    antike: '<path d="M8 18 H56 L52 12 H12 Z" fill="#fff" '+S+'/><path d="M14 18 V50 M24 18 V50 M40 18 V50 M50 18 V50" '+S+'/><path d="M8 50 H56 V56 H8 Z" fill="#fff" '+S+'/>',
    mittelalter: '<path d="M12 56 V22 L18 22 V16 H24 V22 H30 V16 H36 V22 H42 V16 H48 V22 H52 V56 Z" fill="#b9b0a0" '+S+'/><path d="M26 56 V42 Q32 34 38 42 V56" fill="#1b1b1f" '+S+'/>',
    fruehneuzeit: '<path d="M8 40 Q32 56 56 40 L50 50 H14 Z" fill="#a0613a" '+S+'/><path d="M32 40 V8" '+S+'/><path d="M32 10 Q48 20 32 34 Z" fill="#fff" '+S+'/><path d="M32 12 Q18 22 32 34 Z" fill="#fff" '+S+'/>',
    revolutionen: '<circle cx="32" cy="32" r="16" fill="#bbb" '+S+'/><circle cx="32" cy="32" r="6" fill="#fff" '+S+'/><path d="M32 8v8M32 48v8M8 32h8M48 32h8M15 15l6 6M43 43l6 6M15 49l6-6M43 21l6-6" '+S+'/>',
    weimar: '<path d="M10 22 Q32 6 54 22 L50 30 H14 Z" fill="#6f7556" '+S+'/><path d="M14 30 Q14 52 32 56 Q50 52 50 30" fill="none" '+S+'/><path d="M20 40 H44" '+S+'/>',
    ns: '<path d="M6 20 L58 20 M6 44 L58 44" '+S+'/><path d="M14 14 L20 26 M26 14 L20 26 M38 38 L44 50 M50 38 L44 50 M30 14 L36 26 M42 14 L36 26" '+S+'/><path d="M22 38 L28 50 M34 38 L28 50" '+S+'/>',
    geteilt: '<path d="M6 56 V26 H58 V56" fill="#c9c3b6" '+S+'/><path d="M6 36 H58 M6 46 H58 M20 26 V56 M34 26 V56 M48 26 V56" '+S+'/><path d="M6 20 Q32 10 58 20" fill="none" '+S+' stroke-dasharray="3 6"/>',
    gegenwart: '<circle cx="32" cy="32" r="22" fill="#9cc3d6" '+S+'/><path d="M10 32 H54 M32 10 Q20 32 32 54 Q44 32 32 10" fill="none" '+S+'/><path d="M14 20 Q32 26 50 20 M14 44 Q32 38 50 44" fill="none" '+S+'/>'
  };
  function icon(id){
    return '<svg viewBox="0 0 64 64" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+(icons[id]||icons.vorspann)+'</svg>';
  }
  return {mira:mira, icon:icon};
})();
