import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';
import { UserSocietyAuthorityType } from 'app/entities/enumerations/user-society-authority-type.model';
import { SocietyMembershipService } from '../service/society-membership.service';
import { ISocietyMembership } from '../society-membership.model';
import { SocietyMembershipFormGroup, SocietyMembershipFormService } from './society-membership-form.service';

@Component({
  standalone: true,
  selector: 'jhi-society-membership-update',
  templateUrl: './society-membership-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class SocietyMembershipUpdateComponent implements OnInit {
  isSaving = false;
  societyMembership: ISocietyMembership | null = null;
  userSocietyAuthorityTypeValues = Object.keys(UserSocietyAuthorityType);

  societiesSharedCollection: ISociety[] = [];
  teamProUsersSharedCollection: ITeamProUser[] = [];

  protected societyMembershipService = inject(SocietyMembershipService);
  protected societyMembershipFormService = inject(SocietyMembershipFormService);
  protected societyService = inject(SocietyService);
  protected teamProUserService = inject(TeamProUserService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: SocietyMembershipFormGroup = this.societyMembershipFormService.createSocietyMembershipFormGroup();

  compareSociety = (o1: ISociety | null, o2: ISociety | null): boolean => this.societyService.compareSociety(o1, o2);

  compareTeamProUser = (o1: ITeamProUser | null, o2: ITeamProUser | null): boolean => this.teamProUserService.compareTeamProUser(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ societyMembership }) => {
      this.societyMembership = societyMembership;
      if (societyMembership) {
        this.updateForm(societyMembership);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const societyMembership = this.societyMembershipFormService.getSocietyMembership(this.editForm);
    if (societyMembership.id !== null) {
      this.subscribeToSaveResponse(this.societyMembershipService.update(societyMembership));
    } else {
      this.subscribeToSaveResponse(this.societyMembershipService.create(societyMembership));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ISocietyMembership>>): void {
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

  protected updateForm(societyMembership: ISocietyMembership): void {
    this.societyMembership = societyMembership;
    this.societyMembershipFormService.resetForm(this.editForm, societyMembership);

    this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing<ISociety>(
      this.societiesSharedCollection,
      societyMembership.society,
    );
    this.teamProUsersSharedCollection = this.teamProUserService.addTeamProUserToCollectionIfMissing<ITeamProUser>(
      this.teamProUsersSharedCollection,
      societyMembership.user,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.societyService
      .query()
      .pipe(map((res: HttpResponse<ISociety[]>) => res.body ?? []))
      .pipe(
        map((societies: ISociety[]) =>
          this.societyService.addSocietyToCollectionIfMissing<ISociety>(societies, this.societyMembership?.society),
        ),
      )
      .subscribe((societies: ISociety[]) => (this.societiesSharedCollection = societies));

    this.teamProUserService
      .query()
      .pipe(map((res: HttpResponse<ITeamProUser[]>) => res.body ?? []))
      .pipe(
        map((teamProUsers: ITeamProUser[]) =>
          this.teamProUserService.addTeamProUserToCollectionIfMissing<ITeamProUser>(teamProUsers, this.societyMembership?.user),
        ),
      )
      .subscribe((teamProUsers: ITeamProUser[]) => (this.teamProUsersSharedCollection = teamProUsers));
  }
}
