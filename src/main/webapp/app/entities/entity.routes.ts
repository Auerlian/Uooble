import { Routes } from '@angular/router';
import { SocietyAdminComponent } from './society-admin/society-admin.component';

const routes: Routes = [
  {
    path: 'society',
    data: { pageTitle: 'Societies' },
    loadChildren: () => import('./society/society.routes'),
  },
  {
    path: 'social-media-profile',
    data: { pageTitle: 'SocialMediaProfiles' },
    loadChildren: () => import('./social-media-profile/social-media-profile.routes'),
  },
  {
    path: 'society-feedback',
    data: { pageTitle: 'SocietyFeedbacks' },
    loadChildren: () => import('./society-feedback/society-feedback.routes'),
  },
  {
    path: 'society-admin/:id',
    component: SocietyAdminComponent,
  },
  {
    path: 'event',
    data: { pageTitle: 'Events' },
    loadChildren: () => import('./event/event.routes'),
  },
  {
    path: 'session',
    data: { pageTitle: 'Sessions' },
    loadChildren: () => import('./session/session.routes'),
  },
  {
    path: 'page',
    data: { pageTitle: 'Pages' },
    loadChildren: () => import('./page/page.routes'),
  },
  {
    path: 'team-pro-user',
    data: { pageTitle: 'TeamProUsers' },
    loadChildren: () => import('./team-pro-user/team-pro-user.routes'),
  },
  {
    path: 'society-membership',
    data: { pageTitle: 'SocietyMemberships' },
    loadChildren: () => import('./society-membership/society-membership.routes'),
  },
  {
    path: 'accessibility',
    data: { pageTitle: 'Accessibilities' },
    loadChildren: () => import('./accessibility/accessibility.routes'),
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
    path: 'search-engine',
    data: { pageTitle: 'SearchEngines' },
    loadChildren: () => import('./search-engine/search-engine.routes'),
  },
  {
    path: 'analytics',
    data: { pageTitle: 'Analytics' },
    loadChildren: () => import('./analytics/analytics.routes'),
  },
  {
    path: 'team-admin',
    data: { pageTitle: 'TeamAdmins' },
    loadChildren: () => import('./team-admin/team-admin.routes'),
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
  {
    path: 'admin',
    data: { pageTitle: 'Admins' },
    loadChildren: () => import('./admin/admin.routes'),
  },
  /* jhipster-needle-add-entity-route - JHipster will add entity modules routes here */
];

export default routes;
