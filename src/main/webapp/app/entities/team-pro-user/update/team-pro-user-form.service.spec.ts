import { TestBed } from '@angular/core/testing';

import { sampleWithNewData, sampleWithRequiredData } from '../team-pro-user.test-samples';

import { TeamProUserFormService } from './team-pro-user-form.service';

describe('TeamProUser Form Service', () => {
  let service: TeamProUserFormService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TeamProUserFormService);
  });

  describe('Service methods', () => {
    describe('createTeamProUserFormGroup', () => {
      it('should create a new form with FormControl', () => {
        const formGroup = service.createTeamProUserFormGroup();

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            userID: expect.any(Object),
            username: expect.any(Object),
            email: expect.any(Object),
            password: expect.any(Object),
            avatar: expect.any(Object),
            creationtime: expect.any(Object),
            activated: expect.any(Object),
            authority: expect.any(Object),
            accessibility: expect.any(Object),
            preferences: expect.any(Object),
            sysuser: expect.any(Object),
            favoriteds: expect.any(Object),
          }),
        );
      });

      it('passing ITeamProUser should create a new form with FormGroup', () => {
        const formGroup = service.createTeamProUserFormGroup(sampleWithRequiredData);

        expect(formGroup.controls).toEqual(
          expect.objectContaining({
            id: expect.any(Object),
            userID: expect.any(Object),
            username: expect.any(Object),
            email: expect.any(Object),
            password: expect.any(Object),
            avatar: expect.any(Object),
            creationtime: expect.any(Object),
            activated: expect.any(Object),
            authority: expect.any(Object),
            accessibility: expect.any(Object),
            preferences: expect.any(Object),
            sysuser: expect.any(Object),
            favoriteds: expect.any(Object),
          }),
        );
      });
    });

    describe('getTeamProUser', () => {
      it('should return NewTeamProUser for default TeamProUser initial value', () => {
        const formGroup = service.createTeamProUserFormGroup(sampleWithNewData);

        const teamProUser = service.getTeamProUser(formGroup) as any;

        expect(teamProUser).toMatchObject(sampleWithNewData);
      });

      it('should return NewTeamProUser for empty TeamProUser initial value', () => {
        const formGroup = service.createTeamProUserFormGroup();

        const teamProUser = service.getTeamProUser(formGroup) as any;

        expect(teamProUser).toMatchObject({});
      });

      it('should return ITeamProUser', () => {
        const formGroup = service.createTeamProUserFormGroup(sampleWithRequiredData);

        const teamProUser = service.getTeamProUser(formGroup) as any;

        expect(teamProUser).toMatchObject(sampleWithRequiredData);
      });
    });

    describe('resetForm', () => {
      it('passing ITeamProUser should not enable id FormControl', () => {
        const formGroup = service.createTeamProUserFormGroup();
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, sampleWithRequiredData);

        expect(formGroup.controls.id.disabled).toBe(true);
      });

      it('passing NewTeamProUser should disable id FormControl', () => {
        const formGroup = service.createTeamProUserFormGroup(sampleWithRequiredData);
        expect(formGroup.controls.id.disabled).toBe(true);

        service.resetForm(formGroup, { id: null });

        expect(formGroup.controls.id.disabled).toBe(true);
      });
    });
  });
});
