/* art.js: illustrations for "Christmas Special for a Monkey". Exposes window.Art (see design spec).
   Light: the moon sits upper right, so every asset gets a cool rim light on its upper-right edges
   and form shading that darkens toward the lower left. */
(function () {
  'use strict';

  var uid = 0;
  var RIM = '#e3f2ff';

  function svg(cls, vb, body, par, style) {
    return '<svg xmlns="http://www.w3.org/2000/svg" class="art ' + cls + '" viewBox="' + vb + '"' +
      (par ? ' preserveAspectRatio="' + par + '"' : '') + (style ? ' style="' + style + '"' : '') +
      ' aria-hidden="true" focusable="false">' + body + '</svg>';
  }
  function stops(list) {
    return list.map(function (s) {
      return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : '') + '/>';
    }).join('');
  }
  // Linear gradient, objectBoundingBox unless extra says otherwise
  function lin(id, x1, y1, x2, y2, st, extra) {
    return '<linearGradient id="' + id + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"' + (extra || '') + '>' + stops(st) + '</linearGradient>';
  }
  function rad(id, cx, cy, r, st, extra) {
    return '<radialGradient id="' + id + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"' + (extra || '') + '>' + stops(st) + '</radialGradient>';
  }
  function ids() {
    var k = 'art' + (++uid) + '-';
    return { k: k, u: function (n) { return 'url(#' + k + n + ')'; } };
  }

  /* ---------------- Monkey ---------------- */
  function monkey() {
    var I = ids(), k = I.k, u = I.u;
    var defs = '<defs>' +
      rad(k + 'fur', .64, .28, .85, [[0, '#c98554'], [.5, '#9a5a3c'], [1, '#6e3b2a']]) +
      rad(k + 'furB', .6, .25, .9, [[0, '#b46f47'], [.55, '#8c4f34'], [1, '#5e3123']]) +
      rad(k + 'rim', .34, .68, .74, [[0, RIM, 0], [.78, RIM, 0], [.92, RIM, .3], [1, RIM, .7]]) +
      lin(k + 'foot', 0, 0, 0, 1, [[0, '#fff0dc'], [.55, '#ffd9b3'], [1, '#e39f78']]) +
      '<clipPath id="' + k + 'head"><path d="' + HEAD + '"/></clipPath>' +
      rad(k + 'face', .58, .3, .8, [[0, '#fff1de'], [.5, '#ffd9b3'], [1, '#efae86']]) +
      rad(k + 'muz', .55, .3, .75, [[0, '#fff4e6'], [.7, '#ffe0c0'], [1, '#f6c29b']]) +
      rad(k + 'ear', .5, .45, .6, [[0, '#ffb3a1'], [.55, '#ffcfae'], [1, '#e9a57e']]) +
      rad(k + 'eye', .5, .7, .75, [[0, '#7a3b26'], [.45, '#3e1720'], [1, '#1c0a1a']]) +
      rad(k + 'blush', .5, .5, .5, [[0, '#ff8fab', .85], [.6, '#ff8fab', .4], [1, '#ff8fab', 0]]) +
      rad(k + 'hat', .7, .2, .9, [[0, '#ff6a8f'], [.45, '#e5295f'], [1, '#a3123f']]) +
      rad(k + 'snow', .62, .3, .75, [[0, '#ffffff'], [.6, '#eef1ff'], [1, '#c3c9ee']]) +
      lin(k + 'shade', 0, 0, 0, 1, [[0, '#3a1440', .45], [1, '#3a1440', 0]]) +
      '<clipPath id="' + k + 'torso"><path d="' + TORSO + '"/></clipPath>' +
      '</defs>';

    var tailSegs = [[74, 194, 48, 208, 18, 194, 20, 166], [20, 166, 22, 142, 48, 136, 51, 152], [51, 152, 53, 163, 41, 167, 37, 158]];
    var tail = '<g class="m-tail">' +
      '<path d="' + taper(tailSegs, 12, 5.5, 14) + '" fill="' + u('furB') + '"/>' +
      '<path d="M66 198C46 203 28 192 26 172" fill="none" stroke="#d08a5a" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M25 152C30 140 44 139 48 147" fill="none" stroke="' + RIM + '" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"/>' +
      '</g>';

    var feet = '<g class="m-feet">' + foot(80, -1) + foot(120, 1) + '</g>';
    function foot(x, s) {
      return '<path d="M' + (x - 16) + ' 216C' + (x - 16) + ' 207 ' + (x - 7) + ' 204 ' + x + ' 204C' + (x + 9) + ' 204 ' + (x + 17) + ' 209 ' + (x + 17) + ' 215C' + (x + 17) + ' 219 ' + (x + 13) + ' 220 ' + x + ' 220C' + (x - 12) + ' 220 ' + (x - 16) + ' 219 ' + (x - 16) + ' 216Z" fill="' + u('foot') + '"/>' +
        '<path d="M' + (x + 6 * s - 4) + ' 214.5q2 -3 4 0M' + (x - 4 * s - 2) + ' 215q2 -3 4 0" fill="none" stroke="#d99170" stroke-width="1.3" stroke-linecap="round"/>';
    }

    var torso = '<path d="' + TORSO + '" fill="' + u('fur') + '"/>' +
      '<path d="' + lens(100, 176, 39.5, 34, 105, 235, 8) + '" fill="#4a2418" opacity=".35"/>' +
      '<path d="' + lens(100, 176, 39.5, 34, -62, 48, 3.4) + '" fill="' + RIM + '" opacity=".6"/>' +
      '<g clip-path="' + u('torso') + '"><ellipse cx="100" cy="146" rx="34" ry="12" fill="#5e3123" opacity=".5"/></g>' +
      '<ellipse cx="100" cy="183" rx="22" ry="19" fill="' + u('face') + '"/>';

    // Idle: hands clasped in front of the tummy. Jumping: a second pair raised beside the face.
    var armsDown = '<g class="m-arms-down">' +
      '<path d="M77 151C67 164 72 181 92 185M123 151C133 164 128 181 108 185" fill="none" stroke="' + u('fur') + '" stroke-width="12.5" stroke-linecap="round"/>' +
      '<path d="M125 154C131 164 130 175 121 181" fill="none" stroke="' + RIM + '" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round"/>' +
      '<ellipse cx="94" cy="185" rx="8" ry="6.8" fill="' + u('face') + '"/><ellipse cx="106" cy="185" rx="8" ry="6.8" fill="' + u('face') + '"/>' +
      '<path d="M100 180.5v8" stroke="#e2a07a" stroke-width="1.2" stroke-linecap="round"/>' +
      '</g>';
    function armUp(m) {
      function X(v) { return m < 0 ? v : 200 - v; }
      return '<g class="m-arm-up m-arm-up-' + (m < 0 ? 'l' : 'r') + '">' +
        '<path d="M' + X(70) + ' 142C' + X(54) + ' 132 ' + X(36) + ' 116 ' + X(24) + ' 102" fill="none" stroke="' + u('furB') + '" stroke-width="12" stroke-linecap="round"/>' +
        '<ellipse cx="' + X(21) + '" cy="96" rx="8.5" ry="9.5" fill="' + u('face') + '"/>' +
        '<ellipse cx="' + X(28.5) + '" cy="101" rx="3.4" ry="4.4" fill="#f6c49c" transform="rotate(' + (m * 30) + ' ' + X(28.5) + ' 101)"/>' +
        '<path d="M' + X(17) + ' 90.5v5M' + X(21) + ' 89v5" stroke="#e2a07a" stroke-width="1.1" stroke-linecap="round"/>' +
        '</g>';
    }
    var armsUp = '<g class="m-arms-up">' + armUp(-1) + armUp(1) + '</g>';

    var head = HEAD;
    var face =
      // ears
      '<g class="m-ears">' +
      '<circle cx="40" cy="104" r="20" fill="' + u('furB') + '"/><ellipse cx="42" cy="105" rx="11.5" ry="12.5" fill="' + u('ear') + '"/>' +
      '<circle cx="160" cy="104" r="20" fill="' + u('furB') + '"/><path d="' + lens(160, 104, 20, 20, -125, 25, 3) + '" fill="' + RIM + '" opacity=".6"/><ellipse cx="158" cy="105" rx="11.5" ry="12.5" fill="' + u('ear') + '"/>' +
      '</g>' + armsUp +
      '<path d="' + head + '" fill="' + u('fur') + '"/><path d="' + head + '" fill="' + u('rim') + '"/>' +
      '<path d="' + lens(100, 97, 60, 55, 98, 205, 11) + '" fill="#4a2418" opacity=".3"/>' +
      '<path d="' + lens(100, 97, 60.3, 55.3, -80, 16, 3.6) + '" fill="' + RIM + '" opacity=".62"/>' +
      '<path d="' + MASK + '" fill="' + u('face') + '"/>' +
      // the hat trim drops a soft shadow on the brow
      '<g clip-path="' + u('head') + '"><path d="M34 58Q100 84 166 54L166 80Q100 104 34 84Z" fill="' + u('shade') + '"/></g>' +
      '<ellipse cx="100" cy="131" rx="24" ry="15.5" fill="' + u('muz') + '"/>' +
      '<ellipse cx="66" cy="127" rx="10" ry="6" fill="' + u('blush') + '"/><ellipse cx="134" cy="127" rx="10" ry="6" fill="' + u('blush') + '"/>' +
      // brows
      '<path d="M71 92Q78 87 86 90M114 90Q122 87 129 92" fill="none" stroke="#8a4a32" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>' +
      // eyes
      '<g class="m-eyes">' +
      '<g class="m-eyes-open">' + eye(80) + eye(120) + '</g>' +
      '<g class="m-eyes-happy"><path d="M70 110Q80 98 90 110M110 110Q120 98 130 110" fill="none" stroke="#3a1428" stroke-width="3.4" stroke-linecap="round"/></g>' +
      '</g>' +
      // nose
      '<ellipse cx="96" cy="125" rx="1.9" ry="1.5" fill="#8a4436"/><ellipse cx="104" cy="125" rx="1.9" ry="1.5" fill="#8a4436"/>' +
      // mouth
      '<g class="m-mouth">' +
      '<path class="m-mouth-closed" d="M90 133Q100 141 110 133" fill="none" stroke="#6b2236" stroke-width="2.4" stroke-linecap="round"/>' +
      '<g class="m-mouth-open"><path d="M89 132Q100 134 111 132Q109 146 100 146Q91 146 89 132Z" fill="#5a1a33"/><ellipse cx="100" cy="142.5" rx="6" ry="3.2" fill="#ff8fab"/></g>' +
      '</g>' +
      // forehead tuft peeking from under the hat
      '<path d="M94 74C90 82 94 88 101 87C97 85 96 81 99 78Z" fill="' + u('fur') + '"/>';

    function eye(x) {
      return '<ellipse cx="' + x + '" cy="108" rx="11" ry="13" fill="' + u('eye') + '"/>' +
        '<path d="M' + (x - 7) + ' 116Q' + x + ' 121 ' + (x + 7) + ' 116" fill="none" stroke="#ffc857" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>' +
        '<ellipse cx="' + (x + 4) + '" cy="102.5" rx="4.4" ry="5" fill="#fff"/>' +
        '<circle cx="' + (x - 4.5) + '" cy="113" r="1.8" fill="#fff" fill-opacity=".9"/>';
    }

    var hat = '<g class="m-hat">' +
      '<path d="M46 60C44 30 70 6 108 4C140 2 166 16 176 42C178 48 178 54 176 58C170 54 166 48 161 42C155 36 147 33 142 37C150 43 156 50 157 58Z" fill="' + u('hat') + '"/>' +
      // fold: the floppy tip's underside and the shadow it drops on the cone
      '<path d="M142 37C147 33 155 36 161 42C166 48 170 54 176 58C171 51 167 45 163 40C157 33 148 31 142 37Z" fill="#8c0f3a" opacity=".55"/>' +
      '<path d="M142 37C150 43 156 50 157 58L147 58C147 50 145 43 142 37Z" fill="#8c0f3a" opacity=".28"/>' +
      '<path d="M104 5.5C138 3 164 16 174 40" fill="none" stroke="' + RIM + '" stroke-opacity=".6" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M58 40C66 24 80 14 96 10" fill="none" stroke="#ff8fab" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="' + TRIM + '" fill="' + u('snow') + '"/>' +
      '<g class="m-pom"><path d="' + POM + '" fill="' + u('snow') + '"/></g>' +
      '</g>';

    var body = defs + '<g class="m-breathe">' + tail + '<g class="m-torso">' + torso + '</g>' + armsDown +
      '<g class="m-head">' + face + hat + '</g></g>' + feet;
    return svg('art-monkey', '0 0 200 220', body);
  }

  var TORSO = 'M100 138C123 138 137 157 139 179C141 199 124 209 100 209C76 209 59 199 61 179C63 157 77 138 100 138Z';
  var HEAD = 'M100 42C136 42 160 64 160 98C160 108 158 116 155 121C159 123 162 126 164 129C160 129 156 130 153 131C155 133 157 136 158 139C154 138 150 138 147 139C138 147 121 152 100 152C79 152 62 147 53 139C50 138 46 138 42 139C43 136 45 133 47 131C44 130 40 129 36 129C38 126 41 123 45 121C42 116 40 108 40 98C40 64 64 42 100 42Z';
  var MASK = 'M100 89C92 80 72 75 62 87C52 99 54 113 58 121C62 139 80 149 100 149C120 149 138 139 142 121C146 113 148 99 138 87C128 75 108 80 100 89Z';
  var TRIM = bumpyBand([[38, 66], [100, 74], [162, 62]], [[42, 50], [100, 56], [158, 46]], 7, 2.6);
  var POM = blob(175, 61, 12, 9, 1.6);

  // Tapered stroke along chained cubic segments [x0,y0,x1,y1,x2,y2,x3,y3]; width w0 at the start to w1 at the end.
  function cubicPt(s, t) {
    var m = 1 - t, a = m * m * m, b = 3 * m * m * t, c = 3 * m * t * t, d = t * t * t;
    return [a * s[0] + b * s[2] + c * s[4] + d * s[6], a * s[1] + b * s[3] + c * s[5] + d * s[7]];
  }
  function taper(segs, w0, w1, steps) {
    var pts = [], L = [], R = [], i, j;
    for (i = 0; i < segs.length; i++) for (j = i ? 1 : 0; j <= steps; j++) pts.push(cubicPt(segs[i], j / steps));
    var n = pts.length;
    for (i = 0; i < n; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], p = pts[i];
      var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
      var w = (w0 + (w1 - w0) * Math.pow(i / (n - 1), .85)) / 2;
      L.push(r1(p[0] - dy / len * w) + ' ' + r1(p[1] + dx / len * w));
      R.push(r1(p[0] + dy / len * w) + ' ' + r1(p[1] - dx / len * w));
    }
    return 'M' + L.join('L') + 'A' + r1(w1 / 2) + ' ' + r1(w1 / 2) + ' 0 0 0 ' + R[n - 1] + 'L' + R.reverse().join('L') +
      'A' + r1(w0 / 2) + ' ' + r1(w0 / 2) + ' 0 0 0 ' + L[0] + 'Z';
  }

  // A closed shape with soft scalloped edges between two quadratic curves (lower, upper), n bumps per edge.
  function bumpyBand(lo, up, n, amp) {
    function q(p, t) {
      var a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, c = t * t;
      return [a * p[0][0] + b * p[1][0] + c * p[2][0], a * p[0][1] + b * p[1][1] + c * p[2][1]];
    }
    function edge(p, dir, rev) {
      var pts = [], s = '';
      for (var i = 0; i <= n; i++) pts.push(q(p, i / n));
      if (rev) pts.reverse();
      for (i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
        s += 'Q' + r1(mx - dy / L * amp * dir * 2) + ' ' + r1(my + dx / L * amp * dir * 2) + ' ' + r1(b[0]) + ' ' + r1(b[1]);
      }
      return { start: pts[0], d: s };
    }
    var a = edge(lo, 1, false), b = edge(up, 1, true);
    return 'M' + r1(a.start[0]) + ' ' + r1(a.start[1]) + a.d + 'L' + r1(b.start[0]) + ' ' + r1(b.start[1]) + b.d + 'Z';
  }
  // A round blob with n soft bumps (pompoms, snow puffs)
  function blob(cx, cy, r, n, amp) {
    var s = '', i, a0, a1, am, rr = r + amp;
    for (i = 0; i < n; i++) {
      a0 = i / n * Math.PI * 2; a1 = (i + 1) / n * Math.PI * 2; am = (a0 + a1) / 2;
      if (!i) s = 'M' + r1(cx + Math.cos(a0) * r) + ' ' + r1(cy + Math.sin(a0) * r);
      s += 'Q' + r1(cx + Math.cos(am) * rr * 1.08) + ' ' + r1(cy + Math.sin(am) * rr * 1.08) + ' ' + r1(cx + Math.cos(a1) * r) + ' ' + r1(cy + Math.sin(a1) * r);
    }
    return s + 'Z';
  }
  function r1(n) { return Math.round(n * 10) / 10; }
  // Blend two #rrggbb colours, t = 0..1 toward b
  function mix(a, b, t) {
    var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), out = 0, sh;
    for (sh = 16; sh >= 0; sh -= 8) out = out * 256 + Math.round(((x >> sh) & 255) * (1 - t) + ((y >> sh) & 255) * t);
    return '#' + (out + 16777216).toString(16).slice(1);
  }
  // Crescent hugging an ellipse edge between angles a0..a1 (degrees, 0 = right, 90 = down); thickest (w) in the middle.
  function lens(cx, cy, rx, ry, a0, a1, w) {
    var out = [], inn = [], i, t, a, d;
    for (i = 0; i <= 18; i++) {
      t = i / 18; a = (a0 + (a1 - a0) * t) * Math.PI / 180; d = w * Math.sin(Math.PI * t);
      out.push(r1(cx + rx * Math.cos(a)) + ' ' + r1(cy + ry * Math.sin(a)));
      inn.push(r1(cx + (rx - d) * Math.cos(a)) + ' ' + r1(cy + (ry - d) * Math.sin(a)));
    }
    return 'M' + out.join('L') + 'L' + inn.reverse().join('L') + 'Z';
  }


  /* ---------------- Small motif paths ---------------- */
  function star5(cx, cy, r, ir) {
    var s = '', i, a, rr;
    for (i = 0; i < 10; i++) {
      a = -Math.PI / 2 + i * Math.PI / 5; rr = i % 2 ? ir : r;
      s += (i ? 'L' : 'M') + r1(cx + Math.cos(a) * rr) + ' ' + r1(cy + Math.sin(a) * rr);
    }
    return s + 'Z';
  }
  function heartPath(cx, cy, s) {
    return 'M' + r1(cx) + ' ' + r1(cy + s * .95) +
      'C' + r1(cx - s * .25) + ' ' + r1(cy + s * .72) + ' ' + r1(cx - s) + ' ' + r1(cy + s * .28) + ' ' + r1(cx - s) + ' ' + r1(cy - s * .22) +
      'C' + r1(cx - s) + ' ' + r1(cy - s * .75) + ' ' + r1(cx - s * .38) + ' ' + r1(cy - s * .95) + ' ' + r1(cx) + ' ' + r1(cy - s * .5) +
      'C' + r1(cx + s * .38) + ' ' + r1(cy - s * .95) + ' ' + r1(cx + s) + ' ' + r1(cy - s * .75) + ' ' + r1(cx + s) + ' ' + r1(cy - s * .22) +
      'C' + r1(cx + s) + ' ' + r1(cy + s * .28) + ' ' + r1(cx + s * .25) + ' ' + r1(cy + s * .72) + ' ' + r1(cx) + ' ' + r1(cy + s * .95) + 'Z';
  }
  function flake(cx, cy, r) {
    var s = '', i, a, bx, by, t = r * .32;
    for (i = 0; i < 3; i++) {
      a = i * Math.PI / 3;
      s += 'M' + r1(cx - Math.cos(a) * r) + ' ' + r1(cy - Math.sin(a) * r) + 'L' + r1(cx + Math.cos(a) * r) + ' ' + r1(cy + Math.sin(a) * r);
    }
    for (i = 0; i < 6; i++) {
      a = i * Math.PI / 3; bx = cx + Math.cos(a) * r * .58; by = cy + Math.sin(a) * r * .58;
      s += 'M' + r1(bx + Math.cos(a + 2.5) * t) + ' ' + r1(by + Math.sin(a + 2.5) * t) + 'L' + r1(bx) + ' ' + r1(by) +
        'L' + r1(bx + Math.cos(a - 2.5) * t) + ' ' + r1(by + Math.sin(a - 2.5) * t);
    }
    return s;
  }
  var LEAF = 'M0 0Q2 -3.4 3.6 -2Q5.2 -4.1 6.8 -2.2Q8.6 -3.3 10.6 0Q8.6 3.3 6.8 2.2Q5.2 4.1 3.6 2Q2 3.4 0 0Z';
  function hollySprig(x, y, rot, s) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + (s || 1) + ')">' +
      '<path d="' + LEAF + '" transform="rotate(-28)" fill="#1f8a70"/><path d="' + LEAF + '" transform="rotate(-152)" fill="#17785f"/>' +
      '<path d="M1 0H9.5" transform="rotate(-28)" stroke="#0f5c55" stroke-width=".5"/><path d="M1 0H9.5" transform="rotate(-152)" stroke="#0f5c55" stroke-width=".5"/>' +
      '<circle cx="0" cy="1.6" r="1.7" fill="#e5295f"/><circle cx="-2" cy="-.4" r="1.5" fill="#c81d52"/><circle cx="2" cy="-.4" r="1.5" fill="#e5295f"/>' +
      '<circle cx=".5" cy="1" r=".5" fill="#fff" fill-opacity=".8"/></g>';
  }
  // 4-point sparkle centred on 0,0
  function sparkle(r) {
    var q = r * .16;
    return 'M0 ' + (-r) + 'C' + q + ' ' + (-q) + ' ' + q + ' ' + (-q) + ' ' + r + ' 0C' + q + ' ' + q + ' ' + q + ' ' + q + ' 0 ' + r +
      'C' + (-q) + ' ' + q + ' ' + (-q) + ' ' + q + ' ' + (-r) + ' 0C' + (-q) + ' ' + (-q) + ' ' + (-q) + ' ' + (-q) + ' 0 ' + (-r) + 'Z';
  }

  /* ---------------- Gifts ---------------- */
  // Wrapping papers: base colour, motif, ribbon [light, mid, dark]
  var WRAPS = [
    { base: '#e5295f', pat: 'stripes', rib: ['#ffe9ad', '#ffc857', '#c98a26'] },
    { base: '#1f8a70', pat: 'dots', rib: ['#ff8fb0', '#e5295f', '#a3123f'] },
    { base: '#2a1457', pat: 'stars', rib: ['#ffc6d7', '#ff7aa2', '#c9467a'] },
    { base: '#ff7aa2', pat: 'hearts', rib: ['#ffffff', '#fff5e6', '#d9bfa8'] },
    { base: '#fff5e6', pat: 'holly', rib: ['#46b896', '#1f8a70', '#0f5c55'] },
    { base: '#7fbcef', pat: 'flakes', rib: ['#ff8fb0', '#e5295f', '#a3123f'] },
    { base: '#5b2a86', pat: 'argyle', rib: ['#bdf8e4', '#4fe3b5', '#1f9f7c'] },
    { base: '#ffc857', pat: 'scallops', rib: ['#8a55b8', '#5b2a86', '#3a1457'] }
  ];
  function tile(pat, base) {
    function b(w, h) { return '<rect width="' + w + '" height="' + h + '" fill="' + base + '"/>'; }
    switch (pat) {
      case 'stripes': return [12, 12, b(12, 12) + '<rect width="4.8" height="12" fill="#fff5e6"/><rect x="7.8" width="1.3" height="12" fill="#ffa3bd"/>'];
      case 'dots': return [20, 20, b(20, 20) + '<circle cx="5" cy="5" r="3.5" fill="#ffc857"/><circle cx="15" cy="15" r="3.5" fill="#ffc857"/>' +
        '<circle cx="15" cy="5" r="1.2" fill="#ffe6a3"/><circle cx="5" cy="15" r="1.2" fill="#ffe6a3"/>'];
      case 'stars': return [30, 30, b(30, 30) + '<path d="' + star5(8, 8.6, 5.2, 2.2) + star5(22.5, 23, 3.5, 1.5) + '" fill="#ffc857"/>' +
        '<circle cx="23" cy="7" r="1.1" fill="#a8dcff"/><circle cx="7.5" cy="22.5" r="1" fill="#a8dcff"/><circle cx="15.5" cy="15" r=".7" fill="#fff"/>'];
      case 'hearts': return [24, 24, b(24, 24) + '<path d="' + heartPath(6, 6.3, 4.3) + '" fill="#fff5e6"/><path d="' + heartPath(18, 18.3, 3.5) + '" fill="#e5295f"/>'];
      case 'holly': return [32, 32, b(32, 32) + hollySprig(9, 11, 0, 1.25) + hollySprig(25, 26.5, 180, 1.1)];
      case 'flakes': return [30, 30, b(30, 30) + '<path d="' + flake(8.5, 8.5, 6.2) + flake(23, 22.5, 4.3) + '" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="23" cy="6" r="1.1" fill="#fff"/><circle cx="6" cy="23" r="1.3" fill="#fff" fill-opacity=".8"/>'];
      case 'grand': return [36, 36, b(36, 36) + '<path d="' + star5(9, 9.6, 5.6, 2.3) + star5(27, 27.6, 3.6, 1.5) + '" fill="#ffc857"/>' +
        '<circle cx="27" cy="9" r="1.4" fill="#ffe6a3"/><circle cx="9" cy="27" r="1.2" fill="#4fe3b5"/><circle cx="18" cy="18" r=".8" fill="#fff"/>'];
      case 'argyle': return [20, 30, b(20, 30) + '<path d="M10 0L20 15L10 30L0 15Z" fill="#7b45ad"/><path d="M0 0L20 30M20 0L0 30" stroke="#ffc857" stroke-width=".8" stroke-dasharray="2 1.6"/>'];
      case 'plain': return [16, 16, b(16, 16)];
      default: return [16, 16, b(16, 16) + '<path d="M0 0A8 8 0 0 0 16 0M-8 8A8 8 0 0 0 8 8M8 8A8 8 0 0 0 24 8" fill="none" stroke="#d9952c" stroke-width="1.2"/>' +
        '<path d="M2.5 1A5.6 5.6 0 0 0 13.5 1M-5.5 9A5.6 5.6 0 0 0 5.5 9M10.5 9A5.6 5.6 0 0 0 21.5 9" fill="none" stroke="#fff2c9" stroke-width="1"/>'];
    }
  }
  // Three copies of the wrap: front (flat), side (skewed along depth) and top (skewed, seen from above)
  function wrapDefs(k, w, kx, ky) {
    var t = tile(w.pat, w.base), rot = w.pat === 'stripes' ? ' rotate(45)' : '';
    function p(id, m) {
      return '<pattern id="' + k + id + '" patternUnits="userSpaceOnUse" width="' + t[0] + '" height="' + t[1] + '" patternTransform="' + m + rot + '">' + t[2] + '</pattern>';
    }
    return p('wf', 'translate(0 0)') + p('ws', 'matrix(' + kx + ' ' + (-ky) + ' 0 1 0 0)') + p('wt', 'matrix(1 0 ' + (-kx) + ' ' + ky + ' 0 0)');
  }
  function poly(pts) { return 'M' + pts.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L') + 'Z'; }

  /* A wrapped box in oblique projection (depth recedes up and to the right).
     o: {k, u, ox, oy, W, H, D, kx, ky, lidT, lidO, lidOv, rw, wrap, bow}
     Returns markup pieces plus a few anchor points for light and bow. */
  function wrappedBox(o) {
    var k = o.k, u = o.u, W = o.W, H = o.H, D = o.D, kx = o.kx, ky = o.ky;
    var lo = o.lidO, y0 = H - o.lidOv, y1 = y0 + o.lidT, c = W / 2, h = o.rw / 2, zc = D / 2;
    function P(X, Y, Z) { return [o.ox + X + Z * kx, o.oy - Y - Z * ky]; }
    function front(xa, xb, ya, yb, z) { return poly([P(xa, ya, z), P(xb, ya, z), P(xb, yb, z), P(xa, yb, z)]); }
    function side(x, za, zb, ya, yb) { return poly([P(x, ya, za), P(x, ya, zb), P(x, yb, zb), P(x, yb, za)]); }
    function top(y, xa, xb, za, zb) { return poly([P(xa, y, za), P(xb, y, za), P(xb, y, zb), P(xa, y, zb)]); }
    function sil(xa, xb, ya, yb, za, zb) { return poly([P(xa, ya, za), P(xb, ya, za), P(xb, ya, zb), P(xb, yb, zb), P(xa, yb, zb), P(xa, yb, za)]); }
    var shF = u('shF'), shS = u('shS'), shT = u('shT');

    var t = Math.min(16, D * ky * .75), mouth = top(H, 0, W, 0, D);
    var box =
      '<path d="' + sil(0, W, 0, H, 0, D) + '" fill="' + o.wrap.base + '"/>' +
      // the open top, hidden under the lid until it lifts: glowing floor, lit back wall, shaded left wall
      '<clipPath id="' + k + 'mouth"><path d="' + mouth + '"/></clipPath><g clip-path="' + u('mouth') + '">' +
      '<path d="' + mouth + '" fill="#ffd47e"/>' +
      '<path d="' + poly([P(0, H, D), P(W, H, D), P(W, H - t, D), P(0, H - t, D)]) + '" fill="' + u('inBack') + '"/>' +
      '<path d="' + poly([P(0, H, 0), P(0, H, D), P(0, H - t, D), P(0, H - t, 0)]) + '" fill="' + u('inLeft') + '"/></g>' +
      '<path d="' + front(0, W, 0, H, 0) + '" fill="' + u('wf') + '"/>' +
      '<path d="' + front(c - h, c + h, 0, H, 0) + '" fill="' + u('ribV') + '"/>' +
      '<path d="' + front(0, W, 0, H, 0) + '" fill="' + shF + '"/>' +
      '<path d="' + front(0, W, H - o.lidOv - 12, H - o.lidOv, 0) + '" fill="' + u('under') + '"/>' +
      '<path d="' + front(0, W, 0, 7, 0) + '" fill="' + u('bounce') + '"/>' +
      '<path d="' + side(W, 0, D, 0, H) + '" fill="' + u('ws') + '"/>' +
      '<path d="' + side(W, zc - h, zc + h, 0, H) + '" fill="' + u('ribS') + '"/>' +
      '<path d="' + side(W, 0, D, 0, H) + '" fill="' + shS + '"/>' +
      '<path d="' + side(W, D - 1.6, D, 0, H - o.lidOv) + '" fill="' + RIM + '" opacity=".35"/>' +
      '<path d="M' + P(W, 0, 0).map(r1).join(' ') + 'L' + P(W, H, 0).map(r1).join(' ') + '" stroke="#fff" stroke-opacity=".28" stroke-width="1.2"/>';

    var lid =
      '<path d="' + sil(-lo, W + lo, y0, y1, -lo, D + lo) + '" fill="' + o.wrap.base + '"/>' +
      '<path d="' + front(-lo, W + lo, y0, y1, -lo) + '" fill="' + u('wf') + '"/>' +
      '<path d="' + front(c - h, c + h, y0, y1, -lo) + '" fill="' + u('ribV') + '"/>' +
      '<path d="' + front(-lo, W + lo, y0, y1, -lo) + '" fill="' + u('shL') + '"/>' +
      '<path d="' + side(W + lo, -lo, D + lo, y0, y1) + '" fill="' + u('ws') + '"/>' +
      '<path d="' + side(W + lo, zc - h, zc + h, y0, y1) + '" fill="' + u('ribS') + '"/>' +
      '<path d="' + side(W + lo, -lo, D + lo, y0, y1) + '" fill="' + shS + '"/>' +
      '<path d="' + top(y1, -lo, W + lo, -lo, D + lo) + '" fill="' + u('wt') + '"/>' +
      '<path d="' + top(y1, c - h, c + h, -lo, D + lo) + '" fill="' + u('ribT') + '"/>' +
      '<path d="' + top(y1, -lo, W + lo, zc - h, zc + h) + '" fill="' + u('ribH') + '"/>' +
      '<path d="' + top(y1, -lo, W + lo, -lo, D + lo) + '" fill="' + shT + '"/>' +
      // moonlit back edges and a crisp front lip
      '<path d="M' + P(-lo, y1, D + lo).map(r1).join(' ') + 'L' + P(W + lo, y1, D + lo).map(r1).join(' ') + 'L' + P(W + lo, y0, D + lo).map(r1).join(' ') +
      '" fill="none" stroke="' + RIM + '" stroke-opacity=".7" stroke-width="1.4" stroke-linejoin="round"/>' +
      '<path d="M' + P(-lo, y1, -lo).map(r1).join(' ') + 'L' + P(W + lo, y1, -lo).map(r1).join(' ') + 'L' + P(W + lo, y1, D + lo).map(r1).join(' ') +
      '" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>';

    var tc = P(c, y1, zc), seamPts = [P(-lo, y0, -lo), P(W + lo, y0, -lo), P(W + lo, y0, D + lo)];
    return {
      box: box, lid: lid, top: tc, P: P,
      seam: 'M' + seamPts.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L'),
      mouth: P(c, H, zc), pivot: P(-lo, y0, -lo),
      foot: P(c, 0, zc), span: W + D * kx,
      snow: snowCap(P, -lo, W + lo, y1, -lo, D + lo),
      frost: '<path d="' + front(0, W, 0, y0, 0) + side(W, 0, D, 0, y0) + front(-lo, W + lo, y0, y1, -lo) + side(W + lo, -lo, D + lo, y0, y1) + '" fill="' + u('frost') + '"/>' +
        '<path d="' + flake(P(14, 15, 0)[0], P(14, 15, 0)[1], 5) + flake(P(31, 31, 0)[0], P(31, 31, 0)[1], 3) + flake(P(W - 12, 12, 0)[0], P(W - 12, 12, 0)[1], 3.6) +
        '" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="1" stroke-linecap="round"/>',
      icicles: icicles(P, -lo, W + lo, y0, -lo)
    };
  }
  // Snow resting on a lid: covers the top face and droops a little over the front and side
  function snowCap(P, xa, xb, y, za, zb) {
    var s = 'M' + P(xa + 2, y, zb - 2).map(r1).join(' ') + 'L' + P(xb - 3, y, zb - 2).map(r1).join(' '), i, n = 9, p, q;
    p = P(xb + 1, y - 3, za + 4);
    s += 'Q' + r1(P(xb + 2, y, zb * .5)[0]) + ' ' + r1(P(xb + 2, y, zb * .5)[1]) + ' ' + r1(p[0]) + ' ' + r1(p[1]);
    for (i = n; i > 0; i--) {
      var xm = xa + (xb - xa) * (i - .5) / n, xe = xa + (xb - xa) * (i - 1) / n;
      q = P(xm, y - (i % 3 ? 6 : 9), za - 1); p = P(xe, y - 2.5, za - .5);
      s += 'Q' + r1(q[0]) + ' ' + r1(q[1]) + ' ' + r1(p[0]) + ' ' + r1(p[1]);
    }
    return s + 'Z';
  }
  function icicles(P, xa, xb, y, z) {
    var s = '', i, x, L;
    for (i = 0; i < 7; i++) {
      x = xa + 8 + i * (xb - xa - 16) / 6; L = [7, 11, 6, 13, 8, 10, 6][i];
      var a = P(x - 2.4, y, z), b = P(x + 2.4, y, z), t = P(x, y - L, z);
      s += 'M' + r1(a[0]) + ' ' + r1(a[1]) + 'Q' + r1(t[0] - 1) + ' ' + r1(t[1] - L * .3) + ' ' + r1(t[0]) + ' ' + r1(t[1]) + 'Q' + r1(t[0] + 1) + ' ' + r1(t[1] - L * .3) + ' ' + r1(b[0]) + ' ' + r1(b[1]) + 'Z';
    }
    return s;
  }

  // Satin bow, knot at 0,0: a smaller pair of loops behind, two big front loops whose inner
  // surface shows as a dark crescent along the lower edge, and notched tails. About 116 wide at scale 1.
  var BOW_BACK = 'M-2 -3C-8 -24 -24 -40 -36 -36C-46 -32 -40 -16 -4 -1Z';
  var BOW_LOOP = 'M0 -1C-12 -25 -44 -33 -55 -19C-63 -8 -55 8 -38 8C-24 8 -10 4 0 1Z';
  var BOW_IN = 'M0 1C-10 3 -24 6 -38 7C-50 7.5 -57 2 -57 -6C-50 -2 -40 0 -28 -.5C-17 -1 -8 -.5 0 1Z';
  var BOW_HI = 'M-8 -12C-20 -24 -40 -29 -50 -20';
  function bowMarkup(u, x, y, s) {
    return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') scale(' + s + ')">' +
      '<path d="' + BOW_BACK + '" fill="' + u('bowT') + '"/><path d="' + BOW_BACK + '" transform="scale(-1 1)" fill="' + u('bowT') + '"/>' +
      '<path d="M-5 3C-10 17 -17 31 -29 46L-20 44.5L-17 54C-7 37 -1 19 3 5Z" fill="' + u('bowT') + '"/>' +
      '<path d="M-12.5 25C-15 30 -18 35 -21.5 40" fill="none" stroke="#2a0f2e" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M5 3C10 15 15 28 24 41L15.5 40.5L13.5 49C6 34 1 18 -3 5Z" fill="' + u('bowT') + '"/>' +
      '<path d="' + BOW_LOOP + '" fill="' + u('bowL') + '"/><path d="' + BOW_IN + '" fill="' + u('bowIn') + '"/>' +
      '<path d="' + BOW_HI + '" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>' +
      '<g transform="scale(-1 1)"><path d="' + BOW_LOOP + '" fill="' + u('bowL') + '"/><path d="' + BOW_IN + '" fill="' + u('bowIn') + '"/>' +
      '<path d="' + BOW_HI + '" fill="none" stroke="' + RIM + '" stroke-opacity=".75" stroke-width="2" stroke-linecap="round"/></g>' +
      '<path d="M-7 -4C-18 -12 -32 -15 -46 -12M7 -4C18 -12 32 -15 46 -12" fill="none" stroke="' + u('bowCr') + '" stroke-width="1.3" stroke-linecap="round"/>' +
      '<path d="M-8.5 -7C-4 -10.5 4 -10.5 8.5 -7C11 -3 11 3.5 8.5 7C4 10 -4 10 -8.5 7C-11 3.5 -11 -3 -8.5 -7Z" fill="' + u('bowK') + '"/>' +
      '<path d="M-3.5 -8.5C-5 -3 -5 3 -3.5 8.5M3.5 -8.5C5 -3 5 3 3.5 8.5" fill="none" stroke="#2a0f2e" stroke-opacity=".18" stroke-width="1.1"/>' +
      '<path d="M-5.5 -6.5C-2 -8.4 2 -8.4 5.5 -6.5" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" stroke-linecap="round"/>' +
      '</g>';
  }

  function ribbonDefs(k, rib) {
    return lin(k + 'ribV', 0, 0, 1, 0, [[0, rib[2]], [.18, rib[1]], [.38, rib[0]], [.62, rib[1]], [1, rib[2]]]) +
      lin(k + 'ribS', 0, 0, 1, 0, [[0, rib[2]], [.4, rib[1]], [1, rib[2]]]) +
      lin(k + 'ribT', 0, 0, 1, 0, [[0, rib[1]], [.45, rib[0]], [1, rib[1]]]) +
      lin(k + 'ribH', 0, 0, 0, 1, [[0, rib[1]], [.5, rib[0]], [1, rib[1]]]) +
      lin(k + 'bowL', 0, 0, 0, 1, [[0, rib[0]], [.45, rib[1]], [1, rib[2]]]) +
      lin(k + 'bowT', 0, 0, 1, 1, [[0, rib[1]], [1, rib[2]]]) +
      rad(k + 'bowK', .4, .35, .7, [[0, rib[0]], [.6, rib[1]], [1, rib[2]]]) +
      lin(k + 'bowIn', 0, 0, 0, 1, [[0, mix(rib[2], '#2a0f2e', .15)], [1, mix(rib[2], '#2a0f2e', .45)]]) +
      lin(k + 'bowCr', 0, 0, 1, 0, [[0, rib[2], .7], [1, rib[2], .2]]);
  }
  function shadeDefs(k) {
    return lin(k + 'shF', 1, 0, 0, 1, [[0, '#ffffff', .14], [.45, '#ffffff', 0], [1, '#120a2e', .32]]) +
      lin(k + 'shL', 0, 0, 0, 1, [[0, '#ffffff', .12], [1, '#120a2e', .22]]) +
      lin(k + 'shS', 0, 0, 1, 0, [[0, '#1a0b3a', .5], [1, '#2a1457', .3]]) +
      lin(k + 'shT', 0, 1, 1, 0, [[0, '#ffffff', .06], [1, '#ffffff', .26]]) +
      lin(k + 'under', 0, 0, 0, 1, [[0, '#120a2e', .45], [1, '#120a2e', 0]]) +
      lin(k + 'bounce', 0, 0, 0, 1, [[0, '#a8dcff', 0], [1, '#a8dcff', .22]]) +
      lin(k + 'inBack', 0, 0, 0, 1, [[0, '#8f3f1c'], [1, '#ffcf73']]) +
      lin(k + 'inLeft', 0, 0, 1, 0, [[0, '#6b2a16'], [1, '#d98232']]) +
      rad(k + 'halo', .5, .5, .5, [[0, '#ffc857', .42], [.55, '#ff9f6b', .16], [1, '#ff7aa2', 0]]) +
      rad(k + 'shadow', .5, .5, .5, [[0, '#0a0520', .6], [.6, '#0a0520', .25], [1, '#0a0520', 0]]) +
      rad(k + 'glow', .5, .5, .5, [[0, '#fff6d8', .95], [.35, '#ffe6a3', .6], [1, '#ffc857', 0]]) +
      lin(k + 'ray', 0, 1, 0, 0, [[0, '#fff3c4', .85], [1, '#ffe6a3', 0]]) +
      lin(k + 'ice', 0, 0, 0, 1, [[0, '#ffffff', .95], [1, '#a8dcff', .55]]) +
      lin(k + 'frost', 0, 0, 1, 1, [[0, '#e8f6ff', .5], [.35, '#e8f6ff', .08], [.65, '#e8f6ff', .08], [1, '#e8f6ff', .4]]) +
      rad(k + 'snowG', .6, .3, .9, [[0, '#ffffff'], [.6, '#eef2ff'], [1, '#c5cdf0']]);
  }
  // Light, frost and sparkle layers shared by every gift kind
  function lightLayer(u, m, seam, spread, height) {
    var x = m[0], y = m[1], rays = '', i, a, w;
    for (i = 0; i < 5; i++) {
      a = (-2 + i) * .3; w = 7 + (i % 2) * 5;
      var tx = x + Math.sin(a) * height, ty = y - Math.cos(a) * height;
      rays += '<path d="M' + r1(x - w) + ' ' + r1(y) + 'L' + r1(tx - w * 2.2) + ' ' + r1(ty) + 'L' + r1(tx + w * 2.2) + ' ' + r1(ty) + 'L' + r1(x + w) + ' ' + r1(y) + 'Z" fill="' + u('ray') + '" opacity="' + (i % 2 ? .55 : .8) + '"/>';
    }
    return '<g class="g-light"><g class="g-glow"><ellipse cx="' + r1(x) + '" cy="' + r1(y - height * .25) + '" rx="' + r1(spread) + '" ry="' + r1(height * .7) + '" fill="' + u('glow') + '"/>' + rays + '</g>' +
      '<g class="g-seam" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="' + seam + '" stroke="#ffc857" stroke-opacity=".35" stroke-width="7"/>' +
      '<path d="' + seam + '" stroke="#fff3c4" stroke-width="2"/></g></g>';
  }
  function halo(u, cx, cy, rx, ry) {
    return '<g class="g-halo"><ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + rx + '" ry="' + ry + '" fill="' + u('halo') + '"/></g>';
  }
  function sparkles(pts) {
    return '<g class="g-spark">' + pts.map(function (p, i) {
      return '<g transform="translate(' + p[0] + ' ' + p[1] + ')"><path style="animation-delay:' + (-i * .7) + 's" d="' + sparkle(p[2]) + '" fill="#fff3c4"/></g>';
    }).join('') + '</g>';
  }

  function boxGift(v) {
    var I = ids(), k = I.k, u = I.u, w = WRAPS[v];
    var kx = .58, ky = .5, W = 112, H = 74, D = 46;
    var B = wrappedBox({ k: k, u: u, ox: 100 - (W + 5 + (D + 5) * kx - 5 - 5 * kx) / 2 - 2, oy: 170, W: W, H: H, D: D, kx: kx, ky: ky,
      lidT: 20, lidO: 5, lidOv: 13, rw: 17, wrap: w });
    var defs = '<defs>' + wrapDefs(k, w, kx, ky) + ribbonDefs(k, w.rib) + shadeDefs(k) + '</defs>';
    var f = B.foot, t = B.top;
    var shadow = '<g class="g-shadow"><ellipse cx="' + r1(f[0] + 4) + '" cy="' + r1(f[1] + 2) + '" rx="' + r1(B.span / 2 + 18) + '" ry="16" fill="' + u('shadow') + '"/></g>';
    var frost = '<g class="g-frost">' + B.frost + '<path d="' + B.icicles + '" fill="' + u('ice') + '"/></g>';
    var lid = '<g class="g-lid">' + B.lid + '<path class="g-snowcap" d="' + B.snow + '" fill="' + u('snowG') + '"/>' + bowMarkup(u, t[0], t[1] - 2, .92) + '</g>';
    return svg('art-gift art-gift--normal', '0 0 200 190', defs + shadow + halo(u, 100, 112, 100, 88) + '<g class="g-box">' + B.box + '</g>' +
      lightLayer(u, B.mouth, B.seam, 70, 120) + lid + frost +
      sparkles([[24, 92, 7], [182, 70, 9], [166, 22, 5.5], [30, 40, 5]]),
      null, '--lid-o:' + r1(B.pivot[0]) + 'px ' + r1(B.pivot[1]) + 'px');
  }

  // Smooth path through points (Catmull-Rom as cubic Beziers). cont: continue the current path with L instead of M.
  function smooth(pts, closed, cont) {
    var n = pts.length, i, p0, p1, p2, p3, last = closed ? n : n - 1;
    var s = (cont ? 'L' : 'M') + r1(pts[0][0]) + ' ' + r1(pts[0][1]);
    for (i = 0; i < last; i++) {
      p0 = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)]; p1 = pts[i]; p2 = pts[(i + 1) % n];
      p3 = pts[closed ? (i + 2) % n : Math.min(n - 1, i + 2)];
      s += 'C' + r1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + r1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        r1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + r1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + r1(p2[0]) + ' ' + r1(p2[1]);
    }
    return s + (closed ? 'Z' : '');
  }
  // Heart outline (classic parametric heart), width w, squashed vertically by sy (a heart lying flat, seen from above).
  // Point 0 is the top cleft; points run clockwise, n/4 is the right extreme, n/2 the tip, 3n/4 the left extreme.
  function heartOutline(cx, cy, w, sy, n) {
    var raw = [], i, t, ymin = 1e9, ymax = -1e9, k = w / 32;
    for (i = 0; i < n; i++) {
      t = i / n * Math.PI * 2;
      var y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      raw.push([16 * Math.pow(Math.sin(t), 3), y]);
      ymin = Math.min(ymin, y); ymax = Math.max(ymax, y);
    }
    return raw.map(function (p) { return [cx + p[0] * k, cy - (p[1] - (ymin + ymax) / 2) * k * sy]; });
  }
  function shiftPts(pts, dy) { return pts.map(function (p) { return [p[0], p[1] + dy]; }); }

  function heartGift() {
    var I = ids(), k = I.k, u = I.u, n = 48, q = n / 4;
    var cx = 180, cy = 86, w = 214, sy = .6, T = 18, B = 26;
    var top = heartOutline(cx, cy, w, sy, n), lower = top.slice(q, 3 * q + 1);
    var band = smooth(lower) + smooth(shiftPts(lower, T).reverse(), false, true) + 'Z';
    var bTop = heartOutline(cx, cy + T - 2, w * .93, sy, n), bLower = bTop.slice(q, 3 * q + 1);
    var baseBand = smooth(shiftPts(bLower, 2)) + smooth(shiftPts(bLower, B + 2).reverse(), false, true) + 'Z';
    var gold = ['#fff1c2', '#ffc857', '#b97a1c'], tip = top[n / 2], left = top[3 * q], right = top[q];
    var my = cy + 12;  // medallion centre on the lid

    var defs = '<defs>' + ribbonDefs(k, gold) + shadeDefs(k) +
      '<path id="' + k + 'ht" d="' + smooth(top, true) + '"/><path id="' + k + 'hb" d="' + band + '"/>' +
      rad(k + 'velvet', .5, .48, .56, [[0, '#9c0d3b'], [.5, '#c4174c'], [.82, '#e83265'], [1, '#ff7aa2']]) +
      lin(k + 'vband', left[0], 0, right[0], 0, [[0, '#5e0826'], [.18, '#b3164a'], [.5, '#d82159'], [.82, '#b3164a'], [1, '#5e0826']], ' gradientUnits="userSpaceOnUse"') +
      lin(k + 'vbase', left[0], 0, right[0], 0, [[0, '#45061c'], [.3, '#8c0f3a'], [.55, '#a3123f'], [.8, '#8c0f3a'], [1, '#45061c']], ' gradientUnits="userSpaceOnUse"') +
      rad(k + 'sheen', .5, .5, .5, [[0, '#ffffff', .3], [1, '#ffffff', 0]]) +
      rad(k + 'bead', .38, .32, .7, [[0, '#fff6d6'], [.45, '#ffc857'], [1, '#9c6414']]) +
      lin(k + 'medal', 0, 0, 1, 1, [[0, '#fff3c4'], [.4, '#ffc857'], [.75, '#d99a2b'], [1, '#a8681a']]) +
      rad(k + 'mouthG', .5, .6, .62, [[0, '#fff6d8'], [.3, '#ffd27a'], [.72, '#d91f55'], [1, '#7d0d33']]) +
      rad(k + 'aura', .5, .5, .5, [[0, '#ff7aa2', .32], [.6, '#e5295f', .1], [1, '#e5295f', 0]]) +
      '<clipPath id="' + k + 'top"><use href="#' + k + 'ht"/></clipPath>' +
      '</defs>';

    var beads = '', i, p, bl = shiftPts(lower, T);
    for (i = 1; i < bl.length - 1; i++) beads += '<circle cx="' + r1(bl[i][0]) + '" cy="' + r1(bl[i][1] - .5) + '" r="2.6"/>';

    var box = '<path d="' + baseBand + '" fill="' + u('vbase') + '"/>' +
      '<path d="' + smooth(shiftPts(bLower, B + 2)) + '" fill="none" stroke="#ffc857" stroke-width="2.2"/>' +
      '<path d="' + smooth(bTop, true) + '" fill="' + u('mouthG') + '"/>';

    // engraved gold medallion lying on the lid
    var medal = '<g transform="translate(' + cx + ' ' + my + ') scale(1 ' + sy + ')">' +
      '<path d="' + heartPath(1.5, 4, 17) + '" fill="#3a0718" opacity=".35"/>' +
      '<path d="' + heartPath(0, 0, 17) + '" fill="' + u('medal') + '"/>' +
      '<path d="' + heartPath(0, .5, 12.5) + '" fill="none" stroke="#a8681a" stroke-opacity=".7" stroke-width="1.2"/>' +
      '<path d="M-11 -9C-8 -13 -3 -13 -1 -9" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/></g>';
    var lid = '<use href="#' + k + 'hb" fill="' + u('vband') + '"/>' +
      '<use href="#' + k + 'ht" fill="' + u('velvet') + '"/>' +
      '<ellipse cx="' + (cx + 54) + '" cy="' + (cy - 20) + '" rx="40" ry="15" fill="' + u('sheen') + '"/>' +
      '<path d="' + smooth(heartOutline(cx, cy - 1, w * .84, sy, n), true) + '" fill="none" stroke="#ffd98a" stroke-opacity=".7" stroke-width="1.1" stroke-dasharray="5 3"/>' +
      medal +
      '<use href="#' + k + 'ht" fill="none" stroke="' + u('ribV') + '" stroke-width="4"/>' +
      '<path d="' + smooth(top.slice(n - 9).concat(top.slice(0, q + 2))) + '" fill="none" stroke="' + RIM + '" stroke-opacity=".55" stroke-width="1.3"/>' +
      '<g fill="' + u('bead') + '">' + beads + '</g>';

    var sy0 = cy - 6, snow = '<g class="g-snowcap" clip-path="' + u('top') + '"><path d="M60 0H300V' + sy0;
    for (i = 0; i < 10; i++) snow += 'Q' + (294 - i * 24 - 12) + ' ' + (sy0 + (i % 2 ? 12 : 4)) + ' ' + (294 - i * 24 - 24) + ' ' + sy0;
    snow += 'Z" fill="' + u('snowG') + '"/></g>';
    var ic = '';
    for (i = 2; i < bl.length - 1; i += 3) {
      p = bl[i]; var L = 7 + (i * 7) % 9;
      ic += 'M' + r1(p[0] - 3) + ' ' + r1(p[1] - 1) + 'Q' + r1(p[0] - 1) + ' ' + r1(p[1] + L * .7) + ' ' + r1(p[0]) + ' ' + r1(p[1] + L) + 'Q' + r1(p[0] + 1) + ' ' + r1(p[1] + L * .7) + ' ' + r1(p[0] + 3) + ' ' + r1(p[1] - 1) + 'Z';
    }
    var frost = '<g class="g-frost"><use href="#' + k + 'hb" fill="' + u('frost') + '"/><use href="#' + k + 'ht" fill="' + u('frost') + '"/>' +
      '<path d="' + baseBand + '" fill="' + u('frost') + '"/><path d="' + ic + '" fill="' + u('ice') + '"/></g>';

    var body = defs +
      '<g class="g-shadow"><ellipse cx="' + cx + '" cy="' + r1(tip[1] + T + B - 4) + '" rx="150" ry="20" fill="' + u('shadow') + '"/></g>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + 20) + '" rx="176" ry="104" fill="' + u('aura') + '"/>' +
      halo(u, cx, cy + 20, 178, 100) +
      '<g class="g-box">' + box + '</g>' +
      lightLayer(u, [cx, cy + T + 6], smooth(bl), 110, 150) +
      '<g class="g-lid">' + lid + snow + bowMarkup(u, cx, top[0][1] + 9, .95) + '</g>' + frost +
      sparkles([[44, 64, 9], [318, 44, 11], [330, 136, 7], [30, 146, 6], [96, 18, 6], [262, 14, 7]]);
    return svg('art-gift art-gift--heart', '0 0 360 200', body, null, '--lid-o:' + r1(left[0]) + 'px ' + r1(left[1] + T) + 'px');
  }

  function grandGift() {
    var I = ids(), k = I.k, u = I.u, kx = .58, ky = .5;
    var main = { base: '#0f5c55', pat: 'grand', rib: ['#fff1c2', '#ffc857', '#b97a1c'] };
    function sub(name) { return { k: k + name, u: function (x) { return 'url(#' + k + name + x + ')'; } }; }
    var A = sub('a'), Lb = sub('l'), Rb = sub('r');
    var big = wrappedBox({ k: A.k, u: A.u, ox: 70, oy: 184, W: 188, H: 86, D: 52, kx: kx, ky: ky, lidT: 26, lidO: 6, lidOv: 16, rw: 26, wrap: main });
    var sl = wrappedBox({ k: Lb.k, u: Lb.u, ox: 30, oy: 196, W: 54, H: 46, D: 30, kx: kx, ky: ky, lidT: 12, lidO: 3, lidOv: 7, rw: 10, wrap: WRAPS[0] });
    var sr = wrappedBox({ k: Rb.k, u: Rb.u, ox: 262, oy: 197, W: 46, H: 38, D: 28, kx: kx, ky: ky, lidT: 11, lidO: 3, lidOv: 6, rw: 9, wrap: WRAPS[5] });
    var defs = '<defs>' +
      wrapDefs(A.k, main, kx, ky) + ribbonDefs(A.k, main.rib) + shadeDefs(A.k) +
      wrapDefs(Lb.k, WRAPS[0], kx, ky) + ribbonDefs(Lb.k, WRAPS[0].rib) + shadeDefs(Lb.k) +
      wrapDefs(Rb.k, WRAPS[5], kx, ky) + ribbonDefs(Rb.k, WRAPS[5].rib) + shadeDefs(Rb.k) +
      rad(k + 'aura', .5, .5, .5, [[0, '#ffc857', .22], [.6, '#4fe3b5', .07], [1, '#4fe3b5', 0]]) +
      '</defs>';
    var t = big.top, au = A.u;
    var holly = '<g transform="translate(' + r1(t[0] + 2) + ' ' + r1(t[1] - 14) + ') scale(2.1)">' + hollySprig(0, 0, 0, 1) + '</g>';
    var body = defs +
      '<g class="g-shadow"><ellipse cx="180" cy="190" rx="172" ry="16" fill="' + au('shadow') + '"/></g>' +
      '<ellipse cx="190" cy="110" rx="180" ry="96" fill="' + u('aura') + '"/>' +
      halo(au, 190, 112, 180, 98) +
      '<g class="g-box">' + big.box +
      sl.box + sl.lid + bowMarkup(Lb.u, sl.top[0], sl.top[1] - 1, .42) +
      sr.box + sr.lid + bowMarkup(Rb.u, sr.top[0], sr.top[1] - 1, .38) + '</g>' +
      lightLayer(au, big.mouth, big.seam, 120, 170) +
      '<g class="g-lid">' + big.lid + '<path class="g-snowcap" d="' + big.snow + '" fill="' + au('snowG') + '"/>' + bowMarkup(au, t[0], t[1] - 3, 1.3) + holly + '</g>' +
      '<g class="g-frost">' + big.frost + sl.frost + sr.frost + '<path d="' + big.icicles + '" fill="' + au('ice') + '"/></g>' +
      sparkles([[28, 70, 9], [336, 50, 11], [346, 140, 7], [150, 14, 6], [256, 26, 8], [20, 150, 6]]);
    return svg('art-gift art-gift--grand', '0 0 360 200', body, null, '--lid-o:' + r1(big.pivot[0]) + 'px ' + r1(big.pivot[1]) + 'px');
  }

  // The Christmas present in layers the monkey can take apart: cardboard box, four torn pieces of paper, ribbon, bow
  function present() {
    var I = ids(), k = I.k, u = I.u, kx = .58, ky = .5;
    var green = { base: '#0f5c55', pat: 'grand', rib: ['#fff1c2', '#ffc857', '#b97a1c'] }, card = { base: '#c98f58', pat: 'plain', rib: green.rib };
    var defs = '';
    function layer(name, wrap, rw) {
      var n = k + name;
      defs += wrapDefs(n, wrap, kx, ky) + ribbonDefs(n, wrap.rib) + shadeDefs(n);
      return wrappedBox({ k: n, u: function (x) { return 'url(#' + n + x + ')'; }, ox: 28, oy: 170, W: 112, H: 74, D: 46, kx: kx, ky: ky, lidT: 20, lidO: 5, lidOv: 13, rw: rw, wrap: wrap });
    }
    var plain = layer('c', card, 0), paper = layer('p', green, 0), tied = layer('t', green, 17);
    function cu(x) { return 'url(#' + k + 'c' + x + ')'; }
    function tu(x) { return 'url(#' + k + 't' + x + ')'; }
    var up = [[98, 40], [92, 58], [103, 72], [94, 88], [105, 104], [98, 120]], down = [[98, 120], [90, 134], [104, 150], [93, 166], [100, 190]];
    var left = [[0, 118], [24, 126], [44, 112], [64, 128], [82, 114], [98, 120]], right = [[98, 120], [118, 130], [136, 112], [156, 128], [176, 114], [200, 122]];
    var torn = [[[0, 40]].concat(up, left.slice().reverse()), up.concat(right, [[200, 40]]), right.slice().reverse().concat(down, [[200, 190]]), left.concat(down, [[0, 190]])];
    defs += '<g id="' + k + 'paper">' + paper.box + paper.lid + '</g>' + torn.map(function (p, i) { return '<clipPath id="' + k + 'torn' + i + '"><path d="' + poly(p) + '"/></clipPath>'; }).join('');
    var t = plain.top;
    return svg('art-gift art-present', '0 0 200 190', '<defs>' + defs + '</defs>' +
      '<ellipse cx="102" cy="172" rx="92" ry="15" fill="' + cu('shadow') + '"/>' +
      '<g class="p-all">' + plain.box + '<path d="' + heartPath(84, 134, 13) + '" fill="#a3123f" opacity=".75"/>' +
      lightLayer(cu, plain.mouth, plain.seam, 70, 120) + '<g class="p-lid">' + plain.lid + '</g>' +
      torn.map(function (p, i) { return '<g class="p-torn"><g clip-path="' + u('torn' + i) + '"><use href="#' + k + 'paper"/></g></g>'; }).join('') +
      '<g class="p-ribbon">' + tied.box + tied.lid + '</g>' +
      '<g class="p-bow">' + bowMarkup(tu, t[0], t[1] - 2, 1) + '</g></g>');
  }

  function gift(variant, kind) {
    if (kind === 'heart') return heartGift();
    if (kind === 'grand') return grandGift();
    return boxGift(((variant | 0) % 8 + 8) % 8);
  }
  var ICONS = {
    heart: 'M12 21.2C5.6 16.6 2 13.3 2 8.9 2 5.9 4.4 3.6 7.3 3.6c1.9 0 3.6 1 4.7 2.5 1.1-1.5 2.8-2.5 4.7-2.5 2.9 0 5.3 2.3 5.3 5.3 0 4.4-3.6 7.7-10 12.3z',
    lock: 'M7 10V7.5a5 5 0 0 1 10 0V10h1a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h1zm2.4 0h5.2V7.5a2.6 2.6 0 0 0-5.2 0V10zM12 14a1.6 1.6 0 0 0-.8 3v1.6h1.6V17a1.6 1.6 0 0 0-.8-3z',
    gift: 'M3 8.5h8v4H3zM13 8.5h8v4h-8zM4.5 13.5H11V21H4.5zM13 13.5h6.5V21H13zM12 8C10.5 5 6.5 4.2 6.5 6.4 6.5 8 9.5 8.3 12 8zM12 8c1.5-3 5.5-3.8 5.5-1.6C17.5 8 14.5 8.3 12 8z',
    music: 'M8 6.5 20 4v11.6a2.9 2.4 0 1 1-1.8-2.2V8.4l-8.4 1.8v8.4A2.9 2.4 0 1 1 8 16.4z',
    sparkle: 'M12 2c.7 5 2.9 7.3 8 8-5.1.7-7.3 3-8 8-.7-5-2.9-7.3-8-8 5.1-.7 7.3-3 8-8zM19 15.5c.3 1.9 1.1 2.7 3 3-1.9.3-2.7 1.1-3 3-.3-1.9-1.1-2.7-3-3 1.9-.3 2.7-1.1 3-3z'
  };
  function icon(name) {
    return svg('art-icon', '0 0 24 24', '<path fill="currentColor" fill-rule="evenodd" d="' + (ICONS[name] || ICONS.heart) + '"/>');
  }

  /* ---------------- Trees ---------------- */
  function tree(variant) {
    var v = (variant || 0) % 4, d = ids(), k = d.k, out = '', lights = '';
    var greens = [['#3fbf93', '#0f5c55'], ['#2fa58c', '#0b4a52'], ['#59cf9a', '#146b57'], ['#35b0a0', '#0f4f66']][v];
    var baubles = [['#ff5c8a', '#ffc857'], ['#ffc857', '#a8dcff'], ['#e5295f', '#f4f7ff'], ['#ff7aa2', '#4fe3b5']][v];
    out += '<defs>' + lin(k + 'leaf', 1, 0, 0, 1, [[0, greens[0]], [1, greens[1]]]) +
      rad(k + 'glow', '.5', '.5', '.5', [[0, '#fff3c4'], [.3, '#ffc857', .8], [1, '#ffc857', 0]]) +
      rad(k + 'b0', '.65', '.35', '.7', [[0, '#fff'], [.3, baubles[0]], [1, baubles[0]]]) +
      rad(k + 'b1', '.65', '.35', '.7', [[0, '#fff'], [.3, baubles[1]], [1, baubles[1]]]) + '</defs>';
    out += '<ellipse cx="80" cy="213" rx="56" ry="7" fill="#f4f7ff" opacity=".85"/><path d="M71 186h18l3 30H68z" fill="#6e3b2a"/>';
    [[96, 196, 70], [66, 162, 60], [38, 124, 49], [18, 84, 36]].forEach(function (t, i) {
      var top = t[0], base = t[1], w = t[2], h = base - top, n = 6 - i, step = 2 * w / n, edge = '', j;
      for (j = 0; j < n; j++) edge += 'Q' + (80 + w - step * (j + .5)) + ' ' + (base + 13) + ' ' + (80 + w - step * (j + 1)) + ' ' + base;
      var shape = 'M80 ' + top + 'C' + (80 + w * .25) + ' ' + (top + h * .5) + ' ' + (80 + w * .65) + ' ' + (base - h * .2) + ' ' + (80 + w) + ' ' + base + edge +
        'C' + (80 - w * .65) + ' ' + (base - h * .2) + ' ' + (80 - w * .25) + ' ' + (top + h * .5) + ' 80 ' + top + 'Z';
      out += '<path d="' + shape + '" fill="' + d.u('leaf') + '"/>';
      out += '<path d="M' + (80 + w) + ' ' + base + edge + '" fill="none" stroke="#f4f7ff" stroke-width="5" stroke-linecap="round" opacity=".92"/>';
      out += '<path d="M' + (80 - w * .55) + ' ' + (base - h * .34) + 'Q80 ' + (base - h * .02) + ' ' + (80 + w * .55) + ' ' + (base - h * .42) + '" fill="none" stroke="#ffc857" stroke-width="1.6" opacity=".8"/>';
      [-.5, .05, .55].forEach(function (p, q) {
        if (i === 3 && q !== 1) return;
        var x = 80 + p * w * .85 + (i % 2 ? 7 : -5), y = base - h * (.14 + .1 * ((q + i) % 2));
        out += '<circle cx="' + x + '" cy="' + y + '" r="6" fill="' + d.u('b' + (q + i) % 2) + '"/><rect x="' + (x - 2) + '" y="' + (y - 8.5) + '" width="4" height="3" fill="#ffe6a3"/>';
        var lx = 80 - p * w * .7, ly = base - h * (.3 + .07 * q);
        lights += '<g class="art-twinkle" style="animation-delay:-' + ((i * 3 + q) * .37).toFixed(2) + 's"><circle cx="' + lx + '" cy="' + ly + '" r="7" fill="' + d.u('glow') + '"/><circle cx="' + lx + '" cy="' + ly + '" r="2" fill="#fff"/></g>';
      });
    });
    var topper = v % 2
      ? '<path d="M80 30C62 18 66 4 74 4q5 0 6 6q1-6 6-6c8 0 12 14-6 26z" fill="#e5295f" stroke="#ffc857" stroke-width="2"/>'
      : '<path d="M80 2l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc857"/>';
    return svg('art-tree', '0 0 160 220', out + lights + '<circle cx="80" cy="18" r="22" fill="' + d.u('glow') + '" opacity=".55"/>' + topper);
  }

  /* ---------------- Backdrop ---------------- */
  function backdrop() {
    var d = ids(), k = d.k, seed = 7, stars = '', i;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    for (i = 0; i < 110; i++) {
      var x = (rnd() * 1440).toFixed(0), y = (rnd() * 620).toFixed(0), r = (rnd() * 1.6 + .5).toFixed(1);
      stars += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff6e0"' + (i % 4 ? ' opacity=".6"' : ' class="art-twinkle" style="animation-delay:-' + (i % 13) * .3 + 's"') + '/>';
    }
    function pines(baseY, size, colour, from, gap) {
      var p = '', x = from;
      while (x < 1460) {
        var s = size * (.65 + rnd() * .6), y = baseY + Math.sin(x / 140) * 22;
        p += 'M' + x + ' ' + (y - s) + 'l' + s * .3 + ' ' + s * .45 + 'h' + -s * .12 + 'l' + s * .28 + ' ' + s * .55 + 'h' + -s * .92 + 'l' + s * .28 + ' ' + -s * .55 + 'h' + -s * .12 + 'z';
        x += gap * (.6 + rnd());
      }
      return '<path d="' + p + '" fill="' + colour + '"/>';
    }
    var body = '<defs>' + lin(k + 'sky', 0, 0, 0, 1, [[0, '#120a2e'], [.45, '#2a1457'], [.75, '#5b2a86'], [1, '#a8417f']]) +
      lin(k + 'a', 0, 0, 0, 1, [[0, '#4fe3b5', 0], [.55, '#4fe3b5', .34], [1, '#4fe3b5', 0]]) +
      lin(k + 'b', 0, 0, 0, 1, [[0, '#ff7aa2', 0], [.5, '#ff7aa2', .26], [1, '#ff7aa2', 0]]) +
      rad(k + 'halo', '.5', '.5', '.5', [[0, '#ffe6a3', .75], [.4, '#ffc857', .25], [1, '#ffc857', 0]]) +
      rad(k + 'moon', '.6', '.35', '.75', [[0, '#fffdf3'], [1, '#ffdf9a']]) +
      lin(k + 'near', 0, 0, 0, 1, [[0, '#8f8ee0'], [.35, '#4d3b93'], [1, '#1d1147']]) + '</defs>';
    body += '<rect width="1440" height="900" fill="' + d.u('sky') + '"/>' + stars;
    body += '<g class="art-aurora"><path d="M-80 260C240 90 470 380 760 220S1240 90 1520 230V380C1230 260 1010 390 760 370S260 280-80 430Z" fill="' + d.u('a') + '"/></g>';
    body += '<g class="art-aurora" style="animation-delay:-7s"><path d="M-80 390C220 280 520 500 830 340S1280 260 1520 360V500C1260 420 1090 520 830 480S240 440-80 540Z" fill="' + d.u('b') + '"/></g>';
    body += '<circle cx="898" cy="80" r="100" fill="' + d.u('halo') + '"/><circle cx="898" cy="80" r="32" fill="' + d.u('moon') + '"/>' +
      '<circle cx="887" cy="73" r="6" fill="#f2cd84" opacity=".45"/><circle cx="908" cy="92" r="4" fill="#f2cd84" opacity=".45"/>';
    body += '<path d="M0 660Q200 560 430 640T900 620T1440 630V900H0Z" fill="#4a2a7c"/>' + pines(652, 54, '#2c1a5c', 20, 46);
    body += '<path d="M0 750Q260 650 560 730T1100 710T1440 720V900H0Z" fill="#5d479f"/>' + pines(748, 78, '#1c2f57', 0, 92);
    body += '<path d="M0 830Q320 730 720 810T1440 790V900H0Z" fill="' + d.u('near') + '"/>';
    return svg('art-backdrop', '0 0 1440 900', body, 'xMidYMax slice');
  }

  /* ---------------- Vine garland ---------------- */
  function vine() {
    var d = ids(), k = d.k, colours = ['#ff5c8a', '#ffc857', '#4fe3b5', '#a8dcff'], leaves = '', ropes = '', bulbs = '';
    var body = '<defs>' + colours.map(function (c, i) { return rad(k + 'g' + i, '.5', '.5', '.5', [[0, c, .9], [.35, c, .4], [1, c, 0]]); }).join('') + '</defs>';
    function swag(x0, x1, y, sag, width, colour) {
      ropes += '<path d="M' + x0 + ' ' + y + 'Q' + (x0 + x1) / 2 + ' ' + (y + sag * 2) + ' ' + x1 + ' ' + y + '" fill="none" stroke="' + colour + '" stroke-width="' + width + '" stroke-linecap="round"/>';
      return function (t) { return [x0 + (x1 - x0) * t, y + sag * 4 * t * (1 - t)]; };
    }
    function leaf(x, y, angle, size, colour) {
      leaves += '<path transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + angle.toFixed(0) + ') scale(' + size.toFixed(2) + ')" d="M0 0Q14-13 34 0Q14 13 0 0Z" fill="' + colour + '"/>';
    }
    var n = 0;
    [[-40, 260], [260, 600], [600, 940], [940, 1240]].forEach(function (span, s) {
      var back = swag(span[0] - 30, span[1] - 30, -4, 30, 6, '#0f5c55'), front = swag(span[0], span[1], 8, 40, 5, '#1f8a70'), i, p;
      for (i = 0; i <= 12; i++) {
        p = back(i / 12); leaf(p[0], p[1], i % 2 ? 40 : 135, .9, '#0f5c55');
        p = front(i / 12); leaf(p[0], p[1], (i % 2 ? 62 : 118) + (i - 6) * 3, .75 + (i % 3) * .12, i % 2 ? '#1f8a70' : '#35b58c');
      }
      [.14, .38, .62, .86].forEach(function (t) {
        var q = front(t), c = n++ % 4, x = q[0], y = q[1] + 16;
        bulbs += '<g class="art-bulb" style="animation-delay:-' + (n % 7) * .45 + 's"><circle cx="' + x + '" cy="' + y + '" r="22" fill="' + d.u('g' + c) + '"/>' +
          '<ellipse cx="' + x + '" cy="' + y + '" rx="6" ry="9" fill="' + colours[c] + '"/><circle cx="' + (x + 2) + '" cy="' + (y - 3) + '" r="2" fill="#fff"/></g>' +
          '<rect x="' + (x - 3.5) + '" y="' + (y - 14) + '" width="7" height="6" rx="1.5" fill="#ffe6a3"/>';
      });
    });
    return svg('art-vine', '0 0 1200 160', body + ropes + leaves + bulbs, 'xMidYMin slice');
  }

  /* ---------------- Wax seal ---------------- */
  function seal() {
    var d = ids(), k = d.k;
    return svg('art-seal', '0 0 100 100', '<defs>' + rad(k + 'wax', '.65', '.3', '.85', [[0, '#ff6f95'], [.45, '#e5295f'], [1, '#8c1240']]) + '</defs>' +
      '<path d="M50 3c11 0 15 7 24 10s17 7 17 17c0 8 7 12 6 22s-10 13-13 22s-7 18-19 18c-8 0-12 6-22 4s-12-9-21-13S5 76 7 65c1-8-5-13-3-23s10-11 14-20s8-16 19-15c6 0 7-4 13-4z" fill="' + d.u('wax') + '"/>' +
      '<circle cx="50" cy="50" r="31" fill="none" stroke="#8c1240" stroke-width="3" opacity=".65"/><circle cx="51" cy="49" r="33.5" fill="none" stroke="#ff9db8" stroke-width="1.2" opacity=".6"/>' +
      '<path d="M50 71C24 54 27 34 40 33q7 0 10 8q3-8 10-8c13 1 16 21-10 38z" fill="#ffc857"/><path d="M36 44q1-7 8-7" fill="none" stroke="#fff6d8" stroke-width="3" stroke-linecap="round"/>');
  }

  window.Art = { monkey: monkey, tree: tree, gift: gift, present: present, backdrop: backdrop, vine: vine, seal: seal, icon: icon };
})();
