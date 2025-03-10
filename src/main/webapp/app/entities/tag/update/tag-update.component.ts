import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize, map } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IUserPreferences } from 'app/entities/user-preferences/user-preferences.model';
import { UserPreferencesService } from 'app/entities/user-preferences/service/user-preferences.service';
import { IEvent } from 'app/entities/event/event.model';
import { EventService } from 'app/entities/event/service/event.service';
import { TagService } from '../service/tag.service';
import { ITag } from '../tag.model';
import { TagFormGroup, TagFormService } from './tag-form.service';

@Component({
  standalone: true,
  selector: 'jhi-tag-update',
  templateUrl: './tag-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class TagUpdateComponent implements OnInit {
  isSaving = false;
  tag: ITag | null = null;

  userPreferencesSharedCollection: IUserPreferences[] = [];
  eventsSharedCollection: IEvent[] = [];

  protected tagService = inject(TagService);
  protected tagFormService = inject(TagFormService);
  protected userPreferencesService = inject(UserPreferencesService);
  protected eventService = inject(EventService);
  protected activatedRoute = inject(ActivatedRoute);

  // eslint-disable-next-line @typescript-eslint/member-ordering
  editForm: TagFormGroup = this.tagFormService.createTagFormGroup();

  compareUserPreferences = (o1: IUserPreferences | null, o2: IUserPreferences | null): boolean =>
    this.userPreferencesService.compareUserPreferences(o1, o2);

  compareEvent = (o1: IEvent | null, o2: IEvent | null): boolean => this.eventService.compareEvent(o1, o2);

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ tag }) => {
      this.tag = tag;
      if (tag) {
        this.updateForm(tag);
      }

      this.loadRelationshipsOptions();
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const tag = this.tagFormService.getTag(this.editForm);
    if (tag.id !== null) {
      this.subscribeToSaveResponse(this.tagService.update(tag));
    } else {
      this.subscribeToSaveResponse(this.tagService.create(tag));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<ITag>>): void {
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

  protected updateForm(tag: ITag): void {
    this.tag = tag;
    this.tagFormService.resetForm(this.editForm, tag);

    this.userPreferencesSharedCollection = this.userPreferencesService.addUserPreferencesToCollectionIfMissing<IUserPreferences>(
      this.userPreferencesSharedCollection,
      ...(tag.userPreferences ?? []),
    );
    this.eventsSharedCollection = this.eventService.addEventToCollectionIfMissing<IEvent>(
      this.eventsSharedCollection,
      ...(tag.events ?? []),
    );
  }

  protected loadRelationshipsOptions(): void {
    this.userPreferencesService
      .query()
      .pipe(map((res: HttpResponse<IUserPreferences[]>) => res.body ?? []))
      .pipe(
        map((userPreferences: IUserPreferences[]) =>
          this.userPreferencesService.addUserPreferencesToCollectionIfMissing<IUserPreferences>(
            userPreferences,
            ...(this.tag?.userPreferences ?? []),
          ),
        ),
      )
      .subscribe((userPreferences: IUserPreferences[]) => (this.userPreferencesSharedCollection = userPreferences));

    this.eventService
      .query()
      .pipe(map((res: HttpResponse<IEvent[]>) => res.body ?? []))
      .pipe(map((events: IEvent[]) => this.eventService.addEventToCollectionIfMissing<IEvent>(events, ...(this.tag?.events ?? []))))
      .subscribe((events: IEvent[]) => (this.eventsSharedCollection = events));
  }
}
