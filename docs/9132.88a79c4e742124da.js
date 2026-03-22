'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [9132],
  {
    9132: (C, o, t) => {
      t.r(o), t.d(o, { default: () => m });
      var e = t(6160),
        i = t(4438),
        c = t(4937),
        l = t(7673),
        v = t(983),
        y = t(1397),
        h = t(7142);
      const s = n => {
          const d = n.params.id;
          return d
            ? (0, i.WQX)(h.s)
                .find(d)
                .pipe((0, y.Z)(a => (a.body ? (0, l.of)(a.body) : ((0, i.WQX)(c.Ix).navigate(['404']), v.w))))
            : (0, l.of)(null);
        },
        m = [
          {
            path: '',
            loadComponent: () =>
              t
                .e(4546)
                .then(t.bind(t, 4546))
                .then(n => n.AccessibilityComponent),
            data: { defaultSort: `id,${e.kg}` },
          },
          {
            path: ':id/view',
            loadComponent: () =>
              t
                .e(4098)
                .then(t.bind(t, 4098))
                .then(n => n.AccessibilityDetailComponent),
            resolve: { accessibility: s },
          },
          {
            path: 'new',
            loadComponent: () =>
              t
                .e(1730)
                .then(t.bind(t, 1730))
                .then(n => n.AccessibilityUpdateComponent),
            resolve: { accessibility: s },
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              t
                .e(1730)
                .then(t.bind(t, 1730))
                .then(n => n.AccessibilityUpdateComponent),
            resolve: { accessibility: s },
          },
          {
            path: 'dummy',
            loadComponent: () =>
              t
                .e(7317)
                .then(t.bind(t, 7317))
                .then(n => n.AccessibilityUpdateComponent),
            resolve: { accessibility: s },
          },
        ];
    },
  },
]);
