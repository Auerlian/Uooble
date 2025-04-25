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

import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';

import { ISocietyFeedback } from '../society-feedback.model';
import { SocietyFeedbackService } from '../service/society-feedback.service';
import { SocietyFeedbackFormGroup, SocietyFeedbackFormService } from './society-feedback-form.service';

@Component({
  standalone: true,
  selector: 'jhi-society-feedback-update',
  templateUrl: './society-feedback-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class SocietyFeedbackUpdateComponent implements OnInit {
  // ── PUBLIC FIELDS ────────────────────────────────────────────────────────────
  editForm!: SocietyFeedbackFormGroup;
  isSaving = false;
  societyFeedback: ISocietyFeedback | null = null;
  societiesSharedCollection: ISociety[] = [];
  protected dataUtils = inject(DataUtils);
  protected eventManager = inject(EventManager);
  protected societyFeedbackService = inject(SocietyFeedbackService);
  protected societyFeedbackFormService = inject(SocietyFeedbackFormService);
  protected societyService = inject(SocietyService);
  protected activatedRoute = inject(ActivatedRoute);
  compareSociety = (o1: ISociety | null, o2: ISociety | null): boolean => this.societyService.compareSociety(o1, o2);

  // ── LIFECYCLE ────────────────────────────────────────────────────────────────
  ngOnInit(): void {
    // initialize form
    this.editForm = this.societyFeedbackFormService.createSocietyFeedbackFormGroup();

    // load existing entity and relationships
    this.activatedRoute.data.subscribe(({ societyFeedback }) => {
      this.societyFeedback = societyFeedback;
      if (societyFeedback) {
        this.updateForm(societyFeedback);
      }
      this.loadRelationshipsOptions();
    });
  }

  // ── FILE UTILITIES ────────────────────────────────────────────────────────────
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

  // ── SAVE HANDLER ──────────────────────────────────────────────────────────────
  save(): void {
    this.isSaving = true;
    const payload = this.societyFeedbackFormService.getSocietyFeedback(this.editForm);
    const obs: Observable<HttpResponse<ISocietyFeedback>> =
      payload.id !== null ? this.societyFeedbackService.update(payload) : this.societyFeedbackService.create(payload);

    obs.pipe(finalize(() => (this.isSaving = false))).subscribe({
      next: () => this.previousState(),
      error() {
        // for override
      },
    });
  }

  // ── FORM INITIALIZATION ───────────────────────────────────────────────────────
  protected updateForm(societyFeedback: ISocietyFeedback): void {
    this.societyFeedback = societyFeedback;
    this.societyFeedbackFormService.resetForm(this.editForm, societyFeedback);

    this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing(
      this.societiesSharedCollection,
      societyFeedback.society,
    );
  }

  // ── RELATIONSHIP LOADING ──────────────────────────────────────────────────────
  protected loadRelationshipsOptions(): void {
    this.societyService
      .query({ page: 0, size: 1000, sort: ['title,asc'] })
      .pipe(
        map((res: HttpResponse<unknown>) => {
          const b = res.body;
          if (Array.isArray(b)) {
            return b as ISociety[];
          }
          if (b && typeof b === 'object' && 'content' in b && Array.isArray((b as any).content)) {
            return (b as any).content as ISociety[];
          }
          return [] as ISociety[];
        }),
        map((list: ISociety[]) => this.societyService.addSocietyToCollectionIfMissing(list, this.societyFeedback?.society)),
      )
      .subscribe(coll => (this.societiesSharedCollection = coll));
  }
}
