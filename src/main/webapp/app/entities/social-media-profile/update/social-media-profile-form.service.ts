import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { ISocialMediaProfile, NewSocialMediaProfile } from '../social-media-profile.model';

/**
 * A partial Type with required key is used as form input.
 */
type PartialWithRequiredKeyOf<T extends { id: unknown }> = Partial<Omit<T, 'id'>> & { id: T['id'] };

/**
 * Type for createFormGroup and resetForm argument.
 * It accepts ISocialMediaProfile for edit and NewSocialMediaProfileFormGroupInput for create.
 */
type SocialMediaProfileFormGroupInput = ISocialMediaProfile | PartialWithRequiredKeyOf<NewSocialMediaProfile>;

type SocialMediaProfileFormDefaults = Pick<NewSocialMediaProfile, 'id'>;

type SocialMediaProfileFormGroupContent = {
  id: FormControl<ISocialMediaProfile['id'] | NewSocialMediaProfile['id']>;
  type: FormControl<ISocialMediaProfile['type']>;
  url: FormControl<ISocialMediaProfile['url']>;
  society: FormControl<ISocialMediaProfile['society']>;
};

export type SocialMediaProfileFormGroup = FormGroup<SocialMediaProfileFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class SocialMediaProfileFormService {
  createSocialMediaProfileFormGroup(socialMediaProfile: SocialMediaProfileFormGroupInput = { id: null }): SocialMediaProfileFormGroup {
    const socialMediaProfileRawValue = {
      ...this.getFormDefaults(),
      ...socialMediaProfile,
    };
    return new FormGroup<SocialMediaProfileFormGroupContent>({
      id: new FormControl(
        { value: socialMediaProfileRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      type: new FormControl(socialMediaProfileRawValue.type, {
        validators: [Validators.required],
      }),
      url: new FormControl(socialMediaProfileRawValue.url, {
        validators: [Validators.required],
      }),
      society: new FormControl(socialMediaProfileRawValue.society),
    });
  }

  getSocialMediaProfile(form: SocialMediaProfileFormGroup): ISocialMediaProfile | NewSocialMediaProfile {
    return form.getRawValue() as ISocialMediaProfile | NewSocialMediaProfile;
  }

  resetForm(form: SocialMediaProfileFormGroup, socialMediaProfile: SocialMediaProfileFormGroupInput): void {
    const socialMediaProfileRawValue = { ...this.getFormDefaults(), ...socialMediaProfile };
    form.reset(
      {
        ...socialMediaProfileRawValue,
        id: { value: socialMediaProfileRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): SocialMediaProfileFormDefaults {
    return {
      id: null,
    };
  }
}
