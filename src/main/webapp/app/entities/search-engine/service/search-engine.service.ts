import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, map } from 'rxjs';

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

@Injectable({ providedIn: 'root' })
export class SearchEngineService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/search-engines');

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

  searchSocieties(query: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.resourceUrl}/search`, { params: { q: query } });
  }

  searchByQuizTags(tagIds: number[]): Observable<any[]> {
    return this.http.post<any[]>('/api/search-engines/quiz', tagIds);
  }

  queryAllSocieties(): Observable<SearchResultDTO[]> {
    return this.http.get<SearchResultDTO[]>('api/search-engines/societies');
  }

  queryAllEvents(): Observable<SearchResultDTO[]> {
    return this.http.get<SearchResultDTO[]>('api/search-engines/events');
  }

  protected convertDateFromClient<T extends ISearchEngine | NewSearchEngine | PartialUpdateSearchEngine>(searchEngine: T): RestOf<T> {
    return {
      ...searchEngine,
      searchTime: searchEngine.searchTime?.toJSON() ?? null,
    };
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
