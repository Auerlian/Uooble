import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ASC } from 'app/config/navigation.constants';
import SocietyFeedbackResolve from './route/society-feedback-routing-resolve.service';

const societyFeedbackRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/society-feedback.component').then(m => m.SocietyFeedbackComponent),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/society-feedback-detail.component').then(m => m.SocietyFeedbackDetailComponent),
    resolve: {
      societyFeedback: SocietyFeedbackResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/society-feedback-update.component').then(m => m.SocietyFeedbackUpdateComponent),
    resolve: {
      societyFeedback: SocietyFeedbackResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/society-feedback-update.component').then(m => m.SocietyFeedbackUpdateComponent),
    resolve: {
      societyFeedback: SocietyFeedbackResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default societyFeedbackRoute;
