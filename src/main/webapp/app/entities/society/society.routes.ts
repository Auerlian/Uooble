import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ASC } from 'app/config/navigation.constants';
import SocietyResolve from './route/society-routing-resolve.service';

const societyRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/society.component').then(m => m.SocietyComponent),
    data: {
      defaultSort: `id,${ASC}`,
    },
    // canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/society-detail.component').then(m => m.SocietyDetailComponent),
    resolve: {
      society: SocietyResolve,
    },
    // canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/society-update.component').then(m => m.SocietyUpdateComponent),
    resolve: {
      society: SocietyResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/society-update.component').then(m => m.SocietyUpdateComponent),
    resolve: {
      society: SocietyResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default societyRoute;
