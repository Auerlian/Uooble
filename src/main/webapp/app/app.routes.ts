import { Routes } from '@angular/router';

import { Authority } from 'app/config/authority.constants';
import { TeamComponent } from './team/team.component';
import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { errorRoute } from './layouts/error/error.route';

const routes: Routes = [
  {
    path: 'gdpr-policy',
    loadComponent: () => import('./gdpr-policy/gdpr-policy.component'),
    title: 'GDPR Policy',
    data: {
      breadcrumb: 'GDPR Policy',
    },
  },
  {
    path: '',
    loadComponent: () => import('./home/home.component').then(m => m.HomeComponent),
    title: 'Uooble, The UoB Society Search Engine',
    data: {
      breadcrumb: 'Home',
    },
  },
  {
    path: '',
    loadComponent: () => import('./layouts/navbar/navbar.component'),
    outlet: 'navbar',
    data: {
      breadcrumb: 'Home',
    },
  },
  {
    path: 'admin',
    data: {
      authorities: [Authority.ADMIN],
      breadcrumb: 'Admin',
    },
    canActivate: [UserRouteAccessService],
    loadChildren: () => import('./admin/admin.routes'),
  },
  {
    path: 'account',
    loadChildren: () => import('./account/account.route'),
    data: {
      breadcrumb: 'Register',
    },
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.component'),
    title: 'login.title',
    data: {
      breadcrumb: 'Login',
    },
  },
  {
    path: 'team',
    component: TeamComponent,
    data: {
      breadcrumb: 'Team',
    },
  },
  {
    path: '',
    loadChildren: () => import(`./entities/entity.routes`),
  },
  ...errorRoute,
];

export default routes;
