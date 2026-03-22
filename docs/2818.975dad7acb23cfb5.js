'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [2818],
  {
    2818: (E, o, n) => {
      n.r(o), n.d(o, { default: () => e, userManagementResolve: () => t });
      var l = n(4438),
        a = n(7673),
        d = n(6192);
      const t = m => {
          const s = m.paramMap.get('login');
          return s ? (0, l.WQX)(d.G).find(s) : (0, a.of)(null);
        },
        e = [
          { path: '', loadComponent: () => Promise.all([n.e(2076), n.e(5535)]).then(n.bind(n, 3208)), data: { defaultSort: 'id,asc' } },
          { path: ':login/view', loadComponent: () => n.e(7218).then(n.bind(n, 4837)), resolve: { user: t } },
          { path: 'new', loadComponent: () => n.e(4274).then(n.bind(n, 4274)), resolve: { user: t } },
          { path: ':login/edit', loadComponent: () => n.e(4274).then(n.bind(n, 4274)), resolve: { user: t } },
        ];
    },
  },
]);
