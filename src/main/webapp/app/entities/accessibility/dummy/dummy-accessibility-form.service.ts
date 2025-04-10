import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { IAccessibility, NewAccessibility } from '../accessibility.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IAccessibility for edit and NewAccessibilityFormGroupInput for create.
 */
type AccessibilityFormGroupInput = IAccessibility | PartialWithRequiredKeyOf<NewAccessibility>;

type AccessibilityFormDefaults = Pick<NewAccessibility, 'id' | 'darkMode' | 'highContrast' | 'reducedMotion'>;

type AccessibilityFormGroupContent = {
  id: FormControl<IAccessibility['id'] | NewAccessibility['id']>;
  darkMode: FormControl<IAccessibility['darkMode']>;
  highContrast: FormControl<IAccessibility['highContrast']>;
  reducedMotion: FormControl<IAccessibility['reducedMotion']>;
  landingPage: FormControl<IAccessibility['landingPage']>;
  language: FormControl<IAccessibility['language']>;
  fontSize: FormControl<IAccessibility['fontSize']>;
};

export type AccessibilityFormGroup = FormGroup<AccessibilityFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class AccessibilityFormService {
  createAccessibilityFormGroup(accessibility: AccessibilityFormGroupInput = { id: null }): AccessibilityFormGroup {
    const accessibilityRawValue = {
      ...this.getFormDefaults(),
      ...accessibility,
    };
    return new FormGroup<AccessibilityFormGroupContent>({
      id: new FormControl(
        { value: accessibilityRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      darkMode: new FormControl(accessibilityRawValue.darkMode, {
        validators: [Validators.required],
      }),
      highContrast: new FormControl(accessibilityRawValue.highContrast, {
        validators: [Validators.required],
      }),
      reducedMotion: new FormControl(accessibilityRawValue.reducedMotion, {
        validators: [Validators.required],
      }),
      landingPage: new FormControl(accessibilityRawValue.landingPage, {
        validators: [Validators.required],
      }),
      language: new FormControl(accessibilityRawValue.language, {
        validators: [Validators.required],
      }),
      fontSize: new FormControl(accessibilityRawValue.fontSize, {
        validators: [Validators.required],
      }),
    });
  }

  getAccessibility(form: AccessibilityFormGroup): IAccessibility | NewAccessibility {
    return form.getRawValue() as IAccessibility | NewAccessibility;
  }

  resetForm(form: AccessibilityFormGroup, accessibility: AccessibilityFormGroupInput): void {
    const accessibilityRawValue = { ...this.getFormDefaults(), ...accessibility };
    form.reset(
      {
        ...accessibilityRawValue,
        id: { value: accessibilityRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): AccessibilityFormDefaults {
    return {
      id: null,
      darkMode: false,
      highContrast: false,
      reducedMotion: false,
    };
  }
}
