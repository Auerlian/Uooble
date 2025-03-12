import { Routes } from '@angular/router';

import { UserRouteAccessService } from 'app/core/auth/user-route-access.service';
import { ASC } from 'app/config/navigation.constants';
import SocialMediaProfileResolve from './route/social-media-profile-routing-resolve.service';

const socialMediaProfileRoute: Routes = [
  {
    path: '',
    loadComponent: () => import('./list/social-media-profile.component').then(m => m.SocialMediaProfileComponent),
    data: {
      defaultSort: `id,${ASC}`,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/view',
    loadComponent: () => import('./detail/social-media-profile-detail.component').then(m => m.SocialMediaProfileDetailComponent),
    resolve: {
      socialMediaProfile: SocialMediaProfileResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: 'new',
    loadComponent: () => import('./update/social-media-profile-update.component').then(m => m.SocialMediaProfileUpdateComponent),
    resolve: {
      socialMediaProfile: SocialMediaProfileResolve,
    },
    canActivate: [UserRouteAccessService],
  },
  {
    path: ':id/edit',
    loadComponent: () => import('./update/social-media-profile-update.component').then(m => m.SocialMediaProfileUpdateComponent),
    resolve: {
      socialMediaProfile: SocialMediaProfileResolve,
    },
    canActivate: [UserRouteAccessService],
  },
];

export default socialMediaProfileRoute;
