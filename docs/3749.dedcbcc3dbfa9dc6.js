'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [3749],
  {
    3749: (C, s, t) => {
      t.r(s), t.d(s, { default: () => f });
      var n = t(5442),
        v = t(6160),
        d = t(4438),
        y = t(4937),
        a = t(7673),
        i = t(983),
        m = t(1397),
        h = t(3596);
      const e = o => {
          const l = o.params.id;
          return l
            ? (0, d.WQX)(h.$)
                .find(l)
                .pipe((0, m.Z)(c => (c.body ? (0, a.of)(c.body) : ((0, d.WQX)(y.Ix).navigate(['404']), i.w))))
            : (0, a.of)(null);
        },
        f = [
          {
            path: '',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(5827)])
                .then(t.bind(t, 8208))
                .then(o => o.SocietyFeedbackComponent),
            data: { defaultSort: `id,${v.kg}` },
            canActivate: [n.y],
          },
          {
            path: ':id/view',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(2060)])
                .then(t.bind(t, 2060))
                .then(o => o.SocietyFeedbackDetailComponent),
            resolve: { societyFeedback: e },
            canActivate: [n.y],
          },
          {
            path: 'new',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(2076), t.e(9702)])
                .then(t.bind(t, 8610))
                .then(o => o.SocietyFeedbackUpdateComponent),
            resolve: { societyFeedback: e },
            canActivate: [n.y],
          },
          {
            path: ':id/edit',
            loadComponent: () =>
              Promise.all([t.e(3403), t.e(2076), t.e(9702)])
                .then(t.bind(t, 8610))
                .then(o => o.SocietyFeedbackUpdateComponent),
            resolve: { societyFeedback: e },
            canActivate: [n.y],
          },
        ];
    },
  },
]);
