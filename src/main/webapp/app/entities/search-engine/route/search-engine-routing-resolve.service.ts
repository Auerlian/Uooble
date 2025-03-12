import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ISearchEngine } from '../search-engine.model';
import { SearchEngineService } from '../service/search-engine.service';

const searchEngineResolve = (route: ActivatedRouteSnapshot): Observable<null | ISearchEngine> => {
  const id = route.params.id;
  if (id) {
    return inject(SearchEngineService)
      .find(id)
      .pipe(
        mergeMap((searchEngine: HttpResponse<ISearchEngine>) => {
          if (searchEngine.body) {
            return of(searchEngine.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default searchEngineResolve;
