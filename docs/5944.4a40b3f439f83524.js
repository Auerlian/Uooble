'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [5944],
  {
    5944: (C, i, o) => {
      o.r(i), o.d(i, { default: () => M });
      var n = o(5442),
        v = o(6160),
        l = o(4438),
        f = o(4937),
        e = o(7673),
        m = o(983),
        c = o(1397),
        h = o(9392);
      const a = t => {
          const d = t.params.id;
          return d
            ? (0, l.WQX)(h.m)
                .find(d)
                .pipe((0, c.Z)(s => (s.body ? (0, e.of)(s.body) : ((0, l.WQX)(f.Ix).navigate(['404']), m.w))))
            : (0, e.of)(null);
        },
        M = [
          {
            path: '',
            loadComponent: () =>
              o
                .e(3880)
                .then(o.bind(o, 3880))
                .then(t => t.SocialMediaProfileComponent),
            data: { defaultSort: `id,${v.kg}` },
            canActivate: [n.y],
          },
          {
            path: ':id/view',
            loadComponent: () =>
              o
                .e(7188)
                .then(o.bind(o, 7188))
                .then(t => t.SocialMediaProfileDetailComponent),
            resolve: { socialMediaProfile: a },
            canActivate: [n.y],
          },
          {
            path: 'new',
            loadComponent: () =>
              o
                .e(2076)
                .then(o.bind(o, 3386))
                .then(t => t.SocialMediaProfileUpdateComponent),
            resolve: { socialMediaProfile: a },
            canActivate: [n.y],
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              o
                .e(2076)
                .then(o.bind(o, 3386))
                .then(t => t.SocialMediaProfileUpdateComponent),
            resolve: { socialMediaProfile: a },
            canActivate: [n.y],
          },
        ];
    },
  },
]);
