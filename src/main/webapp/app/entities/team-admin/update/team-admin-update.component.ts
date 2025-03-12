import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { UserRole } from 'app/entities/enumerations/user-role.model';
import { ITeamAdmin } from '../team-admin.model';
import { TeamAdminService } from '../service/team-admin.service';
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

  protected teamAdminService = inject(TeamAdminService);
  protected teamAdminFormService = inject(TeamAdminFormService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: TeamAdminFormGroup = this.teamAdminFormService.createTeamAdminFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ teamAdmin }) => {
      this.teamAdmin = teamAdmin;
      if (teamAdmin) {
        this.updateForm(teamAdmin);
      }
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
  }
}
