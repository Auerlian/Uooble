import { Injectable } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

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

type SocietyFormDefaults = Pick<NewSociety, 'id' | 'active' | 'tags' | 'favoritebyusers'>;

type SocietyFormGroupContent = {
  id: FormControl<ISociety['id'] | NewSociety['id']>;
  title: FormControl<ISociety['title']>;
  tagline: FormControl<ISociety['tagline']>;
  description: FormControl<ISociety['description']>;
  email: FormControl<ISociety['email']>;
  logo: FormControl<ISociety['logo']>;
  logoContentType: FormControl<ISociety['logoContentType']>;
  societyPicture: FormControl<ISociety['societyPicture']>;
  societyPictureContentType: FormControl<ISociety['societyPictureContentType']>;
  searchInfo: FormControl<ISociety['searchInfo']>;
  website: FormControl<ISociety['website']>;
  active: FormControl<ISociety['active']>;
  ratingAverage: FormControl<ISociety['ratingAverage']>;
  category: FormControl<ISociety['category']>;
  keywords: FormControl<ISociety['keywords']>;
  tags: FormControl<ISociety['tags']>;
  favoritebyusers: FormControl<ISociety['favoritebyusers']>;
};

export type SocietyFormGroup = FormGroup<SocietyFormGroupContent>;

@Injectable({ providedIn: 'root' })
export class SocietyFormService {
  createSocietyFormGroup(society: SocietyFormGroupInput = { id: null }): SocietyFormGroup {
    const societyRawValue = {
      ...this.getFormDefaults(),
      ...society,
    };
    return new FormGroup<SocietyFormGroupContent>({
      id: new FormControl(
        { value: societyRawValue.id, disabled: true },
        {
          nonNullable: true,
          validators: [Validators.required],
        },
      ),
      title: new FormControl(societyRawValue.title, {
        validators: [Validators.required],
      }),
      tagline: new FormControl(societyRawValue.tagline),
      description: new FormControl(societyRawValue.description),
      email: new FormControl(societyRawValue.email, {
        validators: [Validators.required],
      }),
      logo: new FormControl(societyRawValue.logo),
      logoContentType: new FormControl(societyRawValue.logoContentType),
      societyPicture: new FormControl(societyRawValue.societyPicture),
      societyPictureContentType: new FormControl(societyRawValue.societyPictureContentType),
      searchInfo: new FormControl(societyRawValue.searchInfo),
      website: new FormControl(societyRawValue.website),
      active: new FormControl(societyRawValue.active),
      ratingAverage: new FormControl(societyRawValue.ratingAverage),
      category: new FormControl(societyRawValue.category),
      keywords: new FormControl(societyRawValue.keywords),
      tags: new FormControl(societyRawValue.tags ?? []),
      favoritebyusers: new FormControl(societyRawValue.favoritebyusers ?? []),
    });
  }

  getSociety(form: SocietyFormGroup): ISociety | NewSociety {
    return form.getRawValue() as ISociety | NewSociety;
  }

  resetForm(form: SocietyFormGroup, society: SocietyFormGroupInput): void {
    const societyRawValue = { ...this.getFormDefaults(), ...society };
    form.reset(
      {
        ...societyRawValue,
        id: { value: societyRawValue.id, disabled: true },
      } as any /* cast to workaround https://github.com/angular/angular/issues/46458 */,
    );
  }

  private getFormDefaults(): SocietyFormDefaults {
    return {
      id: null,
      active: false,
      tags: [],
      favoritebyusers: [],
    };
  }
}
