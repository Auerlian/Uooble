import { Routes } from '@angular/router';
import { SocietyAdminComponent } from './society-admin/society-admin.component';

const routes: Routes = [
  {
    path: 'society',
    data: { pageTitle: 'Societies', breadcrumb: 'Societies' },
    loadChildren: () => import('./society/society.routes'),
  },
  {
    path: 'social-media-profile',
    data: { pageTitle: 'SocialMediaProfiles', breadcrumb: 'Social Media Profiles' },
    loadChildren: () => import('./social-media-profile/social-media-profile.routes'),
  },
  {
    path: 'society-feedback',
    data: { pageTitle: 'SocietyFeedbacks', breadcrumb: 'Reviews' },
    loadChildren: () => import('./society-feedback/society-feedback.routes'),
  },
  {
    path: 'society-admin/:id',
    component: SocietyAdminComponent,
    data: {
      breadcrumb: 'Membership Admin',
    },
  },
  {
    path: 'event',
    data: { pageTitle: 'Events', breadcrumb: 'Events' },
    loadChildren: () => import('./event/event.routes'),
  },
  {
    path: 'session',
    data: { pageTitle: 'Sessions', breadcrumb: 'Sessions' },
    loadChildren: () => import('./session/session.routes'),
  },
  {
    path: 'page',
    data: { pageTitle: 'Pages', breadcrumb: 'Pages' },
    loadChildren: () => import('./page/page.routes'),
  },
  {
    path: 'team-pro-user',
    data: { pageTitle: 'TeamProUsers', breadcrumb: 'Team Pro Users' },
    loadChildren: () => import('./team-pro-user/team-pro-user.routes'),
  },
  {
    path: 'society-membership',
    data: { pageTitle: 'SocietyMemberships', breadcrumb: 'Society Memberships' },
    loadChildren: () => import('./society-membership/society-membership.routes'),
  },
  {
    path: 'accessibility',
    data: { pageTitle: 'Accessibilities', breadcrumb: 'Settings' },
    loadChildren: () => import('./accessibility/accessibility.routes'),
  },
  {
    path: 'user-preferences',
    data: { pageTitle: 'UserPreferences', breadcrumb: 'Quiz' },
    loadChildren: () => import('./user-preferences/user-preferences.routes'),
  },
  {
    path: 'tag',
    data: { pageTitle: 'Tags', breadcrumb: 'Tags' },
    loadChildren: () => import('./tag/tag.routes'),
  },
  {
    path: 'search-engine',
    data: { pageTitle: 'SearchEngines', breadcrumb: 'Search' },
    loadChildren: () => import('./search-engine/search-engine.routes'),
  },
  {
    path: 'analytics',
    data: { pageTitle: 'Analytics', breadcrumb: 'Analytics' },
    loadChildren: () => import('./analytics/analytics.routes'),
  },
  {
    path: 'team-admin',
    data: { pageTitle: 'TeamAdmins', breadcrumb: 'Admin Controls' },
    loadChildren: () => import('./team-admin/team-admin.routes'),
  },
];

export default routes;
