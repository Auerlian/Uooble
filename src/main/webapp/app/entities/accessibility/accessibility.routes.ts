import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ASC } from 'app/config/navigation.constants';
import AccessibilityResolve from './route/accessibility-routing-resolve.service';

const accessibilityRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/accessibility.component').then(m => m.AccessibilityComponent),
    data: {
      defaultSort: `id,${ASC}`,
    },
    // canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/accessibility-detail.component').then(m => m.AccessibilityDetailComponent),
    resolve: {
      accessibility: AccessibilityResolve,
    },
    // canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/accessibility-update.component').then(m => m.AccessibilityUpdateComponent),
    resolve: {
      accessibility: AccessibilityResolve,
    },
    // canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/accessibility-update.component').then(m => m.AccessibilityUpdateComponent),
    resolve: {
      accessibility: AccessibilityResolve,
    },
    // canActivate: [UserRouteAccessService],
  },
  {
    path: 'dummy',
    loadComponent: () => import('./dummy/dummy-accessibility-update.component').then(m => m.AccessibilityUpdateComponent),
    resolve: {
      accessibility: AccessibilityResolve,
    },
    // canActivate: [UserRouteAccessService],
  },
];

export default accessibilityRoute;
