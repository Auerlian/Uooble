// src/main/webapp/app/entities/event/update/event-update.component.ts
/* eslint-disable */
import { Component, ElementRef, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs/operators';
import { Observable } from 'rxjs';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AlertError } from 'app/shared/alert/alert-error.model';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';

import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';
import { IEvent } from '../event.model';
import { EventService } from '../service/event.service';
import { EventFormGroup, EventFormService } from './event-form.service';

@Component({
  standalone: true,
  selector: 'jhi-event-update',
  templateUrl: './event-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class EventUpdateComponent implements OnInit {
  @Input() societyId?: number;
  @Output() saveSuccess = new EventEmitter<IEvent>();

  editForm!: EventFormGroup;
  isSaving = false;
  event: IEvent | null = null;
  societiesSharedCollection: ISociety[] = [];

  protected dataUtils = this.injector.get(DataUtils);
  protected eventManager = this.injector.get(EventManager);
  protected eventService = this.injector.get(EventService);
  protected eventFormService = this.injector.get(EventFormService);
  protected societyService = this.injector.get(SocietyService);
  protected elementRef = this.injector.get(ElementRef);
  protected activatedRoute = this.injector.get(ActivatedRoute);

  compareSociety = (o1: ISociety | null, o2: ISociety | null): boolean => this.societyService.compareSociety(o1, o2);

  constructor(@Inject(DataUtils) private injector: any) {}

  ngOnInit(): void {
    // 1) create the form
    this.editForm = this.eventFormService.createEventFormGroup();

    // 2) if parent passed us a societyId, prefill it
    if (this.societyId != null) {
      this.editForm.patchValue({ society: { id: this.societyId } });
    }

    // 3) load route data (for edit case) and relationships
    this.activatedRoute.data.subscribe(({ event: event }: { event: any }) => {
      this.event = event;
      if (event) {
        this.editForm = this.eventFormService.resetForm(this.editForm, event);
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
    const evt = this.eventFormService.getEvent(this.editForm);
    const saveObs: Observable<HttpResponse<IEvent>> = evt.id !== null ? this.eventService.update(evt) : this.eventService.create(evt);

    saveObs.pipe(finalize(() => (this.isSaving = false))).subscribe({
      next: res => {
        this.saveSuccess.emit(res.body!);
        this.previousState();
      },
      error: () => this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Save failed.' })),
    });
  }

  protected loadRelationshipsOptions(): void {
    this.societyService
      .query({ page: 0, size: 1000, sort: ['title,asc'] })
      .pipe
      /* map to array of ISociety, then ensure current value is included */
      ()
      .subscribe((list: ISociety[]) => (this.societiesSharedCollection = list));
  }
}
