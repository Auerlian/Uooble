'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [8792],
  {
    9237: (d, m, g) => {
      g.e(5579)
        .then(g.bind(g, 5579))
        .catch($ => console.error($));
    },
    4073: () => {
      const d = ':';
      Error;
      const S = function (t, ...e) {
          if (S.translate) {
            const i = S.translate(t, e);
            (t = i[0]), (e = i[1]);
          }
          let n = b(t[0], t.raw[0]);
          for (let i = 1; i < t.length; i++) n += e[i - 1] + b(t[i], t.raw[i]);
          return n;
        },
        it = ':';
      function b(t, e) {
        return e.charAt(0) === it
          ? t.substring(
              (function R(t, e) {
                for (let n = 1, i = 1; n < t.length; n++, i++)
                  if ('\\' === e[i]) i++;
                  else if (t[n] === d) return n;
                throw new Error(`Unterminated $localize metadata block in "${e}".`);
              })(t, e) + 1,
            )
          : t;
      }
      globalThis.$localize = S;
    },
  },
  d => {
    var m = $ => d((d.s = $));
    m(4073), m(9237);
  },
]);
