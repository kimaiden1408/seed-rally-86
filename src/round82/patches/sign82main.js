// ==== ROUND 82: THE SIGNS THE MAP RECORDS, IN EACH COUNTRY'S OWN DESIGN ====
// A real course's signs (in place of round 59's three catalogues): every sign the map has - on a point (with the way it
// faces, or forward or backward along its road) or hung on a whole road (at the road's start for its own direction, at
// its end for the other) - read from its code in any country's numbering or the map's own words; and the signs the map's
// road tags say must stand where they say: where the speed limit changes (each way, the limit being entered - a town's
// boards where it changes because a town begins or ends), where overtaking is forbidden and allowed again, at the start
// of a height, weight or width limit, a hazard the road is tagged with, a level crossing (its St Andrew's crosses at the
// rails, and the warning ahead of it every country that signs crossings sets), a one-way road that may not be entered
// from the course, a mountain pass with its name and height, a milestone with its distance. Each in its country's design
// (warning triangles white or yellow, or yellow diamonds in the Americas, Japan, Australia and Ireland; speed limits as
// discs, or the US's and Canada's boards, Japan's blue figures; STOP, PARE, ALTO, 止まれ; town boards in the country's
// colours), on the side of the road the country drives on. Nothing is put where the map does not say it is.
const RW82_PLANTS = true;
// (each country's way with signs: wn the warning sign (t: white triangle, y: yellow triangle, d: yellow diamond, c:
// China's yellow triangle), lf a prohibition's field colour, sp the speed limit (v: a disc, jp: blue figures, us/ca:
// boards), st the stop sign's word, gw the give-way sign's words, tb the town board [field, border, text], ch the
// chevrons' [field, mark], mi the milestone (fr, it, de, jp, us, or a plain post), mph)
const RW82_CC = {
  _: { wn: 't', lf: '#f7f7f2', sp: 'v', st: 'STOP', gw: '', tb: ['#f7f7f2', '#141414', '#141414'], ch: ['#c8202a', '#f7f7f2'], mi: '' },
  DE: { tb: ['#f2c414', '#141414', '#141414'], mi: 'de' }, AT: { tb: ['#f7f7f2', '#141414', '#141414'], mi: 'de' }, CH: { tb: ['#1f4fa0', '#f7f7f2', '#f7f7f2'] }, LI: { tb: ['#1f4fa0', '#f7f7f2', '#f7f7f2'] },
  FR: { tb: ['#f7f7f2', '#c8202a', '#141414'], ch: ['#1f4fa0', '#f7f7f2'], mi: 'fr' }, MC: { tb: ['#f7f7f2', '#c8202a', '#141414'], ch: ['#1f4fa0', '#f7f7f2'], mi: 'fr' }, BE: { tb: ['#f7f7f2', '#c8202a', '#141414'] }, LU: { tb: ['#f7f7f2', '#c8202a', '#141414'] },
  NL: { tb: ['#1f4fa0', '#f7f7f2', '#f7f7f2'] }, IT: { tb: ['#f7f7f2', '#141414', '#141414'], ch: ['#141414', '#f7f7f2'], mi: 'it' }, ES: { tb: ['#f7f7f2', '#c8202a', '#141414'] }, PT: { tb: ['#f7f7f2', '#141414', '#141414'] },
  GB: { gw: 'GIVE WAY', mph: 1, ch: ['#141414', '#f7f7f2'], tb: ['#f7f7f2', '#141414', '#141414'] }, IE: { wn: 'd', gw: 'YIELD', ch: ['#f2c414', '#141414'] },
  FI: { wn: 'y', lf: '#f2c414', ch: ['#141414', '#f2c414'], tb: ['#1f4fa0', '#f7f7f2', '#f7f7f2'] }, SE: { wn: 'y', lf: '#f2c414', ch: ['#141414', '#f2c414'] }, IS: { wn: 'y', lf: '#f2c414' }, NO: { wn: 'y' }, PL: { wn: 'y' }, GR: { wn: 't' }, MK: { wn: 'y' },
  RO: { tb: ['#f7f7f2', '#141414', '#141414'] }, KR: { wn: 'y', st: '정지', gw: '양보' },
  JP: { wn: 'd', sp: 'jp', st: '止まれ', gw: '徐行', tb: ['#1f4fa0', '#f7f7f2', '#f7f7f2'], ch: ['#f2c414', '#141414'], mi: 'jp' }, CN: { wn: 'c', st: '停', tb: ['#1f4fa0', '#f7f7f2', '#f7f7f2'] }, TW: { wn: 't', st: '停' },
  US: { wn: 'd', sp: 'us', gw: 'YIELD', mph: 1, tb: ['#1f7a40', '#f7f7f2', '#f7f7f2'], ch: ['#f2c414', '#141414'], mi: 'us' }, CA: { wn: 'd', sp: 'ca', gw: 'YIELD', tb: ['#1f7a40', '#f7f7f2', '#f7f7f2'], ch: ['#f2c414', '#141414'], mi: 'us' },
  MX: { wn: 'd', st: 'ALTO', gw: 'CEDA EL PASO', tb: ['#1f7a40', '#f7f7f2', '#f7f7f2'], ch: ['#f2c414', '#141414'] }, AR: { wn: 'd', st: 'PARE', gw: 'CEDA EL PASO', ch: ['#f2c414', '#141414'], tb: ['#1f7a40', '#f7f7f2', '#f7f7f2'] },
  BR: { wn: 'd', st: 'PARE', ch: ['#f2c414', '#141414'], tb: ['#1f7a40', '#f7f7f2', '#f7f7f2'] }, CL: { wn: 'd', st: 'PARE', gw: 'CEDA EL PASO', ch: ['#f2c414', '#141414'] }, CO: { wn: 'd', st: 'PARE', ch: ['#f2c414', '#141414'] }, PE: { wn: 'd', st: 'PARE' }, UY: { wn: 'd', st: 'PARE' },
  AU: { wn: 'd', gw: 'GIVE WAY', ch: ['#f2c414', '#141414'], tb: ['#1f7a40', '#f7f7f2', '#f7f7f2'] }, NZ: { wn: 'd', gw: 'GIVE WAY', ch: ['#f2c414', '#141414'], tb: ['#1f7a40', '#f7f7f2', '#f7f7f2'] },
  MY: { wn: 'd', st: 'BERHENTI' }, TH: { wn: 'd', st: 'หยุด' }, ID: { wn: 'd' }, PH: { wn: 'd' }, ZA: { wn: 't' }, IN: { wn: 't' }, IL: { st: 'עצור' }, RU: { st: 'STOP' }, UA: { st: 'STOP' }, TR: { st: 'DUR' }
};
// (the limit a town's boards set where the country's boards set one: 50 km/h most of Europe over)
const RW82_URB = { DE: 50, AT: 50, CH: 50, LI: 50, FR: 50, MC: 50, BE: 50, LU: 50, NL: 50, IT: 50, ES: 50, PT: 50, PL: 50, CZ: 50, SK: 50, HU: 50, SI: 50, HR: 50, RO: 50, BG: 50, GR: 50, DK: 50, NO: 50, SE: 50, FI: 50, EE: 50, LV: 50, LT: 50, RS: 50, BA: 50, ME: 50, MK: 50, TR: 50, UA: 50, BY: 60, RU: 60 };
// (the limit out of towns where no sign sets one)
const RW82_RURAL = { DE: 100, AT: 100, CH: 80, LI: 80, FR: 80, MC: 80, BE: 90, LU: 90, NL: 80, IT: 90, ES: 90, PT: 90, PL: 90, CZ: 90, SK: 90, HU: 90, SI: 90, HR: 90, RO: 90, BG: 90, GR: 90, DK: 80, NO: 80, SE: 70, FI: 80, EE: 90, LV: 90, LT: 90, TR: 90, UA: 90 };
function rw82Style(cc) { const c = String(cc || '').toUpperCase(); return Object.assign({ cc: c }, RW82_CC._, RW82_CC[c] || {}); }
// ---- a traffic_sign value read: each of its signs (separated by ; or ,) to what it means - its kind (lim, limx, zone,
// endall, stop, give, noentry, closed, nopass, nopassx, prio, priox, prionext, warn, mand, round, park, nostop, xing,
// town, townx, mh, mw, mwd), its figure, a warning's picture - from the country's numbering (Germany's StVO, France's,
// Belgium's, the Netherlands', Italy's, Austria's, Switzerland's, Poland's, Czechia's, Spain's, Finland's, Sweden's,
// Norway's, the UK's, the US's MUTCD, Japan's, Korea's, Australia's, Brazil's) or the map's own words ----
const RW82_CODES = {
  DE: [[/^274(\.1)?$/, 'lim'], [/^274\.2$/, 'zone'], [/^278$/, 'limx'], [/^282$/, 'endall'], [/^205$/, 'give'], [/^206$/, 'stop'], [/^267$/, 'noentry'], [/^250$/, 'closed'], [/^276$/, 'nopass'], [/^280$/, 'nopassx'], [/^306$/, 'prio'], [/^307$/, 'priox'], [/^301$/, 'prionext'],
    [/^283$/, 'nostop'], [/^286$/, 'nostop'], [/^2(5[1-9]|6[0-3])$/, 'nocar'], [/^314/, 'park'], [/^350/, 'xing'], [/^310$/, 'town'], [/^311$/, 'townx'], [/^265/, 'mh'], [/^262/, 'mw'], [/^264/, 'mwd'], [/^215/, 'round'], [/^2(09|1[0-4]|22)/, 'mand'],
    [/^10[35]/, 'warn:curve'], [/^105/, 'warn:dcurve'], [/^108/, 'warn:steepd'], [/^110/, 'warn:steepu'], [/^112/, 'warn:bump'], [/^114/, 'warn:slip'], [/^120/, 'warn:narrow'], [/^123/, 'warn:works'], [/^131/, 'warn:signals'], [/^133/, 'warn:ped'], [/^136/, 'warn:kids'], [/^138/, 'warn:cycle'], [/^142/, 'warn:deer'], [/^101-5[12]/, 'warn:rocks'], [/^101-15/, 'warn:snow'], [/^15[01]/, 'warn:rail'], [/^102/, 'warn:cross'], [/^1\d\d/, 'warn:other']],
  FR: [[/^B14$/, 'lim'], [/^B33$/, 'limx'], [/^B31$/, 'endall'], [/^AB3A?$/, 'give'], [/^AB4$/, 'stop'], [/^B1$/, 'noentry'], [/^B0$/, 'closed'], [/^B3A?$/, 'nopass'], [/^B34A?$/, 'nopassx'], [/^AB6$/, 'prio'], [/^AB7$/, 'priox'], [/^AB2$/, 'prionext'],
    [/^B6[AD]/, 'nostop'], [/^C1/, 'park'], [/^C20/, 'xing'], [/^EB10$/, 'town'], [/^EB20$/, 'townx'], [/^B12$/, 'mh'], [/^B13$/, 'mw'], [/^B11$/, 'mwd'], [/^B21/, 'mand'], [/^AB25$/, 'round'],
    [/^A1[ABCD]?$/, 'warn:curve'], [/^A2/, 'warn:bump'], [/^A3/, 'warn:narrow'], [/^A4$/, 'warn:slip'], [/^A13A$/, 'warn:kids'], [/^A13B$/, 'warn:ped'], [/^A1[45]/, 'warn:other'], [/^A15A/, 'warn:cow'], [/^A15B/, 'warn:deer'], [/^A16$/, 'warn:steepd'], [/^A17$/, 'warn:signals'], [/^A18$/, 'warn:other'], [/^A19$/, 'warn:rocks'], [/^A21$/, 'warn:cycle'], [/^AK5$/, 'warn:works'], [/^A[78]$/, 'warn:rail'], [/^AB1$/, 'warn:cross'], [/^A\d/, 'warn:other']],
  BE: [[/^C43$/, 'lim'], [/^C45$/, 'limx'], [/^C46$/, 'endall'], [/^B1$/, 'give'], [/^B5$/, 'stop'], [/^C1$/, 'noentry'], [/^C3$/, 'closed'], [/^C35$/, 'nopass'], [/^C37$/, 'nopassx'], [/^B9$/, 'prio'], [/^B11$/, 'priox'], [/^B15$/, 'prionext'], [/^E3$/, 'nostop'], [/^E9/, 'park'], [/^F49/, 'xing'], [/^F1/, 'town'], [/^F3/, 'townx'], [/^C29$/, 'mh'], [/^C21$/, 'mw'], [/^C27$/, 'mwd'], [/^D5$/, 'round'], [/^D\d/, 'mand'], [/^A1[abcd]?$/i, 'warn:curve'], [/^A5[13]$/, 'warn:works'], [/^A4[45]$/, 'warn:rail'], [/^A\d/, 'warn:other']],
  NL: [[/^A1$/, 'lim'], [/^A2$/, 'limx'], [/^B6$/, 'give'], [/^B7$/, 'stop'], [/^C2$/, 'noentry'], [/^C1$/, 'closed'], [/^F1$/, 'nopass'], [/^F2$/, 'nopassx'], [/^B1$/, 'prio'], [/^B2$/, 'priox'], [/^B3$/, 'prionext'], [/^E1$/, 'nostop'], [/^E4$/, 'park'], [/^L2$/, 'xing'], [/^H1$/, 'town'], [/^H2$/, 'townx'], [/^C19$/, 'mh'], [/^C20$/, 'mw'], [/^C18$/, 'mwd'], [/^D1$/, 'round'], [/^D\d/, 'mand'], [/^J1/, 'warn:curve'], [/^J16$/, 'warn:works'], [/^J1[01]$/, 'warn:rail'], [/^J\d/, 'warn:other']],
  IT: [[/^(II\.)?50$/, 'lim'], [/^(II\.)?71$/, 'limx'], [/^(II\.)?72$/, 'endall'], [/^(II\.)?36$/, 'give'], [/^(II\.)?37$/, 'stop'], [/^(II\.)?47$/, 'noentry'], [/^(II\.)?46$/, 'closed'], [/^(II\.)?48$/, 'nopass'], [/^(II\.)?70$/, 'nopassx'], [/^(II\.)?38$/, 'prio'], [/^(II\.)?39$/, 'priox'], [/^(II\.)?66/, 'nostop'], [/^(II\.)?76$/, 'park'], [/^(II\.)?303$/, 'xing'], [/^(II\.)?274$/, 'town'], [/^(II\.)?275$/, 'townx'], [/^(II\.)?61$/, 'mh'], [/^(II\.)?60/, 'mw'], [/^(II\.)?59$/, 'mwd'], [/^(II\.)?(1[1-4])$/, 'warn:curve'], [/^(II\.)?(15|16)$/, 'warn:steepd'], [/^(II\.)?2$/, 'warn:bump'], [/^(II\.)?19$/, 'warn:rocks'], [/^(II\.)?23$/, 'warn:works'], [/^(II\.)?2[89]$/, 'warn:slip'], [/^(II\.)?3[34]$/, 'warn:cow'], [/^(II\.)?35$/, 'warn:other']],
  AT: [[/52a\/10a/, 'lim'], [/52a\/10b/, 'limx'], [/52a\/11/, 'zone'], [/52c\/23/, 'give'], [/52c\/24/, 'stop'], [/52a\/2/, 'noentry'], [/52a\/1$/, 'closed'], [/52a\/4a/, 'nopass'], [/52a\/4b/, 'nopassx'], [/52c\/25a/, 'prio'], [/52c\/25b/, 'priox'], [/53\/17a/, 'town'], [/53\/17b/, 'townx'], [/50/, 'warn:other']],
  CH: [[/^2\.30/, 'lim'], [/^2\.53/, 'limx'], [/^3\.01/, 'stop'], [/^3\.02/, 'give'], [/^2\.02/, 'noentry'], [/^2\.01/, 'closed'], [/^2\.44/, 'nopass'], [/^2\.45/, 'nopassx'], [/^3\.03/, 'prio'], [/^3\.04/, 'priox'], [/^4\.27/, 'town'], [/^4\.28/, 'townx'], [/^1\.0[1-4]/, 'warn:curve'], [/^1\./, 'warn:other']],
  PL: [[/^B-33$/, 'lim'], [/^B-34$/, 'limx'], [/^B-42$/, 'endall'], [/^A-7$/, 'give'], [/^B-20$/, 'stop'], [/^B-2$/, 'noentry'], [/^B-1$/, 'closed'], [/^B-25$/, 'nopass'], [/^B-26$/, 'nopassx'], [/^D-1$/, 'prio'], [/^D-2$/, 'priox'], [/^D-42$/, 'town'], [/^D-43$/, 'townx'], [/^A-[1-4]$/, 'warn:curve'], [/^A-\d/, 'warn:other']],
  CZ: [[/^B20a$/, 'lim'], [/^B20b$/, 'limx'], [/^P4$/, 'give'], [/^P6$/, 'stop'], [/^B2$/, 'noentry'], [/^B1$/, 'closed'], [/^B21a$/, 'nopass'], [/^B21b$/, 'nopassx'], [/^P2$/, 'prio'], [/^P3$/, 'priox'], [/^IS12a$/, 'town'], [/^IS12b$/, 'townx'], [/^A1[ab]$/, 'warn:curve'], [/^A\d/, 'warn:other']],
  ES: [[/^R-301$/, 'lim'], [/^R-501$/, 'limx'], [/^R-1$/, 'give'], [/^R-2$/, 'stop'], [/^R-101$/, 'noentry'], [/^R-100$/, 'closed'], [/^R-305$/, 'nopass'], [/^R-502$/, 'nopassx'], [/^R-401/, 'mand'], [/^S-500$/, 'town'], [/^S-510$/, 'townx'], [/^P-1[34]/, 'warn:curve'], [/^P-\d/, 'warn:other']],
  FI: [[/^(C32|361)$/, 'lim'], [/^(C33|362)$/, 'limx'], [/^(B5|231)$/, 'give'], [/^(B6|232)$/, 'stop'], [/^(C2|311)$/, 'noentry'], [/^(C1|310)$/, 'closed'], [/^(C27|351)$/, 'nopass'], [/^(C28|352)$/, 'nopassx'], [/^(B1|211)$/, 'prio'], [/^(B2|212)$/, 'priox'], [/^(E22|571)$/, 'town'], [/^(E23|572)$/, 'townx'], [/^(A1|111)/, 'warn:curve'], [/^A3/, 'warn:steepd'], [/^A18|^151/, 'warn:deer'], [/^A\d/, 'warn:other']],
  SE: [[/^C31/, 'lim'], [/^B1$/, 'give'], [/^B2$/, 'stop'], [/^C2$/, 'noentry'], [/^C1$/, 'closed'], [/^C27$/, 'nopass'], [/^C28$/, 'nopassx'], [/^B4$/, 'prio'], [/^B5$/, 'priox'], [/^E5$/, 'town'], [/^E6$/, 'townx'], [/^A1/, 'warn:curve'], [/^A\d/, 'warn:other']],
  NO: [[/^362/, 'lim'], [/^364/, 'limx'], [/^202$/, 'give'], [/^204$/, 'stop'], [/^302$/, 'noentry'], [/^334$/, 'nopass'], [/^335$/, 'nopassx'], [/^206$/, 'prio'], [/^208$/, 'priox'], [/^1(0[0-9])/, 'warn:curve'], [/^1\d\d/, 'warn:other']],
  GB: [[/^670/, 'lim'], [/^671$/, 'endall'], [/^601\.1$/, 'stop'], [/^602$/, 'give'], [/^616$/, 'noentry'], [/^617$/, 'closed'], [/^632$/, 'nopass'], [/^629/, 'mh'], [/^626/, 'mw'], [/^611/, 'round'], [/^5(1[2-4])/, 'warn:curve'], [/^543/, 'warn:signals'], [/^544/, 'warn:ped'], [/^545/, 'warn:kids'], [/^551/, 'warn:deer'], [/^557/, 'warn:rocks'], [/^7001/, 'warn:works'], [/^5\d\d/, 'warn:other']],
  US: [[/^R2-1$/, 'lim'], [/^R1-1$/, 'stop'], [/^R1-2$/, 'give'], [/^R5-1$/, 'noentry'], [/^R11-[234]$/, 'closed'], [/^R4-1$/, 'nopass'], [/^W14-3$/, 'nopass'], [/^W1-[12]/, 'warn:curve'], [/^W1-[34]/, 'warn:dcurve'], [/^W1-5/, 'warn:dcurve'], [/^W1-8/, 'chev'], [/^W2-1/, 'warn:cross'], [/^W2-[2-4]/, 'warn:side'], [/^W3-3/, 'warn:signals'], [/^W7-1/, 'warn:steepd'], [/^W8-5/, 'warn:slip'], [/^W8-[12]/, 'warn:bump'], [/^W11-2/, 'warn:ped'], [/^W11-3/, 'warn:deer'], [/^W11-1/, 'warn:cycle'], [/^W10-1/, 'warn:rail'], [/^W8-14/, 'warn:rocks'], [/^W\d/, 'warn:other']],
  JP: [[/^323$/, 'lim'], [/^330$/, 'stop'], [/^329$/, 'give'], [/^303$/, 'noentry'], [/^30[12]$/, 'closed'], [/^314$/, 'nopass'], [/^201-?A$/, 'warn:cross'], [/^201-?[BCD]$/, 'warn:side'], [/^20[23]$/, 'warn:curve'], [/^20[45]$/, 'warn:dcurve'], [/^206$/, 'warn:rail'], [/^207/, 'warn:kids'], [/^208$/, 'warn:signals'], [/^208-?2$/, 'warn:slip'], [/^209$/, 'warn:rocks'], [/^209-?2$/, 'warn:bump'], [/^211$/, 'warn:narrow'], [/^212-?2$/, 'warn:steepu'], [/^212-?3$/, 'warn:steepd'], [/^212-?4$/, 'warn:works'], [/^214$/, 'warn:deer'], [/^2\d\d/, 'warn:other']],
  KR: [[/^224$/, 'lim'], [/^227$/, 'stop'], [/^228$/, 'give'], [/^211$/, 'noentry'], [/^201$/, 'closed'], [/^217$/, 'nopass'], [/^1(1[0-9]|2[0-4])$/, 'warn:curve'], [/^1\d\d$/, 'warn:other']],
  AU: [[/^R4-1$/, 'lim'], [/^R1-1$/, 'stop'], [/^R1-2$/, 'give'], [/^R2-4$/, 'noentry'], [/^W1-/, 'warn:curve'], [/^W\d/, 'warn:other']],
  BR: [[/^R-19$/, 'lim'], [/^R-1$/, 'stop'], [/^R-2$/, 'give'], [/^R-3$/, 'noentry'], [/^R-7$/, 'nopass'], [/^A-[1-4]/, 'warn:curve'], [/^A-\d/, 'warn:other']]
};
RW82_CODES.MC = RW82_CODES.FR; RW82_CODES.LU = RW82_CODES.BE; RW82_CODES.SK = RW82_CODES.CZ; RW82_CODES.LI = RW82_CODES.CH; RW82_CODES.IE = RW82_CODES.GB; RW82_CODES.CA = RW82_CODES.US; RW82_CODES.NZ = RW82_CODES.AU;
// (the map's own words)
const RW82_WORDS = { maxspeed: 'lim', city_limit: 'town', stop: 'stop', give_way: 'give', overtaking: 'nopass', 'no_overtaking': 'nopass', hazard: 'warn:other', maxheight: 'mh', maxweight: 'mw', maxwidth: 'mwd', no_entry: 'noentry', priority_road: 'prio' };
function rw82Parse(val, cc) {
  const out = [];
  for (const s0 of String(val || '').split(/[;,]/)) { let s = s0.trim(); if (!s || /^(none|no|yes)$/i.test(s)) continue;
    let ctry = (s.match(/^([A-Z]{2}):/) || [])[1] || String(cc || '').toUpperCase(); if (/^[A-Z]{2}:/.test(s)) s = s.slice(3);
    const fig = (s.match(/\[([0-9.,]+)\]/) || [])[1], code = s.replace(/\[.*$/, '').replace(/^Z\s*/i, '').trim();
    let kind = RW82_WORDS[code.toLowerCase()] || null;
    if (!kind) for (const [re, k] of RW82_CODES[ctry] || []) if (re.test(code)) { kind = k; break; }
    if (!kind) continue;
    // (a curve's way: France's A1a right, A1b left; Germany's 103-10 left, 103-20 right; the US's W1-2L/R)
    let dir = /^A1[ab]?$/i.test(code) ? (/b$/i.test(code) ? 'L' : 'R') : /-10$/.test(code) ? 'L' : /-20$/.test(code) ? 'R' : /L$/.test(code) ? 'L' : /R$/.test(code) ? 'R' : 'R';
    out.push({ kind, v: fig ? parseFloat(fig.replace(',', '.')) : null, dir, ctry, code });
  }
  return out;
}
// ---- the faces: each kind painted in the country's design; returns { tex, key, shape, w, h } ----
function rw82Sym(g, k, cx, cy, d) {
  // (the pictures round 59's warnings lacked: falling rocks, slippery road, children, pedestrians, cyclists, signals,
  // a level crossing, roadworks, a steep hill, snow, other danger; the rest are the stage's own: signSym)
  g.fillStyle = g.strokeStyle = '#141414'; g.lineWidth = 12; g.lineCap = 'round';
  if (k === 'other') { g.fillRect(cx - 9, cy - 52, 18, 66); g.beginPath(); g.arc(cx, cy + 36, 11, 0, 7); g.fill(); return; }
  if (k === 'rocks') { g.beginPath(); g.moveTo(cx - 56, cy + 52); g.lineTo(cx - 56, cy - 56); g.lineTo(cx - 20, cy - 56); g.lineTo(cx + 4, cy + 52); g.closePath(); g.fill(); for (const [x, y, r] of [[20, -26, 12], [36, 2, 10], [22, 30, 13], [44, 40, 8]]) { g.beginPath(); g.arc(cx + x, cy + y, r, 0, 7); g.fill(); } return; }
  if (k === 'slip') { g.fillRect(cx - 26, cy - 40, 52, 30); g.fillRect(cx - 30, cy - 14, 60, 8); g.lineWidth = 8; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 14, cy + 4); g.bezierCurveTo(cx + s * 34, cy + 20, cx - s * 6, cy + 34, cx + s * 18, cy + 54); g.stroke(); } return; }
  if (k === 'kids' || k === 'ped') { const fig = (x, s) => { g.beginPath(); g.arc(x, cy - 40 * s, 10 * s, 0, 7); g.fill(); g.lineWidth = 11 * s; g.beginPath(); g.moveTo(x, cy - 26 * s); g.lineTo(x - 2 * s, cy + 6 * s); g.lineTo(x - 16 * s, cy + 46 * s); g.moveTo(x - 2 * s, cy + 6 * s); g.lineTo(x + 14 * s, cy + 46 * s); g.moveTo(x - 18 * s, cy - 8 * s); g.lineTo(x + 18 * s, cy - 14 * s); g.stroke(); };
    if (k === 'kids') { fig(cx - 18, 0.85); fig(cx + 22, 0.7); } else fig(cx, 1); return; }
  if (k === 'cycle') { g.lineWidth = 7; for (const s of [-1, 1]) { g.beginPath(); g.arc(cx + s * 30, cy + 26, 20, 0, 7); g.stroke(); } g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 30, cy + 26); g.lineTo(cx - 6, cy - 10); g.lineTo(cx + 22, cy - 10); g.lineTo(cx + 30, cy + 26); g.moveTo(cx - 6, cy - 10); g.lineTo(cx + 4, cy + 26); g.stroke(); g.beginPath(); g.arc(cx + 4, cy - 40, 9, 0, 7); g.fill(); return; }
  if (k === 'signals') { g.fillRect(cx - 22, cy - 62, 44, 122); for (const [y, c] of [[-38, '#d0202a'], [0, '#f2c414'], [38, '#2a9a4a']]) { g.fillStyle = c; g.beginPath(); g.arc(cx, cy + y, 14, 0, 7); g.fill(); } return; }
  if (k === 'rail') { g.lineWidth = 9; for (const y of [-34, -6, 22]) { g.beginPath(); g.moveTo(cx - 52, cy + y + 30); g.lineTo(cx + 52, cy + y + 30); g.stroke(); } for (const x of [-40, -14, 12, 38]) { g.beginPath(); g.moveTo(cx + x, cy - 14); g.lineTo(cx + x, cy + 62); g.stroke(); } return; }
  if (k === 'works') { g.beginPath(); g.arc(cx - 8, cy - 42, 10, 0, 7); g.fill(); g.lineWidth = 11; g.beginPath(); g.moveTo(cx - 6, cy - 28); g.lineTo(cx - 14, cy + 8); g.lineTo(cx - 30, cy + 44); g.moveTo(cx - 14, cy + 8); g.lineTo(cx + 2, cy + 44); g.moveTo(cx - 10, cy - 16); g.lineTo(cx + 22, cy - 2); g.stroke(); g.beginPath(); g.moveTo(cx + 22, cy - 2); g.lineTo(cx + 34, cy + 30); g.stroke(); g.beginPath(); g.moveTo(cx + 14, cy + 46); g.lineTo(cx + 58, cy + 46); g.lineTo(cx + 40, cy + 24); g.closePath(); g.fill(); return; }
  if (k === 'steepd' || k === 'steepu') { g.beginPath(); if (k === 'steepd') { g.moveTo(cx - 56, cy - 30); g.lineTo(cx + 56, cy + 46); g.lineTo(cx - 56, cy + 46); } else { g.moveTo(cx + 56, cy - 30); g.lineTo(cx + 56, cy + 46); g.lineTo(cx - 56, cy + 46); } g.closePath(); g.fill(); g.fillStyle = '#f7f7f2'; g.font = '700 30px Arial, sans-serif'; g.textAlign = 'center'; g.fillText(d || '10%', cx + (k === 'steepd' ? -18 : 18), cy + 38); return; }
  if (k === 'snow') { g.lineWidth = 8; for (let a = 0; a < 3; a++) { const t = a * Math.PI / 3; g.beginPath(); g.moveTo(cx + Math.cos(t) * 44, cy + 6 + Math.sin(t) * 44); g.lineTo(cx - Math.cos(t) * 44, cy + 6 - Math.sin(t) * 44); g.stroke(); } return; }
  signSym(g, k + (d === 'L' || d === 'R' ? d : ''), cx, cy);
}
function rw82Face(kind, v, cc, o) {
  o = o || {}; const S = rw82Style(cc), sym = kind.startsWith('warn:') ? kind.slice(5) : '', mph = S.mph && (kind === 'lim' || kind === 'limx');
  const key = 'rw82:' + S.cc + ':' + kind + ':' + (v == null ? '' : v) + ':' + (o.dir || '') + ':' + (o.name || '') + ':' + (o.sub || '');
  if (TEX[key]) return TEX[key];
  const red = '#c8202a', blue = '#1f4fa0', white = '#f7f7f2', black = '#141414', yel = '#f2c414', green = '#1f7a40';
  const board = kind === 'town' || kind === 'townx' || kind === 'pass' || (kind === 'lim' && (S.sp === 'us' || S.sp === 'ca')) || kind === 'mile' || kind === 'guide';
  const W = kind === 'town' || kind === 'townx' || kind === 'pass' ? 512 : 256, Hh = kind === 'town' || kind === 'townx' || kind === 'pass' ? 256 : kind === 'lim' && board ? 320 : 256, [cv, g] = cnv(W, Hh); g.clearRect(0, 0, W, Hh);
  const circle = (r, col) => { g.beginPath(); g.arc(128, 128, r, 0, 7); g.fillStyle = col; g.fill(); };
  const text = (s, size, col, y, x, wt) => { g.fillStyle = col; g.font = (wt || '700') + ' ' + size + 'px "Saira Condensed", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; let sz = size; while (sz > 14 && g.measureText(s).width > (W - 28)) { sz -= 4; g.font = (wt || '700') + ' ' + sz + 'px "Saira Condensed", Arial, sans-serif'; } g.fillText(s, x == null ? W / 2 : x, y == null ? Hh / 2 : y); };
  const tri = (r, col, inv) => { g.beginPath(); if (inv) { g.moveTo(128, 128 + r); g.lineTo(128 + r * 0.866, 128 - r * 0.5); g.lineTo(128 - r * 0.866, 128 - r * 0.5); } else { g.moveTo(128, 128 - r); g.lineTo(128 + r * 0.866, 128 + r * 0.5); g.lineTo(128 - r * 0.866, 128 + r * 0.5); } g.closePath(); g.fillStyle = col; g.fill(); };
  const dia = (r, col) => { g.beginPath(); g.moveTo(128, 128 - r); g.lineTo(128 + r, 128); g.lineTo(128, 128 + r); g.lineTo(128 - r, 128); g.closePath(); g.fillStyle = col; g.fill(); };
  const prohib = (field) => { circle(126, red); circle(96, field || S.lf); };
  let shape = 'disc', w = 0.6, h = 0.6, fig = v == null ? '' : String(Math.round(v * 10) / 10);
  if (kind === 'lim' || kind === 'zone') {
    if (S.sp === 'us' || S.sp === 'ca') { g.fillStyle = black; g.fillRect(0, 0, 256, 320); g.fillStyle = white; g.fillRect(6, 6, 244, 308); text(S.sp === 'ca' ? 'MAXIMUM' : 'SPEED', 52, black, 56); if (S.sp === 'us') text('LIMIT', 52, black, 110); text(fig || '55', 140, black, S.sp === 'us' ? 220 : 190); shape = 'rect'; w = 0.6; h = 0.75; }
    else { circle(126, red); circle(98, S.lf); text(fig || '50', fig.length > 2 ? 92 : 118, S.sp === 'jp' ? blue : black, 132); if (kind === 'zone') { g.fillStyle = black; g.font = '700 30px Arial'; g.fillText('ZONE', 128, 218); } } }
  else if (kind === 'limx') { circle(126, S.lf === white ? white : S.lf); g.strokeStyle = black; g.lineWidth = 4; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.stroke(); text(fig, 100, '#6a6a6a', 132); g.lineWidth = 8; g.strokeStyle = black; for (const q of [-12, 0, 12]) { g.beginPath(); g.moveTo(44 + q, 212 + q); g.lineTo(212 + q, 44 + q); g.stroke(); } }
  else if (kind === 'endall') { circle(126, white); g.strokeStyle = black; g.lineWidth = 4; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.stroke(); g.lineWidth = 9; for (const q of [-18, -6, 6, 18]) { g.beginPath(); g.moveTo(44 + q, 212 + q); g.lineTo(212 + q, 44 + q); g.stroke(); } }
  else if (kind === 'stop') {
    if (S.cc === 'JP') { tri(146, red, true); g.save(); g.translate(0, -26); g.restore(); text(S.st, 54, white, 96); shape = 'tri'; w = 0.8; h = 0.8; }
    else { g.beginPath(); for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * Math.PI * 2; g.lineTo(128 + Math.cos(a) * 126, 128 + Math.sin(a) * 126); } g.closePath(); g.fillStyle = white; g.fill(); g.beginPath(); for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * Math.PI * 2; g.lineTo(128 + Math.cos(a) * 116, 128 + Math.sin(a) * 116); } g.closePath(); g.fillStyle = red; g.fill();
      text(S.st, S.st.length > 4 ? 56 : 80, white, S.cc === 'KR' ? 110 : 132); if (S.cc === 'KR') text('STOP', 44, white, 170); w = h = 0.75; } }
  else if (kind === 'give') { g.save(); g.translate(0, -26); tri(146, red, true); tri(S.cc === 'US' || S.cc === 'CA' ? 112 : 104, S.lf === yel ? yel : white, true); g.restore(); if (S.gw) text(S.gw, S.gw.length > 6 ? 30 : 44, red, 76); shape = 'tri'; w = h = 0.9; }
  else if (kind === 'noentry') { circle(126, red); g.fillStyle = white; g.fillRect(38, 108, 180, 40); if (S.cc === 'US' || S.cc === 'CA') { text('DO NOT', 30, white, 80); text('ENTER', 30, white, 182); } }
  else if (kind === 'closed') { prohib(); }
  else if (kind === 'nocar') { prohib(); g.fillStyle = black; g.fillRect(78, 112, 100, 34); g.fillRect(96, 92, 62, 26); for (const x of [96, 160]) { g.beginPath(); g.arc(x, 150, 13, 0, 7); g.fill(); } }
  else if (kind === 'nopass' || kind === 'nopassx') { if (S.wn === 'd' && (S.cc === 'US' || S.cc === 'CA')) { g.beginPath(); g.moveTo(10, 40); g.lineTo(246, 128); g.lineTo(10, 216); g.closePath(); g.fillStyle = yel; g.fill(); text('NO PASSING', 28, black, 116, 104); text('ZONE', 30, black, 150, 96); shape = 'rect'; w = 0.9; h = 0.6; }
    else { if (kind === 'nopass') prohib(); else { circle(126, white); g.strokeStyle = black; g.lineWidth = 4; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.stroke(); }
      const car = (x, col) => { g.fillStyle = col; g.fillRect(x - 22, 96, 44, 76); g.fillRect(x - 16, 82, 32, 20); }; car(96, kind === 'nopass' ? red : '#6a6a6a'); car(160, kind === 'nopass' ? black : '#6a6a6a');
      if (kind === 'nopassx') { g.strokeStyle = black; g.lineWidth = 9; for (const q of [-12, 0, 12]) { g.beginPath(); g.moveTo(44 + q, 212 + q); g.lineTo(212 + q, 44 + q); g.stroke(); } } } }
  else if (kind === 'prio' || kind === 'priox') { g.save(); g.translate(128, 128); g.rotate(Math.PI / 4); g.fillStyle = white; g.fillRect(-88, -88, 176, 176); g.fillStyle = black; g.fillRect(-84, -84, 168, 168); g.fillStyle = white; g.fillRect(-76, -76, 152, 152); g.fillStyle = yel; g.fillRect(-56, -56, 112, 112); g.restore();
    if (kind === 'priox') { g.strokeStyle = black; g.lineWidth = 14; g.beginPath(); g.moveTo(70, 186); g.lineTo(186, 70); g.stroke(); } shape = 'dia'; w = h = 0.75; }
  else if (kind === 'round' || kind === 'mand') { circle(126, white); circle(120, blue); g.strokeStyle = white; g.lineWidth = 22; g.beginPath();
    if (kind === 'round') { for (let q = 0; q < 3; q++) { const a0 = q * 2.094 + 0.35, a1 = a0 + 1.5; g.beginPath(); g.arc(128, 128, 60, a0, a1); g.stroke(); const ax = 128 + Math.cos(a1) * 60, az = 128 + Math.sin(a1) * 60, tx = -Math.sin(a1), tz = Math.cos(a1); g.fillStyle = white; g.beginPath(); g.moveTo(ax + tx * 26, az + tz * 26); g.lineTo(ax + Math.cos(a1) * 22, az + Math.sin(a1) * 22); g.lineTo(ax - Math.cos(a1) * 22, az - Math.sin(a1) * 22); g.closePath(); g.fill(); } } else { g.moveTo(128, 200); g.lineTo(128, 80); g.stroke(); g.fillStyle = white; g.beginPath(); g.moveTo(128, 50); g.lineTo(170, 96); g.lineTo(86, 96); g.closePath(); g.fill(); } }
  else if (kind === 'park') { g.fillStyle = white; g.fillRect(0, 0, 256, 256); g.fillStyle = blue; g.fillRect(8, 8, 240, 240); text('P', 190, white, 134); shape = 'rect'; }
  else if (kind === 'nostop') { circle(126, red); circle(100, blue); g.strokeStyle = red; g.lineWidth = 26; g.beginPath(); g.moveTo(58, 58); g.lineTo(198, 198); g.moveTo(198, 58); g.lineTo(58, 198); g.stroke(); }
  else if (kind === 'xing') { g.fillStyle = white; g.fillRect(0, 0, 256, 256); g.fillStyle = blue; g.fillRect(8, 8, 240, 240); g.beginPath(); g.moveTo(128, 30); g.lineTo(228, 220); g.lineTo(28, 220); g.closePath(); g.fillStyle = white; g.fill(); rw82Sym(g, 'ped', 128, 150); shape = 'rect'; }
  else if (kind === 'mh' || kind === 'mw' || kind === 'mwd') { prohib(); const u = kind === 'mw' ? (fig ? fig + 't' : '') : fig ? fig + 'm' : ''; text(u, u.length > 4 ? 60 : 76, black, 132); if (kind === 'mh') { g.fillStyle = black; for (const y of [50, 206]) { g.beginPath(); g.moveTo(128, y + (y < 128 ? 22 : -22)); g.lineTo(108, y); g.lineTo(148, y); g.closePath(); g.fill(); } } }
  else if (kind === 'chev') { const C2 = S.ch; g.fillStyle = C2[0]; g.fillRect(0, 0, 256, 256); g.fillStyle = C2[1]; g.beginPath(); const dd = o.dir === 'L' ? -1 : 1; g.moveTo(128 - 40 * dd, 40); g.lineTo(128 + 40 * dd, 128); g.lineTo(128 - 40 * dd, 216); g.lineTo(128 - 10 * dd, 216); g.lineTo(128 + 70 * dd, 128); g.lineTo(128 - 10 * dd, 40); g.closePath(); g.fill(); shape = 'rect'; w = 0.6; h = 0.75; }
  else if (kind === 'xbuck') { // (a St Andrew's cross at the rails: red and white, the US's white with RAILROAD CROSSING)
    g.save(); g.translate(128, 128); for (const a of [Math.PI / 4, -Math.PI / 4]) { g.save(); g.rotate(a); g.fillStyle = S.cc === 'US' || S.cc === 'CA' || S.wn === 'd' ? white : red; g.fillRect(-124, -20, 248, 40); g.strokeStyle = S.cc === 'US' || S.cc === 'CA' ? black : red; g.lineWidth = 4; g.strokeRect(-124, -20, 248, 40);
      if (!(S.cc === 'US' || S.cc === 'CA' || S.wn === 'd')) { g.fillStyle = white; for (let q = -100; q < 100; q += 66) g.fillRect(q, -20, 33, 40); } g.restore(); } g.restore(); shape = 'rect'; w = h = 1.2; }
  else if (kind.startsWith('warn:')) {
    if (S.wn === 'd') { dia(124, black); dia(114, yel); rw82Sym(g, sym, 128, 128, o.dir || o.sub); shape = 'dia'; w = h = 0.75; }
    else { g.save(); g.translate(0, 26); g.lineJoin = 'round'; tri(146, S.wn === 'c' ? black : red); tri(S.wn === 'c' ? 130 : 108, S.wn === 'y' || S.wn === 'c' ? yel : white); g.restore(); rw82Sym(g, sym, 128, 166, o.dir || o.sub); shape = 'tri'; w = h = 0.9; } }
  else if (kind === 'town' || kind === 'townx') { const tb = S.tb; g.fillStyle = tb[0]; g.fillRect(0, 0, W, Hh); g.strokeStyle = tb[1]; g.lineWidth = 14; g.strokeRect(10, 10, W - 20, Hh - 20); text(String(o.name || '').slice(0, 26), 92, tb[2], Hh / 2 + 4);
    if (S.cc === 'US' || S.cc === 'CA') { text('CITY LIMIT', 40, tb[2], Hh - 42); }
    if (kind === 'townx') { g.strokeStyle = red; g.lineWidth = 16; g.beginPath(); g.moveTo(26, Hh - 30); g.lineTo(W - 26, 30); g.stroke(); } shape = 'rect'; w = 1.6; h = 0.8; }
  else if (kind === 'pass') { g.fillStyle = S.cc === 'JP' ? blue : white; g.fillRect(0, 0, W, Hh); g.strokeStyle = S.cc === 'JP' ? white : black; g.lineWidth = 10; g.strokeRect(9, 9, W - 18, Hh - 18); text(String(o.name || '').slice(0, 28), 70, S.cc === 'JP' ? white : black, 100); if (v) text((S.cc === 'US' ? Math.round(v * 3.28084) + ' ft' : Math.round(v) + ' m'), 56, S.cc === 'JP' ? white : black, 186); shape = 'rect'; w = 1.4; h = 0.7; }
  else if (kind === 'mile') { const mi = S.mi; // (a milestone: France's borne (its road's colour on top), Italy's, Germany's station sign, Japan's kilometre post, the US's mile marker; else a plain white post)
    if (mi === 'us') { g.fillStyle = green; g.fillRect(0, 0, 256, 256); g.strokeStyle = white; g.lineWidth = 8; g.strokeRect(8, 8, 240, 240); text('MILE', 54, white, 70); text(fig || '', 110, white, 172); }
    else if (mi === 'fr') { g.fillStyle = white; g.fillRect(0, 0, 256, 256); g.fillStyle = /^N/.test(o.sub || '') ? red : yel; g.fillRect(0, 0, 256, 92); text(String(o.sub || '').slice(0, 8), 54, /^N/.test(o.sub || '') ? white : black, 48); text(fig || '', 96, black, 170); }
    else if (mi === 'jp') { g.fillStyle = white; g.fillRect(0, 0, 256, 256); g.strokeStyle = black; g.lineWidth = 8; g.strokeRect(8, 8, 240, 240); text(fig || '', 110, black, 140); }
    else { g.fillStyle = white; g.fillRect(0, 0, 256, 256); g.strokeStyle = black; g.lineWidth = 6; g.strokeRect(6, 6, 244, 244); if (o.sub) text(String(o.sub).slice(0, 8), 50, black, 60); text(fig || '', 96, black, o.sub ? 164 : 132); }
    shape = 'rect'; w = 0.36; h = 0.36; }
  else if (kind === 'guide') { g.fillStyle = S.cc === 'IT' ? white : yel; g.fillRect(0, 0, 256, 256); if (S.cc === 'IT') { g.fillStyle = red; g.fillRect(0, 0, 256, 60); g.fillRect(0, 196, 256, 60); } g.fillStyle = black; g.beginPath(); g.moveTo(236, 128); g.lineTo(190, 88); g.lineTo(190, 168); g.closePath(); g.fill(); text(String(o.name || '').slice(0, 14), 44, black, 128, 108); shape = 'rect'; w = 0.8; h = 0.25; }
  else return null;
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4; return TEX[key] = { tex, key, shape, w, h };
}
// ---- the signs placed ----
function rw82Signs(T, SB) {
  const C = T.real, P = T.pts, N = P.length; if (!C) return 0; const cc = (C.cc || 'DE').toUpperCase(), S = rw82Style(cc), lht = RW59_LHT.test(cc), st = { mapped: 0, wsign: 0, implied: {}, skipped: 0, at: [] };
  const placed = [], near = (x, z, kind, r) => placed.some(q => (!kind || q.k === kind) && Math.hypot(q.x - x, q.z - z) < r), mark = (x, z, k) => placed.push({ x, z, k });
  // (a sign of a kind already standing near course point i for that way of travel - or a mapped one, for either way)
  const has = (i, kind, dir, r) => near(P[i].x, P[i].z, kind + 'M', r) || near(P[i].x, P[i].z, kind + (dir > 0 ? '+' : '-'), r);
  const add = (spot, F) => { SB.add(spot, F.key, F.shape, F.w, F.h, { tex: F.tex, key: F.key }); if (st.at.length < 400) st.at.push([+spot.x.toFixed(1), +spot.z.toFixed(1), spot.i, F.key.split(':').slice(2, 4).join(':'), +spot.th.toFixed(3), +(spot.yb || 0).toFixed(2)]); }; // (where each stands and faces, for a look at it)
  // (a mapped sign: on the side of each approach it is for, facing it; its boards one over another, the lowest 2 m up)
  const mapped = (o, list, name) => { const faces = list.map(s => rw82Face(s.kind, s.v, s.ctry || cc, { dir: s.dir, name })).filter(Boolean); if (!faces.length) return 0; let n = 0;
    for (const h of rw59Approaches(T, o).slice(0, 2)) { const at = rw59At(T, o, h, 0.6), g = T.fieldAt(at.x, at.z), i = g && g.np && g.np.i >= 0 ? g.np.i : 0, fy = groundY(T, at.x, at.z); if (rw69OnRoad(T, at.x, at.z, 0.25)) continue;
      let yb = fy + (faces[0].shape === 'rect' && faces[0].w > 1 ? 1.5 : 2.0); for (let q = faces.length - 1; q >= 0; q--) { const F = faces[q]; add({ i, x: at.x, z: at.z, fy, yb, th: h + Math.PI, sd: 1 }, F); yb += F.h + 0.08; n++; } for (const s of list) mark(o.x, o.z, s.kind + 'M'); }
    return n; };
  const BH = new SHash(60); for (const b of C.bld || []) BH.add(b.cx, b.cz, 1); const dens = (x, z) => { let m = 0; BH.query(x, z, 120, () => { m++; }); return m; };
  // the map's signs on points (round 59's), and those it hangs on ways
  for (const o of (C.pt || []).concat((C.sg || []).filter(q => q.k === 'wsign').map(q => Object.assign({ k: 'sign', dd: 'f' }, q)))) {
    if (o.k !== 'sign' && o.k !== 'stop' && o.k !== 'giveway') continue;
    let list = o.k === 'stop' ? [{ kind: 'stop' }] : o.k === 'giveway' ? [{ kind: 'give' }] : rw82Parse(o.ts, cc); if (!list.length) { st.skipped++; continue; }
    list = list.map(s => s.kind === 'lim' && s.v == null && o.ms ? Object.assign({}, s, { v: o.ms }) : s).slice(0, 3);
    const town = list.find(s => s.kind === 'town' || s.kind === 'townx');
    if (town) { // (a town's board: its name toward those coming in, crossed out toward those leaving - one board, two faces)
      const h0 = o.rh != null ? o.rh : rw59Approaches(T, o)[0] || 0, hin = dens(o.x + Math.sin(h0) * 150, o.z + Math.cos(h0) * 150) >= dens(o.x - Math.sin(h0) * 150, o.z - Math.cos(h0) * 150) ? h0 : h0 + Math.PI;
      const at = rw59At(T, o, hin, 0.6), g = T.fieldAt(at.x, at.z), i = g && g.np && g.np.i >= 0 ? g.np.i : 0, fy = groundY(T, at.x, at.z); if (rw69OnRoad(T, at.x, at.z, 0.25)) continue;
      const nm = o.nm || rw82PlaceName(C, o.x + Math.sin(hin) * 300, o.z + Math.cos(hin) * 300);
      for (const [k, th] of [['town', hin + Math.PI], ['townx', hin]]) { if (o.cl === 'b' && k === 'townx' || o.cl === 'e' && k === 'town') continue; const F = rw82Face(k, null, cc, { name: nm }); if (!F) continue; SB.add({ i, x: at.x + Math.sin(th) * 0.03, z: at.z + Math.cos(th) * 0.03, fy, yb: fy + 1.5, th, sd: 1 }, F.key, 'rect', F.w, F.h, { tex: F.tex, key: F.key, two: true }); /* (each face a little in front of the other's back) */ st.mapped++; if (st.at.length < 400) st.at.push([+at.x.toFixed(1), +at.z.toFixed(1), i, k, +th.toFixed(3), +(fy + 1.5).toFixed(2)]); }
      mark(o.x, o.z, 'townM'); continue; }
    const n = mapped(o, list, o.nm); if (o.k === 'sign' && o.ts && C.sg && o.rh != null && o.dd === 'f') st.wsign += n; else st.mapped += n; }
  // ---- what the map's road tags put along the course ----
  const RACE = (C.ways || []).filter(w => (w.t || {}).highway === 'raceway').length > (C.ways || []).length / 2; // (a circuit: no road signs on its track)
  const NT = C.nt || {}, tagsAt = i => { const p = P[i], W = C.ways && C.r && C.r.w ? C.ways[C.r.w[clamp(p.rwv | 0, 0, C.r.w.length - 1)]] : null; if (!W) return null; return { W, t: Object.assign({}, W.t || {}, NT[W.id] || NT[+W.id] || {}) }; };
  // (whether the course runs along its way's own direction there)
  const fwdAt = (i, W) => { const p = P[i]; let best = 1e18, bh = 0; for (let k = 0; k + 1 < W.x.length; k++) { const ax = W.x[k], az = W.z[k], ex = W.x[k + 1] - ax, ez = W.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((p.x - ax) * ex + (p.z - az) * ez) / L2, 0, 1), d = Math.hypot(p.x - ax - ex * t, p.z - az - ez * t); if (d < best) { best = d; bh = Math.atan2(ex, ez); } } return Math.cos(bh - p.h) >= 0; };
  // (a sign beside course point i for the traffic going along the course (dir 1) or against it (-1), on its own side)
  const put = (i, dir, faces, kind, yb0) => { faces = faces.filter(Boolean); if (!faces.length) return false; const sd = (dir > 0) !== lht ? -1 : 1;
    for (let t = 0; t < 5; t++) { const j = clamp(Math.round(i + (t % 2 ? -1 : 1) * Math.ceil(t / 2) * 2 * dir), 2, N - 3), sp = signSpot(T, j, sd, { w: faces[0].w, yb: yb0 || 2.0, yaw: dir > 0 ? 0 : Math.PI });
      if (!sp) continue; let yb = sp.yb; for (let q = faces.length - 1; q >= 0; q--) { const F = faces[q]; add(Object.assign({}, sp, { yb }), F); yb += F.h + 0.08; } mark(sp.x, sp.z, kind + (dir > 0 ? '+' : '-')); st.implied[kind] = (st.implied[kind] || 0) + 1; return true; } return false; };
  const two = !(C.kind === 'loop' && RACE) && !(C.ways || []).every(w => /^(yes|true|1)$/.test(String((w.t || {}).oneway || '')));
  if (!RACE && C.r && C.r.w && C.ways) {
    // the limits for each way of travel along the course, point by point (km/h; 'none'; null where the map says nothing),
    // and whether each comes of a town's rule
    const limOf = (i, dir) => { const A = tagsAt(i); if (!A) return null; const f = fwdAt(i, A.W) === (dir > 0), v = (f ? A.t.msf : A.t.msb) || A.t.ms; if (!v) return null; if (/^none$/i.test(v)) return 'none'; const n = rwSpeedOf(v); return n > 0 ? n : null; };
    const urbanAt = i => { const A = tagsAt(i); return !!(A && /urban/i.test(A.t.mst || '')); };
    for (const dir of two ? [1, -1] : [1]) {
      let prev = null, prevI = -1;
      for (let s = 0; s < N; s++) { const i = dir > 0 ? s : N - 1 - s, v = limOf(i, dir); if (v == null) continue;
        if (prev != null && v !== prev) {
          let uIn = urbanAt(i), uOut = urbanAt(clamp(i - dir * 3, 0, N - 1));
          // (where the map does not say a town's rule sets it: a limit changing to or from the country's town limit at the
          // edge of the built-up land - its houses close on one side, few on the other - is that town's boundary, where its
          // boards stand and set the limit themselves)
          const UL = RW82_URB[cc]; if (uIn === uOut && UL && (v === UL || prev === UL) && v !== prev) { const k = Math.round(150 / STEP), a = P[clamp(i + dir * k, 0, N - 1)], b = P[clamp(i - dir * k, 0, N - 1)], dA = dens(a.x, a.z), dB = dens(b.x, b.z);
            if (v === UL && (prev === 'none' || prev > UL) && dA >= 6 && dA >= 2 * dB + 2) uIn = true; else if (prev === UL && (v === 'none' || v > UL) && dB >= 6 && dB >= 2 * dA + 2) uOut = true; }
          if (uIn !== uOut && !has(i, 'town', dir, 60)) { // (a town begins or ends here: its board, its name the nearest place on its side)
            const ahead = clamp(i + dir * 60, 0, N - 1), nm = rw82PlaceName(C, uIn ? P[ahead].x : P[clamp(i - dir * 60, 0, N - 1)].x, uIn ? P[ahead].z : P[clamp(i - dir * 60, 0, N - 1)].z);
            if (nm) { put(i, dir, [rw82Face(uIn ? 'town' : 'townx', null, cc, { name: nm })], 'town', 1.5);
              // (leaving it for a limit other than the country's own out of towns: that limit's sign there too)
              if (!uIn && typeof v === 'number' && v !== RW82_RURAL[cc]) put(clamp(i + dir * Math.round(6 / STEP), 2, N - 3), dir, [rw82Face('lim', S.mph ? Math.round(v / 1.609) : v, cc)], 'lim'); }
            else if (!has(i, 'lim', dir, 40)) put(i, dir, [rw82Face(v === 'none' ? 'endall' : 'lim', v === 'none' ? null : v, cc)], 'lim');
          } else if (!has(i, 'lim', dir, 40) && !has(i, 'town', dir, 40)) { // (a zone's limit: the zone's sign going in, its end coming out)
            const zIn = /zone/i.test((tagsAt(i) || { t: {} }).t.mst || ''), zOut = /zone/i.test((tagsAt(clamp(i - dir * 3, 0, N - 1)) || { t: {} }).t.mst || '');
            put(i, dir, [v === 'none' ? rw82Face('endall', null, cc) : zIn && !zOut ? rw82Face('zone', v, cc) : zOut && !zIn && typeof prev === 'number' ? rw82Face('limx', prev, cc) : rw82Face('lim', S.mph ? Math.round(v / 1.609) : v, cc)], 'lim');
            if (zOut && !zIn && typeof v === 'number' && v !== RW82_URB[cc] && v !== RW82_RURAL[cc]) put(clamp(i + dir * Math.round(6 / STEP), 2, N - 3), dir, [rw82Face('lim', S.mph ? Math.round(v / 1.609) : v, cc)], 'lim'); } }
        prev = v; prevI = i; } }
    // (overtaking forbidden along a stretch: the sign where it starts, its end where it stops; a height, weight or width
    // limit or a hazard where the way that carries it starts, for each way of travel)
    for (const dir of two ? [1, -1] : [1]) { let inNo = false, startI = -1, lastW = null, last = null;
      for (let s = 0; s < N; s++) { const i = dir > 0 ? s : N - 1 - s, A = tagsAt(i); if (!A) continue; const f = fwdAt(i, A.W) === (dir > 0), ot = String(A.t.ot || ''), no = ot === 'no' || (ot === 'forward' && !f) || (ot === 'backward' && f);
        if (no && !inNo) { inNo = true; startI = i; if (!has(i, 'nopass', dir, 50)) put(i, dir, [rw82Face('nopass', null, cc)], 'nopass'); }
        else if (!no && inNo) { inNo = false; if (Math.abs(i - startI) * STEP > 80 && S.cc !== 'US') put(i, dir, [rw82Face('nopassx', null, cc)], 'nopassx'); }
        if (A.W !== lastW) { lastW = A.W; const cur = { mh: A.t.mh, mw: A.t.mw, mwd: A.t.mwd, hz: A.t.hz }, was = last; last = cur; if (!was) continue; // (where a limit or a hazard begins, not at each of the map's ways it runs on)
          const fs = []; if (cur.mh && cur.mh !== was.mh) fs.push(rw82Face('mh', A.t.mh, cc)); if (cur.mw && cur.mw !== was.mw) fs.push(rw82Face('mw', A.t.mw, cc)); if (cur.mwd && cur.mwd !== was.mwd) fs.push(rw82Face('mwd', A.t.mwd, cc));
          if (A.t.hz && cur.hz !== was.hz) { const hz = String(A.t.hz).split(';')[0], sym = { curves: 'dcurve', curve: 'curve', falling_rocks: 'rocks', landslide: 'rocks', rockfall: 'rocks', animal_crossing: 'deer', deer: 'deer', cattle: 'cow', children: 'kids', school_zone: 'kids', pedestrians: 'ped', cyclists: 'cycle', ice: 'snow', snow: 'snow', slippery: 'slip', bump: 'bump', dip: 'bump', road_narrows: 'narrow', roadworks: 'works', steep_incline: 'steepd' }[hz] || 'other'; fs.push(rw82Face('warn:' + sym, null, cc)); }
          if (fs.length && !has(i, 'limit', dir, 30)) put(i, dir, fs.slice(0, 2), 'limit'); } } }
    // (a level crossing: its St Andrew's crosses at the rails each way, and the warning ahead of it - 150 m out on the
    // open road, 50 m in a town)
    for (const q of (C.sg || []).filter(q => q.k === 'rlx')) { const f = T.fieldAt(q.x, q.z); if (!f || !f.np || f.np.spur || f.nd > f.np.w / 2 + 6) continue; const i0 = f.np.i;
      for (const dir of two ? [1, -1] : [1]) { put(clamp(i0 - dir * Math.round(5 / STEP), 2, N - 3), dir, [rw82Face('xbuck', null, cc)], 'rail', 1.6); const ahead = (P[i0].set === 'village' ? 50 : 150) / STEP; if (!has(clamp(Math.round(i0 - dir * ahead), 0, N - 1), 'warn', dir, 30)) put(clamp(Math.round(i0 - dir * ahead), 2, N - 3), dir, [rw82Face('warn:rail', null, cc)], 'warn'); } }
    // (a hazard the map marks at a point beside the course: its warning for the traffic toward it)
    // (a curve's way, for the traffic going along the course (dir 1) or against it: from the road's own bend there)
    const turnAt = (i, dir) => { const k = Math.round(30 / STEP), a = P[clamp(i - k, 0, N - 1)].h, b = P[clamp(i + k, 0, N - 1)].h, t = wrapAngle(b - a) * dir; return t > 0 ? 'L' : 'R'; };
    for (const q of (C.sg || []).filter(q => q.k === 'hz')) { const f = T.fieldAt(q.x, q.z); if (!f || !f.np || f.np.spur || f.nd > f.np.w / 2 + 25) continue; const sym = { curve: 'curve', curves: 'dcurve', falling_rocks: 'rocks', animal_crossing: 'deer', children: 'kids', ice: 'snow', slippery: 'slip', roadworks: 'works', landslide: 'rocks' }[q.ty] || 'other';
      for (const dir of q.dd === 'f' ? [1] : q.dd === 'b' ? [-1] : two ? [1, -1] : [1]) { const j = clamp(f.np.i - dir * Math.round(40 / STEP), 2, N - 3); if (has(j, 'warn', dir, 60)) continue; put(j, dir, [rw82Face('warn:' + sym, null, cc, { dir: /curve/.test(sym) ? turnAt(f.np.i, dir) : undefined })], 'warn'); } }
    // (a one-way road the course may not turn into: no entry at its mouth, facing the course)
    for (const n of C.net || []) { if (n.own || n.foot || !n.one || !n.x || n.x.length < 2) continue; for (const [a, b, lastEnd] of [[0, 1, false], [n.x.length - 1, n.x.length - 2, true]]) {
        const f = T.fieldAt(n.x[a], n.z[a]); if (!f || !f.np || f.np.spur || f.nd > f.np.w / 2 + 4) continue; const intoCourse = (n.one > 0) === lastEnd; if (!intoCourse) continue;
        const h = Math.atan2(n.x[a] - n.x[b], n.z[a] - n.z[b]), o = { x: n.x[a] - Math.sin(h) * 4, z: n.z[a] - Math.cos(h) * 4, ww: n.w || 5 }, at = rw59At(T, o, h + Math.PI, 0.5), g2 = T.fieldAt(at.x, at.z);
        if (near(at.x, at.z, 'noentry', 15) || rw69OnRoad(T, at.x, at.z, 0.25)) continue; const F = rw82Face('noentry', null, cc), fy = groundY(T, at.x, at.z); add({ i: g2 && g2.np && g2.np.i >= 0 ? g2.np.i : f.np.i, x: at.x, z: at.z, fy, yb: fy + 2, th: h, sd: 1 }, F); mark(at.x, at.z, 'noentry'); st.implied.noentry = (st.implied.noentry || 0) + 1; } }
  }
  // (a mountain pass: its name and height on a board by the road at the top; a milestone: its distance, low by the road)
  for (const q of C.sg || []) { if (q.k !== 'pass' && q.k !== 'mile' || (q.k === 'pass' && !q.nm)) continue; const f = T.fieldAt(q.x, q.z); if (!f || !f.np || f.np.spur || f.nd > f.np.w / 2 + 30) continue;
    const F = q.k === 'pass' ? rw82Face('pass', q.ele, cc, { name: q.nm }) : rw82Face('mile', q.ds != null ? parseFloat(q.ds) : null, cc, { sub: q.rf }); if (!F) continue;
    const lat = (q.x - f.np.x) * Math.cos(f.np.h) - (q.z - f.np.z) * Math.sin(f.np.h), sd = lat >= 0 ? 1 : -1, sp = signSpot(T, f.np.i, sd, { w: F.w, yb: q.k === 'pass' ? 1.4 : 0.35, yaw: (sd > 0) !== lht ? Math.PI : 0 });
    if (sp) { add(sp, F); st.implied[q.k] = (st.implied[q.k] || 0) + 1; } }
  // (a guidepost the map has by the road: its post and boards where the path leaves it)
  for (const q of C.sg || []) { if (q.k !== 'guide') continue; const f = T.fieldAt(q.x, q.z); if (!f || !f.np || f.np.spur || f.nd > f.np.w / 2 + 12) continue; const F = rw82Face('guide', null, cc, { name: q.nm || '' }); if (!F) continue;
    const lat = (q.x - f.np.x) * Math.cos(f.np.h) - (q.z - f.np.z) * Math.sin(f.np.h), sd = lat >= 0 ? 1 : -1, sp = signSpot(T, f.np.i, sd, { w: F.w, yb: 1.6, yaw: Math.PI / 2 * sd });
    if (sp) { add(sp, F); add(Object.assign({}, sp, { yb: sp.yb + 0.32, th: sp.th + Math.PI * 0.85 }), F); st.implied.guide = (st.implied.guide || 0) + 1; } }
  T.rwSigns82 = st; return st.mapped + st.wsign + Object.values(st.implied).reduce((a, b) => a + b, 0);
}
// (the name of the nearest place the map names, within 2.5 km of (x, z): a village or town before a hamlet)
function rw82PlaceName(C, x, z) { let best = null, bd = 1e18; for (const q of C.sg || []) { if (q.k !== 'place') continue; const w = /^(city|town|village)$/.test(q.ty) ? 1 : /^(suburb|hamlet|quarter)$/.test(q.ty) ? 1.6 : 2.5, d = Math.hypot(q.x - x, q.z - z) * w; if (d < bd && d < 2500 * w) { bd = d; best = q.nm; } } return best; }
