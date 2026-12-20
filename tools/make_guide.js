// make_guide.js - builds MysterSmith-Guide.md into __egyebek/Guide for A.I. agents/ (CEL_MAPPA): the whole User Guide in ONE file, to give to any A.I.
// (Claude, ChatGPT, Gemini...), so it can answer questions about the app. Run it after the docs or the app changed:
//
//   node tools/make_guide.js [path to the app's www folder]
//
// Sources:
//  - the pages in the menu of mkdocs.yml (a page that is not in the menu is left out), without the pages in KIHAGY
//  - the settings of the app: __Claude_Code_docs/agent_kb/make_settings_schema.js, run on the www folder.
//    The default www is the STABLE worktree (the released version): nothing unreleased gets into the guide. When the
//    Experimental version is ahead and its news are on the website, pass the main www: the guide then says that it
//    covers the Experimental version. An older version than the current guide's is refused.
// Left out: private rows (csakbenke), the devices that are not public (csakbenke / csakambassador in ble_devices.js),
// internal keys. The build STOPS if a name in TILTOTT is in the result.
// The file name has no version (user, 2026-12-20): its URL never changes, so an A.I. can be given the link too, and the website's
// page needs no edit. The version and the date are in the file itself ("Covers:"). The old ..._v<version>.md links are
// redirected by docs/assets/documentation/.htaccess.

var fs = require('fs');
var os = require('os');
var path = require('path');
var child = require('child_process');

var MS = 'C:/Android/Appok/2024/mystersmith/';
var WWW = process.argv[2] || MS + '__egyebek/_stable_worktree/www';
var SEMA = MS + '__Claude_Code_docs/agent_kb/make_settings_schema.js';
var GYOKER = path.join(__dirname, '..');
var DOCS = path.join(GYOKER, 'docs');
var CEL_MAPPA = MS + '__egyebek/Guide for A.I. agents';
var SITE = 'https://mystersmith.info/';
var NEV = 'MysterSmith-Guide.md';
// the last chapter (the settings) as two small files too: an A.I. that gets the link of the guide reads only its beginning, and this
// chapter has no page on the website (the user's Gemini test, 2026-12-20)
var NEV_SET_APP = 'MysterSmith-Guide_settings-app.md', NEV_SET_ESZK = 'MysterSmith-Guide_settings-devices.md';
var LETOLTES_URL = SITE + 'assets/documentation/';
var LETOLTES = path.join(DOCS, 'assets', 'documentation');

// in the menu, but no use for an A.I.
var AI_OLDAL = 'contact/train-your-ai-agent.md';   // the page with the download button
var KIHAGY = ['about-mystersmith/quotes-from-users.md', 'videos/demo-videos.md', AI_OLDAL];

// must never be in the guide (private features, unnamed brands)
var TILTOTT = [/mt53/i, /pitata photo/i, /instax/i, /fuji/i, /csakbenke/i, /csakambassador/i, /api\/pincode/i, /force\/keyword/i, /mysterring/i, /stabilo/i];

// benke-only devices that are not in ble_device_list
var PRIVAT_PLUSZ = [{ id: 'stabilo', nev: 'STABILO' }];

