/* زخارف المتجر: بيتملا أي عنصر فيه data-orn بالرسم المناسب */
(function () {
  'use strict';
  var LEAF = 'M0 0C6 -9 20 -9 26 0C20 9 6 9 0 0Z';
  function leaf(x, y, rot, s) {
    s = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')">' +
      '<path d="' + LEAF + '" fill="rgba(179,137,63,.10)"/><path d="M1 0H24" stroke-width=".7" opacity=".55"/></g>';
  }
  function flower(x, y, r, petals) {
    petals = petals || 5;
    var out = '<g transform="translate(' + x + ' ' + y + ')">';
    for (var i = 0; i < petals; i++) {
      out += '<ellipse cx="0" cy="' + (-r * .62) + '" rx="' + (r * .34) + '" ry="' + (r * .62) +
        '" transform="rotate(' + (360 / petals * i) + ')" fill="rgba(111,33,55,.14)" stroke-width=".7"/>';
    }
    return out + '<circle r="' + (r * .24) + '" fill="rgba(179,137,63,.5)" stroke="none"/></g>';
  }
  var ORN = {
    corner: '<svg class="orn orn--corner" viewBox="0 0 124 124" aria-hidden="true">' +
      '<path d="M2 122A118 118 0 0 1 122 2"/><path d="M8 108A96 96 0 0 1 108 8" opacity=".65"/>' +
      '<path d="M16 96A78 78 0 0 1 96 16" opacity=".35" stroke-dasharray="2 4"/>' +
      leaf(18, 84, 62, 1) + leaf(42, 46, 34, .9) + leaf(84, 18, 6, 1) +
      flower(30, 62, 9) + flower(62, 30, 9) + '</svg>',
    divider: '<svg class="orn" viewBox="0 0 260 40" aria-hidden="true">' +
      '<g><path d="M128 20C108 20 100 7 82 11C64 15 58 27 40 23"/>' +
      leaf(104, 14, -20, .8) + leaf(88, 12, 12, .7) + leaf(60, 22, -6, .8) + leaf(46, 23, 16, .6) + '</g>' +
      '<g transform="translate(260 0) scale(-1 1)"><path d="M128 20C108 20 100 7 82 11C64 15 58 27 40 23"/>' +
      leaf(104, 14, -20, .8) + leaf(88, 12, 12, .7) + leaf(60, 22, -6, .8) + leaf(46, 23, 16, .6) + '</g>' +
      '<path d="M130 9L136 20L130 31L124 20Z" fill="rgba(179,137,63,.55)" stroke-width=".8"/>' +
      '<path d="M96 20H118M142 20H164" opacity=".5" stroke-dasharray="1 3"/></svg>',
    band: '<svg viewBox="0 0 120 24" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><pattern id="bndP" width="26" height="24" patternUnits="userSpaceOnUse">' +
      '<path d="M0 12H26" stroke="rgba(179,137,63,.28)" stroke-width=".7"/>' +
      '<path d="M13 4.5l5 7.5-5 7.5-5-7.5z" fill="rgba(179,137,63,.14)" stroke="rgba(179,137,63,.45)" stroke-width=".7"/>' +
      '<circle cx="0" cy="12" r="1.1" fill="rgba(111,33,55,.3)" stroke="none"/>' +
      '<circle cx="26" cy="12" r="1.1" fill="rgba(111,33,55,.3)" stroke="none"/></pattern></defs>' +
      '<rect width="120" height="24" fill="url(#bndP)"/></svg>',
    medallion: '<svg viewBox="0 0 120 120" aria-hidden="true" class="orn">' +
      '<circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="50" stroke-width=".7" opacity=".6" stroke-dasharray="1 4"/>' +
      flower(60, 60, 22, 8) + '<circle cx="60" cy="60" r="3.4" fill="rgba(111,33,55,.55)" stroke="none"/>' +
      leaf(60, 96, 90, .55) + leaf(60, 24, -90, .55) + leaf(24, 60, 0, .55) + leaf(96, 60, 180, .55) + '</svg>'
  };
  document.querySelectorAll('[data-orn]').forEach(function (el) {
    var k = el.getAttribute('data-orn');
    if (ORN[k]) el.innerHTML = ORN[k];
  });
})();
