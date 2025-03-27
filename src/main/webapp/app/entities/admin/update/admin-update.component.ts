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
import { AdminService } from '../service/admin.service';
import { IAdmin } from '../admin.model';
import { AdminFormGroup, AdminFormService } from './admin-form.service';

@Component({
  standalone: true,
  selector: 'jhi-admin-update',
  templateUrl: './admin-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class AdminUpdateComponent implements OnInit {
  isSaving = false;
  admin: IAdmin | null = null;
  userRoleValues = Object.keys(UserRole);

  teamProUsersCollection: ITeamProUser[] = [];

  protected adminService = inject(AdminService);
  protected adminFormService = inject(AdminFormService);
  protected teamProUserService = inject(TeamProUserService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: AdminFormGroup = this.adminFormService.createAdminFormGroup();

  compareTeamProUser = (o1: ITeamProUser | null, o2: ITeamProUser | null): boolean => this.teamProUserService.compareTeamProUser(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ admin }) => {
      this.admin = admin;
      if (admin) {
        this.updateForm(admin);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const admin = this.adminFormService.getAdmin(this.editForm);
    if (admin.id !== null) {
      this.subscribeToSaveResponse(this.adminService.update(admin));
    } else {
      this.subscribeToSaveResponse(this.adminService.create(admin));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IAdmin>>): void {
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

  protected updateForm(admin: IAdmin): void {
    this.admin = admin;
    this.adminFormService.resetForm(this.editForm, admin);

    this.teamProUsersCollection = this.teamProUserService.addTeamProUserToCollectionIfMissing<ITeamProUser>(
      this.teamProUsersCollection,
      admin.teamProUser,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.teamProUserService
      .query({ filter: 'admin-is-null' })
      .pipe(map((res: HttpResponse<ITeamProUser[]>) => res.body ?? []))
      .pipe(
        map((teamProUsers: ITeamProUser[]) =>
          this.teamProUserService.addTeamProUserToCollectionIfMissing<ITeamProUser>(teamProUsers, this.admin?.teamProUser),
        ),
      )
      .subscribe((teamProUsers: ITeamProUser[]) => (this.teamProUsersCollection = teamProUsers));
  }
}
