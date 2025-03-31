import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITeamProUser, NewTeamProUser } from '../team-pro-user.model';

export type PartialUpdateTeamProUser = Partial<ITeamProUser> & Pick<ITeamProUser, 'id'>;

type RestOf<T extends ITeamProUser | NewTeamProUser> = Omit<T, 'creationtime'> & {
  creationtime?: string | null;
};

export type RestTeamProUser = RestOf<ITeamProUser>;

export type NewRestTeamProUser = RestOf<NewTeamProUser>;

export type PartialUpdateRestTeamProUser = RestOf<PartialUpdateTeamProUser>;

export type EntityResponseType = HttpResponse<ITeamProUser>;
export type EntityArrayResponseType = HttpResponse<ITeamProUser[]>;

@Injectable({ providedIn: 'root' })
export class TeamProUserService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/team-pro-users');

  create(teamProUser: NewTeamProUser): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(teamProUser);
    return this.http
      .post<RestTeamProUser>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(teamProUser: ITeamProUser): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(teamProUser);
    return this.http
      .put<RestTeamProUser>(`${this.resourceUrl}/${this.getTeamProUserIdentifier(teamProUser)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(teamProUser: PartialUpdateTeamProUser): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(teamProUser);
    return this.http
      .patch<RestTeamProUser>(`${this.resourceUrl}/${this.getTeamProUserIdentifier(teamProUser)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<RestTeamProUser>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  getCurrentUserTeamPro(): Observable<EntityResponseType> {
    return this.http
      .get<RestTeamProUser>(`${this.resourceUrl}/me`, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<RestTeamProUser[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => this.convertResponseArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getTeamProUserIdentifier(teamProUser: Pick<ITeamProUser, 'id'>): number {
    return teamProUser.id;
  }

  compareTeamProUser(o1: Pick<ITeamProUser, 'id'> | null, o2: Pick<ITeamProUser, 'id'> | null): boolean {
    return o1 && o2 ? this.getTeamProUserIdentifier(o1) === this.getTeamProUserIdentifier(o2) : o1 === o2;
  }

  addTeamProUserToCollectionIfMissing<Type extends Pick<ITeamProUser, 'id'>>(
    teamProUserCollection: Type[],
    ...teamProUsersToCheck: (Type | null | undefined)[]
  ): Type[] {
    const teamProUsers: Type[] = teamProUsersToCheck.filter(isPresent);
    if (teamProUsers.length > 0) {
      const teamProUserCollectionIdentifiers = teamProUserCollection.map(teamProUserItem => this.getTeamProUserIdentifier(teamProUserItem));
      const teamProUsersToAdd = teamProUsers.filter(teamProUserItem => {
        const teamProUserIdentifier = this.getTeamProUserIdentifier(teamProUserItem);
        if (teamProUserCollectionIdentifiers.includes(teamProUserIdentifier)) {
          return false;
        }
        teamProUserCollectionIdentifiers.push(teamProUserIdentifier);
        return true;
      });
      return [...teamProUsersToAdd, ...teamProUserCollection];
    }
    return teamProUserCollection;
  }

  protected convertDateFromClient<T extends ITeamProUser | NewTeamProUser | PartialUpdateTeamProUser>(teamProUser: T): RestOf<T> {
    return {
      ...teamProUser,
      creationtime: teamProUser.creationtime?.toJSON() ?? null,
    };
  }

  protected convertDateFromServer(restTeamProUser: RestTeamProUser): ITeamProUser {
    return {
      ...restTeamProUser,
      creationtime: restTeamProUser.creationtime ? dayjs(restTeamProUser.creationtime) : undefined,
    };
  }

  protected convertResponseFromServer(res: HttpResponse<RestTeamProUser>): HttpResponse<ITeamProUser> {
    return res.clone({
      body: res.body ? this.convertDateFromServer(res.body) : null,
    });
  }

  protected convertResponseArrayFromServer(res: HttpResponse<RestTeamProUser[]>): HttpResponse<ITeamProUser[]> {
    return res.clone({
      body: res.body ? res.body.map(item => this.convertDateFromServer(item)) : null,
    });
  }
}
