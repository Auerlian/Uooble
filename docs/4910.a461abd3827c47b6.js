'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [4910],
  {
    4910: (M, s, t) => {
      t.r(s), t.d(s, { default: () => p });
      var e = t(5442),
        v = t(6160),
        i = t(4438),
        a = t(4937),
        m = t(7673),
        y = t(983),
        l = t(1397),
        c = t(4198);
      const n = o => {
          const h = o.params.id;
          return h
            ? (0, i.WQX)(c.s)
                .find(h)
                .pipe((0, l.Z)(d => (d.body ? (0, m.of)(d.body) : ((0, i.WQX)(a.Ix).navigate(['404']), y.w))))
            : (0, m.of)(null);
        },
        p = [
          {
            path: '',
            loadComponent: () =>
              t
                .e(2896)
                .then(t.bind(t, 515))
                .then(o => o.SocietyMembershipComponent),
            data: { defaultSort: `id,${v.kg}` },
            canActivate: [e.y],
          },
          {
            path: ':id/view',
            loadComponent: () =>
              t
                .e(3808)
                .then(t.bind(t, 3808))
                .then(o => o.SocietyMembershipDetailComponent),
            resolve: { societyMembership: n },
            canActivate: [e.y],
          },
          {
            path: 'new',
            loadComponent: () =>
              t
                .e(8344)
                .then(t.bind(t, 8344))
                .then(o => o.SocietyMembershipUpdateComponent),
            resolve: { societyMembership: n },
            canActivate: [e.y],
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              t
                .e(8344)
                .then(t.bind(t, 8344))
                .then(o => o.SocietyMembershipUpdateComponent),
            resolve: { societyMembership: n },
            canActivate: [e.y],
          },
        ];
    },
  },
]);
