import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ASC } from 'app/config/navigation.constants';
import AnalyticsResolve from './route/analytics-routing-resolve.service';

const analyticsRoute: Routes = [
  {
    path: 'old',
    loadComponent: () => import('./list/analytics.component').then(m => m.AnalyticsComponent),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: '',
    loadComponent: () => import('./sitewide-analytics/sitewide-analytics.component').then(m => m.SitewideAnalyticsComponent),
    canActivate: [UserRouteAccessService],
    data: {
      authorities: ['ROLE_ADMIN'],
    },
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/analytics-detail.component').then(m => m.AnalyticsDetailComponent),
    resolve: {
      analytics: AnalyticsResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default analyticsRoute;
