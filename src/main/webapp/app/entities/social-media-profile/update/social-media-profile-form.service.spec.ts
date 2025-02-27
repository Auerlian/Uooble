import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../social-media-profile.test-samples';

import { SocialMediaProfileFormService } from './social-media-profile-form.service';

describe('SocialMediaProfile Form Service', () => {
  let service: SocialMediaProfileFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SocialMediaProfileFormService);
  });

  describe('Service methods', () => {
    describe('createSocialMediaProfileFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createSocialMediaProfileFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            type: expect.any(Object),
            url: expect.any(Object),
            society: expect.any(Object),
          }),
        );
      });

      it('passing ISocialMediaProfile should create a new form with FormGroup', () => {
        const formGroup = service.createSocialMediaProfileFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            type: expect.any(Object),
            url: expect.any(Object),
            society: expect.any(Object),
          }),
        );
      });
    });

    describe('getSocialMediaProfile', () => {
      it('should return NewSocialMediaProfile for default SocialMediaProfile initial value', () => {
        const formGroup = service.createSocialMediaProfileFormGroup(sampleWithNewData);

        const socialMediaProfile = service.getSocialMediaProfile(formGroup) as any;

        expect(socialMediaProfile).toMatchObject(sampleWithNewData);
      });

      it('should return NewSocialMediaProfile for empty SocialMediaProfile initial value', () => {
        const formGroup = service.createSocialMediaProfileFormGroup();

        const socialMediaProfile = service.getSocialMediaProfile(formGroup) as any;

        expect(socialMediaProfile).toMatchObject({});
      });

      it('should return ISocialMediaProfile', () => {
        const formGroup = service.createSocialMediaProfileFormGroup(sampleWithRequiredData);

        const socialMediaProfile = service.getSocialMediaProfile(formGroup) as any;

        expect(socialMediaProfile).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ISocialMediaProfile should not enable id FormControl', () => {
        const formGroup = service.createSocialMediaProfileFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewSocialMediaProfile should disable id FormControl', () => {
        const formGroup = service.createSocialMediaProfileFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
