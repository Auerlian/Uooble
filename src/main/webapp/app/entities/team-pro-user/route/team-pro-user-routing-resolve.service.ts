import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITeamProUser } from '../team-pro-user.model';
import { TeamProUserService } from '../service/team-pro-user.service';

const teamProUserResolve = (route: ActivatedRouteSnapshot): Observable<null | ITeamProUser> => {
  const id = route.params.id;
  if (id) {
    return inject(TeamProUserService)
      .find(id)
      .pipe(
        mergeMap((teamProUser: HttpResponse<ITeamProUser>) => {
          if (teamProUser.body) {
            return of(teamProUser.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default teamProUserResolve;
