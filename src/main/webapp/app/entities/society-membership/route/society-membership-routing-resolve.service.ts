import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ISocietyMembership } from '../society-membership.model';
import { SocietyMembershipService } from '../service/society-membership.service';

const societyMembershipResolve = (route: ActivatedRouteSnapshot): Observable<null | ISocietyMembership> => {
  const id = route.params.id;
  if (id) {
    return inject(SocietyMembershipService)
      .find(id)
      .pipe(
        mergeMap((societyMembership: HttpResponse<ISocietyMembership>) => {
          if (societyMembership.body) {
            return of(societyMembership.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default societyMembershipResolve;
