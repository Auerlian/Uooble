import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../team-admin.test-samples';

import { TeamAdminFormService } from './team-admin-form.service';

describe('TeamAdmin Form Service', () => {
  let service: TeamAdminFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TeamAdminFormService);
  });

  describe('Service methods', () => {
    describe('createTeamAdminFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createTeamAdminFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            adminName: expect.any(Object),
            role: expect.any(Object),
            email: expect.any(Object),
            createdAt: expect.any(Object),
            teamProUser: expect.any(Object),
          }),
        );
      });

      it('passing ITeamAdmin should create a new form with FormGroup', () => {
        const formGroup = service.createTeamAdminFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            adminName: expect.any(Object),
            role: expect.any(Object),
            email: expect.any(Object),
            createdAt: expect.any(Object),
            teamProUser: expect.any(Object),
          }),
        );
      });
    });

    describe('getTeamAdmin', () => {
      it('should return NewTeamAdmin for default TeamAdmin initial value', () => {
        const formGroup = service.createTeamAdminFormGroup(sampleWithNewData);

        const teamAdmin = service.getTeamAdmin(formGroup) as any;

        expect(teamAdmin).toMatchObject(sampleWithNewData);
      });

      it('should return NewTeamAdmin for empty TeamAdmin initial value', () => {
        const formGroup = service.createTeamAdminFormGroup();

        const teamAdmin = service.getTeamAdmin(formGroup) as any;

        expect(teamAdmin).toMatchObject({});
      });

      it('should return ITeamAdmin', () => {
        const formGroup = service.createTeamAdminFormGroup(sampleWithRequiredData);

        const teamAdmin = service.getTeamAdmin(formGroup) as any;

        expect(teamAdmin).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ITeamAdmin should not enable id FormControl', () => {
        const formGroup = service.createTeamAdminFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewTeamAdmin should disable id FormControl', () => {
        const formGroup = service.createTeamAdminFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
