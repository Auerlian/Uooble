import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ASC } from 'app/config/navigation.constants';
import SocietyMembershipResolve from './route/society-membership-routing-resolve.service';

const societyMembershipRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/society-membership.component').then(m => m.SocietyMembershipComponent),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/society-membership-detail.component').then(m => m.SocietyMembershipDetailComponent),
    resolve: {
      societyMembership: SocietyMembershipResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/society-membership-update.component').then(m => m.SocietyMembershipUpdateComponent),
    resolve: {
      societyMembership: SocietyMembershipResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/society-membership-update.component').then(m => m.SocietyMembershipUpdateComponent),
    resolve: {
      societyMembership: SocietyMembershipResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default societyMembershipRoute;
