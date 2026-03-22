'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [7398],
  {
    7398: (C, a, t) => {
      t.r(a), t.d(a, { default: () => f });
      var o = t(5442),
        i = t(6160),
        s = t(4438),
        c = t(4937),
        l = t(7673),
        y = t(983),
        h = t(1397),
        e = t(882);
      const f = [
        {
          path: 'old',
          loadComponent: () =>
            t
              .e(6101)
              .then(t.bind(t, 6101))
              .then(n => n.AnalyticsComponent),
          data: { defaultSort: `id,${i.kg}` },
          canActivate: [o.y],
        },
        {
          path: '',
          loadComponent: () =>
            t
              .e(2076)
              .then(t.bind(t, 4845))
              .then(n => n.SitewideAnalyticsComponent),
          canActivate: [o.y],
          data: { authorities: ['ROLE_ADMIN'] },
        },
        {
          path: ':id/view',
          loadComponent: () =>
            t
              .e(6678)
              .then(t.bind(t, 6678))
              .then(n => n.AnalyticsDetailComponent),
          resolve: {
            analytics: n => {
              const d = n.params.id;
              return d
                ? (0, s.WQX)(e.c)
                    .find(d)
                    .pipe((0, h.Z)(v => (v.body ? (0, l.of)(v.body) : ((0, s.WQX)(c.Ix).navigate(['404']), y.w))))
                : (0, l.of)(null);
            },
          },
          canActivate: [o.y],
        },
      ];
    },
  },
]);
