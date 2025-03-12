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
import { SocietyFeedbackService } from '../service/society-feedback.service';
import { ISocietyFeedback } from '../society-feedback.model';
import { SocietyFeedbackFormGroup, SocietyFeedbackFormService } from './society-feedback-form.service';

@Component({
  standalone: true,
  selector: 'jhi-society-feedback-update',
  templateUrl: './society-feedback-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class SocietyFeedbackUpdateComponent implements OnInit {
  isSaving = false;
  societyFeedback: ISocietyFeedback | null = null;

  societiesSharedCollection: ISociety[] = [];

  protected dataUtils = inject(DataUtils);
  protected eventManager = inject(EventManager);
  protected societyFeedbackService = inject(SocietyFeedbackService);
  protected societyFeedbackFormService = inject(SocietyFeedbackFormService);
  protected societyService = inject(SocietyService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: SocietyFeedbackFormGroup = this.societyFeedbackFormService.createSocietyFeedbackFormGroup();

  compareSociety = (o1: ISociety | null, o2: ISociety | null): boolean => this.societyService.compareSociety(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ societyFeedback }) => {
      this.societyFeedback = societyFeedback;
      if (societyFeedback) {
        this.updateForm(societyFeedback);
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
    const societyFeedback = this.societyFeedbackFormService.getSocietyFeedback(this.editForm);
    if (societyFeedback.id !== null) {
      this.subscribeToSaveResponse(this.societyFeedbackService.update(societyFeedback));
    } else {
      this.subscribeToSaveResponse(this.societyFeedbackService.create(societyFeedback));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ISocietyFeedback>>): void {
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

  protected updateForm(societyFeedback: ISocietyFeedback): void {
    this.societyFeedback = societyFeedback;
    this.societyFeedbackFormService.resetForm(this.editForm, societyFeedback);

    this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing<ISociety>(
      this.societiesSharedCollection,
      societyFeedback.society,
    );
  }

  protected loadRelationshipsOptions(): void {
    this.societyService
      .query()
      .pipe(map((res: HttpResponse<ISociety[]>) => res.body ?? []))
      .pipe(
        map((societies: ISociety[]) =>
          this.societyService.addSocietyToCollectionIfMissing<ISociety>(societies, this.societyFeedback?.society),
        ),
      )
      .subscribe((societies: ISociety[]) => (this.societiesSharedCollection = societies));
  }
}
