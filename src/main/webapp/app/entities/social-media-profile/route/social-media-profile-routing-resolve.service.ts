import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ISocialMediaProfile } from '../social-media-profile.model';
import { SocialMediaProfileService } from '../service/social-media-profile.service';

const socialMediaProfileResolve = (route: ActivatedRouteSnapshot): Observable<null | ISocialMediaProfile> => {
  const id = route.params.id;
  if (id) {
    return inject(SocialMediaProfileService)
      .find(id)
      .pipe(
        mergeMap((socialMediaProfile: HttpResponse<ISocialMediaProfile>) => {
          if (socialMediaProfile.body) {
            return of(socialMediaProfile.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default socialMediaProfileResolve;
