import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ISociety, NewSociety } from '../society.model';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { ISocietyMembership } from 'app/entities/society-membership/society-membership.model';

export type PartialUpdateSociety = Partial<ISociety> & Pick<ISociety, 'id'>;

export type EntityResponseType = HttpResponse<ISociety>;
export type EntityArrayResponseType = HttpResponse<ISociety[]>;

@Injectable({ providedIn: 'root' })
export class SocietyService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/societies');
  protected teamProUserSearchUrl = this.applicationConfigService.getEndpointFor('api/team-pro-users/search');
  protected societyMembershipAdminUrl = this.applicationConfigService.getEndpointFor('api/society-memberships/society');

  create(society: NewSociety): Observable<EntityResponseType> {
    return this.http.post<ISociety>(this.resourceUrl, society, { observe: 'response' });
  }

  update(society: ISociety): Observable<EntityResponseType> {
    return this.http.put<ISociety>(`${this.resourceUrl}/${this.getSocietyIdentifier(society)}`, society, { observe: 'response' });
  }

  getRandomSociety(): Observable<ISociety> {
    return this.http.get<ISociety>(`${this.resourceUrl}/random`);
  }

  partialUpdate(society: PartialUpdateSociety): Observable<EntityResponseType> {
    return this.http.patch<ISociety>(`${this.resourceUrl}/${this.getSocietyIdentifier(society)}`, society, { observe: 'response' });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ISociety>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ISociety[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getSocietyIdentifier(society: Pick<ISociety, 'id'>): number {
    return society.id;
  }

  compareSociety(o1: Pick<ISociety, 'id'> | null, o2: Pick<ISociety, 'id'> | null): boolean {
    return o1 && o2 ? this.getSocietyIdentifier(o1) === this.getSocietyIdentifier(o2) : o1 === o2;
  }

  addSocietyToCollectionIfMissing<Type extends Pick<ISociety, 'id'>>(
    societyCollection: Type[],
    ...societiesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const societies: Type[] = societiesToCheck.filter(isPresent);
    if (societies.length > 0) {
      const societyCollectionIdentifiers = societyCollection.map(societyItem => this.getSocietyIdentifier(societyItem));
      const societiesToAdd = societies.filter(societyItem => {
        const societyIdentifier = this.getSocietyIdentifier(societyItem);
        if (societyCollectionIdentifiers.includes(societyIdentifier)) {
          return false;
        }
        societyCollectionIdentifiers.push(societyIdentifier);
        return true;
      });
      return [...societiesToAdd, ...societyCollection];
    }
    return societyCollection;
  }

  searchUsers(query: string): Observable<HttpResponse<ITeamProUser[]>> {
    return this.http.get<ITeamProUser[]>(`${this.teamProUserSearchUrl}/${query}`, { observe: 'response' });
  }

  getSocietyAdmins(societyId: number): Observable<HttpResponse<ITeamProUser[]>> {
    return this.http.get<ITeamProUser[]>(`${this.societyMembershipAdminUrl}/${societyId}/admins`, { observe: 'response' });
  }

  addSocietyAdmin(societyId: number, userId: number): Observable<HttpResponse<ISocietyMembership>> {
    return this.http.post<ISocietyMembership>(
      `${this.societyMembershipAdminUrl}/${societyId}/admins/${userId}`,
      {},
      { observe: 'response' },
    );
  }

  removeSocietyAdmin(societyId: number, userId: number): Observable<HttpResponse<ISocietyMembership>> {
    return this.http.delete<ISocietyMembership>(`${this.societyMembershipAdminUrl}/${societyId}/admins/${userId}`, { observe: 'response' });
  }
}
