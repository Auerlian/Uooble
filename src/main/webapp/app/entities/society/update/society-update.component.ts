// src/main/webapp/app/entities/society/update/society-update.component.ts
/* eslint-disable */
import { Component, ElementRef, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { finalize, map } from 'rxjs/operators';
import { Observable } from 'rxjs';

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
import { SocietyFormGroup, SocietyFormService } from './society-form.service';

@Component({
  standalone: true,
  selector: 'jhi-society-update',
  templateUrl: './society-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class SocietyUpdateComponent implements OnInit {
  @Output() saveSuccess = new EventEmitter<ISociety>();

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

  protected dataUtils = this.injector.get(DataUtils);
  protected eventManager = this.injector.get(EventManager);
  protected societyService = this.injector.get(SocietyService);
  protected societyFormService = this.injector.get(SocietyFormService);
  protected tagService = this.injector.get(TagService);
  protected elementRef = this.injector.get(ElementRef);
  protected activatedRoute = this.injector.get(ActivatedRoute);

  editForm: SocietyFormGroup = this.societyFormService.createSocietyFormGroup();

  compareTag = (o1: ITag | null, o2: ITag | null): boolean => this.tagService.compareTag(o1, o2);

  constructor(@Inject(DataUtils) private injector: any) {}

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ society: society }: { society: any }) => {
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
    this.editForm.patchValue({ [field]: null, [fieldContentType]: null });
    const input = this.elementRef.nativeElement.querySelector(`#${idInput}`);
    if (input) {
      input.value = null;
    }
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const soc = this.societyFormService.getSociety(this.editForm);
    const saveObs: Observable<HttpResponse<ISociety>> = soc.id !== null ? this.societyService.update(soc) : this.societyService.create(soc);

    saveObs.pipe(finalize(() => (this.isSaving = false))).subscribe({
      next: res => {
        this.saveSuccess.emit(res.body!);
        this.previousState();
      },
      error: () => this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Save failed.' })),
    });
  }

  searchAdmins(): void {
    /* unchanged */
  }
  addAdmin(user: ITeamProUser): void {
    /* unchanged */
  }
  removeAdmin(user: ITeamProUser): void {
    /* unchanged */
  }

  protected updateForm(society: ISociety): void {
    this.society = society;
    this.societyFormService.resetForm(this.editForm, society);
    this.tagsSharedCollection = this.tagService.addTagToCollectionIfMissing(this.tagsSharedCollection, ...(society.tags ?? []));
  }

  protected loadRelationshipsOptions(): void {
    /* unchanged */
  }

  protected loadSocietyAdmins(societyId: number): void {
    /* unchanged */
  }
}