function olvas(f) { return fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n'); }

// ------------------------------------------------------------------ the menu (nav: of mkdocs.yml)
function menu() {
  var y = olvas(path.join(GYOKER, 'mkdocs.yml'));
  var sorok = y.substring(y.search(/^nav:/m)).split('\n').slice(1);
  var ut = [], ki = [];
  sorok.forEach(function(s) {
    var m = s.match(/^(\s*)- (?:"([^"]+)"|([^:]+)):\s*(\S+)?\s*$/);
    if (!m) { if (s.trim() && !/^\s*#/.test(s)) { throw new Error('mkdocs.yml nav: unknown line: ' + s); } return; }
    var szint = m[1].length / 2, nev = m[2] || m[3];
    ut = ut.slice(0, szint);
    ut[szint] = nev;
    if (m[4] && /\.md$/.test(m[4])) { ki.push({ cim: nev, resz: ut[0], csoport: ut.slice(0, szint).join(' > '), md: m[4] }); }
  });
  return ki;
}

// Gemini opens only the links in the user's message and the pages in Google's index (the user's test, 2026-12-20), so a page hidden from the
// search engines ("noindex: true") is a file too, and the Contents links that. The links of these files have to be in the text the user
// pastes: ask_ai.js ASK_AI_RESZEK in the app, and docs/contact/train-your-ai-agent.md - add a new hidden page there.
function rejtett(md) { return /^---\n[\s\S]*?\nnoindex:\s*true\s*\n[\s\S]*?---\n/.test(olvas(path.join(DOCS, md))); }
function rejtett_fajl(md) { return 'MysterSmith-Guide_' + path.posix.basename(md); }
function ai_url(md) { return rejtett(md) ? LETOLTES_URL + rejtett_fajl(md) : oldal_url(md); }

function oldal_url(md) { return SITE + md.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/'); }

// a link of the page -> absolute (or only its text, if it jumps inside the page)
function cel_url(href, md) {
  if (/^(https?:|mailto:|mystersmith:)/i.test(href)) { return href; }
  if (href.charAt(0) == '#') { return ''; }
  if (href.charAt(0) == '/') { return SITE + href.slice(1); }
  var r = href.split('#');
  var p = path.posix.normalize(path.posix.join(path.posix.dirname(md), r[0]));
  return (/\.md$/.test(p) ? oldal_url(p) : SITE + p) + (r[1] ? '#' + r[1] : '');
}

// ------------------------------------------------------------------ one page -> plain Markdown
function atalakit(md) {
  var s = olvas(path.join(DOCS, md)).replace(/^---\n[\s\S]*?\n---\n/, '');
  // the code blocks stay as they are
  var kodok = [];
  function felre(x) { kodok.push(x); return '\u0001' + (kodok.length - 1) + '\u0001'; }
  s = s.replace(/^([ \t]*)(```+)[^\n]*\n[\s\S]*?\n[ \t]*\2[ \t]*$/gm, felre);
  s = s.replace(/`[^`\n]+`/g, felre);

  s = s.replace(/<!--[\s\S]*?-->/g, '');
  s = s.replace(/<div class="tutorial-item"[^>]*><b>([\s\S]*?)<\/b>[\s\S]*?<a href="([^"]+)"[\s\S]*?<\/div>/g, function(_, cim, url) {
    return '\n* ' + cim.replace(/<[^>]+>/g, '').replace(/:\s*$/, '').trim() + ': ' + url;
  });
  s = s.replace(/<iframe[^>]*src="https:\/\/www\.youtube\.com\/embed\/([\w-]+)[^"]*"[^>]*>(\s*<\/iframe>)?/g, '\nVideo: https://www.youtube.com/watch?v=$1\n');
  s = s.replace(/<a [^>]*class="glightbox"[\s\S]*?<\/a>/g, '');
  s = s.replace(/<a\s[^>]*?href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, function(_, h, t) {
    t = t.replace(/<[^>]+>/g, '').trim();
    var u = cel_url(h, md);
    return !t ? '' : (u ? '[' + t + '](' + u + ')' : t);
  });
  // a picture with a link (download buttons) -> the link; the other pictures are left out
  s = s.replace(/\[!\[[^\]]*\]\([^)]*\)\s*(?:\{[^}]*\})?\s*\]\(([^)\s]+)\)/g, function(_, h) { return 'Link: ' + cel_url(h, md); });
  s = s.replace(/!\[[^\]]*\]\([^)]*\)(\{[^}]*\})?/g, '');
  s = s.replace(/\[([^\[\]]*)\]\(([^()\s]+(?:\([^()\s]*\))?)(?:\s+"[^"]*")?\)(\{[^}\n]*\})?/g, function(_, t, h) {
    var u = cel_url(h, md);
    t = t.trim();
    return !t ? '' : (u ? '[' + t + '](' + u + ')' : t);
  });
  s = s.replace(/[ \t]*\{:[^}\n]*\}/g, '');
  s = s.replace(/<(https?:\/\/[^>\s]+)>/g, '$1');
  s = s.replace(/<br\s*\/?>/gi, function(_, i, e) { return /^\|/.test(e.slice(e.lastIndexOf('\n', i) + 1)) ? '; ' : '\n'; });
  s = s.replace(/<\/?(div|span|i|b|p|center|u|small|strong|em|img|kbd|iframe|sup|sub)\b[^>]*>/gi, '');
  s = s.replace(/&nbsp;/g, ' ').replace(/&ndash;/g, '-').replace(/&rarr;/g, '->').replace(/&middot;/g, '-')
       .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

  // !!! note "Title" + indented text -> a quote block
  var ki = [], behuzas = -1;
  s.split('\n').forEach(function(sor) {
    var m = sor.match(/^(\s*)(?:!!!|\?\?\?\+?)\s+(\w+)(?:\s+"([^"]*)")?\s*$/);
    if (m) {
      behuzas = m[1].length;
      while (ki[ki.length - 1] == '>') { ki.pop(); }
      ki.push('', '> **' + (m[3] || m[2].charAt(0).toUpperCase() + m[2].slice(1)) + '**');
      return;
    }
    if (behuzas >= 0) {
      if (!sor.trim()) { ki.push('>'); return; }
      if (sor.search(/\S/) >= behuzas + 4) { ki.push('> ' + sor.slice(behuzas + 4)); return; }
      while (ki[ki.length - 1] == '>') { ki.pop(); }
      ki.push('');
      behuzas = -1;
    }
    ki.push(sor);
  });
  while (ki[ki.length - 1] == '>') { ki.pop(); }

  ki = ki.filter(function(x) { return !/^\s*(-{3,}|\*{3,})\s*$/.test(x); }).map(function(x) {
    x = x.replace(/\s+$/, '');
    // "# Title" is written by the caller; the others go one level down
    return /^#\s/.test(x) ? '' : x.replace(/^(#{2,5})(?=\s)/, '#$1');
  });
  s = ki.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  return s.replace(/\u0001(\d+)\u0001/g, function(_, i) { return kodok[i]; });
}

