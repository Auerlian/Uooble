import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ISocialMediaProfile, NewSocialMediaProfile } from '../social-media-profile.model';

export type PartialUpdateSocialMediaProfile = Partial<ISocialMediaProfile> & Pick<ISocialMediaProfile, 'id'>;

export type EntityResponseType = HttpResponse<ISocialMediaProfile>;
export type EntityArrayResponseType = HttpResponse<ISocialMediaProfile[]>;

@Injectable({ providedIn: 'root' })
export class SocialMediaProfileService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/social-media-profiles');

  create(socialMediaProfile: NewSocialMediaProfile): Observable<EntityResponseType> {
    return this.http.post<ISocialMediaProfile>(this.resourceUrl, socialMediaProfile, { observe: 'response' });
  }

  update(socialMediaProfile: ISocialMediaProfile): Observable<EntityResponseType> {
    return this.http.put<ISocialMediaProfile>(
      `${this.resourceUrl}/${this.getSocialMediaProfileIdentifier(socialMediaProfile)}`,
      socialMediaProfile,
      { observe: 'response' },
    );
  }

  partialUpdate(socialMediaProfile: PartialUpdateSocialMediaProfile): Observable<EntityResponseType> {
    return this.http.patch<ISocialMediaProfile>(
      `${this.resourceUrl}/${this.getSocialMediaProfileIdentifier(socialMediaProfile)}`,
      socialMediaProfile,
      { observe: 'response' },
    );
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<ISocialMediaProfile>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<ISocialMediaProfile[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getSocialMediaProfileIdentifier(socialMediaProfile: Pick<ISocialMediaProfile, 'id'>): number {
    return socialMediaProfile.id;
  }

  compareSocialMediaProfile(o1: Pick<ISocialMediaProfile, 'id'> | null, o2: Pick<ISocialMediaProfile, 'id'> | null): boolean {
    return o1 && o2 ? this.getSocialMediaProfileIdentifier(o1) === this.getSocialMediaProfileIdentifier(o2) : o1 === o2;
  }

  addSocialMediaProfileToCollectionIfMissing<Type extends Pick<ISocialMediaProfile, 'id'>>(
    socialMediaProfileCollection: Type[],
    ...socialMediaProfilesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const socialMediaProfiles: Type[] = socialMediaProfilesToCheck.filter(isPresent);
    if (socialMediaProfiles.length > 0) {
      const socialMediaProfileCollectionIdentifiers = socialMediaProfileCollection.map(socialMediaProfileItem =>
        this.getSocialMediaProfileIdentifier(socialMediaProfileItem),
      );
      const socialMediaProfilesToAdd = socialMediaProfiles.filter(socialMediaProfileItem => {
        const socialMediaProfileIdentifier = this.getSocialMediaProfileIdentifier(socialMediaProfileItem);
        if (socialMediaProfileCollectionIdentifiers.includes(socialMediaProfileIdentifier)) {
          return false;
        }
        socialMediaProfileCollectionIdentifiers.push(socialMediaProfileIdentifier);
        return true;
      });
      return [...socialMediaProfilesToAdd, ...socialMediaProfileCollection];
    }
    return socialMediaProfileCollection;
  }
}
