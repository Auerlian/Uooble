import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { LandingPage } from 'app/entities/enumerations/landing-page.model';
import { Language } from 'app/entities/enumerations/language.model';
import { FontSize } from 'app/entities/enumerations/font-size.model';
import { AccessibilityService } from '../service/accessibility.service';
import { IAccessibility } from '../accessibility.model';
import { AccessibilityFormGroup, AccessibilityFormService } from './accessibility-form.service';

import GdprPolicyComponent from 'app/gdpr-policy/gdpr-policy.component';

@Component({
  standalone: true,
  selector: 'jhi-accessibility-update',
  templateUrl: './accessibility-update.component.html',
  styleUrl: './accessibility-update.component.scss',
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

  gohome(): void {
    this.router.navigate(['/']);
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ accessibility }) => {
      this.accessibility = accessibility;
      if (accessibility) {
        this.updateForm(accessibility);
      }
    });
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
    const { users, ...rest } = obj;
    return rest;
  }

  save(): void {
    this.isSaving = true;
    const accessibility = this.accessibilityFormService.getAccessibility(this.editForm);
    if (accessibility.id !== null) {
      this.subscribeToSaveResponse(this.accessibilityService.update(accessibility));
    } else {
      this.subscribeToSaveResponse(this.accessibilityService.create(accessibility));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IAccessibility>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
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
