import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ASC } from 'app/config/navigation.constants';
import TeamProUserResolve from './route/team-pro-user-routing-resolve.service';

const teamProUserRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/team-pro-user.component').then(m => m.TeamProUserComponent),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/team-pro-user-detail.component').then(m => m.TeamProUserDetailComponent),
    resolve: {
      teamProUser: TeamProUserResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/team-pro-user-update.component').then(m => m.TeamProUserUpdateComponent),
    resolve: {
      teamProUser: TeamProUserResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/team-pro-user-update.component').then(m => m.TeamProUserUpdateComponent),
    resolve: {
      teamProUser: TeamProUserResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default teamProUserRoute;
