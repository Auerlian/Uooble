import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ISocietyFeedback } from '../society-feedback.model';
import { SocietyFeedbackService } from '../service/society-feedback.service';

const societyFeedbackResolve = (route: ActivatedRouteSnapshot): Observable<null | ISocietyFeedback> => {
  const id = route.params.id;
  if (id) {
    return inject(SocietyFeedbackService)
      .find(id)
      .pipe(
        mergeMap((societyFeedback: HttpResponse<ISocietyFeedback>) => {
          if (societyFeedback.body) {
            return of(societyFeedback.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default societyFeedbackResolve;
