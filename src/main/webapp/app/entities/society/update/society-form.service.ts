import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ISociety, NewSociety } from '../society.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ISociety for edit and NewSocietyFormGroupInput for create.
 */
type SocietyFormGroupInput = ISociety | PartialWithRequiredKeyOf<NewSociety>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ISociety | NewSociety> = Omit<T, 'createdAt' | 'lastUpdatedAt'> & {
  createdAt?: string | null;
  lastUpdatedAt?: string | null;
};

type SocietyFormRawValue = FormValueOf<ISociety>;

type NewSocietyFormRawValue = FormValueOf<NewSociety>;

type SocietyFormDefaults = Pick<NewSociety, 'id' | 'createdAt' | 'lastUpdatedAt'>;

type SocietyFormGroupContent = {
  id: FormControl<SocietyFormRawValue['id'] | NewSociety['id']>;
  societyID: FormControl<SocietyFormRawValue['societyID']>;
  name: FormControl<SocietyFormRawValue['name']>;
  description: FormControl<SocietyFormRawValue['description']>;
  createdAt: FormControl<SocietyFormRawValue['createdAt']>;
  lastUpdatedAt: FormControl<SocietyFormRawValue['lastUpdatedAt']>;
};

export type SocietyFormGroup = FormGroup<SocietyFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class SocietyFormService {
  createSocietyFormGroup(society: SocietyFormGroupInput = { id: null }): SocietyFormGroup {
    const societyRawValue = this.convertSocietyToSocietyRawValue({
      ...this.getFormDefaults(),
      ...society,
    });
    return new FormGroup<SocietyFormGroupContent>({
      id: new FormControl(
        { value: societyRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      societyID: new FormControl(societyRawValue.societyID, {
        validators: [Validators.required],
      }),
      name: new FormControl(societyRawValue.name, {
        validators: [Validators.required],
      }),
      description: new FormControl(societyRawValue.description),
      createdAt: new FormControl(societyRawValue.createdAt, {
        validators: [Validators.required],
      }),
      lastUpdatedAt: new FormControl(societyRawValue.lastUpdatedAt),
    });
  }

  getSociety(form: SocietyFormGroup): ISociety | NewSociety {
    return this.convertSocietyRawValueToSociety(form.getRawValue() as SocietyFormRawValue | NewSocietyFormRawValue);
  }

  resetForm(form: SocietyFormGroup, society: SocietyFormGroupInput): void {
    const societyRawValue = this.convertSocietyToSocietyRawValue({ ...this.getFormDefaults(), ...society });
    form.reset(
      {
        ...societyRawValue,
        id: { value: societyRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): SocietyFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdAt: currentTime,
      lastUpdatedAt: currentTime,
    };
  }

  private convertSocietyRawValueToSociety(rawSociety: SocietyFormRawValue | NewSocietyFormRawValue): ISociety | NewSociety {
    return {
      ...rawSociety,
      createdAt: dayjs(rawSociety.createdAt, DATE_TIME_FORMAT),
      lastUpdatedAt: dayjs(rawSociety.lastUpdatedAt, DATE_TIME_FORMAT),
    };
  }

  private convertSocietyToSocietyRawValue(
    society: ISociety | (Partial<NewSociety> & SocietyFormDefaults),
  ): SocietyFormRawValue | PartialWithRequiredKeyOf<NewSocietyFormRawValue> {
    return {
      ...society,
      createdAt: society.createdAt ? society.createdAt.format(DATE_TIME_FORMAT) : undefined,
      lastUpdatedAt: society.lastUpdatedAt ? society.lastUpdatedAt.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