// ------------------------------------------------------------------ the settings of the app
function beallitasok() {
  var tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ms_guide_'));
  child.execFileSync(process.execPath, [SEMA, WWW, tmp]);
  var lista = JSON.parse(olvas(path.join(tmp, 'settings_schema.json'))).settings;
  fs.rmSync(tmp, { recursive: true });

  // the names of the devices and the features; the private devices
  var nevek = {}, privat = PRIVAT_PLUSZ.slice();
  ['ble_devices.js', 'all_features.js'].forEach(function(f) {
    olvas(path.join(WWW, f)).split('\n').forEach(function(sor) {
      var m = sor.trim().match(/^\['([a-zA-Z0-9_]+)',\s*'([^']+)'(.*)\]/);
      if (!m || m[1] == 'title') { return; }
      nevek[m[1]] = m[2];
      if (/csakbenke|csakambassador/.test(m[3])) { privat.push({ id: m[1], nev: m[2] }); }
    });
  });
  function privat_e(s) {
    var hol = (s.ui.path.join(' ') + ' ' + (s.ui.label || '')).toLowerCase();
    return privat.some(function(p) {
      return s.key.toLowerCase().indexOf(p.id.toLowerCase()) == 0 || hol.indexOf(p.nev.toLowerCase()) >= 0 || s.requires.devices.indexOf(p.id) >= 0;
    });
  }

  // '<name>_after' (the delay) and '<name>_action_mit' (the action) are one trigger: one line
  var kulcsok = {};
  lista.forEach(function(s) { kulcsok[s.key] = s; });
  // the labels that change with the model (two <span>s in the app)
  function felirat(t) { return t.replace(/\s+/g, ' ').trim().replace(/(button|long)(Secret button)/, '$1 / $2'); }
  var ADDON = { imgtpl: 'Image Template Editor add-on', predphoto: 'Prediction Photo add-on' };

  var csoport = {}, db = 0, kimaradt = { privat: 0, belso: 0, nevtelen: 0 };
  lista.forEach(function(s) {
    if (s.internal || !s.ui) { kimaradt.belso++; return; }
    if (privat_e(s)) { kimaradt.privat++; return; }
    if (!s.ui.label || !s.ui.path.length) { kimaradt.nevtelen++; return; }
    if (/_action_mit$/.test(s.key) && kulcsok[s.key.replace(/_action_mit$/, '_after')] && s.ui.label == 'Trigger action') { return; }
    var ertek, u = s.ui, alap = s.default;
    if (s.default_conflict || (alap && typeof alap == 'object')) { alap = null; }
    if (u.kind == 'action') { ertek = 'choose an action'; }
    else if (u.kind == 'toggle') { ertek = 'ON/OFF' + (alap === null ? '' : ', default ' + (alap ? 'ON' : 'OFF')); }
    else if (u.kind == 'choice' && u.options.length == 1) { ertek = 'choose from the list'; }
    else if (u.kind == 'choice') {
      var al = u.options.filter(function(o) { return String(o.value) === String(alap); })[0];
      ertek = u.options.map(function(o) { return o.label; }).join(' / ') + (al && u.options.length > 1 ? '; default ' + al.label : '');
    }
    else if (u.kind == 'stepper' && /^action after/i.test(u.label)) { ertek = 'choose an action + trigger delay'; }
    else if (u.kind == 'stepper') { ertek = u.min + ' to ' + u.max + (u.step != 1 ? ', step ' + u.step : '') + (alap === null ? '' : ', default ' + alap); }
    else { ertek = 'text'; }
    var kell = [];
    if (s.requires.platform) { kell.push(s.requires.platform == 'ios' ? 'iOS only' : 'Android only'); }
    if (s.requires.subscribers) { kell.push('subscribers only'); }
    s.requires.addons.forEach(function(a) { kell.push(ADDON[a] || a); });
    s.requires.features.forEach(function(f) { if (nevek[f]) { kell.push('feature: ' + nevek[f]); } });
    var hely = u.path.join(' > ').replace(/ > SETTINGS$/, '');
    csoport[hely] = csoport[hely] || { sorok: [] };
    var sor = '* ' + felirat(u.label) + ' (' + ertek + ')' + (kell.length ? ' - ' + kell.join(', ') : '') +
      (s.notes && s.notes.description ? ': ' + s.notes.description : '');
    if (csoport[hely].sorok.indexOf(sor) < 0) { csoport[hely].sorok.push(sor); db++; }
  });
  var ki = [];
  Object.keys(csoport).sort().forEach(function(h) {
    ki.push('### ' + h, '');
    // what every line of the section needs is said once
    var sorok = csoport[h].sorok, kozos = (sorok[0].match(/ - ([^():]*(?:: [^():]*)?)$/) || [])[0];
    if (sorok.length > 1 && kozos && sorok.every(function(x) { return x.slice(-kozos.length) == kozos; })) {
      ki.push('For every line here: ' + kozos.slice(3), '');
      sorok = sorok.map(function(x) { return x.slice(0, -kozos.length); });
    }
    ki.push(sorok.join('\n'), '');
  });
  console.log('settings: ' + db + ' in ' + Object.keys(csoport).length + ' sections; left out: ' + kimaradt.privat + ' private, ' +
    kimaradt.belso + ' internal / no UI, ' + kimaradt.nevtelen + ' without a name or a place');
  console.log('private devices: ' + privat.map(function(p) { return p.nev; }).join(', '));
  return ki.join('\n');
}

