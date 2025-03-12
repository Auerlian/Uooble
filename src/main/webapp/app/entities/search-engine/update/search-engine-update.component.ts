import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AlertError } from 'app/shared/alert/alert-error.model';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';
import { SearchEngineService } from '../service/search-engine.service';
import { ISearchEngine } from '../search-engine.model';
import { SearchEngineFormGroup, SearchEngineFormService } from './search-engine-form.service';

@Component({
  standalone: true,
  selector: 'jhi-search-engine-update',
  templateUrl: './search-engine-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class SearchEngineUpdateComponent implements OnInit {
  isSaving = false;
  searchEngine: ISearchEngine | null = null;

  teamProUsersSharedCollection: ITeamProUser[] = [];

  protected dataUtils = inject(DataUtils);
  protected eventManager = inject(EventManager);
  protected searchEngineService = inject(SearchEngineService);
  protected searchEngineFormService = inject(SearchEngineFormService);
  protected teamProUserService = inject(TeamProUserService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: SearchEngineFormGroup = this.searchEngineFormService.createSearchEngineFormGroup();

  compareTeamProUser = (o1: ITeamProUser | null, o2: ITeamProUser | null): boolean => this.teamProUserService.compareTeamProUser(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ searchEngine }) => {
      this.searchEngine = searchEngine;
      if (searchEngine) {
        this.updateForm(searchEngine);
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

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const searchEngine = this.searchEngineFormService.getSearchEngine(this.editForm);
    if (searchEngine.id !== null) {
      this.subscribeToSaveResponse(this.searchEngineService.update(searchEngine));
    } else {
      this.subscribeToSaveResponse(this.searchEngineService.create(searchEngine));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ISearchEngine>>): void {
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

  protected updateForm(searchEngine: ISearchEngine): void {
    this.searchEngine = searchEngine;
    this.searchEngineFormService.resetForm(this.editForm, searchEngine);

    this.teamProUsersSharedCollection = this.teamProUserService.addTeamProUserToCollectionIfMissing<ITeamProUser>(
      this.teamProUsersSharedCollection,
      searchEngine.user,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.teamProUserService
      .query()
      .pipe(map((res: HttpResponse<ITeamProUser[]>) => res.body ?? []))
      .pipe(
        map((teamProUsers: ITeamProUser[]) =>
          this.teamProUserService.addTeamProUserToCollectionIfMissing<ITeamProUser>(teamProUsers, this.searchEngine?.user),
        ),
      )
      .subscribe((teamProUsers: ITeamProUser[]) => (this.teamProUsersSharedCollection = teamProUsers));
  }
}
