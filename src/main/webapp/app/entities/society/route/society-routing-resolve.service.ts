import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ISociety } from '../society.model';
import { SocietyService } from '../service/society.service';

const societyResolve = (route: ActivatedRouteSnapshot): Observable<null | ISociety> => {
  const id = route.params.id;
  if (id) {
    return inject(SocietyService)
      .find(id)
      .pipe(
        mergeMap((society: HttpResponse<ISociety>) => {
          if (society.body) {
            return of(society.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default societyResolve;
