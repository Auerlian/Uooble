import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITeamAdmin, NewTeamAdmin } from '../team-admin.model';

export type PartialUpdateTeamAdmin = Partial<ITeamAdmin> & Pick<ITeamAdmin, 'id'>;

type RestOf<T extends ITeamAdmin | NewTeamAdmin> = Omit<T, 'createdAt'> & {
  createdAt?: string | null;
};

export type RestTeamAdmin = RestOf<ITeamAdmin>;

export type NewRestTeamAdmin = RestOf<NewTeamAdmin>;

export type PartialUpdateRestTeamAdmin = RestOf<PartialUpdateTeamAdmin>;

export type EntityResponseType = HttpResponse<ITeamAdmin>;
export type EntityArrayResponseType = HttpResponse<ITeamAdmin[]>;

@Injectable({ providedIn: 'root' })
export class TeamAdminService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/team-admins');

  create(teamAdmin: NewTeamAdmin): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(teamAdmin);
    return this.http
      .post<RestTeamAdmin>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(teamAdmin: ITeamAdmin): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(teamAdmin);
    return this.http
      .put<RestTeamAdmin>(`${this.resourceUrl}/${this.getTeamAdminIdentifier(teamAdmin)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(teamAdmin: PartialUpdateTeamAdmin): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(teamAdmin);
    return this.http
      .patch<RestTeamAdmin>(`${this.resourceUrl}/${this.getTeamAdminIdentifier(teamAdmin)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<RestTeamAdmin>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<RestTeamAdmin[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => this.convertResponseArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getTeamAdminIdentifier(teamAdmin: Pick<ITeamAdmin, 'id'>): number {
    return teamAdmin.id;
  }

  compareTeamAdmin(o1: Pick<ITeamAdmin, 'id'> | null, o2: Pick<ITeamAdmin, 'id'> | null): boolean {
    return o1 && o2 ? this.getTeamAdminIdentifier(o1) === this.getTeamAdminIdentifier(o2) : o1 === o2;
  }

  addTeamAdminToCollectionIfMissing<Type extends Pick<ITeamAdmin, 'id'>>(
    teamAdminCollection: Type[],
    ...teamAdminsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const teamAdmins: Type[] = teamAdminsToCheck.filter(isPresent);
    if (teamAdmins.length > 0) {
      const teamAdminCollectionIdentifiers = teamAdminCollection.map(teamAdminItem => this.getTeamAdminIdentifier(teamAdminItem));
      const teamAdminsToAdd = teamAdmins.filter(teamAdminItem => {
        const teamAdminIdentifier = this.getTeamAdminIdentifier(teamAdminItem);
        if (teamAdminCollectionIdentifiers.includes(teamAdminIdentifier)) {
          return false;
        }
        teamAdminCollectionIdentifiers.push(teamAdminIdentifier);
        return true;
      });
      return [...teamAdminsToAdd, ...teamAdminCollection];
    }
    return teamAdminCollection;
  }

  protected convertDateFromClient<T extends ITeamAdmin | NewTeamAdmin | PartialUpdateTeamAdmin>(teamAdmin: T): RestOf<T> {
    return {
      ...teamAdmin,
      createdAt: teamAdmin.createdAt?.toJSON() ?? null,
    };
  }

  protected convertDateFromServer(restTeamAdmin: RestTeamAdmin): ITeamAdmin {
    return {
      ...restTeamAdmin,
      createdAt: restTeamAdmin.createdAt ? dayjs(restTeamAdmin.createdAt) : undefined,
    };
  }

  protected convertResponseFromServer(res: HttpResponse<RestTeamAdmin>): HttpResponse<ITeamAdmin> {
    return res.clone({
      body: res.body ? this.convertDateFromServer(res.body) : null,
    });
  }

  protected convertResponseArrayFromServer(res: HttpResponse<RestTeamAdmin[]>): HttpResponse<ITeamAdmin[]> {
    return res.clone({
      body: res.body ? res.body.map(item => this.convertDateFromServer(item)) : null,
    });
  }
}
