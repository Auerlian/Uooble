import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ThemeService } from '../service/accessibility.service';
import { LandingPage } from 'app/entities/enumerations/landing-page.model';
import { Language } from 'app/entities/enumerations/language.model';
import { FontSize } from 'app/entities/enumerations/font-size.model';
import { AccessibilityService } from '../service/accessibility.service';
import { IAccessibility } from '../accessibility.model';
import { AccessibilityFormGroup, AccessibilityFormService } from './dummy-accessibility-form.service';

import GdprPolicyComponent from 'app/gdpr-policy/gdpr-policy.component';

@Component({
  standalone: true,
  selector: 'jhi-accessibility-update',
  templateUrl: './dummy-accessibility-update.component.html',
  styleUrl: './dummy-accessibility-update.component.scss',
  imports: [SharedModule, FormsModule, ReactiveFormsModule, GdprPolicyComponent],
})
export class AccessibilityUpdateComponent implements OnInit {
  isSaving = false;
  accessibility: IAccessibility | null = null;
  landingPageValues = Object.keys(LandingPage);
  languageValues = Object.keys(Language);
  fontSizeValues = Object.keys(FontSize);
  activeTab = 'accessibility'; // default active tab

  protected accessibilityService = inject(AccessibilityService);
  protected accessibilityFormService = inject(AccessibilityFormService);
  protected activatedRoute = inject(ActivatedRoute);

  private readonly router = inject(Router);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: AccessibilityFormGroup = this.accessibilityFormService.createAccessibilityFormGroup();

  constructor(private themeService: ThemeService) {}
  gohome(): void {
    this.router.navigate(['/']);
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  loadCookies(): void {
    const allowedLandingPages = Object.values(LandingPage);
    const allowedLanguages = Object.values(Language);
    const allowedFontSizes = Object.values(FontSize);
    // create a new accessibility object with default values
    this.accessibility = {
      id: -1,
      darkMode: this.getCookie('darkMode') === 'true' ? true : false,
      highContrast: this.getCookie('highContrast') === 'true' ? true : false,
      reducedMotion: this.getCookie('reducedMotion') === 'true' ? true : false,
      landingPage: allowedLandingPages.includes(this.getCookie('landingPage') as LandingPage)
        ? (this.getCookie('landingPage') as LandingPage)
        : 'HOME',
      language: allowedLanguages.includes(this.getCookie('language') as Language) ? (this.getCookie('language') as Language) : 'ENGLISH',
      fontSize: allowedFontSizes.includes(this.getCookie('fontSize')?.toUpperCase() as FontSize)
        ? (this.getCookie('fontSize')?.toUpperCase() as FontSize)
        : 'DEFAULT',
    };
  }

  ngOnInit(): void {
    this.loadCookies();
    if (this.accessibility) {
      this.updateForm(this.accessibility);
    }
  }

  previousState(): void {
    window.history.back();
  }

  isFormChanged(): boolean {
    const currentAccessibility = this.accessibilityFormService.getAccessibility(this.editForm);
    return JSON.stringify(this.omitUsers(this.accessibility)) !== JSON.stringify(this.omitUsers(currentAccessibility));
  }

  omitUsers(obj: any): any {
    if (!obj) {
      return null;
    }
    const { user, ...rest } = obj;
    return rest;
  }

  setCookie(name: string, value: string, days: number): void {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/`;
  }

  getCookie(name: string): string | null {
    const nameEQ = `${name}=`;
    const cookies = document.cookie.split(';');
    for (const cookie of cookies) {
      const trimmedCookie = cookie.trim();
      if (trimmedCookie.indexOf(nameEQ) === 0) {
        return trimmedCookie.substring(nameEQ.length, trimmedCookie.length);
      }
    }
    return null;
  }

  deleteCookie(name: string): void {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`;
  }

  applyCookies(): void {
    const darkMode = this.getCookie('darkMode') === 'true';
    const highContrast = this.getCookie('highContrast') === 'true';
    const reducedMotion = this.getCookie('reducedMotion') === 'true';
    const landingPage = this.getCookie('landingPage');
    const language = this.getCookie('language');
    if (highContrast) {
      this.themeService.setTheme('high-contrast');
    } else {
      this.themeService.setTheme(darkMode ? 'dark' : 'light');
    }
    const fontSize = this.getCookie('fontSize')?.toLowerCase() ?? 'default';
    this.themeService.setFontSize(fontSize);
  }

  save(): void {
    // only save values to cookies
    this.isSaving = true;
    const accessibility = this.accessibilityFormService.getAccessibility(this.editForm);
    this.setCookie('darkMode', accessibility.darkMode ? 'true' : 'false', 30);
    this.setCookie('highContrast', accessibility.highContrast ? 'true' : 'false', 30);
    this.setCookie('reducedMotion', accessibility.reducedMotion ? 'true' : 'false', 30);
    this.setCookie('landingPage', accessibility.landingPage ?? '', 30);
    this.setCookie('language', accessibility.language ?? '', 30);
    this.setCookie('fontSize', accessibility.fontSize?.toLowerCase() ?? '', 30);
    this.applyCookies();
    this.loadCookies();
    this.onSaveFinalize();
    this.onSaveSuccess();
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IAccessibility>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    // run this function when the save is successful
  }

  protected onSaveError(): void {
    // run when error occurs
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(accessibility: IAccessibility): void {
    this.accessibility = accessibility;
    this.accessibilityFormService.resetForm(this.editForm, accessibility);
  }

  protected resetFormChanges(): void {
    if (this.accessibility !== null) {
      this.accessibilityFormService.resetForm(this.editForm, this.accessibility);
    }
  }
}
