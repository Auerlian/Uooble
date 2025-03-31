import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITeamProUser, NewTeamProUser } from '../team-pro-user.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ITeamProUser for edit and NewTeamProUserFormGroupInput for create.
 */
type TeamProUserFormGroupInput = ITeamProUser | PartialWithRequiredKeyOf<NewTeamProUser>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ITeamProUser | NewTeamProUser> = Omit<T, 'creationtime'> & {
  creationtime?: string | null;
};

type TeamProUserFormRawValue = FormValueOf<ITeamProUser>;

type NewTeamProUserFormRawValue = FormValueOf<NewTeamProUser>;

type TeamProUserFormDefaults = Pick<NewTeamProUser, 'id' | 'creationtime' | 'activated' | 'favoriteds'>;

type TeamProUserFormGroupContent = {
  id: FormControl<TeamProUserFormRawValue['id'] | NewTeamProUser['id']>;
  userID: FormControl<TeamProUserFormRawValue['userID']>;
  username: FormControl<TeamProUserFormRawValue['username']>;
  email: FormControl<TeamProUserFormRawValue['email']>;
  password: FormControl<TeamProUserFormRawValue['password']>;
  avatar: FormControl<TeamProUserFormRawValue['avatar']>;
  avatarContentType: FormControl<TeamProUserFormRawValue['avatarContentType']>;
  creationtime: FormControl<TeamProUserFormRawValue['creationtime']>;
  activated: FormControl<TeamProUserFormRawValue['activated']>;
  authority: FormControl<TeamProUserFormRawValue['authority']>;
  accessibility: FormControl<TeamProUserFormRawValue['accessibility']>;
  preferences: FormControl<TeamProUserFormRawValue['preferences']>;
  sysuser: FormControl<TeamProUserFormRawValue['sysuser']>;
  favoriteds: FormControl<TeamProUserFormRawValue['favoriteds']>;
};

export type TeamProUserFormGroup = FormGroup<TeamProUserFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class TeamProUserFormService {
  createTeamProUserFormGroup(teamProUser: TeamProUserFormGroupInput = { id: null }): TeamProUserFormGroup {
    const teamProUserRawValue = this.convertTeamProUserToTeamProUserRawValue({
      ...this.getFormDefaults(),
      ...teamProUser,
    });
    return new FormGroup<TeamProUserFormGroupContent>({
      id: new FormControl(
        { value: teamProUserRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      userID: new FormControl(teamProUserRawValue.userID, {
        validators: [Validators.required],
      }),
      username: new FormControl(teamProUserRawValue.username, {
        validators: [Validators.required],
      }),
      email: new FormControl(teamProUserRawValue.email, {
        validators: [Validators.required],
      }),
      password: new FormControl(teamProUserRawValue.password, {
        validators: [Validators.required],
      }),
      avatar: new FormControl(teamProUserRawValue.avatar),
      avatarContentType: new FormControl(teamProUserRawValue.avatarContentType),
      creationtime: new FormControl(teamProUserRawValue.creationtime),
      activated: new FormControl(teamProUserRawValue.activated, {
        validators: [Validators.required],
      }),
      authority: new FormControl(teamProUserRawValue.authority, {
        validators: [Validators.required],
      }),
      accessibility: new FormControl(teamProUserRawValue.accessibility),
      preferences: new FormControl(teamProUserRawValue.preferences),
      sysuser: new FormControl(teamProUserRawValue.sysuser),
      favoriteds: new FormControl(teamProUserRawValue.favoriteds ?? []),
    });
  }

  getTeamProUser(form: TeamProUserFormGroup): ITeamProUser | NewTeamProUser {
    return this.convertTeamProUserRawValueToTeamProUser(form.getRawValue() as TeamProUserFormRawValue | NewTeamProUserFormRawValue);
  }

  resetForm(form: TeamProUserFormGroup, teamProUser: TeamProUserFormGroupInput): void {
    const teamProUserRawValue = this.convertTeamProUserToTeamProUserRawValue({ ...this.getFormDefaults(), ...teamProUser });
    form.reset(
      {
        ...teamProUserRawValue,
        id: { value: teamProUserRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): TeamProUserFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      creationtime: currentTime,
      activated: false,
      favoriteds: [],
    };
  }

  private convertTeamProUserRawValueToTeamProUser(
    rawTeamProUser: TeamProUserFormRawValue | NewTeamProUserFormRawValue,
  ): ITeamProUser | NewTeamProUser {
    return {
      ...rawTeamProUser,
      creationtime: dayjs(rawTeamProUser.creationtime, DATE_TIME_FORMAT),
    };
  }

  private convertTeamProUserToTeamProUserRawValue(
    teamProUser: ITeamProUser | (Partial<NewTeamProUser> & TeamProUserFormDefaults),
  ): TeamProUserFormRawValue | PartialWithRequiredKeyOf<NewTeamProUserFormRawValue> {
    return {
      ...teamProUser,
      creationtime: teamProUser.creationtime ? teamProUser.creationtime.format(DATE_TIME_FORMAT) : undefined,
      favoriteds: teamProUser.favoriteds ?? [],
    };
  }
}
