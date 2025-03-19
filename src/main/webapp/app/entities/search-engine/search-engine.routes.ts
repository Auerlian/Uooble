import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ASC } from 'app/config/navigation.constants';
import SearchEngineResolve from './route/search-engine-routing-resolve.service';

const searchEngineRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/search-engine.component').then(m => m.SearchEngineComponent),
    data: {
      defaultSort: `id,${ASC}`,
    },
    // canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/search-engine-detail.component').then(m => m.SearchEngineDetailComponent),
    resolve: {
      searchEngine: SearchEngineResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/search-engine-update.component').then(m => m.SearchEngineUpdateComponent),
    resolve: {
      searchEngine: SearchEngineResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/search-engine-update.component').then(m => m.SearchEngineUpdateComponent),
    resolve: {
      searchEngine: SearchEngineResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default searchEngineRoute;