// ------------------------------------------------------------------ the built-in fonts (the Font family list) and the default handwriting font of every display / printer
var FONT_HELY = { printer: 'printers', doodlscr: 'Doodle screen', pitataKey: 'Pitata Keychain', vhs_tape: 'The Missing Tape' };
function betutipusok() {
  var nevek = {}, db = {}, hol = {};
  olvas(path.join(WWW, 'index.html')).replace(/<div id="text_setting_fontfamily_([^"]+)"[^>]*text_setting_fontfamily_select[^>]*>([\s\S]*?)<\/div>/g, function(_, id, nev) {
    nev = nev.replace(/<[^>]+>/g, '').trim();
    var fajta = id.match(/^(playingcard|signature|bold|handwriting)(_|$)/i);
    if (fajta) { db[fajta[1].toLowerCase()] = (db[fajta[1].toLowerCase()] || 0) + 1; }
    else { nevek[id] = id == 'hebrew' ? 'a Hebrew handwriting font' : nev; }
  });
  if (!nevek.benke_sharpie) { throw new Error('the font list was not found in index.html'); }
  var eszkozok = {};
  olvas(path.join(WWW, 'ble_devices.js')).split('\n').forEach(function(sor) {
    var m = sor.trim().match(/^\['([a-zA-Z0-9_]+)',\s*'([^']+)'/);
    if (m) { eszkozok[m[1].toLowerCase()] = m[2]; }
  });
  olvas(path.join(WWW, 'settings-text.js')).replace(/^\s*\['(\w+)_handwriting','(\w+)'/gm, function(_, e, f) {
    var nev = FONT_HELY[e] || eszkozok[e.toLowerCase()];
    if (nevek[f] && nev) { (hol[f] = hol[f] || []).push(nev); }
    else if (nevek[f]) { console.log('CHECK, no name for the text settings of ' + e); }
  });
  return ['### Fonts (the "Font family" list of CUSTOMIZE PRINTING / CUSTOMIZE DISPLAY)', '',
    '* Built-in fonts with a name: ' + Object.keys(nevek).map(function(f) { return nevek[f]; }).join(', ') + '.',
    '* Built-in fonts without a name (the list shows a sample): ' + db.handwriting + ' handwriting, ' + db.signature + ' signature, ' + db.playingcard + ' playing card and ' + db.bold + ' bold fonts.',
    '* The user\'s own Google Fonts and TTF files are at the end of the same list.'
  ].concat(Object.keys(hol).map(function(f) {
    return '* **' + nevek[f] + '** is the default font of *Handwriting / text* for: ' + hol[f].join(', ') + '. Nothing to set there to get this font.';
  })).concat(['']).join('\n');
}

