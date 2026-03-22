'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [9243],
  {
    9243: (y, s, t) => {
      t.r(s), t.d(s, { default: () => i });
      var o = t(5442),
        m = t(6160),
        d = t(4438),
        h = t(4937),
        v = t(7673),
        e = t(983),
        f = t(1397),
        C = t(8338);
      const a = n => {
          const l = n.params.id;
          return l
            ? (0, d.WQX)(C.w)
                .find(l)
                .pipe((0, f.Z)(g => (g.body ? (0, v.of)(g.body) : ((0, d.WQX)(h.Ix).navigate(['404']), e.w))))
            : (0, v.of)(null);
        },
        i = [
          {
            path: '',
            loadComponent: () =>
              t
                .e(3729)
                .then(t.bind(t, 3729))
                .then(n => n.TagComponent),
            data: { defaultSort: `id,${m.kg}` },
            canActivate: [o.y],
          },
          {
            path: ':id/view',
            loadComponent: () =>
              t
                .e(2966)
                .then(t.bind(t, 2966))
                .then(n => n.TagDetailComponent),
            resolve: { tag: a },
            canActivate: [o.y],
          },
          {
            path: 'new',
            loadComponent: () =>
              Promise.all([t.e(2076), t.e(9702)])
                .then(t.bind(t, 2973))
                .then(n => n.TagUpdateComponent),
            resolve: { tag: a },
            canActivate: [o.y],
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              Promise.all([t.e(2076), t.e(9702)])
                .then(t.bind(t, 2973))
                .then(n => n.TagUpdateComponent),
            resolve: { tag: a },
            canActivate: [o.y],
          },
        ];
    },
  },
]);
