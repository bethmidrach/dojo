'use strict';
(function () {
  /* ───────── Constantes ───────── */
  var KEY = 'dojoTraining.v1';
  var DISC = [
    { id: 'aikido', name: 'Aïkido', kj: '合気道', s: '合', c: '#8b9be0' },
    { id: 'jodo', name: 'Jodo', kj: '杖道', s: '杖', c: '#c9a35a' },
    { id: 'karate', name: 'Karaté', kj: '空手', s: '空', c: '#e0564a' },
    { id: 'muscu', name: 'Musculation', kj: '筋力', s: '筋', c: '#6fb58f' }
  ];
  var CHAL = [
    { id: 'pompes', name: 'Pompes', goal: 100 },
    { id: 'abdos', name: 'Abdos', goal: 60 },
    { id: 'biceps', name: 'Biceps (élastique)', short: 'Biceps', goal: 60 },
    { id: 'triceps', name: 'Triceps (élastique)', short: 'Triceps', goal: 60 },
    { id: 'epaules', name: 'Épaules (élastique)', short: 'Épaules', goal: 60, added: true }
  ];
  var GROUPS = [
    { id: 'biceps', name: 'Biceps', ex: ['Curl haltères', 'Curl barre', 'Curl marteau', 'Curl pupitre', 'Curl poulie'] },
    { id: 'triceps', name: 'Triceps', ex: ['Extension poulie', 'Barre au front', 'Dips', 'Extension nuque haltère', 'Kickback'] },
    { id: 'pec', name: 'Pectoraux', ex: ['Développé couché', 'Développé incliné', 'Développé haltères', 'Écarté haltères', 'Pompes lestées'] },
    { id: 'dos', name: 'Dos', ex: ['Tractions', 'Tirage vertical', 'Rowing barre', 'Rowing haltère', 'Soulevé de terre'] },
    { id: 'abdo', name: 'Abdominaux', ex: ['Crunch', 'Relevé de jambes', 'Crunch poulie', 'Roue abdominale', 'Russian twist'] },
    { id: 'epaules', name: 'Épaules', ex: ['Développé militaire', 'Développé haltères assis', 'Élévations latérales', 'Oiseau', 'Face pull'] }
  ];
  GROUPS.push({ id: 'jambes', name: 'Jambes', ex: ['Squat', 'Presse à cuisses', 'Fentes', 'Soulevé de terre roumain', 'Leg extension', 'Leg curl', 'Hip thrust', 'Mollets debout', 'Mollets assis'] });
  var DM_WEB = 'https://dvarmalchus.co.il/';
  var CH = 'https://he.chabad.org/dailystudy/';
  var GEMARA_RETURN = '2026-12-15';
  var STUDY = [
    { id: 'chassidut', he: 'חסידות', fr: 'Ḥassidout' },
    { id: 'otzrot', he: 'אוצרות חיים', ab: 'אוצרות', fr: 'Otsarot ḥayim', added: true },
    { id: 'chitas', he: 'חת״ת', fr: 'Ḥoumach · Tehilim · Tanya', dm: true, links: [['חומש', CH + 'torahreading.asp'], ['תהילים', CH + 'tehillim.asp'], ['תניא', CH + 'tanya.asp']] },
    { id: 'rambam', he: 'רמב״ם', fr: 'Rambam du jour', dm: true, links: [['3 פרקים', CH + 'rambam.asp?rambamChapters=3'], ['פרק אחד', CH + 'rambam.asp?rambamChapters=1']] },
    { id: 'hayomyom', he: 'היום יום', fr: 'Hayom Yom', dm: true, hy: true, links: [['chabad.org', CH + 'hayomyom.asp']] },
    { id: 'nach', he: 'נ״ך', fr: 'Nakh' },
    { id: 'shabbat', he: 'הלכה', fr: 'Halakha' },
    { id: 'gemara', he: 'גמרא', fr: 'Guemara' }
  ];
  var DISC_BASE = DISC.slice();
  var DISC_COLORS = ['#b58be0', '#5ec4c4', '#e08bb0', '#9bd45a', '#e0a05a', '#6aa0e0'];
  var ZM_CITIES = [
    { id: 'rishon', name: 'Rishon LeZion', lat: 31.964, lng: 34.804 },
    { id: 'lod', name: 'Lod', lat: 31.951, lng: 34.888 },
    { id: 'netanya', name: 'Netanya', lat: 32.321, lng: 34.853 },
    { id: 'jerusalem', name: 'Jérusalem', lat: 31.778, lng: 35.235 }
  ];
  var VIRTUES = [
    { kj: '義', ro: 'Gi', fr: 'Droiture', tx: 'Agir avec justice et rectitude, prendre la bonne décision sans hésiter, même quand elle coûte.' },
    { kj: '勇', ro: 'Yū', fr: 'Courage', tx: 'Le courage héroïque, mais réfléchi : faire ce qui est juste, sans témérité ni peur.' },
    { kj: '仁', ro: 'Jin', fr: 'Bienveillance', tx: 'La force s’accompagne de compassion : protéger, aider, user de son pouvoir pour le bien.' },
    { kj: '礼', ro: 'Rei', fr: 'Respect', tx: 'La politesse sincère envers tous, adversaires compris : le respect se montre par les actes.' },
    { kj: '誠', ro: 'Makoto', fr: 'Sincérité', tx: 'Une seule parole : dire vrai et tenir ce qu’on a dit. Penser, dire et faire ne font qu’un.' },
    { kj: '名誉', ro: 'Meiyo', fr: 'Honneur', tx: 'Vivre de façon digne, en juge de sa propre conduite ; on ne peut fuir ce que l’on est.' },
    { kj: '忠義', ro: 'Chūgi', fr: 'Loyauté', tx: 'Fidélité à ceux envers qui l’on est engagé et responsabilité de ses actes.' }
  ];
  /* 松濤館二十訓 – texte : ja.wikipedia.org/wiki/松濤館二十訓 (d’après « 空手道大観 », 1938) */
  var NIJUKUN = [
    ['空手道は礼に始まり礼に終る事を忘るな', 'N’oublie pas que le karaté-dō commence et finit par le salut.'],
    ['空手に先手なし', 'En karaté, il n’y a pas de première attaque.'],
    ['空手は義の補け', 'Le karaté est l’auxiliaire de la justice.'],
    ['先づ自己を知れ　而して他を知れ', 'Connais-toi d’abord toi-même, ensuite connais les autres.'],
    ['技術より心術', 'L’esprit importe plus que la technique.'],
    ['心は放たん事を要す', 'Il faut savoir libérer son esprit.'],
    ['禍は懈怠に生ず', 'Le malheur naît de la négligence.'],
    ['道場のみの空手と思ふな', 'Ne crois pas que le karaté ne se pratique qu’au dojo.'],
    ['空手の修業は一生である', 'La pratique du karaté dure toute une vie.'],
    ['凡ゆるものを空手化せよ　其処に妙味あり', 'Fais de toute chose du karaté : là est sa beauté profonde.'],
    ['空手は湯の如し　絶えず熱度を与えざれば元の水に還る', 'Le karaté est comme l’eau chaude : sans chaleur constante, elle redevient froide.'],
    ['勝つ考は持つな　負けぬ考は必要', 'N’aie pas l’idée de gagner ; l’idée de ne pas perdre est nécessaire.'],
    ['敵に因って転化せよ', 'Adapte-toi à ton adversaire.'],
    ['戦は虚実の操縦如何に在り', 'Le combat dépend de la maîtrise du vide et du plein.'],
    ['人の手足を剣と思へ', 'Considère les mains et les pieds de l’homme comme des sabres.'],
    ['男子門を出づれば百万の敵あり', 'Dès que l’homme franchit sa porte, un million d’ennemis l’attendent.'],
    ['構は初心者に　後は自然体', 'La garde est pour le débutant ; ensuite, la posture naturelle.'],
    ['形は正しく　実戦は別物', 'Le kata doit être juste ; le combat réel est autre chose.'],
    ['力の強弱　体の伸縮　技の緩急を忘るな', 'N’oublie pas : force et souplesse de l’énergie, extension et contraction du corps, lenteur et vitesse de la technique.'],
    ['常に思念工夫せよ', 'Réfléchis et cherche sans cesse à progresser.']
  ];
  var SUPPS = [{ id: 'zinc', name: 'Zinc' }, { id: 'ginseng', name: 'Ginseng' }, { id: 'creatine', name: 'Créatine' }];
  var DEFAULT_FOODS = [{ n: 'Œuf', g: 6 }, { n: 'Shaker whey', g: 24 }];
  var PROT_PRESETS = [
    { n: 'Shaker whey', g: 25 }, { n: '2 œufs', g: 12 }, { n: 'Poulet 150 g', g: 45 },
    { n: 'Thon (boîte)', g: 25 }, { n: 'Yaourt grec', g: 10 }, { n: 'Fromage blanc 200 g', g: 16 }
  ];
  var ACTS = [
    { id: 'marche', name: 'Marche', c: '#c9a35a' }, { id: 'course', name: 'Course', c: '#e0564a' },
    { id: 'velo', name: 'Vélo', c: '#5a9bd4' }, { id: 'rando', name: 'Randonnée', c: '#6fb58f' }
  ];
  var DAYS_SHORT = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
  var DAYS_LETTER = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  var DAYS_LONG = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  var MONTHS_LONG = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

  /* ───────── Utilitaires ───────── */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseISO(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
  function addDays(s, n) { var d = parseISO(s); d.setDate(d.getDate() + n); return iso(d); }
  function today() { return iso(new Date()); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function fmtNum(n, d) { return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: d == null ? 1 : d }); }
  function fmtDateShort(s) { var d = parseISO(s); return d.getDate() + ' ' + MONTHS[d.getMonth()]; }
  function fmtDateLong(s) { var d = parseISO(s); return DAYS_LONG[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS_LONG[d.getMonth()]; }
  function fmtDist(m) { return m >= 1000 ? fmtNum(m / 1000, 2) + ' km' : Math.round(m) + ' m'; }
  function fmtDur(sec) {
    sec = Math.max(0, Math.round(sec)); var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return h ? h + ' h ' + pad(m) : m + ':' + pad(s);
  }
  function fmtPace(m, sec) {
    if (m < 50 || !sec) return '—';
    var p = sec / (m / 1000); if (p > 5999) return '—';
    var mm = Math.floor(p / 60), ss = Math.round(p % 60); if (ss === 60) { mm++; ss = 0; }
    return mm + '′' + pad(ss) + '″/km';
  }
  function haversine(a, b) {
    var R = 6371000, toR = Math.PI / 180;
    var dLat = (b[0] - a[0]) * toR, dLng = (b[1] - a[1]) * toR;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a[0] * toR) * Math.cos(b[0] * toR) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(x)));
  }
  function pathDist(pts) { var d = 0; for (var i = 1; i < pts.length; i++) d += haversine(pts[i - 1], pts[i]); return d; }

  /* ───────── État ───────── */
  function defaults() {
    return { version: 2, settings: { weekStart: 0, water: 2000, protein: 120, chalSince: {}, discGoal: {}, zmCity: 'auto', zmPos: null, hyLang: 'he', customDisc: [], studySince: {}, studyItems: [], studyStart: '2026-12-12', challengeGoals: {} }, weeks: {}, days: {}, strength: [], weights: {}, routes: [], recording: null, foods: null, longTasks: [] };
  }
  function merge(base, o) {
    var s = base;
    ['weeks', 'days', 'weights'].forEach(function (k) { if (o[k] && typeof o[k] === 'object' && !Array.isArray(o[k])) s[k] = o[k]; });
    ['strength', 'routes'].forEach(function (k) { if (Array.isArray(o[k])) s[k] = o[k]; });
    s.longTasks = normalizeTasks(o.longTasks, true);
    if (o.settings && typeof o.settings === 'object') {
      if (typeof o.settings.studyStart === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.settings.studyStart)) s.settings.studyStart = o.settings.studyStart;
      if (Array.isArray(o.settings.studyItems)) s.settings.studyItems = normalizeStudy(o.settings.studyItems);
      if (o.settings.challengeGoals && typeof o.settings.challengeGoals === 'object') {
        CHAL.forEach(function (c) {
          var g = o.settings.challengeGoals[c.id];
          if (Array.isArray(g)) s.settings.challengeGoals[c.id] = g.filter(function (x) { return x && /^\d{4}-\d{2}-\d{2}$/.test(x.from) && Number.isSafeInteger(x.goal) && x.goal >= 1 && x.goal <= 10000; }).sort(function (a, b) { return a.from.localeCompare(b.from); });
        });
      }
      if (o.settings.weekStart === 0 || o.settings.weekStart === 1) s.settings.weekStart = o.settings.weekStart;
      if (+o.settings.water > 0) s.settings.water = +o.settings.water;
      if (+o.settings.protein > 0) s.settings.protein = +o.settings.protein;
      if (o.settings.chalSince && typeof o.settings.chalSince === 'object') s.settings.chalSince = o.settings.chalSince;
      if (o.settings.discGoal && typeof o.settings.discGoal === 'object' && !Array.isArray(o.settings.discGoal)) s.settings.discGoal = o.settings.discGoal;
      if (typeof o.settings.zmCity === 'string') s.settings.zmCity = o.settings.zmCity;
      if (o.settings.zmPos && isFinite(o.settings.zmPos.lat)) s.settings.zmPos = o.settings.zmPos;
      if (['he', 'fr', 'en'].indexOf(o.settings.hyLang) >= 0) s.settings.hyLang = o.settings.hyLang;
      if (Array.isArray(o.settings.customDisc)) s.settings.customDisc = o.settings.customDisc.filter(function (c) { return c && c.id && c.name; }).map(function (c) { return { id: String(c.id), name: String(c.name), kj: String(c.kj || '武'), s: String(c.s || c.name.charAt(0)), c: String(c.c || '#b58be0') }; });
      if (o.settings.studySince && typeof o.settings.studySince === 'object' && !Array.isArray(o.settings.studySince)) s.settings.studySince = o.settings.studySince;
    }
    if (Array.isArray(o.foods)) s.foods = o.foods.filter(function (f) { return f && f.n && +f.g > 0; });
    if (o.recording && Array.isArray(o.recording.points)) s.recording = o.recording;
    return migrate(s);
  }
  function normalizeTasks(rows, long) {
    var seen = new Set(), date = /^\d{4}-\d{2}-\d{2}$/;
    if (!Array.isArray(rows)) return [];
    return rows.reduce(function (out, r) {
      if (!r || typeof r.id !== 'string' || !/^[a-z0-9]+$/i.test(r.id) || seen.has(r.id) || typeof r.text !== 'string' || !r.text.trim()) return out;
      if (long && !date.test(r.start)) return out;
      seen.add(r.id);
      var task = { id: r.id, text: r.text.trim().slice(0, 200) };
      if (long) {
        task.start = r.start;
        task.doneOn = date.test(r.doneOn) && r.doneOn >= r.start && r.doneOn <= today() ? r.doneOn : null;
      } else task.done = r.done === true;
      out.push(task);
      return out;
    }, []);
  }
  /* Migration v1 → v2 : on garde tout, on ajoute aliments, nouveau défi, étude */
  function migrate(s) {
    if (!Array.isArray(s.foods)) s.foods = DEFAULT_FOODS.map(function (f) { return { id: uid(), n: f.n, g: f.g }; });
    s.foods.forEach(function (f) { if (!f.id) f.id = uid(); f.g = +f.g; });
    if (!s.settings.chalSince) s.settings.chalSince = {};
    if (!s.settings.discGoal || typeof s.settings.discGoal !== 'object') s.settings.discGoal = {};
    CHAL.forEach(function (c) { if (c.added && !s.settings.chalSince[c.id]) s.settings.chalSince[c.id] = today(); });
    if (!s.settings.studySince || typeof s.settings.studySince !== 'object') s.settings.studySince = {};
    STUDY.forEach(function (x) { if (x.added && !s.settings.studySince[x.id]) s.settings.studySince[x.id] = today(); });
    if (!s.settings.studySince.gemara) {
      var gemara = s.settings.studyItems.find(function (x) { return x.id === 'gemara'; });
      if (gemara && !gemara.show) { gemara.show = true; gemara.from = GEMARA_RETURN; }
      s.settings.studySince.gemara = GEMARA_RETURN;
    }
    if (!Array.isArray(s.settings.customDisc)) s.settings.customDisc = [];
    s.version = 2;
    return s;
  }
  function load() {
    var s = defaults();
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) { var o = JSON.parse(raw); if (o && typeof o === 'object') s = merge(s, o); else s = migrate(s); }
      else s = migrate(s);
    } catch (e) { /* stockage illisible : on repart à neuf */ s = migrate(defaults()); }
    return s;
  }
  var state = load();
  function syncDisc() {
    DISC.length = DISC_BASE.length;
    (state.settings.customDisc || []).forEach(function (c) { DISC.push(c); });
  }
  function isCustomDisc(id) { return DISC_BASE.every(function (x) { return x.id !== id; }); }
  syncDisc();
  var saveFail = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); saveFail = false; }
    catch (e) { if (!saveFail) toast('Stockage plein : exportez vos données'); saveFail = true; }
  }
  function day(d) {
    d = d || today();
    if (!state.days[d]) state.days[d] = {};
    var o = state.days[d];
    if (!o.ch) o.ch = {}; if (!o.supp) o.supp = {}; if (!o.study) o.study = {};
    if (typeof o.water !== 'number') o.water = 0;
    if (typeof o.protein !== 'number') o.protein = 0;
    return o;
  }
  function peekDay(d) { return Object.assign({ ch: {}, supp: {}, study: {}, water: 0, protein: 0 }, state.days[d]); }

  /* Semaine */
  function weekStartOf(s) {
    var d = parseISO(s), diff = (d.getDay() - state.settings.weekStart + 7) % 7;
    d.setDate(d.getDate() - diff); return iso(d);
  }
  function getWeek(ws, create) {
    var w = state.weeks[ws];
    if (!w && create) {
      w = {};
      var prev = state.weeks[addDays(ws, -7)];
      DISC.forEach(function (x) {
        var p = prev && prev[x.id];
        w[x.id] = { day: p && p.day ? addDays(p.day, 7) : null, done: false };
      });
      state.weeks[ws] = w;
    }
    if (w) DISC.forEach(function (x) { if (!w[x.id]) w[x.id] = { day: null, done: false }; });
    return w;
  }
  /* Séances : « done » = la 1re séance de la semaine (format d'origine) ; « extra » (optionnel) = séances en plus, [{day, at}] */
  function discGoal(id) {
    var raw = state.settings.discGoal ? state.settings.discGoal[id] : undefined, g = +raw;
    if (isCustomDisc(id)) return raw === undefined || !(g >= 0) ? 0 : Math.min(7, Math.round(g));
    return g >= 1 ? Math.min(7, Math.round(g)) : 1;
  }
  function discExtra(st) { return st && Array.isArray(st.extra) ? st.extra : []; }
  function discCount(st) { return st ? (st.done ? 1 : 0) + discExtra(st).length : 0; }
  function weekStats(ws) {
    var w = state.weeks[ws], s = { n: 0, goal: 0, capped: 0, met: 0 };
    DISC.forEach(function (x) { var c = discCount(w && w[x.id]), g = discGoal(x.id); s.n += c; s.goal += g; s.capped += Math.min(c, g); if (c >= g) s.met++; });
    return s;
  }
  function weekDone(ws) { return weekStats(ws).met; }
  function countLabel(c, g) { if (!g) return sessWord(c); return c + '/' + g + (c >= g ? ' ✓' : '') + (c > g ? ' · objectif +' + (c - g) : ''); }
  function sessWord(n) { return n + ' séance' + (n > 1 ? 's' : ''); }

  /* Défis */
  function chalVal(d, id) { var o = state.days[d]; return (o && o.ch && o.ch[id]) || 0; }
  function chalGoal(d, c) {
    var goals = state.settings.challengeGoals[c.id] || [];
    for (var i = goals.length - 1; i >= 0; i--) if (goals[i].from <= d) return goals[i].goal;
    return c.goal;
  }
  function chalComplete(d, c) { return chalVal(d, c.id) >= chalGoal(d, c); }
  function chalActive(d, c) { var s = state.settings.chalSince && state.settings.chalSince[c.id]; return !s || d >= s; }
  function chalFor(d) { return CHAL.filter(function (c) { return chalActive(d, c); }); }
  function allChalDone(d) { return chalFor(d).every(function (c) { return chalComplete(d, c); }); }
  /* Étude */
  function studyDone(d, id) { var o = state.days[d]; return !!(o && o.study && o.study[id]); }
  function studyBase(id) { return STUDY.find(function (x) { return x.id === id; }); }
  function normalizeStudy(rows) {
    var seen = Object.create(null);
    return rows.reduce(function (out, x) {
      if (!x || typeof x.id !== 'string' || seen[x.id]) return out;
      var isBase = !!studyBase(x.id);
      if (!isBase && !/^custom-[a-z0-9]+$/.test(x.id)) return out;
      var name = typeof x.name === 'string' ? x.name.trim().slice(0, 80) : '';
      if (!isBase && !name) return out;
      seen[x.id] = true;
      out.push({ id: x.id, name: name, show: x.show !== false, from: /^\d{4}-\d{2}-\d{2}$/.test(x.from) ? x.from : today() });
      return out;
    }, []);
  }
  function studyProgram() {
    var rows = state.settings.studyItems.slice();
    STUDY.forEach(function (x) {
      if (!rows.some(function (r) { return r.id === x.id; })) rows.push({ id: x.id, name: x.he, show: true, from: x.id === 'gemara' ? GEMARA_RETURN : state.settings.studyStart });
    });
    return rows;
  }
  function allStudyItems() {
    return studyProgram().map(function (x) {
      var b = studyBase(x.id);
      return Object.assign({}, b || { id: x.id, fr: 'Étude personnalisée' }, { he: x.name || (b && b.he), show: x.show, from: x.from });
    });
  }
  function studyActive(d, x) {
    var sn = state.settings.studySince[x.id];
    if (x.added && (!sn || d < sn) && !studyDone(d, x.id)) return false;
    if (x.id === 'gemara' && d < x.from) return studyDone(d, x.id) || d < state.settings.studyStart;
    if (!studyBase(x.id) && d < x.from) return false;
    return x.show || (d < today() && studyDone(d, x.id)) || (x.id === 'gemara' && d < state.settings.studyStart);
  }
  function studyList(d) { return allStudyItems().filter(function (x) { return studyActive(d, x); }); }
  function studyCount(d) { return studyList(d).filter(function (x) { return studyDone(d, x.id); }).length; }
  function allStudyDone(d) { var list = studyList(d); return !!list.length && list.every(function (x) { return studyDone(d, x.id); }); }
  function streak(test) {
    var d = today(), n = 0;
    if (!test(d)) d = addDays(d, -1);
    while (test(d) && n < 3650) { n++; d = addDays(d, -1); }
    return n;
  }
  function bestStreak(test) {
    var keys = Object.keys(state.days).sort(); if (!keys.length) return 0;
    var best = 0, cur = 0, prev = null;
    keys.forEach(function (k) {
      if (test(k)) { cur = (prev && addDays(prev, 1) === k) ? cur + 1 : 1; prev = k; best = Math.max(best, cur); }
      else { cur = 0; prev = null; }
    });
    return best;
  }

  /* Musculation */
  function groupName(id) { var g = GROUPS.filter(function (x) { return x.id === id; })[0]; return g ? g.name : id; }
  function normEx(s) { return String(s || '').trim().toLowerCase(); }
  function entriesFor(ex) {
    var k = normEx(ex);
    return state.strength.filter(function (e) { return normEx(e.exercise) === k; })
      .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : (a.ts || 0) - (b.ts || 0); });
  }
  function bestSet(e) {
    var b = null;
    (e.sets || []).forEach(function (s) { if (!b || (+s.kg > +b.kg) || (+s.kg === +b.kg && +s.reps > +b.reps)) b = s; });
    return b;
  }
  function setsText(sets) {
    return (sets || []).map(function (s) { return (+s.kg ? fmtNum(+s.kg) + ' kg' : 'PDC') + ' × ' + (+s.reps || 0); }).join(' · ');
  }
  function volume(e) { return (e.sets || []).reduce(function (a, s) { return a + (+s.kg || 0) * (+s.reps || 0); }, 0); }

  /* Poids */
  function weightList() {
    return Object.keys(state.weights).sort().map(function (k) { return { x: k, y: +state.weights[k] }; }).filter(function (p) { return p.y > 0; });
  }

  /* Date hébraïque (calendrier 'hebrew' d’Intl) */
  var HE_MONTHS = { Tishri: 'תשרי', Heshvan: 'חשון', Kislev: 'כסלו', Tevet: 'טבת', Shevat: 'שבט', 'Adar I': 'אדר א׳', 'Adar II': 'אדר ב׳', Adar: 'אדר', Nisan: 'ניסן', Iyar: 'אייר', Sivan: 'סיון', Tamuz: 'תמוז', Av: 'אב', Elul: 'אלול' };
  function gematria(n) {
    var ones = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט'], tens = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ'], hund = ['', 'ק', 'ר', 'ש', 'ת', 'תק', 'תר', 'תש', 'תת', 'תתק'];
    n = n % 1000; var s = hund[Math.floor(n / 100)], r = n % 100;
    if (r === 15) s += 'טו'; else if (r === 16) s += 'טז'; else s += tens[Math.floor(r / 10)] + ones[r % 10];
    return s.length === 1 ? s + '׳' : s.slice(0, -1) + '״' + s.slice(-1);
  }
  function hebDate(s) {
    try {
      var parts = new Intl.DateTimeFormat('en-u-ca-hebrew', { day: 'numeric', month: 'long', year: 'numeric' }).formatToParts(parseISO(s));
      var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
      var m = HE_MONTHS[o.month] || o.month;
      return gematria(+o.day) + ' ' + m + ' ' + gematria(+String(o.year).replace(/\D/g, ''));
    } catch (e) { return ''; }
  }

  /* Zmanim (algorithme solaire NOAA, hors ligne). Coutume Habad comme chabad.org :
     heures zmaniyot du lever au coucher du soleil ; fin du Chema = lever + 3 h zmaniyot ; ḥatsot = milieu du jour. */
  function sunTimes(dateISO, lat, lng, zen) {
    zen = zen || 90.833;
    var rad = Math.PI / 180, d = parseISO(dateISO);
    var y = d.getFullYear(), m = d.getMonth() + 1, dd = d.getDate();
    function jd(Y, M, D) { if (M <= 2) { Y--; M += 12; } var A = Math.floor(Y / 100), B = 2 - A + Math.floor(A / 4); return Math.floor(365.25 * (Y + 4716)) + Math.floor(30.6001 * (M + 1)) + D + B - 1524.5; }
    function calc(t) {
      var L0 = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360, M = 357.52911 + t * (35999.05029 - 0.0001537 * t);
      var e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
      var C = Math.sin(M * rad) * (1.914602 - t * (0.004817 + 0.000014 * t)) + Math.sin(2 * M * rad) * (0.019993 - 0.000101 * t) + Math.sin(3 * M * rad) * 0.000289;
      var om = 125.04 - 1934.136 * t, lam = L0 + C - 0.00569 - 0.00478 * Math.sin(om * rad);
      var eps0 = 23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60, eps = eps0 + 0.00256 * Math.cos(om * rad);
      var decl = Math.asin(Math.sin(eps * rad) * Math.sin(lam * rad)) / rad;
      var yv = Math.pow(Math.tan(eps * rad / 2), 2);
      var eqt = 4 / rad * (yv * Math.sin(2 * L0 * rad) - 2 * e * Math.sin(M * rad) + 4 * e * yv * Math.sin(M * rad) * Math.cos(2 * L0 * rad) - 0.5 * yv * yv * Math.sin(4 * L0 * rad) - 1.25 * e * e * Math.sin(2 * M * rad));
      return { decl: decl, eqt: eqt };
    }
    var J0 = jd(y, m, dd);
    function event(rise) {
      var utc = 720 - 4 * lng; // minutes UTC, 1re estimation
      for (var i = 0; i < 3; i++) {
        var t = (J0 + utc / 1440 - 2451545) / 36525, c = calc(t);
        var cosH = (Math.cos(zen * rad) - Math.sin(lat * rad) * Math.sin(c.decl * rad)) / (Math.cos(lat * rad) * Math.cos(c.decl * rad));
        if (cosH > 1 || cosH < -1) return null;
        var H = Math.acos(cosH) / rad * (rise ? 1 : -1);
        utc = 720 - 4 * (lng + H) - c.eqt;
      }
      return Date.UTC(y, m - 1, dd) + utc * 60000;
    }
    var sr = event(true), ss = event(false);
    if (sr == null || ss == null) return null;
    return { sunrise: sr, sunset: ss };
  }
  /* Calé sur les zmanim de chabad.org (Rishon LeZion, 9–11 nov. 2026 : ק״ש 8:41 / 8:42 / 8:42, חצות 11:24, שקיעה 16:46 / 16:45 / 16:44,
     heure zmanit 54:09 / 54:02 / 53:54) : heures zmaniyot sur un jour défini à 1,75° sous l’horizon (zénith 91,75°),
     coucher affiché à 91,1° ; minutes tronquées comme sur chabad.org. */
  function zmanim(dateISO, lat, lng) {
    var d = sunTimes(dateISO, lat, lng, 91.75), s = sunTimes(dateISO, lat, lng, 91.1);
    if (!d || !s) return null;
    var hz = (d.sunset - d.sunrise) / 12;
    return { shema: d.sunrise + 3 * hz, chatzot: d.sunrise + 6 * hz, sunset: s.sunset, hour: hz };
  }
  function fmtIL(ms) { return new Intl.DateTimeFormat('fr-FR', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Jerusalem' }).format(new Date(ms)); }
  function zmLoc() {
    var s = state.settings;
    if (s.zmCity === 'auto' && s.zmPos) return { name: 'Ma position', lat: s.zmPos.lat, lng: s.zmPos.lng };
    var c = ZM_CITIES.filter(function (x) { return x.id === s.zmCity; })[0] || ZM_CITIES[0];
    return c;
  }
  function refreshPos(prompt) {
    if (!navigator.geolocation) return;
    var go = function () {
      navigator.geolocation.getCurrentPosition(function (p) {
        state.settings.zmPos = { lat: Math.round(p.coords.latitude * 1000) / 1000, lng: Math.round(p.coords.longitude * 1000) / 1000, t: Date.now() };
        save(); if (current === 'aujourdhui') render();
      }, function () { if (prompt) toast('Position refusée : ville par défaut'); }, { enableHighAccuracy: false, timeout: 15000, maximumAge: 6 * 3600000 });
    };
    if (prompt) { go(); return; }
    try { navigator.permissions.query({ name: 'geolocation' }).then(function (r) { if (r.state === 'granted') go(); }).catch(function () {}); } catch (e) {}
  }

  /* Hayom Yom : textes de chabad.org pré-chargés par mois (hayomyom/AAAA-MM.js) */
  var HY_RANGE = ['2026-11-02', '2027-09-27'];
  var hyLoading = {};
  function hyEntry(d) {
    var w = window.HAYOMYOM || {};
    if (w[d]) return w[d];
    if (d < HY_RANGE[0] || d > HY_RANGE[1]) return false;
    var mk = d.slice(0, 7);
    if (hyLoading[mk] === 2) return false;
    if (!hyLoading[mk]) {
      hyLoading[mk] = 1;
      var sc = document.createElement('script'); sc.src = 'hayomyom/' + mk + '.js';
      sc.onload = function () { if (current === 'aujourdhui' || current === 'etude') render(); };
      sc.onerror = function () { hyLoading[mk] = 2; if (current === 'aujourdhui' || current === 'etude') render(); };
      document.head.appendChild(sc);
    }
    return null;
  }
  function chabadDateURL(base, d) { var x = parseISO(d); return base + '?tdate=' + (x.getMonth() + 1) + '/' + x.getDate() + '/' + x.getFullYear(); }

  /* ───────── Composants ───────── */
  function ring(pct, size, color, inner, stroke) {
    stroke = stroke || Math.max(6, Math.round(size / 11));
    var r = (size - stroke) / 2, C = 2 * Math.PI * r, p = clamp(pct || 0, 0, 1);
    return '<div class="ring' + (p >= 1 ? ' done' : '') + '" style="width:' + size + 'px;height:' + size + 'px">' +
      '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" aria-hidden="true">' +
      '<circle class="track" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '"/>' +
      '<circle class="val" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (p >= 1 ? 'var(--ok)' : color) + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + C.toFixed(2) + '" stroke-dashoffset="' + (C * (1 - p)).toFixed(2) + '"' + (p === 0 ? ' opacity="0"' : '') + '/>' +
      '</svg><div class="ring-in">' + (inner || '') + '</div></div>';
  }
  function bar(pct, cls) { return '<div class="bar ' + (cls || '') + '"><span style="width:' + (clamp(pct || 0, 0, 1) * 100).toFixed(1) + '%"></span></div>'; }

  function lineChart(pts, opt) {
    opt = opt || {};
    if (!pts.length) return '<p class="empty">' + (opt.empty || 'Pas encore de données.') + '</p>';
    var W = 340, H = 170, L = 38, R = 12, T = 12, B = 24;
    var ys = pts.map(function (p) { return p.y; });
    var mn = Math.min.apply(null, ys), mx = Math.max.apply(null, ys);
    var ms = opt.minSpan || 1;
    if (mx - mn < ms) { var mid = (mx + mn) / 2; mn = mid - ms / 2; mx = mid + ms / 2; }
    var padY = (mx - mn) * 0.12; mn -= padY; mx += padY;
    var t0 = parseISO(pts[0].x).getTime(), t1 = parseISO(pts[pts.length - 1].x).getTime();
    var span = Math.max(1, t1 - t0);
    function X(p) { return pts.length === 1 ? (L + (W - L - R) / 2) : L + (parseISO(p.x).getTime() - t0) / span * (W - L - R); }
    function Y(v) { return T + (1 - (v - mn) / (mx - mn)) * (H - T - B); }
    var g = '';
    for (var i = 0; i <= 3; i++) {
      var v = mn + (mx - mn) * i / 3, y = Y(v);
      g += '<line class="gridl" x1="' + L + '" x2="' + (W - R) + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '"/>' +
        '<text x="' + (L - 6) + '" y="' + (y + 3).toFixed(1) + '" text-anchor="end">' + fmtNum(v, opt.dec == null ? 1 : opt.dec) + '</text>';
    }
    var lbls = pts.length === 1 ? [pts[0]] : [pts[0], pts[pts.length - 1]];
    if (pts.length > 4) lbls.splice(1, 0, pts[Math.floor(pts.length / 2)]);
    lbls.forEach(function (p, i) {
      var anchor = lbls.length === 1 ? 'middle' : i === 0 ? 'start' : i === lbls.length - 1 ? 'end' : 'middle';
      g += '<text x="' + X(p).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="' + anchor + '">' + fmtDateShort(p.x) + '</text>';
    });
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p).toFixed(1) + ' ' + Y(p.y).toFixed(1); }).join(' ');
    var area = d + ' L' + X(pts[pts.length - 1]).toFixed(1) + ' ' + (H - B) + ' L' + X(pts[0]).toFixed(1) + ' ' + (H - B) + ' Z';
    var col = opt.color || '#d4463b', gid = 'g' + uid();
    var dots = pts.length <= 40 ? pts.map(function (p) { return '<circle cx="' + X(p).toFixed(1) + '" cy="' + Y(p.y).toFixed(1) + '" r="3" fill="' + col + '" stroke="#0d0c0b" stroke-width="1.5"/>'; }).join('') : '';
    var last = pts[pts.length - 1];
    return '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(opt.label || 'Graphique') + '">' +
      '<defs><linearGradient id="' + gid + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + col + '" stop-opacity=".35"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></linearGradient></defs>' +
      g + (pts.length > 1 ? '<path d="' + area + '" fill="url(#' + gid + ')"/><path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>' : '') +
      dots + '<circle cx="' + X(last).toFixed(1) + '" cy="' + Y(last.y).toFixed(1) + '" r="5" fill="' + col + '" stroke="#efe8db" stroke-width="1.5"/></svg>';
  }

  var toastT;
  function toast(msg) {
    var t = $('#toast'); if (!t) return; t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 1900);
  }
  function buzz() { try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {} }

  /* ───────── Vues ───────── */
  /* Jour affiché (modifiable) : par défaut aujourd’hui, sinon un jour précédent choisi */
  function vd() { var v = ui.viewDate; return v && v < today() ? v : today(); }
  function dayView(d) { return d === today() ? day(d) : peekDay(d); }
  function dayBar() {
    var t = vd(), isT = t === today();
    return '<div class="daybar' + (isT ? '' : ' past') + '"><button type="button" class="btn ghost sm" data-act="day" data-n="-1" aria-label="Jour précédent">‹</button>' +
      '<label class="db-mid"><span class="db-date">' + esc(isT ? 'Aujourd’hui' : fmtDateLong(t)) + '</span><input type="date" id="day-pick" value="' + t + '" max="' + today() + '" aria-label="Choisir un jour"></label>' +
      '<button type="button" class="btn ghost sm" data-act="day" data-n="1" aria-label="Jour suivant"' + (isT ? ' disabled' : '') + '>›</button>' +
      (isT ? '' : '<button type="button" class="btn sm gold" data-act="day-today">Aujourd’hui</button>') + '</div>' +
      (isT ? '' : '<p class="hint db-hint">Vous modifiez le ' + esc(fmtDateLong(t)) + '. Tout ce que vous ajoutez est enregistré à cette date.</p>');
  }
  var VIEWS = ['aujourdhui', 'semaine', 'muscu', 'sante', 'etude', 'voie', 'carte'];
  var current = 'aujourdhui';
  var ui = { foodQty: {}, foodEdit: null, hyOpen: false, weekOffset: 0, mGroup: 'biceps', mEx: '', mSets: [{ kg: '', reps: '' }], mDate: null, mNote: '', mEdit: null, chartEx: '', wRange: 90, viewDate: null, cmpMode: 'first', cmpGroup: 'all', histAll: false, cmpOpen: true, histOpen: true };

  /* Fond de la page d’accueil : une image japonaise par jour, chacune avec sa palette */
  var HOME_BG = [
    { id: 'pkarate', kj: '空手', name: 'Karaté · coup de poing', credit: 'Illustration IA originale' },
    { id: 'parmure', kj: '居合', name: 'Iaïdo · le sabre au jardin', credit: 'Illustration IA originale' },
    { id: 'psamurai', kj: '侍', name: 'Samouraï au coucher du soleil', credit: 'Illustration IA originale' },
    { id: 'pjodo', kj: '杖道', name: 'Jōdō · jo contre bokken', credit: 'Illustration IA originale' },
    { id: 'paikido', kj: '合気道', name: 'Aïkido · projection', credit: 'Illustration IA originale' },
    { id: 'torii', kj: '鳥居', name: 'Torii à l’aube' },
    { id: 'fuji', kj: '富士', name: 'Fuji et sakura' },
    { id: 'sumie', kj: '墨絵', name: 'Encre et pin' },
    { id: 'dojo', kj: '道場', name: 'Le dōjō au matin' },
    { id: 'bamboo', kj: '竹林', name: 'Forêt de bambous' },
    { id: 'temple', kj: '月夜', name: 'Nuit au temple' },
    { id: 'tatami', kj: '畳', name: 'Tatamis du dōjō' },
    { id: 'kamiza', kj: '神座', name: 'Le kamiza' },
    { id: 'bukiwaku', kj: '木剣', name: 'Bokken et jō' },
    { id: 'yuugure', kj: '夕暮', name: 'Dōjō au crépuscule' },
    { id: 'yuki', kj: '雪', name: 'Dōjō sous la neige' },
    { id: 'obi', kj: '帯', name: 'Ceintures du dōjō' },
    { id: 'momiji', kj: '紅葉', name: 'Érables d’automne' },
    { id: 'karesansui', kj: '枯山水', name: 'Jardin zen' },
    { id: 'shiro', kj: '城', name: 'Le château' },
    { id: 'sando', kj: '参道', name: 'Chemin du sanctuaire' },
    { id: 'karate-autumn', kj: '空手', name: 'Karaté · kata d’automne', credit: 'Illustration IA originale' },
    { id: 'jodo-mist', kj: '杖道', name: 'Jōdō · brume dans la cour', credit: 'Illustration IA originale' },
    { id: 'samurai-snow', kj: '侍', name: 'Samouraï · château sous la neige', credit: 'Illustration IA originale' },
    { id: 'jodo-bamboo', kj: '杖道', name: 'Jōdō · jō et bokken dans les bambous', credit: 'Illustration IA originale' }
  ];
  var BG_PREF = 'dojoTraining.homeBgPref'; // choix du fond (séparé des données)
  var BG_KEY = 'dojoTraining.homeBg'; // clé séparée : ne touche jamais aux données d’entraînement
  function homeBgIndex() {
    var t = today(), n = HOME_BG.length;
    try { var o = JSON.parse(localStorage.getItem(BG_KEY) || 'null'); if (o && o.d === t && o.i >= 0 && o.i < n) return o.i; } catch (e) {}
    try { var pf = localStorage.getItem(BG_PREF); if (pf && pf !== 'auto') for (var q = 0; q < n; q++) if (HOME_BG[q].id === pf) return q; } catch (e) {}
    var dn = Math.floor(Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 1, +t.slice(8, 10)) / 864e5);
    return ((dn % n) + n) % n;
  }
  function applyHomeBg(on) {
    var b = document.body;
    HOME_BG.forEach(function (x) { b.classList.remove('bg-' + x.id); });
    b.classList.toggle('home', !!on);
    if (on) b.classList.add('bg-' + HOME_BG[homeBgIndex()].id);
  }
  function homeBannerHTML() {
    var bg = HOME_BG[homeBgIndex()];
    return '<span class="hb-kj" lang="ja" aria-hidden="true">' + bg.kj + '</span><span class="hb-name">' + esc(bg.name) + (bg.credit ? '<small class="hb-credit">' + esc(bg.credit) + '</small>' : '') + '</span>' +
      '<button type="button" class="hb-next" data-act="bg-next" aria-label="Changer l’image de fond">↻ Changer</button>';
  }
  function show(v) {
    if (VIEWS.indexOf(v) < 0) v = 'aujourdhui';
    current = v;
    VIEWS.forEach(function (x) { $('#view-' + x).hidden = x !== v; });
    applyHomeBg(v === 'aujourdhui');
    restShow(v === 'muscu');
    $$('.tabs a').forEach(function (a) { if (a.dataset.view === v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    render();
    if (v === 'carte') initMap();
  }
  function render() {
    var hd = hebDate(today());
    $('#date-label').innerHTML = esc(fmtDateLong(today())) + (hd ? ' · <span lang="he" dir="rtl" class="hdate">' + esc(hd) + '</span>' : '');
    if (current === 'aujourdhui') renderToday();
    else if (current === 'semaine') renderWeek();
    else if (current === 'muscu') renderMuscu();
    else if (current === 'sante') { renderDefis(); renderSante(); }
    else if (current === 'etude') renderEtude();
    else if (current === 'voie') renderVoie();
    else if (current === 'carte') renderCarte();
  }

  function dayScore(d) {
    var o = peekDay(d), s = state.settings, parts = [];
    chalFor(d).forEach(function (c) { parts.push(clamp(((o.ch || {})[c.id] || 0) / chalGoal(d, c), 0, 1)); });
    studyList(d).forEach(function (x) { parts.push((o.study || {})[x.id] ? 1 : 0); });
    parts.push(clamp((o.water || 0) / s.water, 0, 1));
    parts.push(clamp((o.protein || 0) / s.protein, 0, 1));
    SUPPS.forEach(function (x) { parts.push((o.supp || {})[x.id] ? 1 : 0); });
    var w = state.weeks[weekStartOf(d)];
    if (w) DISC.forEach(function (x) { if (w[x.id] && w[x.id].day === d) parts.push(w[x.id].done ? 1 : 0); discExtra(w[x.id]).forEach(function (e) { if (e && e.day === d) parts.push(1); }); });
    return parts.reduce(function (a, b) { return a + b; }, 0) / parts.length;
  }

  function sealBtn(x, st, ws) {
    return '<button type="button" class="seal" data-act="sess-done" data-ws="' + ws + '" data-id="' + x.id + '" aria-pressed="' + (!!st.done) + '" aria-label="Marquer ' + x.name + ' comme réalisée">' + (st.done ? '済' : '') + '</button>';
  }
  function plusBtn(x, ws) {
    return '<button type="button" class="sess-plus" data-act="sess-plus" data-ws="' + ws + '" data-id="' + x.id + '" aria-label="Ajouter une séance de ' + x.name + '">+1</button>';
  }
  function sessionRow(x, w, ws) {
    var st = w[x.id], c = discCount(st), g = discGoal(x.id);
    var more = c > g ? ' · objectif +' + (c - g) : c === g ? ' ✓' : '';
    var sub = st.done ? 'Réalisée · ' + (g ? c + '/' + g : sessWord(c)) + ' cette semaine' + (g ? more : '') : c ? (g ? c + '/' + g : sessWord(c)) + ' cette semaine · touchez le sceau' : 'Prévue aujourd’hui · touchez le sceau';
    return '<li class="sess" style="--c:' + x.c + '"><span class="k">' + x.kj + '</span><span class="info"><b>' + x.name + '</b><small>' + sub + '</small></span>' + (st.done ? plusBtn(x, ws) : '') + sealBtn(x, st, ws) + '</li>';
  }

  function zmanimStrip(t) {
    var L = zmLoc(), z = zmanim(t, L.lat, L.lng);
    if (!z) return '';
    return '<div class="zmanim" dir="rtl" lang="he" aria-label="Zmanim du jour">' +
      '<span><small>סוף זמן ק״ש</small> <b dir="ltr">' + fmtIL(z.shema) + '</b></span>' +
      '<span><small>חצות</small> <b dir="ltr">' + fmtIL(z.chatzot) + '</b></span>' +
      '<span><small>שקיעה</small> <b dir="ltr">' + fmtIL(z.sunset) + '</b></span>' +
      '<button type="button" class="zm-loc" lang="fr" dir="ltr" data-act="open-settings" title="Changer de lieu">' + esc(L.name) + '</button></div>';
  }
  function preceptIndex(t) { var n = Math.round(parseISO(t).getTime() / 86400000); return ((n % 20) + 20) % 20; }
  function hayomYomCard(t, cls) {
    var e = hyEntry(t), lang = ['he', 'fr', 'en'].indexOf(state.settings.hyLang) >= 0 ? state.settings.hyLang : 'he', hd = hebDate(t);
    var link = chabadDateURL('https://' + ({ he: 'he', fr: 'fr', en: 'www' })[lang] + '.chabad.org/dailystudy/hayomyom.asp', t);
    var h = '<div class="card hy ' + (cls || '') + '"><div class="card-head"><h3><span class="kj">日</span> <span lang="he" dir="rtl">היום יום</span></h3>' +
      '<div class="seg" role="group" aria-label="Langue du texte"><button type="button" class="chip" data-act="hy-lang" data-l="he" aria-pressed="' + (lang === 'he') + '" lang="he">עב</button><button type="button" class="chip" data-act="hy-lang" data-l="fr" aria-pressed="' + (lang === 'fr') + '">FR</button><button type="button" class="chip" data-act="hy-lang" data-l="en" aria-pressed="' + (lang === 'en') + '">EN</button></div></div>';
    if (e) {
      var p = e[lang] && e[lang].text && e[lang].text.length ? e[lang] : (e.en || e.he), isHe = p === e.he, pl = isHe ? 'he' : p === e.fr ? 'fr' : 'en';
      h += '<div class="hy-body" ' + (isHe ? 'dir="rtl" lang="he"' : 'dir="ltr" lang="' + pl + '"') + '>' +
        '<p class="hy-date"><b' + (isHe ? '' : ' lang="he" dir="rtl"') + '>' + esc(hd) + '</b>' + (p.date && p.date[2] ? ' <span class="muted">' + esc(p.date[2]) + '</span>' : '') + '</p>' +
        (p.info && p.info.length ? '<div class="hy-info">' + p.info.map(function (x) { return '<div>' + esc(x) + '</div>'; }).join('') + '</div>' : '') +
        p.text.map(function (x) { return '<p>' + esc(x).replace(/\n/g, '<br>') + '</p>'; }).join('') + '</div>';
    } else if (e === null) {
      h += '<p class="empty">Chargement du texte du jour…</p>';
    } else {
      h += '<p class="empty">Le texte de ce jour n’est pas enregistré dans l’app.</p>';
    }
    h += '<div class="row wrap" style="margin-top:10px"><a class="btn sm" href="' + link + '" target="_blank" rel="noopener">Lire sur chabad.org ↗</a></div>' +
      '<p class="hint">Source : chabad.org (Kehot). Texte enregistré dans l’app jusqu’au ' + fmtDateLong(HY_RANGE[1]) + ' ' + parseISO(HY_RANGE[1]).getFullYear() + '.</p></div>';
    return h;
  }

  function renderEtude() {
    var t = vd(), o = dayView(t), n = studyCount(t), sl = studyList(t), cs = streak(allStudyDone), best = bestStreak(allStudyDone);
    var h = dayBar() + '<div class="grid two"><div class="card span2 streak-card"><span class="flame">学</span><div><b>' + n + '/' + sl.length + (t === today() ? ' aujourd’hui' : ' ce jour') + ' · série <span style="white-space:nowrap">' + cs + ' j</span></b>' +
      '<div class="muted small"><span lang="he" dir="rtl">' + esc(hebDate(t)) + '</span> · record ' + best + ' j (tout le programme)</div></div></div>';
    h += '<div class="card span2"><div class="card-toolbar"><h3>Programme d’étude</h3><button type="button" class="btn sm ghost" data-act="study-edit">Modifier le programme</button></div>' +
      (sl.length ? '' : '<p class="empty">Aucune étude affichée. Modifiez le programme pour en ajouter.</p>') + '<ul class="study" dir="rtl">' + sl.map(function (x) {
      var on = !!o.study[x.id], sk = streak(function (d) { return studyDone(d, x.id); });
      var dots = ''; for (var i = 6; i >= 0; i--) { var d = addDays(t, -i); dots += '<i class="' + (studyDone(d, x.id) ? 'on' : '') + '" title="' + fmtDateShort(d) + '"></i>'; }
      var links = '';
      if (x.dm) links += dmLinkHTML();
      (x.links || []).forEach(function (l) {
        var href = x.hy ? chabadDateURL(l[1], t) : l[1];
        links += '<a class="btn sm" href="' + href + '" target="_blank" rel="noopener" lang="he">' + esc(l[0]) + ' ↗</a>';
      });
      if (x.hy) links += '<a class="btn sm ghost" href="#hy-etude" data-act="hy-jump">Lire ici ↓</a>';
      return '<li class="st' + (on ? ' on' : '') + '"><button type="button" class="st-check" data-act="study" data-id="' + x.id + '" aria-pressed="' + on + '" aria-label="' + esc(x.fr) + ' : fait">' + (on ? '✓' : '') + '</button>' +
        '<div class="st-main"><b class="study-he" dir="auto">' + esc(x.he) + '</b><small dir="ltr">' + esc(x.fr) + ' · série ' + sk + ' j <span class="dots7" aria-label="7 derniers jours">' + dots + '</span></small>' +
        (links ? '<div class="st-links" dir="ltr">' + links + '</div>' : '') + '</div></li>';
    }).join('') + '</ul>' +
      '<p class="hint"><bdi lang="he">דבר מלכות</bdi> : <a class="lnk" href="' + DM_WEB + '" target="_blank" rel="noopener">Version web ↗</a></p></div>';
    h += '<div id="hy-etude" class="span2">' + hayomYomCard(t) + '</div>';
    h += '<div class="card span2"><h3><span class="kj">七日</span> 7 derniers jours</h3>' + studyTable() + '</div>';
    h += '</div><p class="hint">Les cases repartent à zéro chaque jour à minuit ; l’historique est conservé.</p>';
    $('#etude-root').innerHTML = h;
  }
  function studyTable() {
    var t = vd(), rows = '', items = allStudyItems().filter(function (x) {
      return Array.from({ length: 7 }).some(function (_, i) { return studyActive(addDays(t, -i), x); });
    });
    for (var i = 0; i < 7; i++) {
      var d = addDays(t, -i), n = studyCount(d), nl = studyList(d).length;
      rows += '<tr><th scope="row">' + (d === today() ? 'Auj.' : DAYS_SHORT[parseISO(d).getDay()] + ' ' + parseISO(d).getDate()) + '</th>' +
        items.map(function (x) { return '<td class="' + (studyDone(d, x.id) ? 'ok' : '') + '">' + (!studyActive(d, x) ? '–' : studyDone(d, x.id) ? '✓' : '·') + '</td>'; }).join('') +
        '<td class="' + (n === nl ? 'ok' : '') + '">' + n + '/' + nl + '</td></tr>';
    }
    return '<div class="tbl-wrap"><table class="tbl study-tbl"><thead><tr><th scope="col">Jour</th>' + items.map(function (x) { return '<th class="study-he" scope="col" dir="auto">' + esc(x.he) + '</th>'; }).join('') + '<th scope="col">Total</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function renderVoie() {
    var t = today(), pi = preceptIndex(t);
    var h = '<div class="card voie-intro"><p class="jp big" lang="ja">武士道</p><p>Les sept vertus du <b>Bushidō</b>, telles que les a fait connaître Inazō Nitobe (<i>Bushido, l’âme du Japon</i>, 1899).</p></div>';
    h += '<div class="virtues">' + VIRTUES.map(function (v) {
      return '<div class="card virtue"><span class="vk' + (v.kj.length > 1 ? ' two' : '') + '" lang="ja">' + v.kj + '</span><div><p class="vn"><b>' + v.fr + '</b> <span class="muted">' + v.ro + '</span></p><p class="vt">' + v.tx + '</p></div></div>';
    }).join('') + '</div>';
    h += '<h2 class="section-title"><span class="kj">訓</span> Les 20 préceptes de Funakoshi</h2>' +
      '<div class="card"><p class="muted small" style="margin-top:0"><span lang="ja" class="brush">松濤館二十訓</span> (Shōtōkan nijū kun) de Gichin Funakoshi, publiés en 1938. Texte japonais : Wikipédia (ja), « <span lang="ja" class="brush">松濤館二十訓</span> » ; traduction française de l’app.</p><ol class="nijukun">' +
      NIJUKUN.map(function (p, i) {
        return '<li' + (i === pi ? ' class="today"' : '') + '><span class="num">' + (i + 1) + '</span><div><p class="jp" lang="ja">' + esc(p[0]) + '</p><p class="fr">' + esc(p[1]) + '</p>' + (i === pi ? '<small class="tag">Précepte du jour</small>' : '') + '</div></li>';
      }).join('') + '</ol></div>';
    $('#voie-root').innerHTML = h;
  }

  function dmLinkHTML() {
    return '<a class="btn sm gold" href="' + DM_WEB + '" target="_blank" rel="noopener" lang="he">דבר מלכות ↗</a>';
  }
  function foodsHTML() {
    var ed = ui.foodEdit ? state.foods.filter(function (f) { return f.id === ui.foodEdit; })[0] : null;
    var h = '<div class="foods"><h4>Mes aliments <small class="muted">· protéines par unité</small></h4>';
    if (!state.foods.length) h += '<p class="empty">Aucun aliment enregistré.</p>';
    h += '<ul class="food-list">' + state.foods.map(function (f) {
      var q = ui.foodQty[f.id] || 1;
      return '<li class="food"><div class="fd-info"><b>' + esc(f.n) + '</b><small>' + fmtNum(f.g) + ' g / unité</small></div>' +
        '<div class="stepper" role="group" aria-label="Unités de ' + esc(f.n) + '"><button type="button" data-act="food-qty" data-id="' + f.id + '" data-n="-1" aria-label="Une unité de moins">−</button><span aria-live="polite">' + q + '</span><button type="button" data-act="food-qty" data-id="' + f.id + '" data-n="1" aria-label="Une unité de plus">+</button></div>' +
        '<button type="button" class="btn sm gold fd-add" data-act="food-add" data-id="' + f.id + '">+' + fmtNum(q * f.g) + ' g</button>' +
        '<div class="fd-tools"><button type="button" class="icon-sm" data-act="food-edit" data-id="' + f.id + '" aria-label="Modifier ' + esc(f.n) + '">✎</button><button type="button" class="icon-sm" data-act="food-del" data-id="' + f.id + '" aria-label="Supprimer ' + esc(f.n) + '">✕</button></div></li>';
    }).join('') + '</ul>';
    h += '<div class="food-form"><input class="inp" id="fd-name" type="text" maxlength="40" placeholder="Aliment" aria-label="Nom de l’aliment" value="' + (ed ? esc(ed.n) : '') + '">' +
      '<input class="inp" id="fd-g" type="number" inputmode="decimal" min="0.1" max="200" step="0.1" placeholder="g/unité" aria-label="Grammes de protéines par unité" value="' + (ed ? ed.g : '') + '">' +
      '<button type="button" class="btn gold" data-act="food-save">' + (ed ? 'Modifier' : 'Enregistrer') + '</button>' +
      (ed ? '<button type="button" class="btn ghost sm" data-act="food-cancel">Annuler</button>' : '') + '</div></div>';
    return h;
  }

  var taskDrafts = { daily: {}, long: '' };
  function todoRows(date, long) {
    if (!long) return normalizeTasks(peekDay(date).todos, false);
    return state.longTasks.filter(function (r) { return r.start <= date && (!r.doneOn || r.doneOn >= date); });
  }
  function todoCard(date, long) {
    var kind = long ? 'long' : 'daily', title = long ? 'Tâches à long terme' : 'Tâches du jour';
    var rows = todoRows(date, long), editable = !long || date === today();
    var hint = long ? 'Les tâches non cochées réapparaissent chaque jour.' : 'Cette liste est propre à la date affichée.';
    var out = '<section class="card span3 todo-card" id="todo-' + kind + '" aria-labelledby="todo-title-' + kind + '"><h3 id="todo-title-' + kind + '"><span class="kj" aria-hidden="true">' + (long ? '積' : '記') + '</span> ' + title + '</h3><p class="todo-hint">' + hint + '</p>';
    if (rows.length) {
      out += '<ul class="todo-list">' + rows.map(function (r) {
        var done = long ? r.doneOn === date : r.done, text = esc(r.text);
        return '<li class="todo-row' + (done ? ' is-done' : '') + '"><label><input type="checkbox" data-todo-kind="' + kind + '" data-todo-id="' + r.id + '"' + (done ? ' checked' : '') + (editable ? '' : ' disabled') + '><span dir="auto">' + text + '</span></label>' +
          (editable ? '<button type="button" class="x-btn" data-todo-delete="' + r.id + '" data-todo-kind="' + kind + '" aria-label="Supprimer : ' + text + '">×</button>' : '') + '</li>';
      }).join('') + '</ul>';
    } else out += '<p class="todo-empty">Aucune tâche pour cette date.</p>';
    if (editable) out += '<form class="todo-form" data-todo-form="' + kind + '"><input class="inp" type="text" dir="auto" name="task" maxlength="200" required placeholder="Écrire une tâche…" aria-label="Nouvelle tâche : ' + title + '" value="' + esc(long ? taskDrafts.long : taskDrafts.daily[date]) + '"><button class="btn gold" type="submit">Ajouter</button></form>';
    else out += '<p class="todo-empty">Liste à modifier dans Aujourd’hui.</p>';
    return out + '</section>';
  }
  function updateTodoCard(date, kind, focus) {
    var card = $('#todo-' + kind);
    if (!card) return;
    var y = window.scrollY;
    card.outerHTML = todoCard(date, kind === 'long');
    if (focus) {
      var el = $(focus, $('#todo-' + kind)) || $('input[name="task"]', $('#todo-' + kind));
      if (el) el.focus({ preventScroll: true });
    }
    window.scrollTo(0, y);
  }
  var todayRoot = $('#today-root');
  todayRoot.addEventListener('input', function (e) {
    var form = e.target.closest('[data-todo-form]'); if (!form) return;
    if (form.dataset.todoForm === 'long') taskDrafts.long = e.target.value;
    else taskDrafts.daily[vd()] = e.target.value;
  });
  todayRoot.addEventListener('submit', function (e) {
    var kind = e.target.dataset.todoForm; if (!kind) return;
    e.preventDefault();
    var date = vd(), long = kind === 'long', field = e.target.elements.task;
    if (long && date !== today()) return;
    var text = field.value.trim().slice(0, 200);
    if (!text) { field.focus(); return; }
    var task = { id: uid(), text: text };
    if (long) { task.start = date; task.doneOn = null; state.longTasks.push(task); taskDrafts.long = ''; }
    else { task.done = false; day(date).todos = todoRows(date, false).concat(task); delete taskDrafts.daily[date]; }
    save(); updateTodoCard(date, kind, 'input[name="task"]');
  });
  todayRoot.addEventListener('change', function (e) {
    var input = e.target, id = input.dataset.todoId; if (!id) return;
    var date = vd(), kind = input.dataset.todoKind, long = kind === 'long';
    if (long && date !== today()) return;
    var rows = todoRows(date, long), row = rows.find(function (r) { return r.id === id; }); if (!row) return;
    if (long) row.doneOn = input.checked ? date : null;
    else { row.done = input.checked; day(date).todos = rows; }
    input.closest('li').classList.toggle('is-done', input.checked);
    save();
  });
  todayRoot.addEventListener('click', function (e) {
    var button = e.target.closest('[data-todo-delete]'); if (!button) return;
    var date = vd(), kind = button.dataset.todoKind, long = kind === 'long', id = button.dataset.todoDelete;
    if (long && date !== today()) return;
    if (!confirm('Supprimer cette tâche ?')) return;
    var rows = (long ? state.longTasks : todoRows(date, false)).filter(function (r) { return r.id !== id; });
    if (long) state.longTasks = rows;
    else day(date).todos = rows;
    save(); updateTodoCard(date, kind, 'input[name="task"]');
  });

  function renderToday() {
    var t = vd(), o = dayView(t), s = state.settings, ws = weekStartOf(t), w = getWeek(ws, ws >= weekStartOf(today()));
    if (!w) { w = {}; DISC.forEach(function (x) { w[x.id] = { day: null, done: false }; }); }
    var score = dayScore(t), wst = weekStats(ws);
    var todays = DISC.filter(function (x) { return w[x.id].day === t; });
    var upcoming = DISC.filter(function (x) { return w[x.id].day && w[x.id].day > t && discCount(w[x.id]) < discGoal(x.id); }).sort(function (a, b) { return w[a.id].day < w[b.id].day ? -1 : 1; });
    var unplanned = DISC.filter(function (x) { return !w[x.id].day && !discCount(w[x.id]); });
    var wl = weightList(), lastW = wl[wl.length - 1];
    var cs = streak(allChalDone);
    var msg = score >= 1 ? 'Journée accomplie. 見事 !' : score >= .6 ? 'Belle progression, continue.' : score > 0 ? 'La voie avance pas à pas.' : 'Un premier pas, et la journée commence.';

    var h = dayBar() + zmanimStrip(t) + '<div class="grid three">';
    h += '<div class="card span3"><div class="hero">' + ring(score, 104, 'var(--shu)', '<b>' + Math.round(score * 100) + '%</b><small>du jour</small>', 10) +
      '<div class="hero-txt"><p class="big">' + msg + '</p><p>' + sessWord(wst.n) + ' cette semaine (objectif ' + wst.goal + (wst.n >= wst.goal ? ' ✓' : '') + ') · série défis ' + cs + ' j</p></div></div>' +
      '<div class="kpis"><div class="kpi"><small>Eau</small><b>' + fmtNum(o.water / 1000, 2) + ' L</b></div>' +
      '<div class="kpi"><small>Protéines</small><b>' + Math.round(o.protein) + ' g</b></div>' +
      '<div class="kpi"><small>Poids</small><b>' + (lastW ? fmtNum(lastW.y) + ' kg' : '—') + '</b></div></div></div>';
    // Séances
    h += '<div class="card"><h3><span class="kj">稽古</span> Séances du jour<span class="right">' + wst.n + '/' + wst.goal + ' semaine</span></h3>';
    if (todays.length) h += '<ul class="sessions">' + todays.map(function (x) { return sessionRow(x, w, ws); }).join('') + '</ul>';
    else h += '<p class="empty">Pas de séance prévue ' + (t === today() ? 'aujourd’hui' : 'ce jour') + '.</p>';
    if (upcoming.length) h += '<p class="hint">Prochaine : <b>' + upcoming[0].name + '</b>, ' + DAYS_LONG[parseISO(w[upcoming[0].id].day).getDay()] + '.</p>';
    if (unplanned.length) h += '<p class="hint">À planifier : ' + unplanned.map(function (x) { return x.name; }).join(', ') + '. <a href="#semaine" class="lnk">Planifier →</a></p>';
    h += '</div>';
    // Défis
    h += '<div class="card"><h3><span class="kj">挑</span> Défis<span class="right">série ' + cs + ' j</span></h3><div class="mini-rings n' + CHAL.length + '">' +
      CHAL.map(function (c) {
        var v = o.ch[c.id] || 0;
        return '<div class="mini">' + ring(v / chalGoal(t, c), 58, 'var(--shu)', '<b style="font-size:.9rem">' + v + '</b><small>/' + chalGoal(t, c) + '</small>', 5) +
          '<span class="nm">' + (c.short || c.name) + '</span><button type="button" class="btn sm" data-act="ch-add" data-id="' + c.id + '" data-n="10" aria-label="Ajouter 10 ' + c.name + '">+10</button></div>';
      }).join('') + '</div><p class="hint"><a href="#sante" class="lnk">Détail des défis (Santé) →</a></p></div>';
    // Eau & protéines
    h += '<div class="card"><h3><span class="kj">水</span> Eau &amp; protéines</h3>' +
      '<div class="meter"><div class="meter-top"><b>' + fmtNum(o.water / 1000, 2) + ' / ' + fmtNum(s.water / 1000, 1) + ' L</b><span>' + Math.round(o.water / s.water * 100) + '%</span></div>' + bar(o.water / s.water, 'water') +
      '<div class="row"><button type="button" class="btn sm" data-act="water" data-n="250">+250 ml</button><button type="button" class="btn sm" data-act="water" data-n="500">+500 ml</button></div></div>' +
      '<div class="meter"><div class="meter-top"><b>' + Math.round(o.protein) + ' / ' + s.protein + ' g protéines</b><span>' + Math.round(o.protein / s.protein * 100) + '%</span></div>' + bar(o.protein / s.protein, 'gold') +
      '<div class="row"><button type="button" class="btn sm" data-act="prot" data-n="10">+10 g</button><button type="button" class="btn sm" data-act="prot" data-n="25">+25 g</button></div></div></div>';
    // Étude
    var sn = studyCount(t), ss = streak(allStudyDone), sl = studyList(t);
    h += '<div class="card"><h3><span class="kj">学</span> Étude du jour<span class="right">' + sn + '/' + sl.length + ' · série ' + ss + ' j</span></h3>' + bar(sl.length ? sn / sl.length : 0, 'gold') +
      '<div class="study-chips" dir="rtl">' + sl.map(function (x) { var on = studyDone(t, x.id); return '<button type="button" class="schip study-he" dir="auto" data-act="study" data-id="' + x.id + '" aria-pressed="' + on + '">' + (on ? '✓ ' : '') + esc(x.he) + '</button>'; }).join('') + '</div>' +
      '<p class="hint"><a href="#etude" class="lnk">Ouvrir l’étude →</a></p></div>';
    // Compléments
    h += '<div class="card"><h3><span class="kj">薬</span> Compléments</h3>' + suppsHTML(o) + '</div>';
    // Précepte du jour
    var pi = preceptIndex(t), pr = NIJUKUN[pi];
    h += '<div class="card precept"><h3><span class="kj">訓</span> Précepte du jour<span class="right">' + (pi + 1) + ' / 20</span></h3>' +
      '<p class="jp" lang="ja">' + esc(pr[0]) + '</p><p class="fr">« ' + esc(pr[1]) + ' »</p><p class="hint">Gichin Funakoshi · <span lang="ja" class="brush">松濤館二十訓</span> · <a href="#voie" class="lnk">La Voie →</a></p></div>';
    // Hayom Yom
    h += hayomYomCard(t, 'span3');
    h += todoCard(t, false) + todoCard(t, true);
    // Derniers entraînements
    var lastS = lastSessionSummary(), lastR = state.routes.slice().sort(function (a, b) { return (b.start || 0) - (a.start || 0); })[0];
    h += '<div class="card span2"><h3><span class="kj">記</span> Derniers entraînements</h3><div class="stack">' +
      '<div><small class="muted">Musculation</small><div>' + (lastS ? '<b>' + esc(fmtDateLong(lastS.date)) + '</b> · ' + lastS.n + ' exercice' + (lastS.n > 1 ? 's' : '') + ' · ' + esc(lastS.groups) : '<span class="muted">Aucune séance enregistrée</span>') + '</div></div>' +
      '<div><small class="muted">Parcours</small><div>' + (lastR ? '<b>' + esc(lastR.name) + '</b> · ' + fmtDist(lastR.distance) + (lastR.duration ? ' · ' + fmtDur(lastR.duration) : '') : '<span class="muted">Aucun parcours</span>') + '</div></div>' +
      '</div><div class="row wrap" style="margin-top:12px"><a class="btn sm" href="#muscu">Noter une séance</a><a class="btn sm" href="#carte">Démarrer un parcours</a></div></div>';
    h += '</div>';
    $('#today-root').innerHTML = h;
    var hb = $('#home-banner'); if (hb) hb.innerHTML = homeBannerHTML();
  }
  function lastSessionSummary() {
    if (!state.strength.length) return null;
    var d = state.strength.reduce(function (a, e) { return e.date > a ? e.date : a; }, '');
    var es = state.strength.filter(function (e) { return e.date === d; });
    var gs = []; es.forEach(function (e) { var n = groupName(e.group); if (gs.indexOf(n) < 0) gs.push(n); });
    return { date: d, n: es.length, groups: gs.join(', ') };
  }
  function suppsHTML(o) {
    return '<div class="supps">' + SUPPS.map(function (x) {
      var on = !!o.supp[x.id];
      return '<button type="button" class="supp" data-act="supp" data-id="' + x.id + '" aria-pressed="' + on + '"><span class="tick">✓</span>' + x.name + '</button>';
    }).join('') + '</div>';
  }

  /* Semaine */
  function renderWeek() {
    var t = today(), ws = addDays(weekStartOf(t), ui.weekOffset * 7);
    var w = getWeek(ws, ui.weekOffset >= 0);
    if (!w) { w = {}; DISC.forEach(function (x) { w[x.id] = { day: null, done: false }; }); }
    var we = addDays(ws, 6), wst = weekStats(ws);
    var lbl = ui.weekOffset === 0 ? 'Cette semaine' : ui.weekOffset === 1 ? 'Semaine prochaine' : ui.weekOffset === -1 ? 'Semaine dernière' : 'Semaine du ' + fmtDateShort(ws);
    var h = '<div class="card"><div class="week-nav"><button type="button" class="btn ghost sm" data-act="wk" data-n="-1" aria-label="Semaine précédente">‹</button>' +
      '<div class="lbl">' + lbl + '<small>' + fmtDateShort(ws) + ' – ' + fmtDateShort(we) + '</small></div>' +
      '<button type="button" class="btn ghost sm" data-act="wk" data-n="1" aria-label="Semaine suivante">›</button></div>' +
      '<div class="meter"><div class="meter-top"><b>' + sessWord(wst.n) + ' · objectif ' + wst.goal + '</b><span>' + (wst.n > wst.goal ? 'objectif +' + (wst.n - wst.goal) : Math.round(wst.capped / wst.goal * 100) + '%') + '</span></div>' + bar(wst.capped / wst.goal, wst.met === DISC.length ? 'ok' : '') + '</div>' +
      '<div class="week-strip">';
    for (var i = 0; i < 7; i++) {
      var d = addDays(ws, i), dd = parseISO(d);
      var tags = '';
      DISC.forEach(function (x) {
        if (w[x.id].done && w[x.id].day === d) tags += '<span class="tag done" style="--c:' + x.c + '" title="' + x.name + '">' + x.s + '</span>';
        discExtra(w[x.id]).forEach(function (e) { if (e && e.day === d) tags += '<span class="tag done" style="--c:' + x.c + '" title="' + x.name + ' (en plus)">' + x.s + '</span>'; });
      });
      h += '<div class="wday' + (d === t ? ' today' : '') + '"><div class="d">' + DAYS_SHORT[dd.getDay()] + '</div><div class="n">' + dd.getDate() + '</div><div class="tags">' + tags + '</div></div>';
    }
    h += '</div>' + (ui.weekOffset !== 0 ? '<div class="row" style="margin-top:12px;justify-content:center"><button type="button" class="btn sm ghost" data-act="wk0">Revenir à cette semaine</button></div>' : '') + '</div>';
    h += '<div class="grid two" style="margin-top:12px">';
    DISC.forEach(function (x) {
      var st = w[x.id], c = discCount(st), g = discGoal(x.id);
      var sub = c ? countLabel(c, g) + (st.done && st.day ? ' · ' + DAYS_LONG[parseISO(st.day).getDay()] : '') : st.day ? 'Prévue ' + DAYS_LONG[parseISO(st.day).getDay()] + ' ' + parseISO(st.day).getDate() : 'Choisissez un jour';
      h += '<div class="card disc" style="--c:' + x.c + '"><div class="disc-head"><span class="k">' + x.kj + '</span><span class="t"><b>' + x.name + '</b><small>' + sub + '</small></span>' + sealBtn(x, st, ws) + '</div>' +
        '<div class="daypick" role="group" aria-label="Jour pour ' + x.name + '">';
      for (var j = 0; j < 7; j++) {
        var d2 = addDays(ws, j), dw = parseISO(d2).getDay();
        h += '<button type="button" data-act="plan" data-ws="' + ws + '" data-id="' + x.id + '" data-day="' + d2 + '" aria-pressed="' + (st.day === d2) + '" class="' + (d2 === t ? 'is-today' : '') + '" aria-label="' + DAYS_LONG[dw] + ' ' + parseISO(d2).getDate() + '">' + DAYS_LETTER[dw] + '</button>';
      }
      var opts = '';
      for (var gi = (isCustomDisc(x.id) ? 0 : 1); gi <= 7; gi++) opts += '<option value="' + gi + '"' + (gi === g ? ' selected' : '') + '>' + (gi === 0 ? 'option' : gi + ' ×') + '</option>';
      h += '</div><div class="disc-count"><span class="lab">Séances</span><div class="stepper" role="group" aria-label="Séances de ' + x.name + ' cette semaine">' +
        '<button type="button" data-act="sess-minus" data-ws="' + ws + '" data-id="' + x.id + '" aria-label="Retirer une séance"' + (c ? '' : ' disabled') + '>−</button><span>' + c + '</span>' +
        '<button type="button" data-act="sess-plus" data-ws="' + ws + '" data-id="' + x.id + '" aria-label="Ajouter une séance">+</button></div>' +
        '<label class="goal-pick">Objectif <select data-goal="' + x.id + '" aria-label="Objectif hebdomadaire ' + x.name + '">' + opts + '</select> / sem.</label></div></div>';
    });
    h += '</div>';
    var cur = weekStartOf(t), hb = '', hs = [], hmax = 1;
    for (var k = 7; k >= 0; k--) { var sk = weekStats(addDays(cur, -7 * k)); hs.push(sk); hmax = Math.max(hmax, sk.n, sk.goal); }
    for (k = 7; k >= 0; k--) {
      var wsk = addDays(cur, -7 * k), sk2 = hs[7 - k], nk = sk2.n;
      hb += '<div class="hb"><i class="' + (nk ? '' : 'zero') + '" style="height:' + Math.max(3, nk / hmax * 64) + 'px" title="' + nk + '/' + sk2.goal + '"></i><small>' + (k === 0 ? 'auj.' : fmtDateShort(wsk).replace(/\.$/, '')) + '</small></div>';
    }
    var cds = state.settings.customDisc || [];
    h += '<div class="card" style="margin-top:12px"><h3><span class="kj">追加</span> Ajouter un art martial</h3>' +
      '<p class="hint" style="margin-top:0">Kendo, Iaïdo, Krav Maga… Il apparaît dans le planning ci-dessus avec ses séances. Objectif par défaut : « option » (non obligatoire).</p>' +
      '<div class="food-form"><input class="inp" id="cd-name" type="text" maxlength="24" placeholder="Nom (ex. Iaïdo)" aria-label="Nom de l’art martial">' +
      '<input class="inp" id="cd-kj" type="text" maxlength="3" placeholder="剣" aria-label="Kanji facultatif" lang="ja">' +
      '<button type="button" class="btn gold" data-act="disc-add">Ajouter</button></div>' +
      (cds.length ? '<ul class="food-list" style="margin-top:10px">' + cds.map(function (c) { return '<li class="food" style="grid-template-columns:1fr auto"><div class="fd-info"><b>' + esc(c.kj) + ' ' + esc(c.name) + '</b></div><button type="button" class="icon-sm" data-act="disc-del" data-id="' + esc(c.id) + '" aria-label="Retirer ' + esc(c.name) + '">✕</button></li>'; }).join('') + '</ul>' : '') + '</div>';
    h += '<div class="card" style="margin-top:12px"><h3><span class="kj">継続</span> Régularité<span class="right">8 semaines · séances</span></h3><div class="hist-bars">' + hb + '</div></div>' +
      '<p class="hint">Touchez un jour pour planifier, le sceau pour valider, + pour une séance en plus. Le planning est repris automatiquement la semaine suivante.</p>';
    $('#week-root').innerHTML = h;
  }

  /* Musculation */
  function renderMuscu() {
    if (!ui.mDate) ui.mDate = today();
    var g = GROUPS.filter(function (x) { return x.id === ui.mGroup; })[0] || GROUPS[0];
    var known = {};
    g.ex.forEach(function (e) { known[normEx(e)] = e; });
    state.strength.forEach(function (e) { if (e.group === g.id && !known[normEx(e.exercise)]) known[normEx(e.exercise)] = e.exercise; });
    var exList = Object.keys(known).map(function (k) { return known[k]; });
    var h = '<div class="grid two"><div class="card"><h3><span class="kj">記録</span> Nouvel exercice</h3>' +
      '<div class="stack"><div class="chips" role="group" aria-label="Groupe musculaire">' +
      GROUPS.map(function (x) { return '<button type="button" class="chip" data-act="m-group" data-id="' + x.id + '" aria-pressed="' + (x.id === g.id) + '">' + x.name + '</button>'; }).join('') + '</div>' +
      '<div class="field-grid"><label class="field">Exercice<input id="m-ex" list="m-exlist" autocomplete="off" placeholder="ex. ' + esc(g.ex[0]) + '" value="' + esc(ui.mEx) + '"></label>' +
      '<label class="field">Date<input type="date" id="m-date" value="' + ui.mDate + '" max="' + today() + '"></label></div>' +
      '<datalist id="m-exlist">' + exList.map(function (e) { return '<option value="' + esc(e) + '">'; }).join('') + '</datalist>' +
      '<div class="chips scroll" aria-label="Exercices fréquents">' + exList.slice(0, 10).map(function (e) { return '<button type="button" class="chip" data-act="m-pick" data-ex="' + esc(e) + '" aria-pressed="' + (normEx(e) === normEx(ui.mEx)) + '">' + esc(e) + '</button>'; }).join('') + '</div>' +
      '<div id="m-last">' + lastPerfHTML(ui.mEx) + '</div>' +
      '<div class="sets"><div class="set-head"><span>#</span><span>Poids</span><span>Répétitions</span><span></span></div>' +
      ui.mSets.map(function (s, i) {
        return '<div class="set-row"><span class="no">' + (i + 1) + '</span>' +
          '<label><span class="sr-only">Poids série ' + (i + 1) + '</span><input type="number" inputmode="decimal" step="0.5" min="0" data-set="' + i + '" data-k="kg" value="' + esc(s.kg) + '" placeholder="0"><span class="unit">kg</span></label>' +
          '<label><span class="sr-only">Répétitions série ' + (i + 1) + '</span><input type="number" inputmode="numeric" step="1" min="0" data-set="' + i + '" data-k="reps" value="' + esc(s.reps) + '" placeholder="10"><span class="unit">rép.</span></label>' +
          '<button type="button" class="x-btn" data-act="m-delset" data-i="' + i + '" aria-label="Retirer la série ' + (i + 1) + '"' + (ui.mSets.length < 2 ? ' disabled' : '') + '>×</button></div>';
      }).join('') + '</div>' +
      '<div class="row wrap"><button type="button" class="btn sm" data-act="m-addset">+ Série</button><button type="button" class="btn sm ghost" data-act="m-dupset">Dupliquer la dernière</button></div>' +
      '<label class="field">Note <span class="muted small">(facultatif)</span><input id="m-note" autocomplete="off" placeholder="Ressenti, tempo, réglage…" value="' + esc(ui.mNote) + '"></label>' +
      '<button type="button" class="btn primary block big" data-act="m-save">Enregistrer l’exercice</button>' +
      '<p class="hint" style="margin:0">Poids à 0 = poids du corps (PDC).</p></div></div>';

    var exNames = {};
    state.strength.forEach(function (e) { exNames[normEx(e.exercise)] = e.exercise; });
    var exKeys = Object.keys(exNames).sort();
    if (!ui.chartEx || !exNames[normEx(ui.chartEx)]) ui.chartEx = exKeys.length ? exNames[exKeys[0]] : '';
    h += '<div class="card"><h3><span class="kj">進歩</span> Progression</h3>';
    if (!exKeys.length) h += '<p class="empty">Enregistrez un exercice pour voir sa courbe de progression.</p>';
    else {
      h += '<label class="field">Exercice<select id="chart-ex">' + exKeys.map(function (k) { return '<option value="' + esc(exNames[k]) + '"' + (k === normEx(ui.chartEx) ? ' selected' : '') + '>' + esc(exNames[k]) + '</option>'; }).join('') + '</select></label>';
      var es = entriesFor(ui.chartEx), byDate = {};
      var bodyweight = es.every(function (e) { var b = bestSet(e); return !(b && +b.kg); });
      es.forEach(function (e) {
        var b = bestSet(e); if (!b) return;
        var v = bodyweight ? Math.max.apply(null, e.sets.map(function (s) { return +s.reps || 0; })) : (+b.kg || 0);
        if (byDate[e.date] == null || v > byDate[e.date]) byDate[e.date] = v;
      });
      var pts = Object.keys(byDate).sort().map(function (d) { return { x: d, y: byDate[d] }; });
      var unit = bodyweight ? ' rép.' : ' kg';
      h += '<div style="margin-top:10px">' + lineChart(pts, { color: '#c9a35a', label: 'Progression ' + ui.chartEx, dec: 1 }) + '</div>';
      var maxY = Math.max.apply(null, pts.map(function (p) { return p.y; })), diff = pts[pts.length - 1].y - pts[0].y;
      var lastE = es[es.length - 1];
      h += '<div class="chart-meta"><span>Record : <b>' + fmtNum(maxY) + unit + '</b></span><span>Séances : <b>' + pts.length + '</b></span>' +
        (pts.length > 1 ? '<span>Progression : <b>' + (diff >= 0 ? '+' : '') + fmtNum(diff) + unit + '</b></span>' : '') + '</div>' +
        '<p class="hint">Dernière fois (' + fmtDateShort(lastE.date) + ') : ' + setsText(lastE.sets) + '. ' + (bodyweight ? 'Courbe : meilleures répétitions par séance.' : 'Courbe : charge maximale par séance.') + '</p>';
    }
    h += '</div>';

    h += compareHTML();
    var dates = {};
    state.strength.forEach(function (e) { (dates[e.date] = dates[e.date] || []).push(e); });
    var dk = Object.keys(dates).sort().reverse();
    h += '<div class="card span2"><div class="card-toolbar"><h3><span class="kj">歴</span> Historique <small class="muted">(' + dk.length + ')</small></h3>' + foldButton('history', 'Historique', ui.histOpen) + '</div>' + foldBody('history', ui.histOpen);
    if (!dk.length) h += '<p class="empty">Aucune séance pour l’instant.</p>';
    var shown = ui.histAll ? dk : dk.slice(0, 6);
    shown.forEach(function (d) {
      var list = dates[d].sort(function (a, b) { return (a.ts || 0) - (b.ts || 0); });
      var vol = list.reduce(function (a, e) { return a + volume(e); }, 0);
      h += '<div class="session"><p class="session-date">' + fmtDateLong(d) + (vol ? ' <span class="muted small">· ' + fmtNum(vol, 0) + ' kg soulevés</span>' : '') + '</p>' +
        list.map(function (e) {
          if (ui.mEdit && ui.mEdit.id === e.id) return editEntryHTML(ui.mEdit);
          var nSets = (e.sets || []).length;
          return '<div class="entry"><span class="g">' + esc(groupName(e.group)) + '</span><div class="e"><b>' + esc(e.exercise) + '</b>' + (isRecord(e) ? '<span class="pr">★ record</span>' : '') +
            '<small>' + nSets + ' série' + (nSets > 1 ? 's' : '') + ' · ' + setsText(e.sets) + '</small>' + (e.note ? '<small class="e-note">📝 ' + esc(e.note) + '</small>' : '') + '</div>' +
            '<div class="e-actions"><button type="button" class="btn sm edit-btn" data-act="m-edit" data-id="' + e.id + '" aria-label="Modifier ' + esc(e.exercise) + '">✎ Modifier</button>' +
            '<button type="button" class="x-btn" data-act="m-del" data-id="' + e.id + '" aria-label="Supprimer ' + esc(e.exercise) + '">×</button></div></div>';
        }).join('') + '</div>';
    });
    if (dk.length > 6) h += '<div class="row" style="justify-content:center;margin-top:10px"><button type="button" class="btn sm ghost" data-act="m-histall">' + (ui.histAll ? 'Voir moins' : 'Voir tout l’historique (' + dk.length + ')') + '</button></div>';
    h += '</div></div></div>';
    $('#muscu-root').innerHTML = h;
  }
  /* Tableau de comparaison : première (ou avant-dernière) séance vs dernière, par exercice */
  function exStat(e) {
    var top = 0, reps = 0, tot = 0;
    (e.sets || []).forEach(function (st) { var kg = +st.kg || 0, r = +st.reps || 0; tot += r; if (kg > top || (kg === top && r > reps)) { top = kg; reps = r; } });
    return { kg: top, reps: reps, tot: tot, vol: volume(e), date: e.date };
  }
  function statTxt(x) { return (x.kg ? fmtNum(x.kg) + ' kg' : 'PDC') + ' × ' + x.reps + '<small>' + fmtDateShort(x.date) + '</small>'; }
  function dlt(v, unit, dec) { return v ? (v > 0 ? '▲ +' : '▼ ') + fmtNum(v, dec == null ? 1 : dec) + unit : '='; }
  function evolCell(dk, dr, dv) {
    var cls = dk > 0 || (dk === 0 && dr > 0) ? 'pos' : dk < 0 || (dk === 0 && dr < 0) ? 'neg' : '';
    return '<td class="cmp-d ' + cls + '">' + dlt(dk, ' kg') + '<small>rép. ' + dlt(dr, '', 0) + ' · vol. ' + dlt(dv, '', 0) + '</small></td>';
  }
  function foldButton(id, title, open) {
    return '<button type="button" class="btn sm ghost" data-muscu-fold="' + id + '" aria-controls="muscu-' + id + '" aria-expanded="' + open + '" aria-label="' + (open ? 'Replier' : 'Déplier') + ' : ' + title + '">' + (open ? 'Replier' : 'Déplier') + '</button>';
  }
  function foldBody(id, open) { return '<div id="muscu-' + id + '"' + (open ? '' : ' hidden') + '>'; }
  function compareHTML() {
    var names = {};
    state.strength.forEach(function (e) { var k = normEx(e.exercise); if (!names[k]) names[k] = e.exercise; });
    var rows = [];
    Object.keys(names).forEach(function (k) {
      var es = entriesFor(names[k]); if (!es.length) return;
      var last = es[es.length - 1], grp = last.group;
      if (ui.cmpGroup !== 'all' && grp !== ui.cmpGroup) return;
      var base = ui.cmpMode === 'prev' ? (es.length > 1 ? es[es.length - 2] : null) : (es.length > 1 ? es[0] : null);
      rows.push({ name: names[k], grp: grp, n: es.length, a: base ? exStat(base) : null, b: exStat(last) });
    });
    rows.sort(function (x, y) { return groupName(x.grp) < groupName(y.grp) ? -1 : groupName(x.grp) > groupName(y.grp) ? 1 : x.name < y.name ? -1 : 1; });
    var h = '<div class="card span2"><div class="card-toolbar"><h3><span class="kj">比較</span> Comparaison poids &amp; répétitions</h3>' + foldButton('compare', 'Comparaison', ui.cmpOpen) + '</div>' + foldBody('compare', ui.cmpOpen) +
      '<div class="chips" role="group" aria-label="Comparer">' +
      [['first', 'Première → dernière'], ['prev', 'Avant-dernière → dernière']].map(function (m) { return '<button type="button" class="chip" data-act="cmp-mode" data-m="' + m[0] + '" aria-pressed="' + (ui.cmpMode === m[0]) + '">' + m[1] + '</button>'; }).join('') + '</div>' +
      '<div class="chips scroll" style="margin-top:8px" role="group" aria-label="Groupe">' +
      [{ id: 'all', name: 'Tous' }].concat(GROUPS).map(function (g) { return '<button type="button" class="chip" data-act="cmp-group" data-id="' + g.id + '" aria-pressed="' + (ui.cmpGroup === g.id) + '">' + g.name + '</button>'; }).join('') + '</div>';
    if (!rows.length) return h + '<p class="empty">Aucun exercice à comparer pour ce groupe.</p></div></div>';
    h += '<div class="tbl-wrap" style="margin-top:10px"><table class="tbl cmp-tbl"><thead><tr><th scope="col">Exercice</th><th scope="col">' + (ui.cmpMode === 'prev' ? 'Avant' : 'Début') + '</th><th scope="col">Dernière</th><th scope="col">Évolution</th></tr></thead><tbody>' +
      rows.map(function (r) {
        if (!r.a) return '<tr><th scope="row">' + esc(r.name) + '<small>' + esc(groupName(r.grp)) + '</small></th><td class="muted">—</td><td>' + statTxt(r.b) + '</td><td class="cmp-d muted">1 séance</td></tr>';
        return '<tr><th scope="row">' + esc(r.name) + '<small>' + esc(groupName(r.grp)) + '</small></th><td>' + statTxt(r.a) + '</td><td>' + statTxt(r.b) + '</td>' +
          evolCell(r.b.kg - r.a.kg, r.b.reps - r.a.reps, Math.round(r.b.vol - r.a.vol)) + '</tr>';
      }).join('') + '</tbody></table></div>' +
      '<p class="hint">Meilleure série de chaque séance : poids × répétitions. Évolution : poids, répétitions, et volume total (kg × répétitions). ▲ progression, ▼ recul.</p></div></div>';
    return h;
  }
  function editEntryHTML(d) {
    var dl = 'ed-exlist';
    var names = {}; state.strength.forEach(function (e) { names[normEx(e.exercise)] = e.exercise; });
    return '<div class="entry editing" id="edit-' + d.id + '"><div class="edit-form" role="group" aria-label="Modifier l’exercice">' +
      '<p class="edit-title"><span class="kj">修正</span> Modifier l’exercice</p>' +
      '<label class="field">Exercice<input data-ed="exercise" list="' + dl + '" autocomplete="off" value="' + esc(d.exercise) + '"></label>' +
      '<datalist id="' + dl + '">' + Object.keys(names).sort().map(function (k) { return '<option value="' + esc(names[k]) + '">'; }).join('') + '</datalist>' +
      '<div class="field-grid"><label class="field">Groupe<select data-ed="group">' + GROUPS.map(function (g) { return '<option value="' + g.id + '"' + (g.id === d.group ? ' selected' : '') + '>' + esc(g.name) + '</option>'; }).join('') +
      (GROUPS.some(function (g) { return g.id === d.group; }) ? '' : '<option value="' + esc(d.group) + '" selected>' + esc(groupName(d.group)) + '</option>') + '</select></label>' +
      '<label class="field">Date<input type="date" data-ed="date" value="' + esc(d.date) + '" max="' + today() + '"></label></div>' +
      '<div class="sets"><div class="set-head"><span>#</span><span>Poids</span><span>Répétitions</span><span></span></div>' +
      d.sets.map(function (s, i) {
        return '<div class="set-row"><span class="no">' + (i + 1) + '</span>' +
          '<label><span class="sr-only">Poids série ' + (i + 1) + '</span><input type="number" inputmode="decimal" step="0.5" min="0" data-eset="' + i + '" data-k="kg" value="' + esc(s.kg) + '" placeholder="0"><span class="unit">kg</span></label>' +
          '<label><span class="sr-only">Répétitions série ' + (i + 1) + '</span><input type="number" inputmode="numeric" step="1" min="0" data-eset="' + i + '" data-k="reps" value="' + esc(s.reps) + '" placeholder="10"><span class="unit">rép.</span></label>' +
          '<button type="button" class="x-btn" data-act="e-delset" data-i="' + i + '" aria-label="Retirer la série ' + (i + 1) + '"' + (d.sets.length < 2 ? ' disabled' : '') + '>×</button></div>';
      }).join('') + '</div>' +
      '<div class="row wrap"><button type="button" class="btn sm" data-act="e-addset">+ Série</button><button type="button" class="btn sm ghost" data-act="e-dupset">Dupliquer la dernière</button></div>' +
      '<label class="field">Note<textarea data-ed="note" rows="2" placeholder="Ressenti, tempo, réglage machine…">' + esc(d.note || '') + '</textarea></label>' +
      '<div class="row edit-btns"><button type="button" class="btn ghost" data-act="e-cancel">Annuler</button><button type="button" class="btn primary" data-act="e-save">✓ Enregistrer</button></div>' +
      '</div></div>';
  }
  function isRecord(e) {
    var b = bestSet(e); if (!b || !(+b.kg)) return false;
    var prev = entriesFor(e.exercise).filter(function (x) { return x.id !== e.id && (x.date < e.date || (x.date === e.date && (x.ts || 0) < (e.ts || 0))); });
    if (!prev.length) return false;
    return prev.every(function (x) { var pb = bestSet(x); return !pb || +b.kg > +pb.kg; });
  }
  function lastPerfHTML(ex) {
    if (!normEx(ex)) return '';
    var es = entriesFor(ex);
    if (!es.length) return '<div class="last-perf">Premier enregistrement de <b>' + esc(ex) + '</b>.</div>';
    var l = es[es.length - 1];
    return '<div class="last-perf">Dernière fois (' + fmtDateShort(l.date) + ') : <b>' + setsText(l.sets) + '</b>' +
      ' <button type="button" class="btn sm gold" data-act="m-copy" style="margin-left:6px">Reprendre</button></div>';
  }

  /* Défis */
  function renderDefis() {
    var t = vd(), o = dayView(t), cs = streak(allChalDone), best = bestStreak(allChalDone);
    var doneN = CHAL.filter(function (c) { return chalComplete(t, c); }).length;
    var h = dayBar() + '<div class="grid two"><div class="card span2 streak-card"><span class="flame">炎</span><div><b>' + cs + ' jour' + (cs > 1 ? 's' : '') + ' de série</b>' +
      '<div class="muted small">Les ' + CHAL.length + ' défis complétés chaque jour · record ' + best + ' j · ' + (t === today() ? 'aujourd’hui' : 'ce jour') + ' ' + doneN + '/' + CHAL.length + '</div></div></div>';
    CHAL.forEach(function (c) {
      var v = o.ch[c.id] || 0, g = chalGoal(t, c), sk = streak(function (d) { return chalComplete(d, c); });
      var dots = '';
      for (var i = 6; i >= 0; i--) { var d = addDays(t, -i); dots += '<i class="' + (chalComplete(d, c) ? 'on' : '') + '" title="' + fmtDateShort(d) + '"></i>'; }
      h += '<div class="card challenge">' + ring(v / g, 112, 'var(--shu)', '<b>' + v + '</b><small>sur ' + g + '</small>', 10) +
        '<div><p class="nm">' + c.name + '</p><p class="meta">Série ' + sk + ' j <span class="dots7" aria-label="7 derniers jours">' + dots + '</span></p>' +
        '<div class="btns"><button type="button" class="btn" data-act="ch-add" data-id="' + c.id + '" data-n="10">+10</button>' +
        '<button type="button" class="btn" data-act="ch-add" data-id="' + c.id + '" data-n="20">+20</button>' +
        '<button type="button" class="btn ghost" data-act="ch-add" data-id="' + c.id + '" data-n="-10" aria-label="Retirer 10 ' + c.name + '">−10</button></div>' +
        '<div class="sub-btns"><button type="button" class="btn sm ' + (v >= g ? 'gold' : '') + '" data-act="ch-full" data-id="' + c.id + '" aria-pressed="' + (v >= g) + '">' + (v >= g ? '✓ Terminé' : '☐ Tout fait') + '</button>' +
        (v ? '<button type="button" class="btn sm ghost" data-act="ch-zero" data-id="' + c.id + '">Remettre à 0</button>' : '') + '</div></div></div>';
    });
    h += '</div><p class="hint">Les compteurs repartent à zéro chaque jour à minuit ; l’historique est conservé.</p>';
    $('#defis-root').innerHTML = h;
  }

  /* Santé */
  function renderSante() {
    var t = vd(), o = dayView(t), s = state.settings, wl = weightList();
    var last = wl[wl.length - 1], prev = wl[wl.length - 2];
    var weekAgo = wl.filter(function (p) { return p.x <= addDays(t, -7); }).pop();
    var h = '<div class="grid two">';
    h += '<div class="card span2"><h3><span class="kj">体重</span> Poids</h3><div class="weight-now"><b>' + (last ? fmtNum(last.y) + ' kg' : '— kg') + '</b>';
    if (last && prev) { var dl = last.y - prev.y; h += '<span class="delta ' + (dl < 0 ? 'down' : dl > 0 ? 'up' : '') + '">' + (dl > 0 ? '+' : '') + fmtNum(dl) + ' kg vs ' + fmtDateShort(prev.x) + '</span>'; }
    if (last && weekAgo) { var dw = last.y - weekAgo.y; h += '<span class="delta ' + (dw < 0 ? 'down' : dw > 0 ? 'up' : '') + '">' + (dw > 0 ? '+' : '') + fmtNum(dw) + ' kg sur 7 j</span>'; }
    h += '</div><div class="row wrap"><input class="inp" type="number" id="w-in" inputmode="decimal" step="0.1" min="20" max="300" placeholder="Poids (kg)" style="flex:1 1 110px" value="' + (state.weights[t] ? esc(state.weights[t]) : '') + '" aria-label="Poids en kg">' +
      '<input class="inp" type="date" id="w-date" value="' + t + '" max="' + today() + '" style="flex:1 1 140px" aria-label="Date de la pesée">' +
      '<button type="button" class="btn primary" data-act="w-save" style="flex:1 1 110px">Enregistrer</button></div>';
    var rng = ui.wRange, pts = rng ? wl.filter(function (p) { return p.x >= addDays(t, -rng); }) : wl;
    h += '<div class="chips" style="margin:12px 0 6px" role="group" aria-label="Période">' + [[30, '30 j'], [90, '90 j'], [0, 'Tout']].map(function (r) { return '<button type="button" class="chip" data-act="w-range" data-n="' + r[0] + '" aria-pressed="' + (rng === r[0]) + '">' + r[1] + '</button>'; }).join('') + '</div>' +
      lineChart(pts, { color: '#d4463b', label: 'Évolution du poids', empty: 'Saisissez votre poids pour voir la courbe.', minSpan: 2 });
    if (wl.length) h += '<div class="row wrap" style="margin-top:6px"><span class="muted small">' + wl.length + ' pesée' + (wl.length > 1 ? 's' : '') + ' · min ' + fmtNum(Math.min.apply(null, wl.map(function (p) { return p.y; }))) + ' kg · max ' + fmtNum(Math.max.apply(null, wl.map(function (p) { return p.y; }))) + ' kg</span>' +
      (state.weights[t] ? '<button type="button" class="btn sm ghost" data-act="w-del" style="margin-left:auto">Effacer la pesée de ce jour</button>' : '') + '</div>';
    h += '</div>';
    var left = Math.max(0, s.water - o.water), glasses = Math.ceil(left / 250);
    h += '<div class="card"><h3><span class="kj">水</span> Hydratation<span class="right">objectif ' + fmtNum(s.water / 1000, 1) + ' L</span></h3><div class="water-wrap">' +
      ring(o.water / s.water, 112, 'var(--water)', '<b>' + fmtNum(o.water / 1000, 2) + ' L</b><small>' + Math.round(o.water / s.water * 100) + '%</small>', 10) +
      '<div class="stack"><button type="button" class="btn" data-act="water" data-n="250">+250 ml</button><button type="button" class="btn" data-act="water" data-n="500">+500 ml</button>' +
      '<button type="button" class="btn ghost sm" data-act="water" data-n="-250">−250 ml</button></div></div>' +
      '<p class="hint">' + (left <= 0 ? 'Objectif atteint 💧' : 'Encore ' + fmtNum(left / 1000, 2) + ' L, soit ' + glasses + ' verre' + (glasses > 1 ? 's' : '') + ' de 25 cl.') + '</p></div>';
    h += '<div class="card"><h3><span class="kj">肉</span> Protéines<span class="right">objectif ' + s.protein + ' g</span></h3><div class="water-wrap">' +
      ring(o.protein / s.protein, 112, 'var(--gold)', '<b>' + Math.round(o.protein) + ' g</b><small>' + Math.round(o.protein / s.protein * 100) + '%</small>', 10) +
      '<div class="stack"><div class="row"><button type="button" class="btn" style="flex:1" data-act="prot" data-n="10">+10</button><button type="button" class="btn" style="flex:1" data-act="prot" data-n="20">+20</button></div>' +
      '<button type="button" class="btn" data-act="prot" data-n="30">+30 g</button><button type="button" class="btn ghost sm" data-act="prot" data-n="-10">−10 g</button></div></div>' +
      '<div class="presets">' + PROT_PRESETS.map(function (p) { return '<button type="button" class="chip" data-act="prot" data-n="' + p.g + '">' + esc(p.n) + ' · ' + p.g + ' g</button>'; }).join('') + '</div>' +
      foodsHTML() +
      '<div class="inline-add"><input class="inp" type="number" id="p-in" inputmode="numeric" min="1" max="300" placeholder="Autre quantité (g)" aria-label="Protéines en grammes"><button type="button" class="btn gold" data-act="prot-custom">Ajouter</button></div></div>';
    var supStreak = streak(function (d) { var x = state.days[d]; return !!(x && x.supp && SUPPS.every(function (sp) { return x.supp[sp.id]; })); });
    h += '<div class="card span2"><h3><span class="kj">薬</span> Compléments' + (t === today() ? ' du jour' : ' · ' + fmtDateShort(t)) + '<span class="right">série ' + supStreak + ' j</span></h3>' + suppsHTML(o) + '</div>';
    h += '<div class="card span2"><h3><span class="kj">七日</span> 7 derniers jours</h3>' + sevenDays() + '</div>';
    h += '</div>';
    $('#sante-root').innerHTML = h;
  }
  function sevenDays() {
    var t = vd(), s = state.settings, rows = '';
    for (var i = 0; i < 7; i++) {
      var d = addDays(t, -i), o = peekDay(d);
      var sup = SUPPS.filter(function (x) { return (o.supp || {})[x.id]; }).length;
      rows += '<tr><th scope="row">' + (d === today() ? 'Auj.' : DAYS_SHORT[parseISO(d).getDay()] + ' ' + parseISO(d).getDate()) + '</th>' +
        '<td class="' + ((o.water || 0) >= s.water ? 'ok' : '') + '">' + fmtNum((o.water || 0) / 1000, 2) + ' L</td>' +
        '<td class="' + ((o.protein || 0) >= s.protein ? 'ok' : '') + '">' + Math.round(o.protein || 0) + ' g</td>' +
        '<td class="' + (sup === 3 ? 'ok' : '') + '">' + sup + '/3</td>' +
        '<td>' + (state.weights[d] ? fmtNum(state.weights[d]) : '—') + '</td></tr>';
    }
    return '<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Jour</th><th scope="col">Eau</th><th scope="col">Prot.</th><th scope="col">Compl.</th><th scope="col">Poids</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  /* ───────── Carte & GPS ───────── */
  var map = null, routeLayer = null, liveLine = null, liveDot = null, watchId = null, recTimer = null, wakeLock = null, selRoute = null, lastAcc = null;
  function initMap() {
    if (!window.L) { $('#map').innerHTML = '<p class="empty" style="padding:40px 16px">La carte n’a pas pu se charger. Vérifiez la connexion.</p>'; return; }
    if (map) { setTimeout(function () { map.invalidateSize(); }, 60); return; }
    map = L.map('map', { zoomControl: true, attributionControl: true }).setView([31.78, 35.21], 8);
    map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
    routeLayer = L.layerGroup().addTo(map);
    drawRoutes(true);
    if (state.recording) drawLive();
    setTimeout(function () { map.invalidateSize(); }, 80);
  }
  function actOf(id) { return ACTS.filter(function (a) { return a.id === id; })[0] || ACTS[0]; }
  function drawRoutes(fit) {
    if (!map) return;
    routeLayer.clearLayers();
    var all = [];
    state.routes.forEach(function (r) {
      if (!r.points || r.points.length < 2) return;
      var ll = r.points.map(function (p) { return [p[0], p[1]]; }), sel = selRoute === r.id;
      var line = L.polyline(ll, { color: actOf(r.type).c, weight: sel ? 6 : 4, opacity: selRoute && !sel ? .35 : .92 }).addTo(routeLayer);
      line.bindPopup('<b>' + esc(r.name) + '</b><br>' + fmtDist(r.distance) + (r.duration ? ' · ' + fmtDur(r.duration) : ''));
      line.on('click', function () { selRoute = r.id; drawRoutes(false); renderCarte(); });
      L.circleMarker(ll[0], { radius: 5, color: '#efe8db', weight: 2, fillColor: '#6fb58f', fillOpacity: 1 }).addTo(routeLayer);
      L.circleMarker(ll[ll.length - 1], { radius: 5, color: '#efe8db', weight: 2, fillColor: '#d4463b', fillOpacity: 1 }).addTo(routeLayer);
      all = all.concat(ll);
    });
    if (fit && all.length) map.fitBounds(L.latLngBounds(all), { padding: [30, 30], maxZoom: 16 });
  }
  function focusRoute(id) {
    var r = state.routes.filter(function (x) { return x.id === id; })[0]; if (!r) return;
    selRoute = id; renderCarte();
    if (!map) initMap();
    if (!map) return;
    drawRoutes(false);
    map.fitBounds(L.latLngBounds(r.points.map(function (p) { return [p[0], p[1]]; })), { padding: [30, 30], maxZoom: 17 });
    var m = $('#map'); if (m && m.scrollIntoView) m.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function drawLive() {
    if (!map || !state.recording) return;
    var ll = state.recording.points.map(function (p) { return [p[0], p[1]]; });
    if (!liveLine) liveLine = L.polyline(ll, { color: '#d4463b', weight: 5 }).addTo(map); else liveLine.setLatLngs(ll);
    if (ll.length) {
      var last = ll[ll.length - 1];
      if (!liveDot) liveDot = L.circleMarker(last, { radius: 8, color: '#fff', weight: 3, fillColor: '#d4463b', fillOpacity: 1 }).addTo(map); else liveDot.setLatLng(last);
    }
  }
  function clearLive() { if (liveLine) { liveLine.remove(); liveLine = null; } if (liveDot) { liveDot.remove(); liveDot = null; } }
  function recStats() {
    var r = state.recording; if (!r) return null;
    return { dist: pathDist(r.points), dur: ((r.stopped || Date.now()) - r.start) / 1000 };
  }
  function startRec() {
    if (!('geolocation' in navigator)) { toast('GPS non disponible sur cet appareil'); return; }
    if (window.isSecureContext === false) { toast('Le GPS demande une connexion sécurisée (https)'); return; }
    var sel = $('#rec-type'), type = (sel && sel.value) || 'marche';
    state.recording = { start: Date.now(), type: type, points: [] };
    save(); beginWatch(); renderCarte(); toast('Enregistrement démarré');
  }
  function beginWatch() {
    if (watchId != null) return;
    initMap();
    watchId = navigator.geolocation.watchPosition(onPos, onPosErr, { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 });
    clearInterval(recTimer); recTimer = setInterval(updateRecStats, 1000);
    requestWake();
  }
  function onPos(pos) {
    var r = state.recording; if (!r || r.stopped) return;
    var c = pos.coords, p = [+c.latitude.toFixed(6), +c.longitude.toFixed(6), pos.timestamp || Date.now()];
    lastAcc = c.accuracy;
    var pts = r.points, prev = pts[pts.length - 1];
    var e = $('#rec-err'); if (e) e.textContent = '';
    if (c.accuracy > 60 && pts.length) { updateRecStats(); return; }
    if (prev) {
      var d = haversine(prev, p), dt = Math.max(1, (p[2] - prev[2]) / 1000);
      if (d < Math.max(3, Math.min(c.accuracy || 0, 25) / 2)) { updateRecStats(); return; }
      if (d / dt > 45) { updateRecStats(); return; }
    }
    pts.push(p); save(); drawLive();
    if (map) { if (pts.length === 1) map.setView([p[0], p[1]], 17); else if (!map.getBounds().pad(-0.15).contains([p[0], p[1]])) map.panTo([p[0], p[1]]); }
    updateRecStats();
  }
  function onPosErr(err) {
    var m = err.code === 1 ? 'Autorisez la localisation pour ce site (réglages du navigateur).' : err.code === 3 ? 'Signal GPS faible, on continue d’essayer…' : 'Position indisponible pour le moment.';
    toast(m);
    var e = $('#rec-err'); if (e) e.textContent = m;
  }
  function updateRecStats() {
    var s = recStats(); if (!s) return;
    function set(id, v) { var e = document.getElementById(id); if (e) e.textContent = v; }
    set('rs-dist', fmtDist(s.dist)); set('rs-dur', fmtDur(s.dur)); set('rs-pace', fmtPace(s.dist, s.dur));
    set('rs-acc', lastAcc != null ? '± ' + Math.round(lastAcc) + ' m' : '…');
  }
  function stopWatch() {
    if (watchId != null) { try { navigator.geolocation.clearWatch(watchId); } catch (e) {} watchId = null; }
    clearInterval(recTimer); recTimer = null; releaseWake();
  }
  function stopRec() { var r = state.recording; if (!r) return; stopWatch(); r.stopped = Date.now(); save(); renderCarte(); }
  function saveRec() {
    var r = state.recording; if (!r) return;
    var inp = $('#rec-name'), name = (inp && inp.value.trim()) || defaultRouteName(r.type, r.start);
    if (r.points.length < 2) { toast('Parcours trop court pour être enregistré'); return; }
    var route = { id: uid(), name: name, type: r.type, date: iso(new Date(r.start)), start: r.start, duration: Math.round(((r.stopped || Date.now()) - r.start) / 1000), distance: Math.round(pathDist(r.points)), points: r.points, source: 'gps' };
    state.routes.push(route); state.recording = null; save(); clearLive();
    focusRoute(route.id); toast('Parcours enregistré : ' + fmtDist(route.distance));
  }
  function discardRec() { stopWatch(); state.recording = null; save(); clearLive(); renderCarte(); toast('Parcours abandonné'); }
  function defaultRouteName(type, ts) { var d = new Date(ts); return actOf(type).name + ' du ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; }
  function requestWake() { try { if (navigator.wakeLock && !wakeLock) navigator.wakeLock.request('screen').then(function (w) { wakeLock = w; w.addEventListener('release', function () { wakeLock = null; }); }).catch(function () {}); } catch (e) {} }
  function releaseWake() { try { if (wakeLock) wakeLock.release(); } catch (e) {} wakeLock = null; }

  function renderCarte() {
    var r = state.recording, h = '<div class="card" style="margin-top:12px">';
    if (!r) {
      h += '<h3><span class="kj">録</span> Enregistrer un parcours</h3><div class="row wrap"><label class="field" style="flex:1 1 140px">Activité<select id="rec-type">' + ACTS.map(function (a) { return '<option value="' + a.id + '">' + a.name + '</option>'; }).join('') + '</select></label>' +
        '<button type="button" class="btn primary big" data-act="rec-start" style="flex:1 1 170px;align-self:end">▶ Démarrer le GPS</button></div>' +
        '<p class="hint">Gardez l’écran allumé pendant l’enregistrement : sur iPhone, le GPS d’une page web s’arrête quand l’écran se verrouille.</p>';
    } else {
      var s = recStats(), live = !r.stopped;
      h += '<h3>' + (live ? '<span class="rec-dot" aria-hidden="true"></span> Enregistrement en cours' : '<span class="kj">止</span> Parcours terminé') + '<span class="right">' + actOf(r.type).name + '</span></h3>' +
        '<div class="rec-stats"><div class="kpi"><small>Distance</small><b id="rs-dist">' + fmtDist(s.dist) + '</b></div><div class="kpi"><small>Durée</small><b id="rs-dur">' + fmtDur(s.dur) + '</b></div>' +
        '<div class="kpi"><small>Allure</small><b id="rs-pace">' + fmtPace(s.dist, s.dur) + '</b></div><div class="kpi"><small>GPS</small><b id="rs-acc">' + (lastAcc != null ? '± ' + Math.round(lastAcc) + ' m' : '…') + '</b></div></div>' +
        '<p class="hint" id="rec-err" style="margin:0 0 10px">' + (live && watchId == null ? 'Enregistrement interrompu (page rechargée). Reprenez ou arrêtez.' : '') + '</p>';
      if (live) {
        h += '<div class="row wrap">' + (watchId == null ? '<button type="button" class="btn gold big" data-act="rec-resume" style="flex:1">▶ Reprendre</button>' : '') +
          '<button type="button" class="btn primary big" data-act="rec-stop" style="flex:1">■ Arrêter</button></div>';
      } else {
        h += '<label class="field">Nom du parcours<input id="rec-name" value="' + esc(defaultRouteName(r.type, r.start)) + '" maxlength="60"></label>' +
          '<div class="row wrap" style="margin-top:10px"><button type="button" class="btn primary" data-act="rec-save" style="flex:1">Enregistrer le parcours</button><button type="button" class="btn danger ghost" data-act="rec-discard">Abandonner</button></div>';
      }
    }
    h += '</div>';
    var routes = state.routes.slice().sort(function (a, b) { return (b.start || 0) - (a.start || 0); });
    var tot = routes.reduce(function (a, x) { return a + (x.distance || 0); }, 0);
    var mk = today().slice(0, 7), mtot = routes.filter(function (x) { return (x.date || '').slice(0, 7) === mk; }).reduce(function (a, x) { return a + (x.distance || 0); }, 0);
    h += '<div class="card" style="margin-top:12px"><div class="card-head"><h3><span class="kj">道</span> Mes parcours</h3>' +
      '<label class="btn sm file-btn">Importer GPX<input type="file" id="gpx-in" accept=".gpx,application/gpx+xml,application/xml,text/xml" hidden></label></div>';
    if (routes.length) h += '<p class="muted small" style="margin:0 0 10px">' + routes.length + ' parcours · ' + fmtDist(tot) + ' au total · ' + fmtDist(mtot) + ' ce mois-ci</p>' +
      '<ul class="routes">' + routes.map(function (x) {
        return '<li class="route' + (selRoute === x.id ? ' sel' : '') + '" style="--c:' + actOf(x.type).c + '"><span class="sw"></span>' +
          '<button type="button" class="r-main" data-act="r-focus" data-id="' + x.id + '"><b>' + esc(x.name) + '</b><small>' + fmtDateShort(x.date) + ' · ' + fmtDist(x.distance) + (x.duration ? ' · ' + fmtDur(x.duration) + ' · ' + fmtPace(x.distance, x.duration) : '') + (x.source === 'gpx' ? ' · GPX' : '') + '</small></button>' +
          '<button type="button" class="btn sm ghost" data-act="r-gpx" data-id="' + x.id + '" aria-label="Exporter ' + esc(x.name) + ' en GPX">GPX</button>' +
          '<button type="button" class="x-btn" data-act="r-del" data-id="' + x.id + '" aria-label="Supprimer ' + esc(x.name) + '">×</button></li>';
      }).join('') + '</ul>';
    else h += '<p class="empty">Aucun parcours pour l’instant. Démarrez le GPS ou importez un fichier GPX.</p>';
    h += '</div>';
    $('#carte-root').innerHTML = h;
    var gi = $('#gpx-in'); if (gi) gi.addEventListener('change', onGPX);
  }
  function parseGPX(text, fname) {
    var doc = new DOMParser().parseFromString(String(text), 'application/xml');
    if (doc.getElementsByTagName('parsererror').length) return null;
    var nodes = Array.prototype.slice.call(doc.getElementsByTagName('trkpt'));
    if (!nodes.length) nodes = Array.prototype.slice.call(doc.getElementsByTagName('rtept'));
    var pts = nodes.map(function (n) {
      var tm = n.getElementsByTagName('time')[0], t = tm ? Date.parse(tm.textContent) : NaN;
      return [+(+n.getAttribute('lat')).toFixed(6), +(+n.getAttribute('lon')).toFixed(6), isNaN(t) ? null : t];
    }).filter(function (p) { return isFinite(p[0]) && isFinite(p[1]) && (p[0] || p[1]); });
    if (pts.length < 2) return null;
    var nm = doc.getElementsByTagName('name')[0], t0 = pts[0][2], t1 = pts[pts.length - 1][2];
    return { id: uid(), name: (nm && nm.textContent.trim()) || String(fname || 'Parcours').replace(/\.gpx$/i, ''), type: 'marche', date: t0 ? iso(new Date(t0)) : today(), start: t0 || Date.now(),
      duration: t0 && t1 ? Math.round((t1 - t0) / 1000) : 0, distance: Math.round(pathDist(pts)), points: pts, source: 'gpx' };
  }
  function onGPX(ev) {
    var f = ev.target.files && ev.target.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var route = null; try { route = parseGPX(rd.result, f.name); } catch (e) { route = null; }
      if (!route) { toast('Fichier GPX illisible'); return; }
      state.routes.push(route); save(); focusRoute(route.id); toast('GPX importé : ' + fmtDist(route.distance));
    };
    rd.readAsText(f); ev.target.value = '';
  }
  function exportGPX(id) {
    var r = state.routes.filter(function (x) { return x.id === id; })[0]; if (!r) return;
    var x = '<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Dojo Entrainement" xmlns="http://www.topografix.com/GPX/1/1">\n<trk><name>' + esc(r.name) + '</name><trkseg>\n' +
      r.points.map(function (p) { return '<trkpt lat="' + p[0] + '" lon="' + p[1] + '">' + (p[2] ? '<time>' + new Date(p[2]).toISOString() + '</time>' : '') + '</trkpt>'; }).join('\n') + '\n</trkseg></trk>\n</gpx>\n';
    download(x, (r.name || 'parcours').replace(/[^\w\-]+/g, '_') + '.gpx', 'application/gpx+xml');
  }
  function download(text, name, type) {
    var b = new Blob([text], { type: type }), u = URL.createObjectURL(b), a = document.createElement('a');
    a.href = u; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(u); a.remove(); }, 800);
  }

  /* ───────── Actions ───────── */
  function findC(id) { return CHAL.filter(function (x) { return x.id === id; })[0]; }
  function act(a, el) {
    var t = today(), vt = vd(), o, id = el.dataset ? el.dataset.id : null, n = el.dataset ? +el.dataset.n : 0;
    switch (a) {
      case 'day': { var nd = addDays(vt, n); if (nd > t) return; ui.viewDate = nd === t ? null : nd; break; }
      case 'day-today': ui.viewDate = null; break;
      case 'ch-add': {
        o = day(vt); var c = findC(id), before = o.ch[id] || 0;
        o.ch[id] = Math.max(0, before + n); save(); buzz();
        if (before < chalGoal(vt, c) && o.ch[id] >= chalGoal(vt, c)) toast(allChalDone(vt) ? 'Tous les défis sont faits. 見事 !' : c.name + ' : défi accompli ! 🔥');
        break;
      }
      case 'ch-full': { o = day(vt); var c2 = findC(id); var g2 = chalGoal(vt, c2), was = (o.ch[id] || 0) >= g2; o.ch[id] = was ? 0 : g2; save(); buzz(); if (!was) toast(allChalDone(vt) ? 'Tous les défis sont faits. 見事 !' : c2.name + ' : défi accompli ! 🔥'); break; }
      case 'ch-zero': o = day(vt); o.ch[id] = 0; save(); break;
      case 'water': { o = day(vt); var b = o.water; o.water = Math.max(0, o.water + n); save(); buzz(); if (b < state.settings.water && o.water >= state.settings.water) toast('Objectif eau atteint 💧'); break; }
      case 'prot': { o = day(vt); var bp = o.protein; o.protein = Math.max(0, o.protein + n); save(); buzz(); if (bp < state.settings.protein && o.protein >= state.settings.protein) toast('Objectif protéines atteint 💪'); else if (n > 0) toast('+' + n + ' g de protéines'); break; }
      case 'prot-custom': { var v = Math.round(+String($('#p-in').value || 0).replace(',', '.')); if (v > 0 && v <= 500) { o = day(vt); o.protein += v; save(); toast('+' + v + ' g de protéines'); } else { toast('Entrez une quantité en grammes'); return; } break; }
      case 'supp': o = day(vt); o.supp[id] = !o.supp[id]; save(); buzz(); break;
      case 'study': { o = day(vt); o.study[id] = !o.study[id]; save(); buzz(); if (o.study[id] && allStudyDone(vt)) toast('Tout le programme d’étude est fait. יישר כח !'); break; }
      case 'hy-lang': state.settings.hyLang = ['he', 'fr', 'en'].indexOf(el.dataset.l) >= 0 ? el.dataset.l : 'he'; save(); break;
      case 'hy-jump': { var hy = $('#hy-etude'); if (hy) hy.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      case 'open-settings': $('#open-data').click(); return;
      case 'study-edit': openStudyEditor(); return;
      case 'health-edit': openHealthEditor(); return;
      case 'food-qty': ui.foodQty[id] = clamp((ui.foodQty[id] || 1) + n, 1, 20); break;
      case 'food-add': {
        var fd = state.foods.filter(function (f) { return f.id === id; })[0]; if (!fd) return;
        var qn = ui.foodQty[id] || 1, gg = Math.round(qn * fd.g * 10) / 10;
        o = day(vt); var bp2 = o.protein; o.protein = Math.round((o.protein + gg) * 10) / 10; save(); buzz(); ui.foodQty[id] = 1;
        toast(bp2 < state.settings.protein && o.protein >= state.settings.protein ? 'Objectif protéines atteint 💪' : '+' + fmtNum(gg) + ' g · ' + qn + ' × ' + fd.n);
        break;
      }
      case 'food-save': {
        var nm = String($('#fd-name').value || '').trim(), gv = +String($('#fd-g').value || '').replace(',', '.');
        if (!nm) { toast('Donnez un nom à l’aliment'); return; }
        if (!(gv > 0 && gv <= 200)) { toast('Grammes de protéines par unité ?'); return; }
        gv = Math.round(gv * 10) / 10;
        var exf = ui.foodEdit && state.foods.filter(function (f) { return f.id === ui.foodEdit; })[0];
        if (exf) { exf.n = nm; exf.g = gv; toast('Aliment modifié'); } else { state.foods.push({ id: uid(), n: nm, g: gv }); toast(nm + ' enregistré · ' + fmtNum(gv) + ' g/unité'); }
        ui.foodEdit = null; save(); break;
      }
      case 'food-edit': ui.foodEdit = id; break;
      case 'food-cancel': ui.foodEdit = null; break;
      case 'food-del': {
        var fdel = state.foods.filter(function (f) { return f.id === id; })[0]; if (!fdel) return;
        if (!confirm('Supprimer « ' + fdel.n + ' » de vos aliments ?')) return;
        state.foods = state.foods.filter(function (f) { return f.id !== id; }); if (ui.foodEdit === id) ui.foodEdit = null; save(); break;
      }
      case 'sess-done': {
        var ws = el.dataset.ws, w = getWeek(ws, true), st = w[id];
        st.done = !st.done; st.doneAt = st.done ? Date.now() : null;
        if (st.done && !st.day) { var we = addDays(ws, 6); st.day = (t >= ws && t <= we) ? t : ws; }
        save(); buzz();
        if (st.done) toast(DISC.filter(function (x) { return x.id === id; })[0].name + ' : séance réalisée 済' + (weekDone(ws) === DISC.length ? ' · semaine complète !' : ''));
        break;
      }
      case 'sess-plus': {
        var wsP = el.dataset.ws, wP = getWeek(wsP, true), sp = wP[id], weP = addDays(wsP, 6), dP = (t >= wsP && t <= weP) ? t : (sp.day || wsP);
        var met0 = weekDone(wsP);
        if (!sp.done) { sp.done = true; sp.doneAt = Date.now(); if (!sp.day) sp.day = dP; }
        else { if (!Array.isArray(sp.extra)) sp.extra = []; sp.extra.push({ day: dP, at: Date.now() }); }
        save(); buzz();
        var cP = discCount(sp), gP = discGoal(id);
        toast(DISC.filter(function (x) { return x.id === id; })[0].name + ' : ' + sessWord(cP) + ' cette semaine' + (!gP ? '' : cP > gP ? ' · objectif +' + (cP - gP) + ' 🔥' : cP === gP ? ' · objectif atteint 済' : '') + (met0 < DISC.length && weekDone(wsP) === DISC.length ? ' · semaine complète !' : ''));
        break;
      }
      case 'sess-minus': {
        var wM = getWeek(el.dataset.ws, true), sm = wM[id];
        if (discExtra(sm).length) { sm.extra.pop(); if (!sm.extra.length) delete sm.extra; }
        else if (sm.done) { sm.done = false; sm.doneAt = null; }
        save(); break;
      }
      case 'disc-add': {
        var cn = String(($('#cd-name') || {}).value || '').trim(), ck = String(($('#cd-kj') || {}).value || '').trim();
        if (!cn) { toast('Donnez un nom à l’art martial'); return; }
        var cid = 'c-' + uid();
        state.settings.customDisc.push({ id: cid, name: cn, kj: ck || '武', s: ck ? ck.charAt(0) : cn.charAt(0).toUpperCase(), c: DISC_COLORS[state.settings.customDisc.length % DISC_COLORS.length] });
        syncDisc(); save(); toast(cn + ' ajouté au Dojo'); break;
      }
      case 'disc-del': {
        var cdel = state.settings.customDisc.filter(function (c) { return c.id === id; })[0]; if (!cdel) return;
        if (!confirm('Retirer « ' + cdel.name + ' » du Dojo ? Les séances déjà notées restent dans la sauvegarde.')) return;
        state.settings.customDisc = state.settings.customDisc.filter(function (c) { return c.id !== id; }); syncDisc(); save(); break;
      }
      case 'plan': { var w2 = getWeek(el.dataset.ws, true); w2[id].day = w2[id].day === el.dataset.day ? null : el.dataset.day; save(); break; }
      case 'wk': ui.weekOffset += n; break;
      case 'wk0': ui.weekOffset = 0; break;
      case 'm-group': if (ui.mGroup !== id) { ui.mGroup = id; ui.mEx = ''; ui.mSets = [{ kg: '', reps: '' }]; } break;
      case 'm-pick': ui.mEx = el.dataset.ex; break;
      case 'm-addset': ui.mSets.push({ kg: ui.mSets.length ? ui.mSets[ui.mSets.length - 1].kg : '', reps: '' }); break;
      case 'm-dupset': ui.mSets.push(Object.assign({}, ui.mSets[ui.mSets.length - 1])); break;
      case 'm-delset': if (ui.mSets.length > 1) ui.mSets.splice(+el.dataset.i, 1); break;
      case 'm-copy': { var es = entriesFor(ui.mEx), l = es[es.length - 1]; if (l) { ui.mSets = l.sets.map(function (s) { return { kg: s.kg, reps: s.reps }; }); toast('Séries reprises, ajustez si besoin'); } break; }
      case 'm-save': {
        var ex = (ui.mEx || '').trim();
        if (!ex) { toast('Indiquez le nom de l’exercice'); var mi = $('#m-ex'); if (mi) mi.focus(); return; }
        var sets = ui.mSets.filter(function (s) { return +s.reps > 0; }).map(function (s) { return { kg: Math.max(0, +String(s.kg).replace(',', '.') || 0), reps: Math.round(+s.reps) }; });
        if (!sets.length) { toast('Ajoutez au moins une série avec des répétitions'); return; }
        var canon = entriesFor(ex)[0]; if (canon) ex = canon.exercise;
        var entry = { id: uid(), date: ui.mDate || t, ts: Date.now(), group: ui.mGroup, exercise: ex, sets: sets };
        var mnote = String(ui.mNote || '').trim(); if (mnote) entry.note = mnote;
        state.strength.push(entry); save(); buzz();
        toast(isRecord(entry) ? 'Nouveau record sur ' + ex + ' ! ★' : ex + ' enregistré ✓');
        ui.chartEx = ex; ui.mEx = ''; ui.mNote = ''; ui.mSets = [{ kg: '', reps: '' }];
        break;
      }
      case 'm-del': if (confirm('Supprimer cet exercice de l’historique ?')) { state.strength = state.strength.filter(function (e) { return e.id !== id; }); save(); } break;
      case 'cmp-mode': ui.cmpMode = el.dataset.m === 'prev' ? 'prev' : 'first'; break;
      case 'cmp-group': ui.cmpGroup = id; break;
      case 'm-histall': ui.histAll = !ui.histAll; break;
      case 'bg-next': {
        var ni = (homeBgIndex() + 1) % HOME_BG.length;
        try { localStorage.setItem(BG_KEY, JSON.stringify({ d: t, i: ni })); } catch (e) {}
        applyHomeBg(true); break;
      }
      case 'm-edit': {
        var src0 = state.strength.filter(function (e) { return e.id === id; })[0]; if (!src0) return;
        ui.mEdit = { id: src0.id, date: src0.date, group: src0.group, exercise: src0.exercise, note: src0.note || '',
          sets: (src0.sets && src0.sets.length ? src0.sets : [{ kg: '', reps: '' }]).map(function (s) { return { kg: s.kg == null ? '' : String(s.kg), reps: s.reps == null ? '' : String(s.reps) }; }) };
        renderMuscu();
        var ef = $('#edit-' + src0.id); if (ef) { ef.scrollIntoView({ block: 'center' }); var fi = ef.querySelector('[data-eset="0"][data-k="kg"]'); if (fi) fi.focus({ preventScroll: true }); }
        return;
      }
      case 'e-cancel': ui.mEdit = null; break;
      case 'e-addset': if (ui.mEdit) ui.mEdit.sets.push({ kg: '', reps: '' }); break;
      case 'e-dupset': if (ui.mEdit) { var ls = ui.mEdit.sets[ui.mEdit.sets.length - 1]; ui.mEdit.sets.push({ kg: ls.kg, reps: ls.reps }); } break;
      case 'e-delset': if (ui.mEdit && ui.mEdit.sets.length > 1) ui.mEdit.sets.splice(+el.dataset.i, 1); break;
      case 'e-save': {
        var d = ui.mEdit; if (!d) return;
        var tgt = state.strength.filter(function (e) { return e.id === d.id; })[0];
        if (!tgt) { ui.mEdit = null; break; }
        var exn = String(d.exercise || '').trim();
        if (!exn) { toast('Indiquez le nom de l’exercice'); return; }
        var esets = d.sets.filter(function (s) { return +s.reps > 0; }).map(function (s) { return { kg: Math.max(0, +String(s.kg).replace(',', '.') || 0), reps: Math.round(+s.reps) }; });
        if (!esets.length) { toast('Gardez au moins une série avec des répétitions'); return; }
        tgt.exercise = exn; tgt.sets = esets;
        if (d.group) tgt.group = d.group;
        if (/^\d{4}-\d{2}-\d{2}$/.test(d.date)) tgt.date = d.date;
        var en = String(d.note || '').trim(); if (en) tgt.note = en; else delete tgt.note;
        save(); buzz(); ui.mEdit = null; ui.chartEx = exn;
        toast(exn + ' modifié ✓');
        break;
      }
      case 'w-save': {
        var wv = +String($('#w-in').value).replace(',', '.'), wd = $('#w-date').value || t;
        if (!(wv >= 20 && wv <= 300)) { toast('Entrez un poids valide (kg)'); return; }
        state.weights[wd] = Math.round(wv * 10) / 10; save(); toast('Poids enregistré : ' + fmtNum(wv) + ' kg'); break;
      }
      case 'w-del': delete state.weights[vt]; save(); break;
      case 'w-range': ui.wRange = n; break;
      case 'rec-start': startRec(); return;
      case 'rec-resume': beginWatch(); renderCarte(); return;
      case 'rec-stop': stopRec(); return;
      case 'rec-save': saveRec(); return;
      case 'rec-discard': if (confirm('Abandonner ce parcours ?')) discardRec(); return;
      case 'r-focus': focusRoute(id); return;
      case 'r-gpx': exportGPX(id); return;
      case 'r-del': if (confirm('Supprimer ce parcours ?')) { state.routes = state.routes.filter(function (x) { return x.id !== id; }); if (selRoute === id) selRoute = null; save(); drawRoutes(false); renderCarte(); } return;
      default: return;
    }
    var y = window.scrollY; render(); window.scrollTo(0, y);
  }

  document.addEventListener('click', function (e) {
    var fold = e.target.closest && e.target.closest('[data-muscu-fold]');
    if (fold) {
      var id = fold.dataset.muscuFold, key = id === 'compare' ? 'cmpOpen' : 'histOpen';
      var show = ui[key] = !ui[key], label = show ? 'Replier' : 'Déplier';
      $('#muscu-' + id).hidden = !show;
      fold.setAttribute('aria-expanded', String(show));
      fold.setAttribute('aria-label', label + ' : ' + (id === 'compare' ? 'Comparaison' : 'Historique'));
      fold.textContent = label;
      return;
    }
    var el = e.target.closest && e.target.closest('[data-act]');
    if (el && !el.disabled) { e.preventDefault(); act(el.dataset.act, el); }
  });
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.dataset && t.dataset.set != null) { var s = ui.mSets[+t.dataset.set]; if (s) s[t.dataset.k] = t.value; }
    else if (t.dataset && t.dataset.eset != null) { if (ui.mEdit) { var es0 = ui.mEdit.sets[+t.dataset.eset]; if (es0) es0[t.dataset.k] = t.value; } }
    else if (t.dataset && t.dataset.ed) { if (ui.mEdit) ui.mEdit[t.dataset.ed] = t.value; }
    else if (t.id === 'm-note') ui.mNote = t.value;
    else if (t.id === 'm-ex') {
      ui.mEx = t.value; var lp = $('#m-last'); if (lp) lp.innerHTML = lastPerfHTML(ui.mEx);
      $$('[data-act="m-pick"]').forEach(function (b) { b.setAttribute('aria-pressed', String(normEx(b.dataset.ex) === normEx(ui.mEx))); });
    }
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'day-pick') { var dv = t.value; if (/^\d{4}-\d{2}-\d{2}$/.test(dv) && dv <= today()) { ui.viewDate = dv === today() ? null : dv; var y1 = window.scrollY; render(); window.scrollTo(0, y1); } }
    else if (t.dataset && t.dataset.ed) { if (ui.mEdit) ui.mEdit[t.dataset.ed] = t.value; }
    else if (t.id === 'm-date') ui.mDate = t.value || today();
    else if (t.id === 'chart-ex') { ui.chartEx = t.value; renderMuscu(); }
    else if (t.dataset && t.dataset.goal) {
      var cu = isCustomDisc(t.dataset.goal), rv = Math.round(+t.value), gv = isFinite(rv) ? Math.max(cu ? 0 : 1, Math.min(7, rv)) : (cu ? 0 : 1);
      if (!state.settings.discGoal || typeof state.settings.discGoal !== 'object') state.settings.discGoal = {};
      if (!cu && gv === 1) delete state.settings.discGoal[t.dataset.goal]; else state.settings.discGoal[t.dataset.goal] = gv;
      save(); var y0 = window.scrollY; render(); window.scrollTo(0, y0);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var t = e.target;
    if (t.id === 'w-in') { e.preventDefault(); act('w-save', t); }
    else if (t.id === 'p-in') { e.preventDefault(); act('prot-custom', t); }
    else if (t.id === 'fd-name' || t.id === 'fd-g') { e.preventDefault(); act('food-save', t); }
  });

  /* Minuteur de repos (musculation) */
  var REST_PREF = 'dojoTraining.rest', rest = { end: 0, dur: 90, total: 90, timer: null, ctx: null, on: false };
  try { var rp = +localStorage.getItem(REST_PREF); if (rp >= 10 && rp <= 900) rest.dur = rp; } catch (e) {}
  function fmtMS(sec) { var m = Math.floor(sec / 60), r = sec % 60; return m + ':' + (r < 10 ? '0' : '') + r; }
  function restLeft() { return rest.end ? Math.max(0, Math.ceil((rest.end - Date.now()) / 1000)) : 0; }
  function restUnlock() { try { var C = window.AudioContext || window.webkitAudioContext; if (!C) return; rest.ctx = rest.ctx || new C(); if (rest.ctx.state === 'suspended') rest.ctx.resume(); } catch (e) {} }
  function restBeep() {
    try {
      restUnlock(); var c = rest.ctx; if (!c) return;
      [0, 0.28, 0.56].forEach(function (dt, i) { var o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = i === 2 ? 1175 : 880; g.gain.value = 0.3; o.connect(g); g.connect(c.destination); o.start(c.currentTime + dt); o.stop(c.currentTime + dt + 0.2); });
    } catch (e) {}
  }
  function restRender() {
    var el = $('#rest-timer'); if (!el) return;
    var run = !!rest.end, left = restLeft();
    var presets = [60, 90, 120, 180].map(function (x) { return '<button type="button" class="chip" data-rt="start" data-s="' + x + '" aria-pressed="' + (!run && rest.dur === x) + '">' + fmtMS(x) + '</button>'; }).join('');
    el.innerHTML = '<div class="rt-row"><span class="rt-lbl">Repos</span><b class="rt-time" id="rt-time" aria-live="off">' + fmtMS(run ? left : rest.dur) + '</b>' +
      (run ? '<button type="button" class="chip" data-rt="add" aria-label="Ajouter 15 secondes">+15 s</button><button type="button" class="chip" data-rt="stop">Stop</button>' : presets) + '</div>' +
      (run ? '<div class="rt-bar"><span id="rt-fill" style="width:' + clamp((1 - left / rest.total) * 100, 0, 100) + '%"></span></div>' : '');
  }
  function restTick() {
    if (!rest.end) return;
    var left = restLeft();
    if (left <= 0) {
      rest.end = 0; clearInterval(rest.timer); rest.timer = null;
      restBeep(); try { if (navigator.vibrate) navigator.vibrate([300, 120, 300, 120, 300]); } catch (e) {}
      toast('Repos terminé : série suivante 💪'); restRender(); restShow(rest.on); return;
    }
    var t = $('#rt-time'); if (t) t.textContent = fmtMS(left);
    var f = $('#rt-fill'); if (f) f.style.width = clamp((1 - left / rest.total) * 100, 0, 100) + '%';
  }
  function restStart(sec) {
    restUnlock(); rest.dur = sec; rest.total = sec; rest.end = Date.now() + sec * 1000;
    try { localStorage.setItem(REST_PREF, String(sec)); } catch (e) {}
    if (rest.timer) clearInterval(rest.timer);
    rest.timer = setInterval(restTick, 250); restRender(); buzz();
  }
  function restShow(on) {
    rest.on = on; var el = $('#rest-timer'); if (!el) return;
    var vis = on || !!rest.end;
    el.hidden = !vis; document.body.classList.toggle('rt-on', vis);
    if (vis) restRender();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-rt]'); if (!b) return;
    var a = b.dataset.rt;
    if (a === 'start') restStart(+b.dataset.s);
    else if (a === 'add' && rest.end) { rest.end += 15000; rest.total += 15; restTick(); }
    else if (a === 'stop') { rest.end = 0; if (rest.timer) { clearInterval(rest.timer); rest.timer = null; } restRender(); restShow(rest.on); }
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) restTick(); });

  /* Exports en tableau (CSV, ouvrable dans Excel / Numbers / Google Sheets) */
  function csvCell(v) { v = v == null ? '' : String(v); return /[",\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function csvText(rows) { return '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n'); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function firstDate() {
    var all = Object.keys(state.days).concat(Object.keys(state.weights), state.strength.map(function (e) { return e.date; }), state.routes.map(function (r) { return r.date; }).filter(Boolean));
    Object.keys(state.weeks).forEach(function (k) { all.push(k); });
    all = all.filter(function (d) { return /^\d{4}-\d{2}-\d{2}$/.test(d); }).sort();
    return all.length ? all[0] : today();
  }
  function dailyCSV() {
    var head = ['Date', 'Jour', 'Date hébraïque', 'Score du jour (%)', 'Eau (L)', 'Protéines (g)'];
    CHAL.forEach(function (c) { head.push(c.name, c.name + ' : objectif du jour'); });
    head.push('Défis complétés');
    var items = allStudyItems();
    items.forEach(function (x) { head.push('Étude : ' + x.he + ' (1 = fait)'); });
    head.push('Étude : total');
    SUPPS.forEach(function (x) { head.push('Complément : ' + x.name + ' (1 = pris)'); });
    head.push('Poids (kg)');
    DISC.forEach(function (x) { head.push('Séances : ' + x.name); });
    head.push('Muscu : exercices', 'Muscu : volume (kg)', 'Parcours (km)');
    var rows = [head], d = firstDate(), t = today(), guard = 0;
    while (d <= t && guard++ < 4000) {
      var o = peekDay(d), w = state.weeks[weekStartOf(d)], hd = '';
      try { hd = hebDate(d) || ''; } catch (e) {}
      var r = [d, DAYS_LONG[parseISO(d).getDay()], hd, Math.round(dayScore(d) * 100), r1((o.water || 0) / 1000 * 100) / 100, Math.round(o.protein || 0)];
      var chd = 0;
      CHAL.forEach(function (c) { var v = (o.ch || {})[c.id]; r.push(chalActive(d, c) ? (v || 0) : '', chalActive(d, c) ? chalGoal(d, c) : ''); if (chalActive(d, c) && chalComplete(d, c)) chd++; });
      r.push(chd + '/' + chalFor(d).length);
      items.forEach(function (x) { r.push(studyActive(d, x) ? ((o.study || {})[x.id] ? 1 : 0) : ''); });
      r.push(studyCount(d) + '/' + studyList(d).length);
      SUPPS.forEach(function (x) { r.push((o.supp || {})[x.id] ? 1 : 0); });
      r.push(state.weights[d] ? state.weights[d] : '');
      DISC.forEach(function (x) { var n = 0, st = w && w[x.id]; if (st) { if (st.day === d && st.done) n++; discExtra(st).forEach(function (e) { if (e && e.day === d) n++; }); } r.push(n || ''); });
      var ex = state.strength.filter(function (e) { return e.date === d; });
      r.push(ex.length || '', ex.length ? Math.round(ex.reduce(function (a, e) { return a + volume(e); }, 0)) : '');
      var km = state.routes.filter(function (x) { return x.date === d; }).reduce(function (a, x) { return a + (x.distance || 0); }, 0);
      r.push(km ? Math.round(km / 10) / 100 : '');
      rows.push(r); d = addDays(d, 1);
    }
    return csvText(rows);
  }
  function muscuCSV() {
    var rows = [['Exercice', 'Groupe', 'Date', 'Séries', 'Poids max (kg, 0 = PDC)', 'Répétitions au poids max', 'Total répétitions', 'Volume (kg)', 'Évolution poids vs séance précédente (kg)', 'Évolution répétitions vs séance précédente', 'Détail des séries', 'Note']];
    var names = {};
    state.strength.forEach(function (e) { var k = normEx(e.exercise); if (!names[k]) names[k] = e.exercise; });
    Object.keys(names).sort().forEach(function (k) {
      var prev = null;
      entriesFor(names[k]).forEach(function (e) {
        var st = exStat(e);
        rows.push([e.exercise, groupName(e.group), e.date, (e.sets || []).length, st.kg, st.reps, st.tot, Math.round(st.vol), prev ? r1(st.kg - prev.kg) : '', prev ? st.reps - prev.reps : '',
          (e.sets || []).map(function (x) { return (+x.kg ? fmtNum(+x.kg) + ' kg' : 'PDC') + ' x ' + (+x.reps || 0); }).join(' | '), e.note || '']);
        prev = st;
      });
    });
    return csvText(rows);
  }

  /* Navigation */
  function fromHash() {
    var h = (location.hash || '').replace('#', '');
    if (h === 'defis') { show('sante'); var td = $('#t-def'); if (td) setTimeout(function () { td.scrollIntoView(); }, 0); return; }
    show(VIEWS.indexOf(h) >= 0 ? h : 'aujourdhui');
  }
  window.addEventListener('hashchange', function () { fromHash(); window.scrollTo(0, 0); });
  $('#map-locate').addEventListener('click', function () {
    if (!navigator.geolocation) { toast('GPS non disponible'); return; }
    toast('Recherche de votre position…');
    navigator.geolocation.getCurrentPosition(function (p) {
      initMap(); if (!map) return;
      map.setView([p.coords.latitude, p.coords.longitude], 16);
      L.circleMarker([p.coords.latitude, p.coords.longitude], { radius: 7, color: '#fff', weight: 2, fillColor: '#5a9bd4', fillOpacity: 1 }).addTo(routeLayer);
    }, onPosErr, { enableHighAccuracy: true, timeout: 15000 });
  });
  $('#map-all').addEventListener('click', function () { selRoute = null; drawRoutes(true); renderCarte(); if (!state.routes.length) toast('Aucun parcours enregistré'); });

  /* Objectifs et programme */
  var healthDlg = $('#health-goals-dialog'), studyDlg = $('#study-editor-dialog'), studyDraft = [];
  function openHealthEditor() {
    $('#goal-water').value = state.settings.water;
    $('#goal-protein').value = state.settings.protein;
    $('#goal-challenges').innerHTML = CHAL.map(function (c) {
      return '<label class="field">' + esc(c.name) + '<input type="number" inputmode="numeric" min="1" max="10000" required data-chal-target="' + c.id + '" value="' + chalGoal(today(), c) + '"></label>';
    }).join('');
    healthDlg.showModal();
  }
  $('#health-goals-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var t = today();
    state.settings.water = +$('#goal-water').value;
    state.settings.protein = +$('#goal-protein').value;
    $$('[data-chal-target]').forEach(function (el) {
      var id = el.dataset.chalTarget, v = +el.value;
      if (v === chalGoal(t, findC(id))) return;
      var days = (state.settings.challengeGoals[id] || []).filter(function (x) { return x.from !== t; });
      days.push({ from: t, goal: v });
      state.settings.challengeGoals[id] = days.sort(function (a, b) { return a.from.localeCompare(b.from); });
    });
    save(); healthDlg.close(); render(); $('[data-act="health-edit"]').focus({ preventScroll: true }); toast('Objectifs enregistrés');
  });
  $('#health-goals-cancel').addEventListener('click', function () { healthDlg.close(); });
  function openStudyEditor() {
    studyDraft = studyProgram().map(function (x) { return Object.assign({}, x); });
    renderStudyEditor(); studyDlg.showModal();
  }
  function renderStudyEditor() {
    $('#study-editor-rows').innerHTML = studyDraft.map(function (x, i) {
      var base = studyBase(x.id), name = x.name || (base && base.he) || '';
      return '<li class="study-edit-row"><label class="field"><span class="sr-only">Nom de l’étude ' + (i + 1) + '</span><input type="text" maxlength="80" required class="study-he" dir="auto" value="' + esc(name) + '" data-study-name="' + i + '"></label>' +
        '<div class="row study-edit-actions"><label><input type="checkbox" data-study-show="' + i + '"' + (x.show ? ' checked' : '') + '> Afficher</label>' +
        '<button type="button" class="btn sm ghost" data-study-move="-1" data-index="' + i + '" aria-label="Monter l’étude ' + (i + 1) + '"' + (!i ? ' disabled' : '') + '>↑</button>' +
        '<button type="button" class="btn sm ghost" data-study-move="1" data-index="' + i + '" aria-label="Descendre l’étude ' + (i + 1) + '"' + (i === studyDraft.length - 1 ? ' disabled' : '') + '>↓</button></div></li>';
    }).join('');
  }
  $('#study-editor-rows').addEventListener('input', function (e) {
    var el = e.target;
    if (el.dataset.studyName != null) studyDraft[+el.dataset.studyName].name = el.value;
    else if (el.dataset.studyShow != null) studyDraft[+el.dataset.studyShow].show = el.checked;
  });
  $('#study-editor-rows').addEventListener('click', function (e) {
    var b = e.target.closest('[data-study-move]'); if (!b) return;
    var i = +b.dataset.index, j = i + +b.dataset.studyMove;
    if (j < 0 || j >= studyDraft.length) return;
    var item = studyDraft[i]; studyDraft[i] = studyDraft[j]; studyDraft[j] = item;
    renderStudyEditor(); $('[data-study-name="' + j + '"]').focus({ preventScroll: true });
  });
  $('#study-add').addEventListener('click', function () {
    studyDraft.push({ id: 'custom-' + uid(), name: '', show: true, from: today() });
    renderStudyEditor(); $('[data-study-name="' + (studyDraft.length - 1) + '"]').focus();
  });
  $('#study-editor-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var blank = studyDraft.findIndex(function (x) { return !x.name.trim(); });
    if (blank >= 0) { $('[data-study-name="' + blank + '"]').focus(); toast('Saisissez le nom de l’étude'); return; }
    state.settings.studyItems = normalizeStudy(studyDraft); save(); studyDlg.close(); render();
    $('[data-act="study-edit"]').focus({ preventScroll: true }); toast('Programme enregistré');
  });
  $('#study-editor-cancel').addEventListener('click', function () { studyDlg.close(); });

  /* Données */
  var dlg = $('#data-dialog');
  $('#open-data').addEventListener('click', function () {
    $('#set-weekstart').value = String(state.settings.weekStart);
    $('#set-water').value = state.settings.water; $('#set-protein').value = state.settings.protein;
    $('#set-zm').value = state.settings.zmCity || 'auto';
    var bgs = $('#set-bg'); if (!bgs.options.length) { bgs.innerHTML = '<option value="auto">Un fond différent chaque jour</option>' + HOME_BG.map(function (b) { return '<option value="' + b.id + '">' + esc(b.name) + '</option>'; }).join(''); }
    var pf = 'auto'; try { pf = localStorage.getItem(BG_PREF) || 'auto'; } catch (er) {} bgs.value = pf;
    var bytes = (localStorage.getItem(KEY) || '').length;
    $('#storage-info').textContent = 'Données : ' + fmtNum(bytes / 1024, 0) + ' Ko · ' + Object.keys(state.days).length + ' jours · ' + state.strength.length + ' exercices · ' + state.routes.length + ' parcours.';
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  });
  $('#set-weekstart').addEventListener('change', function (e) { state.settings.weekStart = +e.target.value; save(); render(); });
  $('#set-water').addEventListener('change', function (e) { var v = +e.target.value; if (v >= 250) { state.settings.water = v; save(); render(); } });
  $('#set-zm').addEventListener('change', function (e) {
    state.settings.zmCity = e.target.value; save(); render();
    if (e.target.value === 'auto') refreshPos(true);
  });
  $('#set-protein').addEventListener('change', function (e) { var v = +e.target.value; if (v >= 10) { state.settings.protein = v; save(); render(); } });
  $('#export-table').addEventListener('click', function () { download(dailyCSV(), 'dojo-tableau-comparatif-' + today() + '.csv', 'text/csv;charset=utf-8'); toast('Tableau téléchargé (CSV)'); });
  $('#export-muscu').addEventListener('click', function () { download(muscuCSV(), 'dojo-progression-muscu-' + today() + '.csv', 'text/csv;charset=utf-8'); toast('Progression musculation téléchargée (CSV)'); });
  $('#set-bg').addEventListener('change', function (e) {
    try { localStorage.setItem(BG_PREF, e.target.value); localStorage.removeItem(BG_KEY); } catch (er) {}
    render(); if (current === 'aujourdhui') applyHomeBg(true);
  });
  $('#export-json').addEventListener('click', function () {
    var out = Object.assign({ app: 'dojo-entrainement', exported_at: new Date().toISOString() }, state);
    download(JSON.stringify(out), 'dojo-entrainement-' + today() + '.json', 'application/json');
    toast('Sauvegarde téléchargée');
  });
  $('#import-json').addEventListener('change', function (ev) {
    var f = ev.target.files && ev.target.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var o;
      try { o = JSON.parse(String(rd.result)); } catch (e) { o = null; }
      if (!o || typeof o !== 'object' || !(o.days || o.strength || o.weeks || o.routes || o.weights)) { toast('Fichier de sauvegarde illisible'); return; }
      if (!confirm('Remplacer les données actuelles par cette sauvegarde ?')) return;
      stopWatch(); clearLive(); state = merge(defaults(), o); syncDisc(); save();
      if (map) drawRoutes(true);
      render(); toast('Sauvegarde importée ✓'); if (dlg.close) dlg.close();
    };
    rd.readAsText(f); ev.target.value = '';
  });
  $('#reset-all').addEventListener('click', function () {
    if (!confirm('Effacer TOUTES les données de cet appareil ? Pensez à exporter avant.')) return;
    if (!confirm('Vraiment tout effacer ? Cette action est définitive.')) return;
    stopWatch(); clearLive(); state = migrate(defaults()); syncDisc(); save(); if (map) drawRoutes(false); render(); if (dlg.close) dlg.close(); toast('Données effacées');
  });

  /* Nouveau jour : compteurs à zéro, historique conservé */
  var lastDay = today();
  function tick() { var t = today(); if (t !== lastDay) { lastDay = t; render(); } }
  setInterval(tick, 30000);
  if (state.settings.zmCity === 'auto') refreshPos(false);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { tick(); if (state.recording && !state.recording.stopped && watchId != null) requestWake(); } });
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}

  /* Démo (QA uniquement) : ?demo=1 sur un appareil vierge remplit un exemple */
  function seedDemo() {
    var t = today();
    for (var i = 30; i >= 1; i--) {
      var d = addDays(t, -i), o = day(d);
      CHAL.forEach(function (c, j) { o.ch[c.id] = (i === 9 && j === 1) ? 40 : c.goal; });
      o.water = 1500 + (i % 3) * 250; o.protein = 95 + (i % 4) * 10;
      SUPPS.forEach(function (s) { o.supp[s.id] = i % 6 !== 2; });
      STUDY.forEach(function (x, j) { o.study[x.id] = i < 13 || (j + i) % 4 !== 0; });
      if (i % 2 === 0) state.weights[d] = Math.round((84.6 - (30 - i) * 0.07 + (i % 3) * 0.2) * 10) / 10;
    }
    state.weights[t] = 82.4;
    var o2 = day(t); o2.ch.pompes = 60; o2.ch.abdos = 60; o2.ch.biceps = 20; o2.ch.epaules = 20; o2.study.chitas = true; o2.study.hayomyom = true; o2.study.rambam = true; o2.water = 1250; o2.protein = 70; o2.supp.zinc = true; o2.supp.creatine = true;
    var ws = weekStartOf(t);
    for (var k = 6; k >= 1; k--) { var pw = addDays(ws, -7 * k); state.weeks[pw] = { aikido: { day: addDays(pw, 1), done: true }, jodo: { day: addDays(pw, 3), done: k % 3 !== 0 }, karate: { day: addDays(pw, 2), done: true }, muscu: { day: addDays(pw, 4), done: k !== 2 } }; }
    var w = getWeek(ws, true);
    w.aikido = { day: t, done: true }; w.karate = { day: addDays(ws, 2), done: false }; w.jodo = { day: addDays(ws, 3), done: false }; w.muscu = { day: addDays(ws, 4), done: false };
    [['biceps', 'Curl haltères', 12], ['pec', 'Développé couché', 60], ['dos', 'Tractions', 0], ['epaules', 'Développé militaire', 35]].forEach(function (x, j) {
      for (var s = 0; s < 6; s++) {
        var d = addDays(t, -36 + s * 7), kg = x[2] ? x[2] + s * (x[2] > 30 ? 2.5 : 1) : 0;
        state.strength.push({ id: uid(), date: d, ts: s * 10 + j, group: x[0], exercise: x[1], sets: [{ kg: kg, reps: x[2] ? 10 : 6 + s }, { kg: kg, reps: x[2] ? 8 : 5 + s }, { kg: x[2] ? kg - (x[2] > 30 ? 5 : 2) : 0, reps: 10 }] });
      }
    });
    var tt = Date.now() - 86400000 * 2, pts = [], lat = 31.7767, lng = 35.2245;
    for (var p = 0; p <= 90; p++) { var an = p / 90 * Math.PI * 2, rr = 1 + 0.18 * Math.sin(an * 3); pts.push([+(lat + 0.0062 * rr * Math.sin(an)).toFixed(6), +(lng + 0.0078 * rr * (1 - Math.cos(an))).toFixed(6), tt + p * 17000]); }
    state.routes.push({ id: uid(), name: 'Course du matin', type: 'course', date: iso(new Date(tt)), start: tt, duration: 1580, distance: Math.round(pathDist(pts)), points: pts, source: 'gps' });
    save();
  }
  if (/[?&]demo=1/.test(location.search) && !localStorage.getItem(KEY)) seedDemo();

  fromHash();
  if (state.recording && !state.recording.stopped) toast('Un parcours était en cours : ouvrez « Carte » pour le reprendre');
})();
