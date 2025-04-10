import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../accessibility.test-samples';

import { AccessibilityFormService } from './dummy-accessibility-form.service';

describe('Accessibility Form Service', () => {
  let service: AccessibilityFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AccessibilityFormService);
  });

  describe('Service methods', () => {
    describe('createAccessibilityFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createAccessibilityFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            darkMode: expect.any(Object),
            highContrast: expect.any(Object),
            reducedMotion: expect.any(Object),
            landingPage: expect.any(Object),
            language: expect.any(Object),
            fontSize: expect.any(Object),
          }),
        );
      });

      it('passing IAccessibility should create a new form with FormGroup', () => {
        const formGroup = service.createAccessibilityFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            darkMode: expect.any(Object),
            highContrast: expect.any(Object),
            reducedMotion: expect.any(Object),
            landingPage: expect.any(Object),
            language: expect.any(Object),
            fontSize: expect.any(Object),
          }),
        );
      });
    });

    describe('getAccessibility', () => {
      it('should return NewAccessibility for default Accessibility initial value', () => {
        const formGroup = service.createAccessibilityFormGroup(sampleWithNewData);

        const accessibility = service.getAccessibility(formGroup) as any;

        expect(accessibility).toMatchObject(sampleWithNewData);
      });

      it('should return NewAccessibility for empty Accessibility initial value', () => {
        const formGroup = service.createAccessibilityFormGroup();

        const accessibility = service.getAccessibility(formGroup) as any;

        expect(accessibility).toMatchObject({});
      });

      it('should return IAccessibility', () => {
        const formGroup = service.createAccessibilityFormGroup(sampleWithRequiredData);

        const accessibility = service.getAccessibility(formGroup) as any;

        expect(accessibility).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing IAccessibility should not enable id FormControl', () => {
        const formGroup = service.createAccessibilityFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewAccessibility should disable id FormControl', () => {
        const formGroup = service.createAccessibilityFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
