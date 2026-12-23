/* Ink pictures: small pictures in one colour, printed in the same ink as the words beside them,
   instead of the shiny colour set that looks different on every phone and computer.
   <script src="../shared/ink-emoji/ink.js" data-for="Nunito, Fraunces"></script>
   data-for names the typefaces the page already uses. Pictures where the colour itself matters
   (card suits, coloured dots and squares, hearts, flags) are not in the font and stay as they were.
   Glyphs are Noto Emoji, SIL Open Font License 1.1, in OFL.txt. */
(function () {
  var me = document.currentScript, src = me.src.replace(/ink\.js.*$/, 'ink-emoji.woff2');
  var RANGE = ',U+231A,U+2328,U+23CF,U+23E9-23EA,U+23EC-23F3,U+23F8-23FA,U+2600-2601,U+2604,U+2611,U+2615,U+2618,U+2620,U+2622-2623,U+2639-263A,U+2640,U+2642,U+265F,U+2668,U+267F,U+2693-2697,U+2699,U+26A0-26A1,U+26B0-26B1,U+26BD-26BE,U+26C4-26C5,U+26C8,U+26CF,U+26D1,U+26D3-26D4,U+26F0-26F3,U+26F5,U+26FA,U+26FD,U+2702,U+2705,U+2708-270B,U+270D,U+270F,U+2712,U+2714,U+2716,U+271D,U+2728,U+2733,U+2744,U+274C,U+2753-2754,U+2757,U+2795-2797,U+27B0,U+27BF,U+2B05-2B07,U+2B50,U+2B55,U+1F170-1F171,U+1F17E,U+1F195,U+1F300,U+1F303,U+1F305-1F30D,U+1F310-1F319,U+1F31F-1F321,U+1F324,U+1F327-1F328,U+1F32A-1F32E,U+1F330-1F344,U+1F347-1F348,U+1F34A,U+1F34C-1F34F,U+1F351-1F357,U+1F35A-1F35C,U+1F35E-1F360,U+1F362-1F363,U+1F366,U+1F369-1F36D,U+1F36F-1F373,U+1F379,U+1F37C-1F37D,U+1F380-1F385,U+1F388-1F38B,U+1F38D,U+1F38F,U+1F392-1F393,U+1F396-1F397,U+1F399-1F39B,U+1F39E-1F39F,U+1F3A1,U+1F3A3-1F3A5,U+1F3A7-1F3AA,U+1F3AC-1F3B0,U+1F3B2,U+1F3B4-1F3BC,U+1F3BE,U+1F3C0-1F3C1,U+1F3C3-1F3C8,U+1F3CA-1F3CB,U+1F3CE,U+1F3D3-1F3D7,U+1F3D9-1F3DD,U+1F3E0-1F3E2,U+1F3E5,U+1F3EA-1F3EB,U+1F3ED-1F3F0,U+1F3F3-1F3F4,U+1F3F7,U+1F400-1F401,U+1F404,U+1F406-1F408,U+1F40A-1F40B,U+1F40D-1F40E,U+1F410-1F412,U+1F414-1F416,U+1F418-1F424,U+1F426-1F428,U+1F42A,U+1F42C-1F431,U+1F433-1F43C,U+1F43E-1F444,U+1F446-1F447,U+1F449,U+1F44B,U+1F44D,U+1F44F,U+1F451-1F453,U+1F455,U+1F457,U+1F463,U+1F465,U+1F468-1F469,U+1F46E,U+1F475,U+1F477,U+1F47B-1F47C,U+1F47E,U+1F480,U+1F483,U+1F489-1F48A,U+1F48C-1F48E,U+1F494-1F495,U+1F49E,U+1F4A1-1F4AD,U+1F4AF-1F4B2,U+1F4B5,U+1F4B8,U+1F4BB-1F4BC,U+1F4BE-1F4BF,U+1F4C2,U+1F4C4-1F4C8,U+1F4CA-1F4D8,U+1F4DA-1F4DF,U+1F4E1-1F4E4,U+1F4E6,U+1F4F0-1F4F3,U+1F4F6-1F4F8,U+1F4FA,U+1F4FC,U+1F4FF-1F501,U+1F504,U+1F506-1F514,U+1F516-1F517,U+1F51F-1F529,U+1F52C-1F52E,U+1F532-1F533,U+1F536-1F538,U+1F53A-1F53B,U+1F54A,U+1F550,U+1F552,U+1F558,U+1F56F,U+1F573,U+1F575-1F57A,U+1F58C,U+1F590,U+1F5A5,U+1F5A8,U+1F5B1,U+1F5BC,U+1F5C2,U+1F5C4,U+1F5D1-1F5D2,U+1F5DC,U+1F5E1,U+1F5E3,U+1F5E8,U+1F5EF,U+1F5FA,U+1F5FC-1F5FD,U+1F5FF-1F600,U+1F604-1F605,U+1F607-1F60E,U+1F610,U+1F615,U+1F61E-1F624,U+1F628,U+1F62A-1F62D,U+1F630-1F631,U+1F634,U+1F636-1F637,U+1F63A-1F63C,U+1F63E-1F642,U+1F644,U+1F646,U+1F648-1F649,U+1F64C,U+1F64F,U+1F680,U+1F682,U+1F687,U+1F68C,U+1F691-1F692,U+1F695,U+1F697,U+1F69A,U+1F69C,U+1F6A2,U+1F6A4,U+1F6A6-1F6AB,U+1F6B0,U+1F6B2,U+1F6B6,U+1F6BF,U+1F6C1,U+1F6CB-1F6CF,U+1F6D1-1F6D2,U+1F6D6,U+1F6DD-1F6E3,U+1F6F0,U+1F6FA,U+1F90F-1F910,U+1F912,U+1F914,U+1F916-1F918,U+1F91A,U+1F91D,U+1F920-1F922,U+1F925,U+1F927,U+1F932-1F933,U+1F935,U+1F937-1F938,U+1F941,U+1F943-1F945,U+1F947-1F94A,U+1F94E-1F94F,U+1F951-1F952,U+1F954-1F958,U+1F95A-1F95D,U+1F962-1F964,U+1F966-1F969,U+1F96B-1F96D,U+1F970-1F971,U+1F973,U+1F975-1F976,U+1F97C-1F97E,U+1F981-1F98E,U+1F990,U+1F992-1F994,U+1F996-1F99A,U+1F99C-1F9A2,U+1F9A5-1F9A6,U+1F9A8-1F9A9,U+1F9AB,U+1F9AE,U+1F9B4,U+1F9B6-1F9B8,U+1F9BA,U+1F9C0-1F9C2,U+1F9C4-1F9C6,U+1F9C9-1F9CA,U+1F9CD-1F9CE,U+1F9D0-1F9D1,U+1F9D7-1F9D9,U+1F9DB,U+1F9DF-1F9E0,U+1F9E2-1F9E6,U+1F9E9-1F9EE,U+1F9F0-1F9F2,U+1F9F4-1F9F6,U+1F9F8-1F9FE,U+1FA70,U+1FA75,U+1FA77-1FA7A,U+1FA83-1FA84,U+1FA90-1FA91,U+1FA93,U+1FA95,U+1FA97,U+1FA99,U+1FA9C,U+1FA9E-1FA9F,U+1FAA2-1FAA3,U+1FAA5,U+1FAA7-1FAA8,U+1FAAA,U+1FAAD-1FAAE,U+1FAB1-1FAB6,U+1FAB8-1FABA,U+1FABD,U+1FAC0,U+1FAC2,U+1FAD0-1FAD1,U+1FAD7,U+1FAD9,U+1FADB,U+1FAE7,U+1FAF3';
  // A browser only joins two font files into one typeface when their weight, style and width are given in the same words,
  // so each picture face is a copy of the settings of a face the page already has.
  var WANT = (me.dataset.for || '').split(',').map(function (n) { return n.trim(); }).filter(Boolean), done = {};
  function join() {
    var css = ''; if (!document.fonts) return;
    document.fonts.forEach(function (f) {
      var n = f.family.replace(/["']/g, ''), k = [n, f.weight, f.style, f.stretch].join('|'); if (WANT.indexOf(n) < 0 || done[k]) return; done[k] = 1;
      css += "@font-face{font-family:'" + n + "';font-weight:" + f.weight + ';font-style:' + f.style + ';font-stretch:' + f.stretch + ";font-display:swap;src:url('" + src + "') format('woff2');unicode-range:" + RANGE + '}';
    });
    if (css) { var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); }
  }
  join(); document.addEventListener('DOMContentLoaded', join); addEventListener('load', join);
  // U+FE0F asks for the colour picture. It is dropped from what is shown, never from what is stored.
  var V = /\uFE0F/g, KEEP = /[\u2660-\u2667\u2764]\uFE0F/;
  function clean(n) {
    if (n.nodeType === 3) { if (n.data.indexOf('\uFE0F') >= 0 && !KEEP.test(n.data) && !(n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName))) n.data = n.data.replace(V, ''); }
    else if (n.nodeType === 1) { var w = document.createTreeWalker(n, 4), t, l = []; while ((t = w.nextNode())) if (t.data.indexOf('\uFE0F') >= 0) l.push(t); l.forEach(clean); }
  }
  new MutationObserver(function (m) { for (var i = 0; i < m.length; i++) { if (m[i].type === 'characterData') clean(m[i].target); else for (var j = 0; j < m[i].addedNodes.length; j++) clean(m[i].addedNodes[j]); } }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  clean(document.documentElement);
})();
