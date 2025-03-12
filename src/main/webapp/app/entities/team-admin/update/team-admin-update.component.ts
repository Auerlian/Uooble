import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';
import { UserRole } from 'app/entities/enumerations/user-role.model';
import { TeamAdminService } from '../service/team-admin.service';
import { ITeamAdmin } from '../team-admin.model';
import { TeamAdminFormGroup, TeamAdminFormService } from './team-admin-form.service';

@Component({
  standalone: true,
  selector: 'jhi-team-admin-update',
  templateUrl: './team-admin-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class TeamAdminUpdateComponent implements OnInit {
  isSaving = false;
  teamAdmin: ITeamAdmin | null = null;
  userRoleValues = Object.keys(UserRole);

  teamProUsersCollection: ITeamProUser[] = [];

  protected teamAdminService = inject(TeamAdminService);
  protected teamAdminFormService = inject(TeamAdminFormService);
  protected teamProUserService = inject(TeamProUserService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: TeamAdminFormGroup = this.teamAdminFormService.createTeamAdminFormGroup();

  compareTeamProUser = (o1: ITeamProUser | null, o2: ITeamProUser | null): boolean => this.teamProUserService.compareTeamProUser(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ teamAdmin }) => {
      this.teamAdmin = teamAdmin;
      if (teamAdmin) {
        this.updateForm(teamAdmin);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const teamAdmin = this.teamAdminFormService.getTeamAdmin(this.editForm);
    if (teamAdmin.id !== null) {
      this.subscribeToSaveResponse(this.teamAdminService.update(teamAdmin));
    } else {
      this.subscribeToSaveResponse(this.teamAdminService.create(teamAdmin));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITeamAdmin>>): void {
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

  protected updateForm(teamAdmin: ITeamAdmin): void {
    this.teamAdmin = teamAdmin;
    this.teamAdminFormService.resetForm(this.editForm, teamAdmin);

    this.teamProUsersCollection = this.teamProUserService.addTeamProUserToCollectionIfMissing<ITeamProUser>(
      this.teamProUsersCollection,
      teamAdmin.teamProUser,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.teamProUserService
      .query({ filter: 'teamadmin-is-null' })
      .pipe(map((res: HttpResponse<ITeamProUser[]>) => res.body ?? []))
      .pipe(
        map((teamProUsers: ITeamProUser[]) =>
          this.teamProUserService.addTeamProUserToCollectionIfMissing<ITeamProUser>(teamProUsers, this.teamAdmin?.teamProUser),
        ),
      )
      .subscribe((teamProUsers: ITeamProUser[]) => (this.teamProUsersCollection = teamProUsers));
  }
}
