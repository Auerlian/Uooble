import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { IAccessibility, NewAccessibility } from '../accessibility.model';

export type PartialUpdateAccessibility = Partial<IAccessibility> & Pick<IAccessibility, 'id'>;

export type EntityResponseType = HttpResponse<IAccessibility>;
export type EntityArrayResponseType = HttpResponse<IAccessibility[]>;

@Injectable({ providedIn: 'root' })
export class AccessibilityService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/accessibilities');

  create(accessibility: NewAccessibility): Observable<EntityResponseType> {
    return this.http.post<IAccessibility>(this.resourceUrl, accessibility, { observe: 'response' });
  }

  update(accessibility: IAccessibility): Observable<EntityResponseType> {
    return this.http.put<IAccessibility>(`${this.resourceUrl}/${this.getAccessibilityIdentifier(accessibility)}`, accessibility, {
      observe: 'response',
    });
  }

  partialUpdate(accessibility: PartialUpdateAccessibility): Observable<EntityResponseType> {
    return this.http.patch<IAccessibility>(`${this.resourceUrl}/${this.getAccessibilityIdentifier(accessibility)}`, accessibility, {
      observe: 'response',
    });
  }

  find(id: number): Observable<EntityResponseType> {
    return this.http.get<IAccessibility>(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http.get<IAccessibility[]>(this.resourceUrl, { params: options, observe: 'response' });
  }

  delete(id: number): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getAccessibilityIdentifier(accessibility: Pick<IAccessibility, 'id'>): number {
    return accessibility.id;
  }

  compareAccessibility(o1: Pick<IAccessibility, 'id'> | null, o2: Pick<IAccessibility, 'id'> | null): boolean {
    return o1 && o2 ? this.getAccessibilityIdentifier(o1) === this.getAccessibilityIdentifier(o2) : o1 === o2;
  }

  addAccessibilityToCollectionIfMissing<Type extends Pick<IAccessibility, 'id'>>(
    accessibilityCollection: Type[],
    ...accessibilitiesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const accessibilities: Type[] = accessibilitiesToCheck.filter(isPresent);
    if (accessibilities.length > 0) {
      const accessibilityCollectionIdentifiers = accessibilityCollection.map(accessibilityItem =>
        this.getAccessibilityIdentifier(accessibilityItem),
      );
      const accessibilitiesToAdd = accessibilities.filter(accessibilityItem => {
        const accessibilityIdentifier = this.getAccessibilityIdentifier(accessibilityItem);
        if (accessibilityCollectionIdentifiers.includes(accessibilityIdentifier)) {
          return false;
        }
        accessibilityCollectionIdentifiers.push(accessibilityIdentifier);
        return true;
      });
      return [...accessibilitiesToAdd, ...accessibilityCollection];
    }
    return accessibilityCollection;
  }
}

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private currentTheme = 'light-theme'; // Default theme
  private currentFontSize = 'default';

  setTheme(theme: string): void {
    this.currentTheme = theme;
    const html = document.documentElement;

    // Remove any existing theme class
    html.classList.remove('light-theme', 'dark-theme', 'high-contrast-theme');

    // Apply the selected theme
    switch (theme) {
      case 'dark':
        html.classList.add('dark-theme');
        break;
      case 'high-contrast':
        html.classList.add('high-contrast-theme');
        break;
      default:
        html.classList.add('light-theme');
        break;
    }
  }

  getTheme(): string {
    return this.currentTheme;
  }

  setFontSize(fontsize: string): void {
    this.currentFontSize = fontsize;
    const html = document.documentElement;

    // Remove any existing theme class
    html.classList.remove('default-font', 'large-font', 'small-font');

    // Apply the selected theme
    switch (fontsize) {
      case 'large':
        html.classList.add('large-font');
        break;
      case 'small':
        html.classList.add('small-font');
        break;
      default:
        html.classList.add('default-font');
        break;
    }
  }

  getFontSize(): string {
    return this.currentFontSize;
  }
}
