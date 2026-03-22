'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [2930],
  {
    2930: (y, d, t) => {
      t.r(d), t.d(d, { default: () => C });
      var o = t(5442),
        l = t(6160),
        a = t(4438),
        i = t(4937),
        s = t(7673),
        h = t(983),
        A = t(1397),
        f = t(2298);
      const m = n => {
          const v = n.params.id;
          return v
            ? (0, a.WQX)(f.U)
                .find(v)
                .pipe((0, A.Z)(e => (e.body ? (0, s.of)(e.body) : ((0, a.WQX)(i.Ix).navigate(['404']), h.w))))
            : (0, s.of)(null);
        },
        C = [
          {
            path: '',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(4584), t.e(2076), t.e(4448)])
                .then(t.bind(t, 4448))
                .then(n => n.AdminPageComponent),
            data: { defaultSort: `id,${l.kg}` },
            canActivate: [o.y],
          },
          {
            path: ':id/view',
            loadComponent: () =>
              t
                .e(664)
                .then(t.bind(t, 664))
                .then(n => n.TeamAdminDetailComponent),
            resolve: { teamAdmin: m },
            canActivate: [o.y],
          },
          {
            path: 'new',
            loadComponent: () =>
              t
                .e(6039)
                .then(t.bind(t, 6039))
                .then(n => n.TeamAdminUpdateComponent),
            resolve: { teamAdmin: m },
            canActivate: [o.y],
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              t
                .e(6039)
                .then(t.bind(t, 6039))
                .then(n => n.TeamAdminUpdateComponent),
            resolve: { teamAdmin: m },
            canActivate: [o.y],
          },
        ];
    },
  },
]);
