import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ISocietyMembership, NewSocietyMembership } from '../society-membership.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ISocietyMembership for edit and NewSocietyMembershipFormGroupInput for create.
 */
type SocietyMembershipFormGroupInput = ISocietyMembership | PartialWithRequiredKeyOf<NewSocietyMembership>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ISocietyMembership | NewSocietyMembership> = Omit<T, 'joiningTime'> & {
  joiningTime?: string | null;
};

type SocietyMembershipFormRawValue = FormValueOf<ISocietyMembership>;

type NewSocietyMembershipFormRawValue = FormValueOf<NewSocietyMembership>;

type SocietyMembershipFormDefaults = Pick<NewSocietyMembership, 'id' | 'joiningTime' | 'membership'>;

type SocietyMembershipFormGroupContent = {
  id: FormControl<SocietyMembershipFormRawValue['id'] | NewSocietyMembership['id']>;
  joiningTime: FormControl<SocietyMembershipFormRawValue['joiningTime']>;
  membership: FormControl<SocietyMembershipFormRawValue['membership']>;
  societyrank: FormControl<SocietyMembershipFormRawValue['societyrank']>;
  society: FormControl<SocietyMembershipFormRawValue['society']>;
  user: FormControl<SocietyMembershipFormRawValue['user']>;
};

export type SocietyMembershipFormGroup = FormGroup<SocietyMembershipFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class SocietyMembershipFormService {
  createSocietyMembershipFormGroup(societyMembership: SocietyMembershipFormGroupInput = { id: null }): SocietyMembershipFormGroup {
    const societyMembershipRawValue = this.convertSocietyMembershipToSocietyMembershipRawValue({
      ...this.getFormDefaults(),
      ...societyMembership,
    });
    return new FormGroup<SocietyMembershipFormGroupContent>({
      id: new FormControl(
        { value: societyMembershipRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      joiningTime: new FormControl(societyMembershipRawValue.joiningTime),
      membership: new FormControl(societyMembershipRawValue.membership),
      societyrank: new FormControl(societyMembershipRawValue.societyrank, {
        validators: [Validators.required],
      }),
      society: new FormControl(societyMembershipRawValue.society),
      user: new FormControl(societyMembershipRawValue.user),
    });
  }

  getSocietyMembership(form: SocietyMembershipFormGroup): ISocietyMembership | NewSocietyMembership {
    return this.convertSocietyMembershipRawValueToSocietyMembership(
      form.getRawValue() as SocietyMembershipFormRawValue | NewSocietyMembershipFormRawValue,
    );
  }

  resetForm(form: SocietyMembershipFormGroup, societyMembership: SocietyMembershipFormGroupInput): void {
    const societyMembershipRawValue = this.convertSocietyMembershipToSocietyMembershipRawValue({
      ...this.getFormDefaults(),
      ...societyMembership,
    });
    form.reset(
      {
        ...societyMembershipRawValue,
        id: { value: societyMembershipRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): SocietyMembershipFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      joiningTime: currentTime,
      membership: false,
    };
  }

  private convertSocietyMembershipRawValueToSocietyMembership(
    rawSocietyMembership: SocietyMembershipFormRawValue | NewSocietyMembershipFormRawValue,
  ): ISocietyMembership | NewSocietyMembership {
    return {
      ...rawSocietyMembership,
      joiningTime: dayjs(rawSocietyMembership.joiningTime, DATE_TIME_FORMAT),
    };
  }

  private convertSocietyMembershipToSocietyMembershipRawValue(
    societyMembership: ISocietyMembership | (Partial<NewSocietyMembership> & SocietyMembershipFormDefaults),
  ): SocietyMembershipFormRawValue | PartialWithRequiredKeyOf<NewSocietyMembershipFormRawValue> {
    return {
      ...societyMembership,
      joiningTime: societyMembership.joiningTime ? societyMembership.joiningTime.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