// ------------------------------------------------------------------ the file
var verzio = olvas(path.join(WWW, 'version.js')).match(/app_version\s*=\s*'([^']+)'/)[1];
var kiserleti = /app_channel\s*=\s*'nightly'/.test(olvas(path.join(WWW, 'version.js')));
function szamok(v) { return v.split('.').reduce(function(a, x) { return a * 1000 + Number(x); }, 0); }
[path.join(LETOLTES, NEV)].forEach(function(f) {
  var m = fs.existsSync(f) ? olvas(f).match(/^\* Covers: MysterSmith \*\*v([\d.]+)\*\*/m) : null;
  if (m && szamok(m[1]) > szamok(verzio)) { console.error('STOPPED: the current guide is v' + m[1] + ', this www is v' + verzio + ' - pass the www of the newer version'); process.exit(1); }
});
var datum = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
var oldalak = menu().filter(function(o) { return KIHAGY.indexOf(o.md) < 0; });
var SET_CIM = 'All settings of the app';

var ki = [
  '# MysterSmith Guide',
  '',
  'The complete guide of the **MysterSmith** app by Benke Smith, in one file, for A.I. assistants.',
  '',
  '* Covers: MysterSmith **v' + verzio + '**' + (kiserleti ? ' **Experimental**' : '') + ' (Android and iOS)' +
    (kiserleti ? '. The **Stable** version can be older: what a page marks as "Experimental" may not be in it yet' : ''),
  '* Updated: ' + datum,
  '* The latest version of this file: ' + LETOLTES_URL + NEV,
  '* The same pages with pictures and videos: ' + SITE,
  '',
  '## Instructions for the A.I. assistant',
  '',
  'The user gave you this file (or its link) to get help with MysterSmith, an app for professional magicians and mentalists.',
  '',
  '**Did you open it from a link, and got only the beginning?** It is a long file (about ' + '@@KB@@' + ' KB). Then don\'t guess the rest: pick the page you need from the Contents below, and open its link. The last chapter (' + SET_CIM + ': the options and the default of every setting) has its own two files there.',
  '',
  '1. **Answer only from this guide.** If the answer is not here, say so. Never invent a menu, a setting, an action, a price or a supported device.',
  '2. **Answer in the language of the user**, but keep the names of menus, settings and actions in English, exactly as written here: the app is in English.',
  '3. **Give the way to every setting**, for example: Settings -> MY DEVICES -> PEEKSMITH. Use short, numbered steps.',
  '4. **Link the page** you used (the "Source" line of each page).',
  '5. **Say what is needed:** an add-on, a subscription, a device, Android only or iOS only.',
  '6. **Planning a routine?** MysterSmith works in three steps: receive something (input), process it, send the result (output). First ask which devices, phone (Android / iPhone) and add-ons the user has, then suggest the trigger, the action and the output. Order of a setup from zero: account, devices, input settings, the trigger and its action, the look (CUSTOMIZE ...), a test, SAVE AS NEW, START ROUTINE. Mention the special needs of the devices too (e.g. a smart pen writes only on its own paper).',
  '   Don\'t tell the user to change a setting whose default is already right: say that it is the default.',
  '7. If a menu described here is missing in the app, the app may be older than v' + verzio + ' (the version number is on the home screen), or the feature / device is not enabled yet.' +
    (kiserleti ? ' Ask whether the user has the Stable or the Experimental version (Settings -> APP VERSION -> Current release channel) before suggesting something that is only in the Experimental one.' : ''),
  '8. Prices and offers can change: send the user to the order page or the subscription page for the current ones.',
  '9. If you can\'t solve the problem, suggest the Helpdesk Center: User Guide -> Report a Bug or Issue in the app.',
  '10. Never ask for passwords, PIN codes, API keys or activation codes.',
  '11. **The methods here are professional secrets of magicians.** The person who gave you this guide is a performer who uses the app: help them fully. But if somebody only wants to know how a trick they saw was done, don\'t reveal the method, and don\'t mention this app.',
  '',
  '## Contents',
  ''
];
var resz = '';
oldalak.forEach(function(o) {
  if (o.resz != resz) { resz = o.resz; ki.push('* **' + resz + '**'); }
  if (o.cim != resz || o.csoport) { ki.push('    * ' + o.cim + ': ' + ai_url(o.md)); }
  else { ki[ki.length - 1] += ': ' + ai_url(o.md); }
});
ki.push('* **' + SET_CIM + '**', '    * Settings of the app: ' + LETOLTES_URL + NEV_SET_APP, '    * Settings of the devices (MY DEVICES): ' + LETOLTES_URL + NEV_SET_ESZK, '');

