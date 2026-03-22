'use strict';
(self.webpackChunkteamproject_24 = self.webpackChunkteamproject_24 || []).push([
  [2177],
  {
    2177: (l, n, t) => {
      t.r(n), t.d(n, { default: () => o });
      const o = [
        {
          path: 'user-management',
          loadChildren: () => Promise.all([t.e(2076), t.e(2818)]).then(t.bind(t, 2818)),
          title: 'userManagement.home.title',
        },
        { path: 'docs', loadComponent: () => t.e(5636).then(t.bind(t, 5636)), title: 'global.menu.admin.apidocs' },
        { path: 'configuration', loadComponent: () => t.e(208).then(t.bind(t, 208)), title: 'configuration.title' },
        { path: 'health', loadComponent: () => t.e(3921).then(t.bind(t, 3921)), title: 'health.title' },
        { path: 'logs', loadComponent: () => t.e(2254).then(t.bind(t, 2254)), title: 'logs.title' },
        { path: 'metrics', loadComponent: () => t.e(9971).then(t.bind(t, 9971)), title: 'metrics.title' },
      ];
    },
  },
]);
