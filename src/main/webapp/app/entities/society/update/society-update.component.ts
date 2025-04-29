import { Component, OnInit, OnDestroy, inject, ChangeDetectionStrategy } from '@angular/core';
import { ElementRef } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable, Subject } from 'rxjs';
import { finalize, map, takeUntil } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AlertError } from 'app/shared/alert/alert-error.model';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';
import { ITag } from 'app/entities/tag/tag.model';
import { TagService } from 'app/entities/tag/service/tag.service';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { SocietyCategory } from 'app/entities/enumerations/society-category.model';
import { ISociety } from '../society.model';
import { SocietyService } from '../service/society.service';
import { SocietyFormService, SocietyFormGroup } from './society-form.service';

@Component({
  standalone: true,
  selector: 'jhi-society-update',
  templateUrl: './society-update.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class SocietyUpdateComponent implements OnInit, OnDestroy {
  isSaving = false;
  society: ISociety | null = null;
  societyCategoryValues = Object.keys(SocietyCategory);
  tagsSharedCollection: ITag[] = [];

  // Admin Management Properties
  societyAdmins: ITeamProUser[] = [];
  adminSearchQuery = '';
  adminSearchResults: ITeamProUser[] = [];
  isLoadingAdmins = false;
  isSearchingAdmins = false;
  adminSearchAttempted = false;
  public societyFormService = inject(SocietyFormService);
  editForm: SocietyFormGroup = this.societyFormService.createSocietyFormGroup();

  // DI via inject()
  private destroy$ = new Subject<void>();
  private dataUtils = inject(DataUtils);
  private eventManager = inject(EventManager);
  private societyService = inject(SocietyService);
  private tagService = inject(TagService);
  private elementRef = inject(ElementRef);
  private activatedRoute = inject(ActivatedRoute);

  compareTag = (o1: ITag | null, o2: ITag | null): boolean => this.tagService.compareTag(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.pipe(takeUntil(this.destroy$)).subscribe(({ society }) => {
      this.society = society;
      if (society) {
        this.updateForm(society);
        this.loadSocietyAdmins(society.id);
      }
      this.loadRelationshipsOptions();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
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
    const input = this.elementRef.nativeElement.querySelector(`#${idInput}`) as HTMLInputElement;
    input.value = '';
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const soc = this.societyFormService.getSociety(this.editForm);
    const saveObs: Observable<HttpResponse<ISociety>> = soc.id !== null ? this.societyService.update(soc) : this.societyService.create(soc);
    this.subscribeToSaveResponse(saveObs);
  }

  // Admin Management Methods
  searchAdmins(): void {
    const query = this.adminSearchQuery.trim();
    if (query.length < 2) {
      this.adminSearchResults = [];
      this.adminSearchAttempted = false;
      return;
    }
    this.isSearchingAdmins = true;
    this.adminSearchAttempted = true;
    this.adminSearchResults = [];

    this.societyService
      .searchUsers(query)
      .pipe(finalize(() => (this.isSearchingAdmins = false)))
      .subscribe({
        next: (res: HttpResponse<ITeamProUser[]>) => {
          const currentIds = this.societyAdmins.map(a => a.id);
          this.adminSearchResults = (res.body ?? []).filter(u => !currentIds.includes(u.id));
        },
        error: () =>
          this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Failed to search users.' })),
      });
  }

  addAdmin(user: ITeamProUser): void {
    if (this.society?.id) {
      this.societyService.addSocietyAdmin(this.society.id, user.id).subscribe({
        next: () => {
          this.societyAdmins = [...this.societyAdmins, user];
          this.adminSearchResults = this.adminSearchResults.filter(u => u.id !== user.id);
        },
        error: () =>
          this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Failed to add admin.' })),
      });
    }
  }

  removeAdmin(user: ITeamProUser): void {
    if (this.society?.id) {
      this.societyService.removeSocietyAdmin(this.society.id, user.id).subscribe({
        next: () => {
          this.societyAdmins = this.societyAdmins.filter(a => a.id !== user.id);
        },
        error: () =>
          this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Failed to remove admin.' })),
      });
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ISociety>>): void {
    result.pipe(finalize(() => (this.isSaving = false))).subscribe({
      next: () => this.previousState(),
      error() {
        /* Api for inheritance */
      },
    });
  }

  protected updateForm(soc: ISociety): void {
    this.society = soc;
    this.societyFormService.resetForm(this.editForm, soc);
    this.tagsSharedCollection = this.tagService.addTagToCollectionIfMissing(this.tagsSharedCollection, ...(soc.tags ?? []));
  }

  protected loadRelationshipsOptions(): void {
    this.tagService
      .query()
      .pipe(map(res => res.body ?? []))
      .pipe(map(tags => this.tagService.addTagToCollectionIfMissing(tags, ...(this.society?.tags ?? []))))
      .pipe(takeUntil(this.destroy$))
      .subscribe(tags => (this.tagsSharedCollection = tags));
  }

  protected loadSocietyAdmins(societyId: number): void {
    this.isLoadingAdmins = true;
    this.societyService
      .getSocietyAdmins(societyId)
      .pipe(finalize(() => (this.isLoadingAdmins = false)))
      .subscribe({
        next: (res: HttpResponse<ITeamProUser[]>) => {
          this.societyAdmins = res.body ?? [];
        },
        error: () =>
          this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Failed to load admins.' })),
      });
  }
}