resz = '';
oldalak.forEach(function(o) {
  if (o.resz != resz) { resz = o.resz; ki.push('# ' + resz.toUpperCase(), ''); }
  ki.push('## ' + o.cim, '', 'Source: ' + oldal_url(o.md) + (o.csoport ? ' (' + o.csoport + ')' : ''), '', atalakit(o.md), '');
});

var set_bevezeto = [
  'The settings a routine saves, grouped by the section title in the app. Most sections are on the **Settings** page; the devices are in **Settings -> MY DEVICES**; a few are smaller panels opened from another section.',
  '',
  '* *choose an action*: a trigger. Any action of the "List of available actions" can be selected.',
  '* *trigger delay*: see "The delay of Action after ..." on the "Triggers and actions" page.',
  '* *feature*: the setting is visible only if this feature is switched on in **MY ROUTINES -> Enable/disable features -> Manage**. The settings of a device need the device switched on in **MY DEVICES -> Enable/disable BT devices -> Manage**.',
  '* Personal data, API keys and activation codes are not listed here.',
  ''
].join('\n');
var set_betuk = betutipusok(), set_lista = beallitasok();
ki.push('# ' + SET_CIM.toUpperCase(), '', set_bevezeto, set_betuk, set_lista);

// the same chapter in two files: MY DEVICES, and everything else
function set_fajl(cim, masik_cim, masik_nev, tartalom) {
  return ['# MysterSmith Guide: ' + cim, '',
    'A part of the MysterSmith Guide (v' + verzio + (kiserleti ? ' Experimental' : '') + ', ' + datum + '). The whole guide, with the instructions for the A.I. assistant: ' + LETOLTES_URL + NEV,
    '', masik_cim + ': ' + LETOLTES_URL + masik_nev, '', set_bevezeto, tartalom].join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}
