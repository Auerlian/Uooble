import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IAnalytics } from '../analytics.model';

export type EntityResponseType = HttpResponse<IAnalytics>;
export type EntityArrayResponseType = HttpResponse<IAnalytics[]>;

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/analytics');

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IAnalytics>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IAnalytics[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  getAnalyticsIdentifier(analytics: Pick<IAnalytics, 'id'>): number {
    return analytics.id;
  }

  compareAnalytics(o1: Pick<IAnalytics, 'id'> | null, o2: Pick<IAnalytics, 'id'> | null): boolean {
    return o1 && o2 ? this.getAnalyticsIdentifier(o1) === this.getAnalyticsIdentifier(o2) : o1 === o2;
  }

  recordSession(sessionData: any): Observable<any> {
    // eslint-disable-next-line no-console
    console.log('sessionData', sessionData);
    return this.http.post('api/analytics/session-track', sessionData);
  }

  getSocietyStatistics(societyId: number): Observable<any> {
    return this.http.get<any>(`${this.resourceUrl}/society-statistics/${societyId}`);
  }

  getLeaderboardStatistics(): Observable<any> {
    return this.http.get<any>(`${this.resourceUrl}/leaderboard-statistics`);
  }

  addAnalyticsToCollectionIfMissing<Type extends Pick<IAnalytics, 'id'>>(
    analyticsCollection: Type[],
    ...analyticsToCheck: (Type | null | undefined)[]
  ): Type[] {
    const analytics: Type[] = analyticsToCheck.filter(isPresent);
    if (analytics.length > 0) {
      const analyticsCollectionIdentifiers = analyticsCollection.map(analyticsItem => this.getAnalyticsIdentifier(analyticsItem));
      const analyticsToAdd = analytics.filter(analyticsItem => {
        const analyticsIdentifier = this.getAnalyticsIdentifier(analyticsItem);
        if (analyticsCollectionIdentifiers.includes(analyticsIdentifier)) {
          return false;
        }
        analyticsCollectionIdentifiers.push(analyticsIdentifier);
        return true;
      });
      return [...analyticsToAdd, ...analyticsCollection];
    }
    return analyticsCollection;
  }
}
