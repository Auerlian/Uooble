import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { IAccessibility } from '../accessibility.model';
import { AccessibilityService } from '../service/accessibility.service';

const accessibilityResolve = (route: ActivatedRouteSnapshot): Observable<null | IAccessibility> => {
  const id = route.params.id;
  if (id) {
    return inject(AccessibilityService)
      .find(id)
      .pipe(
        mergeMap((accessibility: HttpResponse<IAccessibility>) => {
          if (accessibility.body) {
            return of(accessibility.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default accessibilityResolve;
