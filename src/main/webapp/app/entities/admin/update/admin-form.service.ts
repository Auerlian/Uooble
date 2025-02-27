import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import dayjs from 'dayjs/esm';
import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { IAdmin, NewAdmin } from '../admin.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts IAdmin for edit and NewAdminFormGroupInput for create.
 */
type AdminFormGroupInput = IAdmin | PartialWithRequiredKeyOf<NewAdmin>;

/**
 * Type that converts some properties for forms.
 */
type FormValueOf<T extends IAdmin | NewAdmin> = Omit<T, 'createdAt'> & {
  createdAt?: string | null;
};

type AdminFormRawValue = FormValueOf<IAdmin>;

type NewAdminFormRawValue = FormValueOf<NewAdmin>;

type AdminFormDefaults = Pick<NewAdmin, 'id' | 'createdAt'>;

type AdminFormGroupContent = {
  id: FormControl<AdminFormRawValue['id'] | NewAdmin['id']>;
  adminName: FormControl<AdminFormRawValue['adminName']>;
  role: FormControl<AdminFormRawValue['role']>;
  email: FormControl<AdminFormRawValue['email']>;
  createdAt: FormControl<AdminFormRawValue['createdAt']>;
  teamProUser: FormControl<AdminFormRawValue['teamProUser']>;
};

export type AdminFormGroup = FormGroup<AdminFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class AdminFormService {
  createAdminFormGroup(admin: AdminFormGroupInput = { id: null }): AdminFormGroup {
    const adminRawValue = this.convertAdminToAdminRawValue({
      ...this.getFormDefaults(),
      ...admin,
    });
    return new FormGroup<AdminFormGroupContent>({
      id: new FormControl(
        { value: adminRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      adminName: new FormControl(adminRawValue.adminName, {
        validators: [Validators.required],
      }),
      role: new FormControl(adminRawValue.role, {
        validators: [Validators.required],
      }),
      email: new FormControl(adminRawValue.email, {
        validators: [Validators.required],
      }),
      createdAt: new FormControl(adminRawValue.createdAt, {
        validators: [Validators.required],
      }),
      teamProUser: new FormControl(adminRawValue.teamProUser),
    });
  }

  getAdmin(form: AdminFormGroup): IAdmin | NewAdmin {
    return this.convertAdminRawValueToAdmin(form.getRawValue() as AdminFormRawValue | NewAdminFormRawValue);
  }

  resetForm(form: AdminFormGroup, admin: AdminFormGroupInput): void {
    const adminRawValue = this.convertAdminToAdminRawValue({ ...this.getFormDefaults(), ...admin });
    form.reset(
      {
        ...adminRawValue,
        id: { value: adminRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): AdminFormDefaults {
    const currentTime = dayjs();

    return {
      id: null,
      createdAt: currentTime,
    };
  }

  private convertAdminRawValueToAdmin(rawAdmin: AdminFormRawValue | NewAdminFormRawValue): IAdmin | NewAdmin {
    return {
      ...rawAdmin,
      createdAt: dayjs(rawAdmin.createdAt, DATE_TIME_FORMAT),
    };
  }

  private convertAdminToAdminRawValue(
    admin: IAdmin | (Partial<NewAdmin> & AdminFormDefaults),
  ): AdminFormRawValue | PartialWithRequiredKeyOf<NewAdminFormRawValue> {
    return {
      ...admin,
      createdAt: admin.createdAt ? admin.createdAt.format(DATE_TIME_FORMAT) : undefined,
    };
  }
}