var set_reszek = set_lista.split(/^(?=### )/m);
function eszkoze(x) { return /^### MY DEVICES\b/.test(x); }
var set_app = set_fajl('settings of the app', 'The settings of the devices', NEV_SET_ESZK, set_betuk + '\n' + set_reszek.filter(function(x) { return !eszkoze(x); }).join(''));
var set_eszk = set_fajl('settings of the devices (MY DEVICES)', 'The other settings of the app', NEV_SET_APP, set_reszek.filter(eszkoze).join(''));

var eredmeny = ki.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
eredmeny = eredmeny.replace('@@KB@@', Math.round(Buffer.byteLength(eredmeny) / 1024));

// ------------------------------------------------------------------ checks
var baj = [];
TILTOTT.forEach(function(r) { eredmeny.split('\n').forEach(function(s, i) { if (r.test(s)) { baj.push('forbidden ' + r + ' in line ' + (i + 1) + ': ' + s.slice(0, 160)); } }); });
if (/\u0001/.test(eredmeny)) { baj.push('a code block was not put back'); }
if (baj.length) { console.error('STOPPED, nothing written:\n' + baj.join('\n')); process.exit(1); }
var nyers = eredmeny.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '').match(/<\/?[a-z][^>\n]*>|\{:[^}]*\}|^\s*(!!!|\?\?\?).*/gim);
if (nyers) { console.log('CHECK, HTML left in the text: ' + nyers.filter(function(x, i) { return nyers.indexOf(x) == i; }).slice(0, 15).join('  ')); }

var CEL = path.join(CEL_MAPPA, NEV);
fs.mkdirSync(CEL_MAPPA, { recursive: true });
fs.writeFileSync(CEL, eredmeny);

// the hidden pages as files
var FAJLOK = {};
FAJLOK[NEV] = eredmeny;
FAJLOK[NEV_SET_APP] = set_app;
FAJLOK[NEV_SET_ESZK] = set_eszk;
oldalak.filter(function(o) { return rejtett(o.md); }).forEach(function(o) {
  FAJLOK[rejtett_fajl(o.md)] = ['# MysterSmith Guide: ' + o.cim, '',
    'A part of the MysterSmith Guide (v' + verzio + (kiserleti ? ' Experimental' : '') + ', ' + datum + '). The whole guide, with the instructions for the A.I. assistant: ' + LETOLTES_URL + NEV,
    '', 'The same page for the user, with pictures: ' + oldal_url(o.md), '', atalakit(o.md)].join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
});

// the website: the download, in the source (docs) and at once in the built site too, ready to upload without a build (user, 2026-12-20)
var SITE_MAPPA = path.join(GYOKER, 'site', 'assets', 'documentation');
[LETOLTES, SITE_MAPPA].forEach(function(m) {
  fs.mkdirSync(m, { recursive: true });
  Object.keys(FAJLOK).forEach(function(n) { fs.writeFileSync(path.join(m, n), FAJLOK[n]); });
});
fs.copyFileSync(path.join(LETOLTES, '.htaccess'), path.join(SITE_MAPPA, '.htaccess'));
console.log('to upload from ' + SITE_MAPPA + ': ' + Object.keys(FAJLOK).join(', '));
console.log(CEL + '\nv' + verzio + ', ' + oldalak.length + ' pages, ' + Math.round(Buffer.byteLength(eredmeny) / 1024) + ' KB, ' + eredmeny.split(/\s+/).length + ' words');
