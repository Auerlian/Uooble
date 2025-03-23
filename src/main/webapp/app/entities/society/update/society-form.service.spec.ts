import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../society.test-samples';

import { SocietyFormService } from './society-form.service';

describe('Society Form Service', () => {
  let service: SocietyFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SocietyFormService);
  });

  describe('Service methods', () => {
    describe('createSocietyFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createSocietyFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            title: expect.any(Object),
            tagline: expect.any(Object),
            description: expect.any(Object),
            email: expect.any(Object),
            logo: expect.any(Object),
            societyPicture: expect.any(Object),
            searchInfo: expect.any(Object),
            website: expect.any(Object),
            active: expect.any(Object),
            ratingAverage: expect.any(Object),
            category: expect.any(Object),
            keywords: expect.any(Object),
            tags: expect.any(Object),
            favoritebyusers: expect.any(Object),
          }),
        );
      });

      it('passing ISociety should create a new form with FormGroup', () => {
        const formGroup = service.createSocietyFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            title: expect.any(Object),
            tagline: expect.any(Object),
            description: expect.any(Object),
            email: expect.any(Object),
            logo: expect.any(Object),
            societyPicture: expect.any(Object),
            searchInfo: expect.any(Object),
            website: expect.any(Object),
            active: expect.any(Object),
            ratingAverage: expect.any(Object),
            category: expect.any(Object),
            keywords: expect.any(Object),
            tags: expect.any(Object),
            favoritebyusers: expect.any(Object),
          }),
        );
      });
    });

    describe('getSociety', () => {
      it('should return NewSociety for default Society initial value', () => {
        const formGroup = service.createSocietyFormGroup(sampleWithNewData);

        const society = service.getSociety(formGroup) as any;

        expect(society).toMatchObject(sampleWithNewData);
      });

      it('should return NewSociety for empty Society initial value', () => {
        const formGroup = service.createSocietyFormGroup();

        const society = service.getSociety(formGroup) as any;

        expect(society).toMatchObject({});
      });

      it('should return ISociety', () => {
        const formGroup = service.createSocietyFormGroup(sampleWithRequiredData);

        const society = service.getSociety(formGroup) as any;

        expect(society).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ISociety should not enable id FormControl', () => {
        const formGroup = service.createSocietyFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewSociety should disable id FormControl', () => {
        const formGroup = service.createSocietyFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
