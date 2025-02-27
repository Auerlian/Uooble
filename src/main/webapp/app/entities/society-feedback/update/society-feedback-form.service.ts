import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ISocietyFeedback, NewSocietyFeedback } from '../society-feedback.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ISocietyFeedback for edit and NewSocietyFeedbackFormGroupInput for create.
 */
type SocietyFeedbackFormGroupInput = ISocietyFeedback | PartialWithRequiredKeyOf<NewSocietyFeedback>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends ISocietyFeedback | NewSocietyFeedback> = Omit<T, 'createdDate'> & {
  createdDate?: string | null;
};

type SocietyFeedbackFormRawValue = FormValueOf<ISocietyFeedback>;

type NewSocietyFeedbackFormRawValue = FormValueOf<NewSocietyFeedback>;

type SocietyFeedbackFormDefaults = Pick<NewSocietyFeedback, 'id' | 'createdDate'>;

type SocietyFeedbackFormGroupContent = {
  id: FormControl<SocietyFeedbackFormRawValue['id'] | NewSocietyFeedback['id']>;
  comment: FormControl<SocietyFeedbackFormRawValue['comment']>;
  rating: FormControl<SocietyFeedbackFormRawValue['rating']>;
  createdDate: FormControl<SocietyFeedbackFormRawValue['createdDate']>;
  society: FormControl<SocietyFeedbackFormRawValue['society']>;
};

export type SocietyFeedbackFormGroup = FormGroup<SocietyFeedbackFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class SocietyFeedbackFormService {
  createSocietyFeedbackFormGroup(societyFeedback: SocietyFeedbackFormGroupInput = { id: null }): SocietyFeedbackFormGroup {
    const societyFeedbackRawValue = this.convertSocietyFeedbackToSocietyFeedbackRawValue({
      ...this.getFormDefaults(),
      ...societyFeedback,
    });
    return new FormGroup<SocietyFeedbackFormGroupContent>({
      id: new FormControl(
        { value: societyFeedbackRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      comment: new FormControl(societyFeedbackRawValue.comment),
      rating: new FormControl(societyFeedbackRawValue.rating, {
        validators: [Validators.required],
      }),
      createdDate: new FormControl(societyFeedbackRawValue.createdDate),
      society: new FormControl(societyFeedbackRawValue.society),
    });
  }

  getSocietyFeedback(form: SocietyFeedbackFormGroup): ISocietyFeedback | NewSocietyFeedback {
    return this.convertSocietyFeedbackRawValueToSocietyFeedback(
      form.getRawValue() as SocietyFeedbackFormRawValue | NewSocietyFeedbackFormRawValue,
    );
  }

  resetForm(form: SocietyFeedbackFormGroup, societyFeedback: SocietyFeedbackFormGroupInput): void {
    const societyFeedbackRawValue = this.convertSocietyFeedbackToSocietyFeedbackRawValue({ ...this.getFormDefaults(), ...societyFeedback });
    form.reset(
      {
        ...societyFeedbackRawValue,
        id: { value: societyFeedbackRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): SocietyFeedbackFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdDate: currentTime,
    };
  }

  private convertSocietyFeedbackRawValueToSocietyFeedback(
    rawSocietyFeedback: SocietyFeedbackFormRawValue | NewSocietyFeedbackFormRawValue,
  ): ISocietyFeedback | NewSocietyFeedback {
    return {
      ...rawSocietyFeedback,
      createdDate: dayjs(rawSocietyFeedback.createdDate, DATE_TIME_FORMAT),
    };
  }

  private convertSocietyFeedbackToSocietyFeedbackRawValue(
    societyFeedback: ISocietyFeedback | (Partial<NewSocietyFeedback> & SocietyFeedbackFormDefaults),
  ): SocietyFeedbackFormRawValue | PartialWithRequiredKeyOf<NewSocietyFeedbackFormRawValue> {
    return {
      ...societyFeedback,
      createdDate: societyFeedback.createdDate ? societyFeedback.createdDate.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
