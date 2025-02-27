import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ISocietyFeedback, NewSocietyFeedback } from '../society-feedback.model';

export type PartialUpdateSocietyFeedback = Partial<ISocietyFeedback> & Pick<ISocietyFeedback, 'id'>;

type RestOf<T extends ISocietyFeedback | NewSocietyFeedback> = Omit<T, 'createdDate'> & {
  createdDate?: string | null;
};

export type RestSocietyFeedback = RestOf<ISocietyFeedback>;

export type NewRestSocietyFeedback = RestOf<NewSocietyFeedback>;

export type PartialUpdateRestSocietyFeedback = RestOf<PartialUpdateSocietyFeedback>;

export type EntityResponseType = HttpResponse<ISocietyFeedback>;
export type EntityArrayResponseType = HttpResponse<ISocietyFeedback[]>;

@Injectable({ providedIn: 'root' })
export class SocietyFeedbackService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/society-feedbacks');

  create(societyFeedback: NewSocietyFeedback): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(societyFeedback);
    return this.http
      .post<RestSocietyFeedback>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(societyFeedback: ISocietyFeedback): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(societyFeedback);
    return this.http
      .put<RestSocietyFeedback>(`${this.resourceUrl}/${this.getSocietyFeedbackIdentifier(societyFeedback)}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  partialUpdate(societyFeedback: PartialUpdateSocietyFeedback): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(societyFeedback);
    return this.http
      .patch<RestSocietyFeedback>(`${this.resourceUrl}/${this.getSocietyFeedbackIdentifier(societyFeedback)}`, copy, {
        observe: 'response',
      })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http
      .get<RestSocietyFeedback>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<RestSocietyFeedback[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => this.convertResponseArrayFromServer(res)));
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getSocietyFeedbackIdentifier(societyFeedback: Pick<ISocietyFeedback, 'id'>): number {
    return societyFeedback.id;
  }

  compareSocietyFeedback(o1: Pick<ISocietyFeedback, 'id'> | null, o2: Pick<ISocietyFeedback, 'id'> | null): boolean {
    return o1 && o2 ? this.getSocietyFeedbackIdentifier(o1) === this.getSocietyFeedbackIdentifier(o2) : o1 === o2;
  }

  addSocietyFeedbackToCollectionIfMissing<Type extends Pick<ISocietyFeedback, 'id'>>(
    societyFeedbackCollection: Type[],
    ...societyFeedbacksToCheck: (Type | null | undefined)[]
  ): Type[] {
    const societyFeedbacks: Type[] = societyFeedbacksToCheck.filter(isPresent);
    if (societyFeedbacks.length > 0) {
      const societyFeedbackCollectionIdentifiers = societyFeedbackCollection.map(societyFeedbackItem =>
        this.getSocietyFeedbackIdentifier(societyFeedbackItem),
      );
      const societyFeedbacksToAdd = societyFeedbacks.filter(societyFeedbackItem => {
        const societyFeedbackIdentifier = this.getSocietyFeedbackIdentifier(societyFeedbackItem);
        if (societyFeedbackCollectionIdentifiers.includes(societyFeedbackIdentifier)) {
          return false;
        }
        societyFeedbackCollectionIdentifiers.push(societyFeedbackIdentifier);
        return true;
      });
      return [...societyFeedbacksToAdd, ...societyFeedbackCollection];
    }
    return societyFeedbackCollection;
  }

  protected convertDateFromClient<T extends ISocietyFeedback | NewSocietyFeedback | PartialUpdateSocietyFeedback>(
    societyFeedback: T,
  ): RestOf<T> {
    return {
      ...societyFeedback,
      createdDate: societyFeedback.createdDate?.toJSON() ?? null,
    };
  }

  protected convertDateFromServer(restSocietyFeedback: RestSocietyFeedback): ISocietyFeedback {
    return {
      ...restSocietyFeedback,
      createdDate: restSocietyFeedback.createdDate ? dayjs(restSocietyFeedback.createdDate) : undefined,
    };
  }

  protected convertResponseFromServer(res: HttpResponse<RestSocietyFeedback>): HttpResponse<ISocietyFeedback> {
    return res.clone({
      body: res.body ? this.convertDateFromServer(res.body) : null,
    });
  }

  protected convertResponseArrayFromServer(res: HttpResponse<RestSocietyFeedback[]>): HttpResponse<ISocietyFeedback[]> {
    return res.clone({
      body: res.body ? res.body.map(item => this.convertDateFromServer(item)) : null,
    });
  }
}
