import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IAnalytics } from '../analytics.model';
import { AnalyticsService } from '../service/analytics.service';

const analyticsResolve = (route: ActivatedRouteSnapshot): Observable<null | IAnalytics> => {
  const id = route.params.id;
  if (id) {
    return inject(AnalyticsService)
      .find(id)
      .pipe(
        mergeMap((analytics: HttpResponse<IAnalytics>) => {
          if (analytics.body) {
            return of(analytics.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default analyticsResolve;
