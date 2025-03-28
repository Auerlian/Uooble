import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IUserPreferences, NewUserPreferences } from '../user-preferences.model';

export type PartialUpdateUserPreferences = Partial<IUserPreferences> & Pick<IUserPreferences, 'id'>;

type RestOf<T extends IUserPreferences | NewUserPreferences> = Omit<T, 'createdAt' | 'lastUpdatedAt'> & {
  createdAt?: string | null;
  lastUpdatedAt?: string | null;
};

export interface ITag {
  id: number;
  label: string;
  question: number;
  // Include other fields if needed
}

export type RestUserPreferences = RestOf<IUserPreferences>;

export type NewRestUserPreferences = RestOf<NewUserPreferences>;

export type PartialUpdateRestUserPreferences = RestOf<PartialUpdateUserPreferences>;

export type EntityResponseType = HttpResponse<IUserPreferences>;
export type EntityArrayResponseType = HttpResponse<IUserPreferences[]>;

@Injectable({ providedIn: 'root' })
export class UserPreferencesService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/user-preferences');

  create(userPreferences: NewUserPreferences): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(userPreferences);
    return this.http
      .post<RestUserPreferences>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(userPreferences: IUserPreferences): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(userPreferences);
    return this.http
      .put<RestUserPreferences>(`${this.resourceUrl}/${this.getUserPreferencesIdentifier(userPreferences)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(userPreferences: PartialUpdateUserPreferences): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(userPreferences);
    return this.http
      .patch<RestUserPreferences>(`${this.resourceUrl}/${this.getUserPreferencesIdentifier(userPreferences)}`, copy, {
        observe: 'response',
      })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<RestUserPreferences>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<RestUserPreferences[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => this.convertResponseArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getUserPreferencesIdentifier(userPreferences: Pick<IUserPreferences, 'id'>): number {
    return userPreferences.id;
  }

  compareUserPreferences(o1: Pick<IUserPreferences, 'id'> | null, o2: Pick<IUserPreferences, 'id'> | null): boolean {
    return o1 && o2 ? this.getUserPreferencesIdentifier(o1) === this.getUserPreferencesIdentifier(o2) : o1 === o2;
  }

  addUserPreferencesToCollectionIfMissing<Type extends Pick<IUserPreferences, 'id'>>(
    userPreferencesCollection: Type[],
    ...userPreferencesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const userPreferences: Type[] = userPreferencesToCheck.filter(isPresent);
    if (userPreferences.length > 0) {
      const userPreferencesCollectionIdentifiers = userPreferencesCollection.map(userPreferencesItem =>
        this.getUserPreferencesIdentifier(userPreferencesItem),
      );
      const userPreferencesToAdd = userPreferences.filter(userPreferencesItem => {
        const userPreferencesIdentifier = this.getUserPreferencesIdentifier(userPreferencesItem);
        if (userPreferencesCollectionIdentifiers.includes(userPreferencesIdentifier)) {
          return false;
        }
        userPreferencesCollectionIdentifiers.push(userPreferencesIdentifier);
        return true;
      });
      return [...userPreferencesToAdd, ...userPreferencesCollection];
    }
    return userPreferencesCollection;
  }

  getRecommendations(): Observable<any[]> {
    return this.http.get<any[]>(`${this.resourceUrl}/recommendations`);
  }

  getQuizTagsGroupedByQuestion(): Observable<Record<number, ITag[]>> {
    return this.http.get<Record<number, ITag[]>>('/api/tags/by-question');
  }

  protected convertDateFromClient<T extends IUserPreferences | NewUserPreferences | PartialUpdateUserPreferences>(
    userPreferences: T,
  ): RestOf<T> {
    return {
      ...userPreferences,
      createdAt: userPreferences.createdAt?.toJSON() ?? null,
      lastUpdatedAt: userPreferences.lastUpdatedAt?.toJSON() ?? null,
    };
  }

  protected convertDateFromServer(restUserPreferences: RestUserPreferences): IUserPreferences {
    return {
      ...restUserPreferences,
      createdAt: restUserPreferences.createdAt ? dayjs(restUserPreferences.createdAt) : undefined,
      lastUpdatedAt: restUserPreferences.lastUpdatedAt ? dayjs(restUserPreferences.lastUpdatedAt) : undefined,
    };
  }

  protected convertResponseFromServer(res: HttpResponse<RestUserPreferences>): HttpResponse<IUserPreferences> {
    return res.clone({
      body: res.body ? this.convertDateFromServer(res.body) : null,
    });
  }

  protected convertResponseArrayFromServer(res: HttpResponse<RestUserPreferences[]>): HttpResponse<IUserPreferences[]> {
    return res.clone({
      body: res.body ? res.body.map(item => this.convertDateFromServer(item)) : null,
    });
  }
}
