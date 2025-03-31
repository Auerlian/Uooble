import { Component, ElementRef, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AlertError } from 'app/shared/alert/alert-error.model';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { IAccessibility } from 'app/entities/accessibility/accessibility.model';
import { AccessibilityService } from 'app/entities/accessibility/service/accessibility.service';
import { IUserPreferences } from 'app/entities/user-preferences/user-preferences.model';
import { UserPreferencesService } from 'app/entities/user-preferences/service/user-preferences.service';
import { IUser } from 'app/entities/user/user.model';
import { UserService } from 'app/entities/user/service/user.service';
import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';
import { UserAuthorityType } from 'app/entities/enumerations/user-authority-type.model';
import { TeamProUserService } from '../service/team-pro-user.service';
import { ITeamProUser } from '../team-pro-user.model';
import { TeamProUserFormGroup, TeamProUserFormService } from './team-pro-user-form.service';

@Component({
  standalone: true,
  selector: 'jhi-team-pro-user-update',
  templateUrl: './team-pro-user-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class TeamProUserUpdateComponent implements OnInit {
  isSaving = false;
  teamProUser: ITeamProUser | null = null;
  userAuthorityTypeValues = Object.keys(UserAuthorityType);

  accessibilitiesCollection: IAccessibility[] = [];
  preferencesCollection: IUserPreferences[] = [];
  usersSharedCollection: IUser[] = [];
  societiesSharedCollection: ISociety[] = [];

  protected dataUtils = inject(DataUtils);
  protected eventManager = inject(EventManager);
  protected teamProUserService = inject(TeamProUserService);
  protected teamProUserFormService = inject(TeamProUserFormService);
  protected accessibilityService = inject(AccessibilityService);
  protected userPreferencesService = inject(UserPreferencesService);
  protected userService = inject(UserService);
  protected societyService = inject(SocietyService);
  protected elementRef = inject(ElementRef);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: TeamProUserFormGroup = this.teamProUserFormService.createTeamProUserFormGroup();

  compareAccessibility = (o1: IAccessibility | null, o2: IAccessibility | null): boolean =>
    this.accessibilityService.compareAccessibility(o1, o2);

  compareUserPreferences = (o1: IUserPreferences | null, o2: IUserPreferences | null): boolean =>
    this.userPreferencesService.compareUserPreferences(o1, o2);

  compareUser = (o1: IUser | null, o2: IUser | null): boolean => this.userService.compareUser(o1, o2);

  compareSociety = (o1: ISociety | null, o2: ISociety | null): boolean => this.societyService.compareSociety(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ teamProUser }) => {
      this.teamProUser = teamProUser;
      if (teamProUser) {
        this.updateForm(teamProUser);
      }

      this.loadRelationshipsOptions();
    });
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  setFileData(event: Event, field: string, isImage: boolean): void {
    this.dataUtils.loadFileToForm(event, this.editForm, field, isImage).subscribe({
      error: (err: FileLoadError) =>
        this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: err.message })),
    });
  }

  clearInputImage(field: string, fieldContentType: string, idInput: string): void {
    this.editForm.patchValue({
      [field]: null,
      [fieldContentType]: null,
    });
    if (idInput && this.elementRef.nativeElement.querySelector(`#${idInput}`)) {
      this.elementRef.nativeElement.querySelector(`#${idInput}`).value = null;
    }
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const teamProUser = this.teamProUserFormService.getTeamProUser(this.editForm);
    if (teamProUser.id !== null) {
      this.subscribeToSaveResponse(this.teamProUserService.update(teamProUser));
    } else {
      this.subscribeToSaveResponse(this.teamProUserService.create(teamProUser));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITeamProUser>>): void {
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

  protected updateForm(teamProUser: ITeamProUser): void {
    this.teamProUser = teamProUser;
    this.teamProUserFormService.resetForm(this.editForm, teamProUser);

    this.accessibilitiesCollection = this.accessibilityService.addAccessibilityToCollectionIfMissing<IAccessibility>(
      this.accessibilitiesCollection,
      teamProUser.accessibility,
    );
    this.preferencesCollection = this.userPreferencesService.addUserPreferencesToCollectionIfMissing<IUserPreferences>(
      this.preferencesCollection,
      teamProUser.preferences,
    );
    this.usersSharedCollection = this.userService.addUserToCollectionIfMissing<IUser>(this.usersSharedCollection, teamProUser.sysuser);
    this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing<ISociety>(
      this.societiesSharedCollection,
      ...(teamProUser.favoriteds ?? []),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.accessibilityService
      .query({ filter: 'user-is-null' })
      .pipe(map((res: HttpResponse<IAccessibility[]>) => res.body ?? []))
      .pipe(
        map((accessibilities: IAccessibility[]) =>
          this.accessibilityService.addAccessibilityToCollectionIfMissing<IAccessibility>(accessibilities, this.teamProUser?.accessibility),
        ),
      )
      .subscribe((accessibilities: IAccessibility[]) => (this.accessibilitiesCollection = accessibilities));

    this.userPreferencesService
      .query({ filter: 'user-is-null' })
      .pipe(map((res: HttpResponse<IUserPreferences[]>) => res.body ?? []))
      .pipe(
        map((userPreferences: IUserPreferences[]) =>
          this.userPreferencesService.addUserPreferencesToCollectionIfMissing<IUserPreferences>(
            userPreferences,
            this.teamProUser?.preferences,
          ),
        ),
      )
      .subscribe((userPreferences: IUserPreferences[]) => (this.preferencesCollection = userPreferences));

    this.userService
      .query()
      .pipe(map((res: HttpResponse<IUser[]>) => res.body ?? []))
      .pipe(map((users: IUser[]) => this.userService.addUserToCollectionIfMissing<IUser>(users, this.teamProUser?.sysuser)))
      .subscribe((users: IUser[]) => (this.usersSharedCollection = users));

    this.societyService
      .query()
      .pipe(map((res: HttpResponse<ISociety[]>) => res.body ?? []))
      .pipe(
        map((societies: ISociety[]) =>
          this.societyService.addSocietyToCollectionIfMissing<ISociety>(societies, ...(this.teamProUser?.favoriteds ?? [])),
        ),
      )
      .subscribe((societies: ISociety[]) => (this.societiesSharedCollection = societies));
  }
}
