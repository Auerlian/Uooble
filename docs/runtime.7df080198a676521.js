(() => {
  'use strict';
  var e,
    v = {},
    m = {};
  function a(e) {
    var r = m[e];
    if (void 0 !== r) return r.exports;
    var d = (m[e] = { exports: {} });
    return v[e].call(d.exports, d, d.exports, a), d.exports;
  }
  (a.m = v),
    (e = []),
    (a.O = (r, d, c, n) => {
      if (!d) {
        var f = 1 / 0;
        for (t = 0; t < e.length; t++) {
          for (var [d, c, n] = e[t], u = !0, b = 0; b < d.length; b++)
            (!1 & n || f >= n) && Object.keys(a.O).every(p => a.O[p](d[b])) ? d.splice(b--, 1) : ((u = !1), n < f && (f = n));
          if (u) {
            e.splice(t--, 1);
            var i = c();
            void 0 !== i && (r = i);
          }
        }
        return r;
      }
      n = n || 0;
      for (var t = e.length; t > 0 && e[t - 1][2] > n; t--) e[t] = e[t - 1];
      e[t] = [d, c, n];
    }),
    (a.n = e => {
      var r = e && e.__esModule ? () => e.default : () => e;
      return a.d(r, { a: r }), r;
    }),
    (a.d = (e, r) => {
      for (var d in r) a.o(r, d) && !a.o(e, d) && Object.defineProperty(e, d, { enumerable: !0, get: r[d] });
    }),
    (a.f = {}),
    (a.e = e => Promise.all(Object.keys(a.f).reduce((r, d) => (a.f[d](e, r), r), []))),
    (a.u = e =>
      (2076 === e ? 'common' : e) +
      '.' +
      {
        208: 'eff45b0bb1876f88',
        307: '2d74558ab1de6ee0',
        441: '0360c874f947a1f8',
        664: '08496ac3408a3321',
        848: 'e7c90245b4210ae9',
        1730: 'd6a25a10da6e7d77',
        1759: '51eeeb2d9e13832c',
        1783: '35882de7678a88fc',
        1883: '443c6d4b34606277',
        2060: 'db5f0c6e53400642',
        2076: '363cca51f5d205f0',
        2177: '990cb28009f631ba',
        2254: '768207321138ea20',
        2496: '0b680c60df54c1f0',
        2640: '7c24d5b3153a4cbc',
        2660: 'd0e6c0a0639a4485',
        2734: 'dd85fe250f77f812',
        2739: 'ab30139583887585',
        2818: '975dad7acb23cfb5',
        2896: 'a14242591ecfde90',
        2930: '9b4920c507e69163',
        2966: '03333a983ccbde99',
        3126: '88d3fc9a31f50182',
        3403: '914ef9419431d49d',
        3729: '6a87e616098a895a',
        3749: 'dedcbcc3dbfa9dc6',
        3808: '8a6dd6aa798e390b',
        3844: '5883b2d199b151db',
        3880: '95c76a57496f033e',
        3921: '993a300f832ed1de',
        3950: 'f5d17c79beafb4f1',
        4098: '8f10d956748eff26',
        4274: '0203be88ed1f19e0',
        4448: 'dc6c4bbec2249164',
        4454: '5d3b9f9dde8cdb99',
        4546: 'db26fdf46db4231a',
        4569: '0e0e59bf79f5ecb1',
        4584: '46b5e9bb8f7ef7f2',
        4910: 'a461abd3827c47b6',
        5256: '4d1f3cc2c826fb34',
        5408: 'ca83beaa370da769',
        5517: 'ad81c414cd62379f',
        5535: 'c09bde26168a269e',
        5579: 'cd74ec61f9e2ff91',
        5636: '49688da1f3219023',
        5827: '4a884ce3535384cd',
        5871: 'c3044601cbe61f9d',
        5944: '4a40b3f439f83524',
        6039: 'db636aee8bb4b4b9',
        6101: 'e3848660fdde9ffc',
        6375: '7f64df1bfbd9d726',
        6678: 'f355838bac10984f',
        6813: '4aa63e328e0321ee',
        6839: 'f4f72e952439689e',
        6928: 'e81e38e8412c8e1e',
        7188: 'fcab3cb751e0e657',
        7218: 'ff6f2edcbab12d07',
        7254: '7725bcea7c0741bd',
        7317: '0a76c9e86d443784',
        7340: 'ec58965044469560',
        7398: 'c519ddf3609f6ac8',
        7495: '677a4f75af8e03e5',
        7720: '81e4eff1aa2590cf',
        7776: '29c66c76ff1757d8',
        7956: '089b3e6d7b23cb57',
        8208: 'f7f399730d56d51e',
        8325: '5f24368ae5dda584',
        8344: '569b4e4e9c47047e',
        9132: '88a79c4e742124da',
        9243: '0ca9238a1ba9262d',
        9432: '783c0808bf104c85',
        9702: '87c1ee8ef16b7cf1',
        9971: '3734bf094879ba11',
      }[e] +
      '.js'),
    (a.miniCssF = e => {}),
    (a.o = (e, r) => Object.prototype.hasOwnProperty.call(e, r)),
    (() => {
      var e = {},
        r = 'teamproject-24:';
      a.l = (d, c, n, t) => {
        if (e[d]) e[d].push(c);
        else {
          var f, u;
          if (void 0 !== n)
            for (var b = document.getElementsByTagName('script'), i = 0; i < b.length; i++) {
              var o = b[i];
              if (o.getAttribute('src') == d || o.getAttribute('data-webpack') == r + n) {
                f = o;
                break;
              }
            }
          f ||
            ((u = !0),
            ((f = document.createElement('script')).type = 'module'),
            (f.charset = 'utf-8'),
            (f.timeout = 120),
            a.nc && f.setAttribute('nonce', a.nc),
            f.setAttribute('data-webpack', r + n),
            (f.src = a.tu(d))),
            (e[d] = [c]);
          var l = (g, p) => {
              (f.onerror = f.onload = null), clearTimeout(s);
              var _ = e[d];
              if ((delete e[d], f.parentNode && f.parentNode.removeChild(f), _ && _.forEach(h => h(p)), g)) return g(p);
            },
            s = setTimeout(l.bind(null, void 0, { type: 'timeout', target: f }), 12e4);
          (f.onerror = l.bind(null, f.onerror)), (f.onload = l.bind(null, f.onload)), u && document.head.appendChild(f);
        }
      };
    })(),
    (a.r = e => {
      typeof Symbol < 'u' && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, { value: 'Module' }),
        Object.defineProperty(e, '__esModule', { value: !0 });
    }),
    (() => {
      var e;
      a.tt = () => (
        void 0 === e &&
          ((e = { createScriptURL: r => r }),
          typeof trustedTypes < 'u' && trustedTypes.createPolicy && (e = trustedTypes.createPolicy('angular#bundler', e))),
        e
      );
    })(),
    (a.tu = e => a.tt().createScriptURL(e)),
    (a.p = ''),
    (() => {
      var e = { 9121: 0 };
      (a.f.j = (c, n) => {
        var t = a.o(e, c) ? e[c] : void 0;
        if (0 !== t)
          if (t) n.push(t[2]);
          else if (9121 != c) {
            var f = new Promise((o, l) => (t = e[c] = [o, l]));
            n.push((t[2] = f));
            var u = a.p + a.u(c),
              b = new Error();
            a.l(
              u,
              o => {
                if (a.o(e, c) && (0 !== (t = e[c]) && (e[c] = void 0), t)) {
                  var l = o && ('load' === o.type ? 'missing' : o.type),
                    s = o && o.target && o.target.src;
                  (b.message = 'Loading chunk ' + c + ' failed.\n(' + l + ': ' + s + ')'),
                    (b.name = 'ChunkLoadError'),
                    (b.type = l),
                    (b.request = s),
                    t[1](b);
                }
              },
              'chunk-' + c,
              c,
            );
          } else e[c] = 0;
      }),
        (a.O.j = c => 0 === e[c]);
      var r = (c, n) => {
          var b,
            i,
            [t, f, u] = n,
            o = 0;
          if (t.some(s => 0 !== e[s])) {
            for (b in f) a.o(f, b) && (a.m[b] = f[b]);
            if (u) var l = u(a);
          }
          for (c && c(n); o < t.length; o++) a.o(e, (i = t[o])) && e[i] && e[i][0](), (e[i] = 0);
          return a.O(l);
        },
        d = (self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []);
      d.forEach(r.bind(null, 0)), (d.push = r.bind(null, d.push.bind(d)));
    })();
})();
