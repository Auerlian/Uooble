import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ASC } from 'app/config/navigation.constants';
import TeamAdminResolve from './route/team-admin-routing-resolve.service';

const teamAdminRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./page/team-admin-page.component').then(m => m.AdminPageComponent),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/team-admin-detail.component').then(m => m.TeamAdminDetailComponent),
    resolve: {
      teamAdmin: TeamAdminResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/team-admin-update.component').then(m => m.TeamAdminUpdateComponent),
    resolve: {
      teamAdmin: TeamAdminResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/team-admin-update.component').then(m => m.TeamAdminUpdateComponent),
    resolve: {
      teamAdmin: TeamAdminResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default teamAdminRoute;
