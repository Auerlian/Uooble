import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';
import { SocialMediaPlatform } from 'app/entities/enumerations/social-media-platform.model';
import { SocialMediaProfileService } from '../service/social-media-profile.service';
import { ISocialMediaProfile } from '../social-media-profile.model';
import { SocialMediaProfileFormGroup, SocialMediaProfileFormService } from './social-media-profile-form.service';

@Component({
  standalone: true,
  selector: 'jhi-social-media-profile-update',
  templateUrl: './social-media-profile-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class SocialMediaProfileUpdateComponent implements OnInit {
  isSaving = false;
  socialMediaProfile: ISocialMediaProfile | null = null;
  socialMediaPlatformValues = Object.keys(SocialMediaPlatform);

  societiesSharedCollection: ISociety[] = [];

  protected socialMediaProfileService = inject(SocialMediaProfileService);
  protected socialMediaProfileFormService = inject(SocialMediaProfileFormService);
  protected societyService = inject(SocietyService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: SocialMediaProfileFormGroup = this.socialMediaProfileFormService.createSocialMediaProfileFormGroup();

  compareSociety = (o1: ISociety | null, o2: ISociety | null): boolean => this.societyService.compareSociety(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ socialMediaProfile }) => {
      this.socialMediaProfile = socialMediaProfile;
      if (socialMediaProfile) {
        this.updateForm(socialMediaProfile);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const socialMediaProfile = this.socialMediaProfileFormService.getSocialMediaProfile(this.editForm);
    if (socialMediaProfile.id !== null) {
      this.subscribeToSaveResponse(this.socialMediaProfileService.update(socialMediaProfile));
    } else {
      this.subscribeToSaveResponse(this.socialMediaProfileService.create(socialMediaProfile));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ISocialMediaProfile>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(socialMediaProfile: ISocialMediaProfile): void {
    this.socialMediaProfile = socialMediaProfile;
    this.socialMediaProfileFormService.resetForm(this.editForm, socialMediaProfile);

    this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing<ISociety>(
      this.societiesSharedCollection,
      socialMediaProfile.society,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.societyService
      .query()
      .pipe(map((res: HttpResponse<ISociety[]>) => res.body ?? []))
      .pipe(
        map((societies: ISociety[]) =>
          this.societyService.addSocietyToCollectionIfMissing<ISociety>(societies, this.socialMediaProfile?.society),
        ),
      )
      .subscribe((societies: ISociety[]) => (this.societiesSharedCollection = societies));
  }
}
