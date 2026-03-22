'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [1883],
  {
    1883: (f, s, t) => {
      t.r(s), t.d(s, { default: () => S });
      var n = t(5442),
        m = t(6160),
        d = t(4438),
        v = t(4937),
        i = t(7673),
        y = t(983),
        c = t(1397),
        h = t(7522);
      const e = o => {
        const a = o.params.id;
        return a
          ? (0, d.WQX)(h.m)
              .find(a)
              .pipe((0, c.Z)(l => (l.body ? (0, i.of)(l.body) : ((0, d.WQX)(v.Ix).navigate(['404']), y.w))))
          : (0, i.of)(null);
      };
      var C = t(9829);
      const S = [
        {
          path: '',
          loadComponent: () =>
            Promise.all([t.e(3403), t.e(2076), t.e(5535)])
              .then(t.bind(t, 2093))
              .then(o => o.SocietyComponent),
          data: { defaultSort: `id,${m.kg}`, breadcrumb: 'Societies' },
        },
        {
          path: ':id/view',
          loadComponent: () =>
            Promise.all([t.e(2076), t.e(1783)])
              .then(t.bind(t, 1783))
              .then(o => o.SocietyDetailComponent),
          resolve: { society: e },
          data: { breadcrumb: '{{society.title}}' },
        },
        {
          path: 'new',
          loadComponent: () =>
            Promise.all([t.e(3403), t.e(5256)])
              .then(t.bind(t, 5256))
              .then(o => o.SocietyUpdateComponent),
          resolve: { society: e },
          data: { breadcrumb: 'New Society' },
          canActivate: [n.y],
        },
        {
          path: ':id/edit',
          loadComponent: () =>
            Promise.all([t.e(3403), t.e(5256)])
              .then(t.bind(t, 5256))
              .then(o => o.SocietyUpdateComponent),
          resolve: { society: e },
          data: { breadcrumb: 'Edit {{society.title}}' },
          canActivate: [n.y],
        },
        {
          path: ':id/delete',
          component: C.L,
          canActivate: [n.y],
          outlet: 'popup',
          data: { authorities: ['ROLE_USER'], pageTitle: 'Societies' },
        },
        {
          path: 'admin/:id',
          loadComponent: () =>
            Promise.resolve()
              .then(t.bind(t, 1275))
              .then(o => o.SocietyAdminComponent),
          canActivate: [n.y],
          data: { authorities: ['ROLE_SOCIETY_ADMIN'], pageTitle: 'Society Administration' },
        },
      ];
    },
  },
]);
