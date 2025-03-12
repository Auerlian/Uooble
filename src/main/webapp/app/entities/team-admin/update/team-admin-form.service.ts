import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITeamAdmin, NewTeamAdmin } from '../team-admin.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ITeamAdmin for edit and NewTeamAdminFormGroupInput for create.
 */
type TeamAdminFormGroupInput = ITeamAdmin | PartialWithRequiredKeyOf<NewTeamAdmin>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ITeamAdmin | NewTeamAdmin> = Omit<T, 'createdAt'> & {
  createdAt?: string | null;
};

type TeamAdminFormRawValue = FormValueOf<ITeamAdmin>;

type NewTeamAdminFormRawValue = FormValueOf<NewTeamAdmin>;

type TeamAdminFormDefaults = Pick<NewTeamAdmin, 'id' | 'createdAt'>;

type TeamAdminFormGroupContent = {
  id: FormControl<TeamAdminFormRawValue['id'] | NewTeamAdmin['id']>;
  adminID: FormControl<TeamAdminFormRawValue['adminID']>;
  adminName: FormControl<TeamAdminFormRawValue['adminName']>;
  role: FormControl<TeamAdminFormRawValue['role']>;
  email: FormControl<TeamAdminFormRawValue['email']>;
  createdAt: FormControl<TeamAdminFormRawValue['createdAt']>;
};

export type TeamAdminFormGroup = FormGroup<TeamAdminFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class TeamAdminFormService {
  createTeamAdminFormGroup(teamAdmin: TeamAdminFormGroupInput = { id: null }): TeamAdminFormGroup {
    const teamAdminRawValue = this.convertTeamAdminToTeamAdminRawValue({
      ...this.getFormDefaults(),
      ...teamAdmin,
    });
    return new FormGroup<TeamAdminFormGroupContent>({
      id: new FormControl(
        { value: teamAdminRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      adminID: new FormControl(teamAdminRawValue.adminID, {
        validators: [Validators.required],
      }),
      adminName: new FormControl(teamAdminRawValue.adminName, {
        validators: [Validators.required],
      }),
      role: new FormControl(teamAdminRawValue.role, {
        validators: [Validators.required],
      }),
      email: new FormControl(teamAdminRawValue.email, {
        validators: [Validators.required],
      }),
      createdAt: new FormControl(teamAdminRawValue.createdAt, {
        validators: [Validators.required],
      }),
    });
  }

  getTeamAdmin(form: TeamAdminFormGroup): ITeamAdmin | NewTeamAdmin {
    return this.convertTeamAdminRawValueToTeamAdmin(form.getRawValue() as TeamAdminFormRawValue | NewTeamAdminFormRawValue);
  }

  resetForm(form: TeamAdminFormGroup, teamAdmin: TeamAdminFormGroupInput): void {
    const teamAdminRawValue = this.convertTeamAdminToTeamAdminRawValue({ ...this.getFormDefaults(), ...teamAdmin });
    form.reset(
      {
        ...teamAdminRawValue,
        id: { value: teamAdminRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): TeamAdminFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdAt: currentTime,
    };
  }

  private convertTeamAdminRawValueToTeamAdmin(rawTeamAdmin: TeamAdminFormRawValue | NewTeamAdminFormRawValue): ITeamAdmin | NewTeamAdmin {
    return {
      ...rawTeamAdmin,
      createdAt: dayjs(rawTeamAdmin.createdAt, DATE_TIME_FORMAT),
    };
  }

  private convertTeamAdminToTeamAdminRawValue(
    teamAdmin: ITeamAdmin | (Partial<NewTeamAdmin> & TeamAdminFormDefaults),
  ): TeamAdminFormRawValue | PartialWithRequiredKeyOf<NewTeamAdminFormRawValue> {
    return {
      ...teamAdmin,
      createdAt: teamAdmin.createdAt ? teamAdmin.createdAt.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
