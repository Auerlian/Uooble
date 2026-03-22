'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [5517],
  {
    5517: (g, e, t) => {
      t.r(e), t.d(e, { default: () => i });
      var v = t(5442),
        m = t(6160),
        d = t(4438),
        h = t(4937),
        s = t(7673),
        f = t(983),
        C = t(1397),
        E = t(4774);
      const o = n => {
          const a = n.params.id;
          return a
            ? (0, d.WQX)(E.U)
                .find(a)
                .pipe((0, C.Z)(l => (l.body ? (0, s.of)(l.body) : ((0, d.WQX)(h.Ix).navigate(['404']), f.w))))
            : (0, s.of)(null);
        },
        i = [
          {
            path: '',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(4584)])
                .then(t.bind(t, 4584))
                .then(n => n.EventComponent),
            data: { defaultSort: `date,${m.kg}`, breadcrumb: 'Events' },
          },
          {
            path: ':id/view',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(2076), t.e(4454)])
                .then(t.bind(t, 4454))
                .then(n => n.EventDetailComponent),
            resolve: { event: o },
            data: { breadcrumb: '{{event.title}}' },
          },
          {
            path: 'new',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(7254)])
                .then(t.bind(t, 7254))
                .then(n => n.EventUpdateComponent),
            resolve: { event: o },
            data: { breadcrumb: 'New Event' },
            canActivate: [v.y],
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(7254)])
                .then(t.bind(t, 7254))
                .then(n => n.EventUpdateComponent),
            resolve: { event: o },
            data: { breadcrumb: 'Edit {{event.title}}' },
            canActivate: [v.y],
          },
        ];
    },
  },
]);
