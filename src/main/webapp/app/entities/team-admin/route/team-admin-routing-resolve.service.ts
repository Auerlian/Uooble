import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITeamAdmin } from '../team-admin.model';
import { TeamAdminService } from '../service/team-admin.service';

const teamAdminResolve = (route: ActivatedRouteSnapshot): Observable<null | ITeamAdmin> => {
  const id = route.params.id;
  if (id) {
    return inject(TeamAdminService)
      .find(id)
      .pipe(
        mergeMap((teamAdmin: HttpResponse<ITeamAdmin>) => {
          if (teamAdmin.body) {
            return of(teamAdmin.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default teamAdminResolve;
