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

import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';
import { EventService } from '../service/event.service';
import { IEvent } from '../event.model';
import { EventFormGroup, EventFormService } from './event-form.service';

@Component({
  standalone: true,
  selector: 'jhi-event-update',
  templateUrl: './event-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class EventUpdateComponent implements OnInit {
  // ── PUBLIC FIELDS ────────────────────────────────────────────────────────────
  editForm!: EventFormGroup;
  isSaving = false;
  event: IEvent | null = null;
  societiesSharedCollection: ISociety[] = [];

  // ── PROTECTED INJECTIONS ─────────────────────────────────────────────────────
  protected dataUtils = inject(DataUtils);
  protected eventManager = inject(EventManager);
  protected eventService = inject(EventService);
  protected eventFormService = inject(EventFormService);
  protected societyService = inject(SocietyService);
  protected elementRef = inject(ElementRef);
  protected activatedRoute = inject(ActivatedRoute);

  compareSociety = (o1: ISociety | null, o2: ISociety | null): boolean => this.societyService.compareSociety(o1, o2);

  // ── LIFECYCLE ─────────────────────────────────────────────────────────────────
  ngOnInit(): void {
    // initialize the reactive form
    this.editForm = this.eventFormService.createEventFormGroup();

    // load the route data (existing event) and relationships
    this.activatedRoute.data.subscribe(({ event }) => {
      this.event = event;
      if (event) {
        this.updateForm(event);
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

  clearInputImage(field: string, fieldContentType: string, idInput: string): void {
    this.editForm.patchValue({ [field]: null, [fieldContentType]: null });
    if (idInput && this.elementRef.nativeElement.querySelector(`#${idInput}`)) {
      this.elementRef.nativeElement.querySelector(`#${idInput}`).value = null;
    }
  }

  previousState(): void {
    window.history.back();
  }

  // ── SAVE HANDLER ──────────────────────────────────────────────────────────────
  save(): void {
    this.isSaving = true;
    const eventEntity = this.eventFormService.getEvent(this.editForm);
    const saveObs: Observable<HttpResponse<IEvent>> =
      eventEntity.id !== null ? this.eventService.update(eventEntity) : this.eventService.create(eventEntity);

    saveObs.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // for override
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  // ── FORM INITIALIZATION ───────────────────────────────────────────────────────
  protected updateForm(event: IEvent): void {
    this.event = event;
    this.eventFormService.resetForm(this.editForm, event);

    // ensure the initially-selected society is in the dropdown
    this.societiesSharedCollection = this.societyService.addSocietyToCollectionIfMissing(this.societiesSharedCollection, event.society);
  }

  // ── RELATIONSHIP LOADING ──────────────────────────────────────────────────────
  protected loadRelationshipsOptions(): void {
    this.societyService
      .query({ page: 0, size: 1000, sort: ['title,asc'] })
      .pipe(
        map((res: HttpResponse<unknown>) => {
          const body = res.body;
          if (Array.isArray(body)) {
            return body as ISociety[];
          }
          if (body && typeof body === 'object' && 'content' in body && Array.isArray((body as any).content)) {
            return (body as any).content as ISociety[];
          }
          return [] as ISociety[];
        }),
        map((list: ISociety[]) => this.societyService.addSocietyToCollectionIfMissing(list, this.event?.society)),
      )
      .subscribe((coll: ISociety[]) => (this.societiesSharedCollection = coll));
  }
}
