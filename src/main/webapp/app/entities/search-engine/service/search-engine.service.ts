import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable, map, mapTo } from 'rxjs';

import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ISearchEngine, NewSearchEngine } from '../search-engine.model';

import { SearchResultDTO } from '../search-engine.model';

export type PartialUpdateSearchEngine = Partial<ISearchEngine> & Pick<ISearchEngine, 'id'>;

type RestOf<T extends ISearchEngine | NewSearchEngine> = Omit<T, 'searchTime'> & {
  searchTime?: string | null;
};

export type RestSearchEngine = RestOf<ISearchEngine>;

export type NewRestSearchEngine = RestOf<NewSearchEngine>;

export type PartialUpdateRestSearchEngine = RestOf<PartialUpdateSearchEngine>;

export type EntityResponseType = HttpResponse<ISearchEngine>;
export type EntityArrayResponseType = HttpResponse<ISearchEngine[]>;

// Define interface for query parameters for type safety
interface SearchQueryParams {
  q?: string;
  filterType?: 'all' | 'society' | 'event';
  sortBy?: 'similarity' | 'date';
  tagIds?: number[];
  startDate?: string;
  endDate?: string;
  page?: number;
  size?: number;
}

@Injectable({ providedIn: 'root' })
export class SearchEngineService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/search-engines');
  protected queryUrl = this.applicationConfigService.getEndpointFor('api/search-engines/query');

  /**
   * Executes a search query against the backend /query endpoint.
   * @param params Object containing query parameters (q, filterType, sortBy, tagIds, page, size).
   * @returns Observable<HttpResponse<SearchResultDTO[]>> containing results and pagination headers.
   */
  executeQuery(params: SearchQueryParams): Observable<HttpResponse<SearchResultDTO[]>> {
    let httpParams = new HttpParams();
    if (params.q) {
      httpParams = httpParams.set('q', params.q);
    }
    if (params.filterType) {
      httpParams = httpParams.set('filterType', params.filterType);
    }
    if (params.sortBy) {
      httpParams = httpParams.set('sortBy', params.sortBy);
    }
    if (params.startDate) {
      httpParams = httpParams.set('startDate', params.startDate);
    }
    if (params.endDate) {
      httpParams = httpParams.set('endDate', params.endDate);
    }
    if (params.tagIds && params.tagIds.length > 0) {
      // Append tagIds multiple times, as Spring MVC expects for List<Long>
      params.tagIds.forEach(id => {
        httpParams = httpParams.append('tagIds', id.toString());
      });
    }
    if (params.page !== undefined) {
      httpParams = httpParams.set('page', params.page.toString());
    }
    if (params.size !== undefined) {
      httpParams = httpParams.set('size', params.size.toString());
    }

    return this.http.get<SearchResultDTO[]>(this.queryUrl, { params: httpParams, observe: 'response' });
  }

  create(searchEngine: NewSearchEngine): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(searchEngine);
    return this.http
      .post<RestSearchEngine>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(searchEngine: ISearchEngine): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(searchEngine);
    return this.http
      .put<RestSearchEngine>(`${this.resourceUrl}/${this.getSearchEngineIdentifier(searchEngine)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(searchEngine: PartialUpdateSearchEngine): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(searchEngine);
    return this.http
      .patch<RestSearchEngine>(`${this.resourceUrl}/${this.getSearchEngineIdentifier(searchEngine)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<RestSearchEngine>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<RestSearchEngine[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => this.convertResponseArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getSearchEngineIdentifier(searchEngine: Pick<ISearchEngine, 'id'>): number {
    return searchEngine.id;
  }

  compareSearchEngine(o1: Pick<ISearchEngine, 'id'> | null, o2: Pick<ISearchEngine, 'id'> | null): boolean {
    return o1 && o2 ? this.getSearchEngineIdentifier(o1) === this.getSearchEngineIdentifier(o2) : o1 === o2;
  }

  addSearchEngineToCollectionIfMissing<Type extends Pick<ISearchEngine, 'id'>>(
    searchEngineCollection: Type[],
    ...searchEnginesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const searchEngines: Type[] = searchEnginesToCheck.filter(isPresent);
    if (searchEngines.length > 0) {
      const searchEngineCollectionIdentifiers = searchEngineCollection.map(searchEngineItem =>
        this.getSearchEngineIdentifier(searchEngineItem),
      );
      const searchEnginesToAdd = searchEngines.filter(searchEngineItem => {
        const searchEngineIdentifier = this.getSearchEngineIdentifier(searchEngineItem);
        if (searchEngineCollectionIdentifiers.includes(searchEngineIdentifier)) {
          return false;
        }
        searchEngineCollectionIdentifiers.push(searchEngineIdentifier);
        return true;
      });
      return [...searchEnginesToAdd, ...searchEngineCollection];
    }
    return searchEngineCollection;
  }

  toggleFavourite(societyId: number, targetState: boolean): Observable<boolean> {
    const url = `/api/team-pro-users/me/favorites/${societyId}`;
    const req = targetState ? this.http.post<unknown>(url, {}) : this.http.delete<unknown>(url);

    return req.pipe(map(() => targetState));
  }

  toggleMembership(societyId: number): Observable<boolean> {
    return this.http.post<{ membership: boolean }>('/api/society-memberships/toggle', { societyId }).pipe(map(res => res.membership));
  }

  protected convertDateFromClient<T extends ISearchEngine | NewSearchEngine | PartialUpdateSearchEngine>(searchEngine: T): RestOf<T> {
    return { ...searchEngine, searchTime: searchEngine.searchTime?.toJSON() ?? null };
  }

  protected convertDateFromServer(restSearchEngine: RestSearchEngine): ISearchEngine {
    return {
      ...restSearchEngine,
      searchTime: restSearchEngine.searchTime ? dayjs(restSearchEngine.searchTime) : undefined,
    };
  }

  protected convertResponseFromServer(res: HttpResponse<RestSearchEngine>): HttpResponse<ISearchEngine> {
    return res.clone({
      body: res.body ? this.convertDateFromServer(res.body) : null,
    });
  }

  protected convertResponseArrayFromServer(res: HttpResponse<RestSearchEngine[]>): HttpResponse<ISearchEngine[]> {
    return res.clone({
      body: res.body ? res.body.map(item => this.convertDateFromServer(item)) : null,
    });
  }
}
