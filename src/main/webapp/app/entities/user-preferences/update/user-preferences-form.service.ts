import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IUserPreferences, NewUserPreferences } from '../user-preferences.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IUserPreferences for edit and NewUserPreferencesFormGroupInput for create.
 */
type UserPreferencesFormGroupInput = IUserPreferences | PartialWithRequiredKeyOf<NewUserPreferences>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IUserPreferences | NewUserPreferences> = Omit<T, 'createdAt' | 'lastUpdatedAt'> & {
  createdAt?: string | null;
  lastUpdatedAt?: string | null;
};

type UserPreferencesFormRawValue = FormValueOf<IUserPreferences>;

type NewUserPreferencesFormRawValue = FormValueOf<NewUserPreferences>;

type UserPreferencesFormDefaults = Pick<NewUserPreferences, 'id' | 'createdAt' | 'lastUpdatedAt' | 'tags' | 'events'>;

type UserPreferencesFormGroupContent = {
  id: FormControl<UserPreferencesFormRawValue['id'] | NewUserPreferences['id']>;
  userId: FormControl<UserPreferencesFormRawValue['userId']>;
  preferredCategories: FormControl<UserPreferencesFormRawValue['preferredCategories']>;
  eventPreference: FormControl<UserPreferencesFormRawValue['eventPreference']>;
  availableDays: FormControl<UserPreferencesFormRawValue['availableDays']>;
  selectionFactors: FormControl<UserPreferencesFormRawValue['selectionFactors']>;
  createdAt: FormControl<UserPreferencesFormRawValue['createdAt']>;
  lastUpdatedAt: FormControl<UserPreferencesFormRawValue['lastUpdatedAt']>;
  tags: FormControl<UserPreferencesFormRawValue['tags']>;
  events: FormControl<UserPreferencesFormRawValue['events']>;
};

export type UserPreferencesFormGroup = FormGroup<UserPreferencesFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class UserPreferencesFormService {
  createUserPreferencesFormGroup(userPreferences: UserPreferencesFormGroupInput = { id: null }): UserPreferencesFormGroup {
    const userPreferencesRawValue = this.convertUserPreferencesToUserPreferencesRawValue({
      ...this.getFormDefaults(),
      ...userPreferences,
    });
    return new FormGroup<UserPreferencesFormGroupContent>({
      id: new FormControl(
        { value: userPreferencesRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      userId: new FormControl(userPreferencesRawValue.userId, {
        validators: [Validators.required],
      }),
      preferredCategories: new FormControl(userPreferencesRawValue.preferredCategories, {
        validators: [Validators.required],
      }),
      eventPreference: new FormControl(userPreferencesRawValue.eventPreference, {
        validators: [Validators.required],
      }),
      availableDays: new FormControl(userPreferencesRawValue.availableDays, {
        validators: [Validators.required],
      }),
      selectionFactors: new FormControl(userPreferencesRawValue.selectionFactors),
      createdAt: new FormControl(userPreferencesRawValue.createdAt, {
        validators: [Validators.required],
      }),
      lastUpdatedAt: new FormControl(userPreferencesRawValue.lastUpdatedAt),
      tags: new FormControl(userPreferencesRawValue.tags ?? []),
      events: new FormControl(userPreferencesRawValue.events ?? []),
    });
  }

  getUserPreferences(form: UserPreferencesFormGroup): IUserPreferences | NewUserPreferences {
    return this.convertUserPreferencesRawValueToUserPreferences(
      form.getRawValue() as UserPreferencesFormRawValue | NewUserPreferencesFormRawValue,
    );
  }

  resetForm(form: UserPreferencesFormGroup, userPreferences: UserPreferencesFormGroupInput): void {
    const userPreferencesRawValue = this.convertUserPreferencesToUserPreferencesRawValue({ ...this.getFormDefaults(), ...userPreferences });
    form.reset(
      {
        ...userPreferencesRawValue,
        id: { value: userPreferencesRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): UserPreferencesFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdAt: currentTime,
      lastUpdatedAt: currentTime,
      tags: [],
      events: [],
    };
  }

  private convertUserPreferencesRawValueToUserPreferences(
    rawUserPreferences: UserPreferencesFormRawValue | NewUserPreferencesFormRawValue,
  ): IUserPreferences | NewUserPreferences {
    return {
      ...rawUserPreferences,
      createdAt: dayjs(rawUserPreferences.createdAt, DATE_TIME_FORMAT),
      lastUpdatedAt: dayjs(rawUserPreferences.lastUpdatedAt, DATE_TIME_FORMAT),
    };
  }

  private convertUserPreferencesToUserPreferencesRawValue(
    userPreferences: IUserPreferences | (Partial<NewUserPreferences> & UserPreferencesFormDefaults),
  ): UserPreferencesFormRawValue | PartialWithRequiredKeyOf<NewUserPreferencesFormRawValue> {
    return {
      ...userPreferences,
      createdAt: userPreferences.createdAt ? userPreferences.createdAt.format(DATE_TIME_FORMAT) : undefined,
      lastUpdatedAt: userPreferences.lastUpdatedAt ? userPreferences.lastUpdatedAt.format(DATE_TIME_FORMAT) : undefined,
      tags: userPreferences.tags ?? [],
      events: userPreferences.events ?? [],
    };
  }
}
