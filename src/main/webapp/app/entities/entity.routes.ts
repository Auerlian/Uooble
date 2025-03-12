import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'authority',
    data: { pageTitle: 'Authorities' },
    loadChildren: () => import('./admin/authority/authority.routes'),
  },
  {
    path: 'user-preferences',
    data: { pageTitle: 'UserPreferences' },
    loadChildren: () => import('./user-preferences/user-preferences.routes'),
  },
  {
    path: 'tag',
    data: { pageTitle: 'Tags' },
    loadChildren: () => import('./tag/tag.routes'),
  },
  {
    path: 'event',
    data: { pageTitle: 'Events' },
    loadChildren: () => import('./event/event.routes'),
  },
  {
    path: 'society',
    data: { pageTitle: 'Societies' },
    loadChildren: () => import('./society/society.routes'),
  },
  {
    path: 'team-admin',
    data: { pageTitle: 'TeamAdmins' },
    loadChildren: () => import('./team-admin/team-admin.routes'),
  },
  /* jhipster-needle-add-entity-route - JHipster will add entity modules routes here */
];

export default routes;
