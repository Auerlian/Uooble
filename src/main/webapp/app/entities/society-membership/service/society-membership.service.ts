import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ISocietyMembership, NewSocietyMembership } from '../society-membership.model';

export type PartialUpdateSocietyMembership = Partial<ISocietyMembership> & Pick<ISocietyMembership, 'id'>;

type RestOf<T extends ISocietyMembership | NewSocietyMembership> = Omit<T, 'joiningTime'> & {
  joiningTime?: string | null;
};

export type RestSocietyMembership = RestOf<ISocietyMembership>;

export type NewRestSocietyMembership = RestOf<NewSocietyMembership>;

export type PartialUpdateRestSocietyMembership = RestOf<PartialUpdateSocietyMembership>;

export type EntityResponseType = HttpResponse<ISocietyMembership>;
export type EntityArrayResponseType = HttpResponse<ISocietyMembership[]>;

@Injectable({ providedIn: 'root' })
export class SocietyMembershipService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/society-memberships');

  create(societyMembership: NewSocietyMembership): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(societyMembership);
    return this.http
      .post<RestSocietyMembership>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(societyMembership: ISocietyMembership): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(societyMembership);
    return this.http
      .put<RestSocietyMembership>(`${this.resourceUrl}/${this.getSocietyMembershipIdentifier(societyMembership)}`, copy, {
        observe: 'response',
      })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(societyMembership: PartialUpdateSocietyMembership): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(societyMembership);
    return this.http
      .patch<RestSocietyMembership>(`${this.resourceUrl}/${this.getSocietyMembershipIdentifier(societyMembership)}`, copy, {
        observe: 'response',
      })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<RestSocietyMembership>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<RestSocietyMembership[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => this.convertResponseArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getSocietyMembershipIdentifier(societyMembership: Pick<ISocietyMembership, 'id'>): number {
    return societyMembership.id;
  }

  compareSocietyMembership(o1: Pick<ISocietyMembership, 'id'> | null, o2: Pick<ISocietyMembership, 'id'> | null): boolean {
    return o1 && o2 ? this.getSocietyMembershipIdentifier(o1) === this.getSocietyMembershipIdentifier(o2) : o1 === o2;
  }

  addSocietyMembershipToCollectionIfMissing<Type extends Pick<ISocietyMembership, 'id'>>(
    societyMembershipCollection: Type[],
    ...societyMembershipsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const societyMemberships: Type[] = societyMembershipsToCheck.filter(isPresent);
    if (societyMemberships.length > 0) {
      const societyMembershipCollectionIdentifiers = societyMembershipCollection.map(societyMembershipItem =>
        this.getSocietyMembershipIdentifier(societyMembershipItem),
      );
      const societyMembershipsToAdd = societyMemberships.filter(societyMembershipItem => {
        const societyMembershipIdentifier = this.getSocietyMembershipIdentifier(societyMembershipItem);
        if (societyMembershipCollectionIdentifiers.includes(societyMembershipIdentifier)) {
          return false;
        }
        societyMembershipCollectionIdentifiers.push(societyMembershipIdentifier);
        return true;
      });
      return [...societyMembershipsToAdd, ...societyMembershipCollection];
    }
    return societyMembershipCollection;
  }

  // 获取当前社团 membership 状态
  getMembershipStatus(societyId: number): Observable<{ membership: boolean; joiningTime?: string }> {
    return this.http.get<{ membership: boolean; joiningTime?: string }>(`${this.resourceUrl}/status/${societyId}`);
  }

  // 切换 membership 状态（加入或退出
  toggleMembership(societyId: number): Observable<{ membership: boolean; joiningTime?: string }> {
    return this.http.post<{ membership: boolean; joiningTime?: string }>(`${this.resourceUrl}/toggle`, { societyId });
  }

  protected convertDateFromClient<T extends ISocietyMembership | NewSocietyMembership | PartialUpdateSocietyMembership>(
    societyMembership: T,
  ): RestOf<T> {
    return {
      ...societyMembership,
      joiningTime: societyMembership.joiningTime?.toJSON() ?? null,
    };
  }

  protected convertDateFromServer(restSocietyMembership: RestSocietyMembership): ISocietyMembership {
    return {
      ...restSocietyMembership,
      joiningTime: restSocietyMembership.joiningTime ? dayjs(restSocietyMembership.joiningTime) : undefined,
    };
  }

  protected convertResponseFromServer(res: HttpResponse<RestSocietyMembership>): HttpResponse<ISocietyMembership> {
    return res.clone({
      body: res.body ? this.convertDateFromServer(res.body) : null,
    });
  }

  protected convertResponseArrayFromServer(res: HttpResponse<RestSocietyMembership[]>): HttpResponse<ISocietyMembership[]> {
    return res.clone({
      body: res.body ? res.body.map(item => this.convertDateFromServer(item)) : null,
    });
  }
}
