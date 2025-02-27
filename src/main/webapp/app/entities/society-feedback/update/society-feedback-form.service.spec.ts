import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../society-feedback.test-samples';

import { SocietyFeedbackFormService } from './society-feedback-form.service';

describe('SocietyFeedback Form Service', () => {
  let service: SocietyFeedbackFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SocietyFeedbackFormService);
  });

  describe('Service methods', () => {
    describe('createSocietyFeedbackFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createSocietyFeedbackFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            comment: expect.any(Object),
            rating: expect.any(Object),
            createdDate: expect.any(Object),
            society: expect.any(Object),
          }),
        );
      });

      it('passing ISocietyFeedback should create a new form with FormGroup', () => {
        const formGroup = service.createSocietyFeedbackFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            comment: expect.any(Object),
            rating: expect.any(Object),
            createdDate: expect.any(Object),
            society: expect.any(Object),
          }),
        );
      });
    });

    describe('getSocietyFeedback', () => {
      it('should return NewSocietyFeedback for default SocietyFeedback initial value', () => {
        const formGroup = service.createSocietyFeedbackFormGroup(sampleWithNewData);

        const societyFeedback = service.getSocietyFeedback(formGroup) as any;

        expect(societyFeedback).toMatchObject(sampleWithNewData);
      });

      it('should return NewSocietyFeedback for empty SocietyFeedback initial value', () => {
        const formGroup = service.createSocietyFeedbackFormGroup();

        const societyFeedback = service.getSocietyFeedback(formGroup) as any;

        expect(societyFeedback).toMatchObject({});
      });

      it('should return ISocietyFeedback', () => {
        const formGroup = service.createSocietyFeedbackFormGroup(sampleWithRequiredData);

        const societyFeedback = service.getSocietyFeedback(formGroup) as any;

        expect(societyFeedback).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ISocietyFeedback should not enable id FormControl', () => {
        const formGroup = service.createSocietyFeedbackFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewSocietyFeedback should disable id FormControl', () => {
        const formGroup = service.createSocietyFeedbackFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
