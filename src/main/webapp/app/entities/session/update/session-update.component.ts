import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IPage } from 'app/entities/page/page.model';
import { PageService } from 'app/entities/page/service/page.service';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';
import { DeviceType } from 'app/entities/enumerations/device-type.model';
import { SessionService } from '../service/session.service';
import { ISession } from '../session.model';
import { SessionFormGroup, SessionFormService } from './session-form.service';

@Component({
  standalone: true,
  selector: 'jhi-session-update',
  templateUrl: './session-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class SessionUpdateComponent implements OnInit {
  isSaving = false;
  session: ISession | null = null;
  deviceTypeValues = Object.keys(DeviceType);

  pagesSharedCollection: IPage[] = [];
  teamProUsersSharedCollection: ITeamProUser[] = [];

  protected sessionService = inject(SessionService);
  protected sessionFormService = inject(SessionFormService);
  protected pageService = inject(PageService);
  protected teamProUserService = inject(TeamProUserService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: SessionFormGroup = this.sessionFormService.createSessionFormGroup();

  comparePage = (o1: IPage | null, o2: IPage | null): boolean => this.pageService.comparePage(o1, o2);

  compareTeamProUser = (o1: ITeamProUser | null, o2: ITeamProUser | null): boolean => this.teamProUserService.compareTeamProUser(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ session }) => {
      this.session = session;
      if (session) {
        this.updateForm(session);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const session = this.sessionFormService.getSession(this.editForm);
    if (session.id !== null) {
      this.subscribeToSaveResponse(this.sessionService.update(session));
    } else {
      this.subscribeToSaveResponse(this.sessionService.create(session));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ISession>>): void {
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

  protected updateForm(session: ISession): void {
    this.session = session;
    this.sessionFormService.resetForm(this.editForm, session);

    this.pagesSharedCollection = this.pageService.addPageToCollectionIfMissing<IPage>(this.pagesSharedCollection, session.page);
    this.teamProUsersSharedCollection = this.teamProUserService.addTeamProUserToCollectionIfMissing<ITeamProUser>(
      this.teamProUsersSharedCollection,
      session.user,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.pageService
      .query()
      .pipe(map((res: HttpResponse<IPage[]>) => res.body ?? []))
      .pipe(map((pages: IPage[]) => this.pageService.addPageToCollectionIfMissing<IPage>(pages, this.session?.page)))
      .subscribe((pages: IPage[]) => (this.pagesSharedCollection = pages));

    this.teamProUserService
      .query()
      .pipe(map((res: HttpResponse<ITeamProUser[]>) => res.body ?? []))
      .pipe(
        map((teamProUsers: ITeamProUser[]) =>
          this.teamProUserService.addTeamProUserToCollectionIfMissing<ITeamProUser>(teamProUsers, this.session?.user),
        ),
      )
      .subscribe((teamProUsers: ITeamProUser[]) => (this.teamProUsersSharedCollection = teamProUsers));
  }
}
