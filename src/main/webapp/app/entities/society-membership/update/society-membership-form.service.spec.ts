import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../society-membership.test-samples';

import { SocietyMembershipFormService } from './society-membership-form.service';

describe('SocietyMembership Form Service', () => {
  let service: SocietyMembershipFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SocietyMembershipFormService);
  });

  describe('Service methods', () => {
    describe('createSocietyMembershipFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createSocietyMembershipFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            joiningTime: expect.any(Object),
            membership: expect.any(Object),
            societyrank: expect.any(Object),
            society: expect.any(Object),
            user: expect.any(Object),
          }),
        );
      });

      it('passing ISocietyMembership should create a new form with FormGroup', () => {
        const formGroup = service.createSocietyMembershipFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            joiningTime: expect.any(Object),
            membership: expect.any(Object),
            societyrank: expect.any(Object),
            society: expect.any(Object),
            user: expect.any(Object),
          }),
        );
      });
    });

    describe('getSocietyMembership', () => {
      it('should return NewSocietyMembership for default SocietyMembership initial value', () => {
        const formGroup = service.createSocietyMembershipFormGroup(sampleWithNewData);

        const societyMembership = service.getSocietyMembership(formGroup) as any;

        expect(societyMembership).toMatchObject(sampleWithNewData);
      });

      it('should return NewSocietyMembership for empty SocietyMembership initial value', () => {
        const formGroup = service.createSocietyMembershipFormGroup();

        const societyMembership = service.getSocietyMembership(formGroup) as any;

        expect(societyMembership).toMatchObject({});
      });

      it('should return ISocietyMembership', () => {
        const formGroup = service.createSocietyMembershipFormGroup(sampleWithRequiredData);

        const societyMembership = service.getSocietyMembership(formGroup) as any;

        expect(societyMembership).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ISocietyMembership should not enable id FormControl', () => {
        const formGroup = service.createSocietyMembershipFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewSocietyMembership should disable id FormControl', () => {
        const formGroup = service.createSocietyMembershipFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
