import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ASC } from 'app/config/navigation.constants';
import SocietyResolve from './route/society-routing-resolve.service';
import { SocietyDeleteDialogComponent } from './delete/society-delete-dialog.component';

const societyRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/society.component').then(m => m.SocietyComponent),
    data: {
      defaultSort: `id,${ASC}`,
      breadcrumb: 'Societies',
    },
    // canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/society-detail.component').then(m => m.SocietyDetailComponent),
    resolve: {
      society: SocietyResolve,
    },
    data: {
      breadcrumb: '{{society.title}}',
    },
    // canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/society-update.component').then(m => m.SocietyUpdateComponent),
    resolve: {
      society: SocietyResolve,
    },
    data: {
      breadcrumb: 'New Society',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/society-update.component').then(m => m.SocietyUpdateComponent),
    resolve: {
      society: SocietyResolve,
    },
    data: {
      breadcrumb: 'Edit {{society.title}}',
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/delete',
    component: SocietyDeleteDialogComponent,
    canActivate: [UserRouteAccessService],
    outlet: 'popup',
    data: { authorities: ['ROLE_USER'], pageTitle: 'Societies' },
  },
  {
    path: 'admin/:id',
    loadComponent: () => import('../society-admin/society-admin.component').then(m => m.SocietyAdminComponent),
    canActivate: [UserRouteAccessService],
    data: { authorities: ['ROLE_SOCIETY_ADMIN'], pageTitle: 'Society Administration' },
  },
];

export default societyRoute;
