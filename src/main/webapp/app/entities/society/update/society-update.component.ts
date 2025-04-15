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
import { ITag } from 'app/entities/tag/tag.model';
import { TagService } from 'app/entities/tag/service/tag.service';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { SocietyCategory } from 'app/entities/enumerations/society-category.model';
import { SocietyService } from '../service/society.service';
import { ISociety } from '../society.model';
import { SocietyFormGroup, SocietyFormService } from './society-form.service';

@Component({
  standalone: true,
  selector: 'jhi-society-update',
  templateUrl: './society-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class SocietyUpdateComponent implements OnInit {
  isSaving = false;
  society: ISociety | null = null;
  societyCategoryValues = Object.keys(SocietyCategory);

  tagsSharedCollection: ITag[] = [];

  // --- Admin Management Properties ---
  societyAdmins: ITeamProUser[] = [];
  adminSearchQuery = '';
  adminSearchResults: ITeamProUser[] = [];
  isLoadingAdmins = false;
  isSearchingAdmins = false;
  adminSearchAttempted = false;
  // -----------------------------------

  protected dataUtils = inject(DataUtils);
  protected eventManager = inject(EventManager);
  protected societyService = inject(SocietyService);
  protected societyFormService = inject(SocietyFormService);
  protected tagService = inject(TagService);
  protected elementRef = inject(ElementRef);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: SocietyFormGroup = this.societyFormService.createSocietyFormGroup();

  compareTag = (o1: ITag | null, o2: ITag | null): boolean => this.tagService.compareTag(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ society }) => {
      this.society = society;
      if (society) {
        this.updateForm(society);
        this.loadSocietyAdmins(society.id);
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
    const society = this.societyFormService.getSociety(this.editForm);
    if (society.id !== null) {
      this.subscribeToSaveResponse(this.societyService.update(society));
    } else {
      this.subscribeToSaveResponse(this.societyService.create(society));
    }
  }

  // --- Admin Management Methods (Public first as per member-ordering) ---

  searchAdmins(): void {
    if (!this.adminSearchQuery || this.adminSearchQuery.trim().length < 2) {
      this.adminSearchResults = [];
      this.adminSearchAttempted = false;
      return;
    }
    this.isSearchingAdmins = true;
    this.adminSearchAttempted = true;
    this.adminSearchResults = [];
    this.societyService
      .searchUsers(this.adminSearchQuery.trim())
      .pipe(finalize(() => (this.isSearchingAdmins = false)))
      .subscribe({
        next: (res: HttpResponse<ITeamProUser[]>) => {
          // Filter out users who are already admins
          const currentAdminIds = this.societyAdmins.map(admin => admin.id);
          this.adminSearchResults = (res.body ?? []).filter(user => !currentAdminIds.includes(user.id));
        },
        error: () => {
          this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Failed to search users.' }));
        },
      });
  }

  addAdmin(user: ITeamProUser): void {
    if (this.society?.id && user.id) {
      // Inside this block, this.society and user (and their ids) are guaranteed non-null
      this.societyService.addSocietyAdmin(this.society.id, user.id).subscribe({
        next: () => {
          // Add user to the admin list and remove from search results
          this.societyAdmins.push(user);
          this.adminSearchResults = this.adminSearchResults.filter(u => u.id !== user.id);
        },
        error: () => {
          this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Failed to add admin.' }));
        },
      });
    }
  }

  removeAdmin(user: ITeamProUser): void {
    if (this.society?.id && user.id) {
      // Inside this block, this.society and user (and their ids) are guaranteed non-null
      this.societyService.removeSocietyAdmin(this.society.id, user.id).subscribe({
        next: () => {
          // Remove user from the admin list
          this.societyAdmins = this.societyAdmins.filter(admin => admin.id !== user.id);
        },
        error: () => {
          this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Failed to remove admin.' }));
        },
      });
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ISociety>>): void {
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

  protected updateForm(society: ISociety): void {
    this.society = society;
    this.societyFormService.resetForm(this.editForm, society);

    this.tagsSharedCollection = this.tagService.addTagToCollectionIfMissing<ITag>(this.tagsSharedCollection, ...(society.tags ?? []));
  }

  protected loadRelationshipsOptions(): void {
    this.tagService
      .query()
      .pipe(map((res: HttpResponse<ITag[]>) => res.body ?? []))
      .pipe(map((tags: ITag[]) => this.tagService.addTagToCollectionIfMissing<ITag>(tags, ...(this.society?.tags ?? []))))
      .subscribe((tags: ITag[]) => (this.tagsSharedCollection = tags));
  }

  // --- Protected Methods ---

  protected loadSocietyAdmins(societyId: number): void {
    this.isLoadingAdmins = true;
    this.societyService
      .getSocietyAdmins(societyId)
      .pipe(finalize(() => (this.isLoadingAdmins = false)))
      .subscribe({
        next: (res: HttpResponse<ITeamProUser[]>) => {
          this.societyAdmins = res.body ?? [];
        },
        error: () => {
          // Handle error (e.g., show a message)
          this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Failed to load admins.' }));
        },
      });
  }
  // ----------------------------------
}
