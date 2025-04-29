import { Component, OnInit, AfterViewInit, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { map, finalize, debounceTime, distinctUntilChanged, startWith, take } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { NgbTypeaheadSelectItemEvent } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { AlertError } from 'app/shared/alert/alert-error.model';
import { EventManager, EventWithContent } from 'app/core/util/event-manager.service';
import { DataUtils, FileLoadError } from 'app/core/util/data-util.service';

import { ISociety } from 'app/entities/society/society.model';
import { SocietyService } from 'app/entities/society/service/society.service';
import { IEvent } from '../event.model';
import { EventService } from '../service/event.service';
import { EventFormGroup, EventFormService } from './event-form.service';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

@Component({
  standalone: true,
  selector: 'jhi-event-update',
  templateUrl: './event-update.component.html',
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export class EventUpdateComponent implements OnInit, AfterViewInit {
  faTrash = faTrash;
  @Input() societyId?: number;
  @Output() saveSuccess = new EventEmitter<IEvent>();

  editForm!: EventFormGroup;
  isSaving = false;
  event: IEvent | null = null;
  isLoadingSocieties = false;

  // all societies loaded once
  societiesSharedCollection: ISociety[] = [];

  // the FormControl the user types into
  societySearch = new FormControl<string>('', { nonNullable: true });

  // suggestions stream for the typeahead
  societySuggestions!: Observable<ISociety[]>;

  constructor(
    private dataUtils: DataUtils,
    private eventManager: EventManager,
    private eventService: EventService,
    private eventFormService: EventFormService,
    private societyService: SocietyService,
    private activatedRoute: ActivatedRoute,
  ) {}

  searchSocieties = (text$: Observable<string>): Observable<ISociety[]> =>
    text$.pipe(
      debounceTime(200),
      distinctUntilChanged(),
      map(term => {
        const list = Array.isArray(this.societiesSharedCollection) ? this.societiesSharedCollection : [];
        return list.filter(s => s.title?.toLowerCase().includes(term.toLowerCase())).slice(0, 10);
      }),
    );

  /** Format display in the suggestion list and in the input */
  formatterSociety = (s: string | ISociety): string => {
    if (typeof s === 'string') {
      return s;
    }
    return s.title ?? '';
  };

  onSocietySelect(event: NgbTypeaheadSelectItemEvent<ISociety>): void {
    this.editForm.patchValue({ society: event.item });
    this.societySearch.setValue(event.item.title ?? '', { emitEvent: false });
  }

  ngOnInit(): void {
    this.editForm = this.eventFormService.createEventFormGroup();

    this.activatedRoute.queryParamMap.pipe(take(1)).subscribe(params => {
      const sid = params.get('societyId');
      if (sid) {
        this.societyId = +sid;
      }
    });
  }

  ngAfterViewInit(): void {
    this.activatedRoute.data.pipe(take(1)).subscribe(({ event }) => {
      if (event) {
        this.event = event;
        this.eventFormService.resetForm(this.editForm, event);
        if (event.society?.id != null) {
          this.societyId = event.society.id;
          // and set the visible input
          this.societySearch.setValue(event.society.title ?? '', { emitEvent: false });
        }
      }
      this.loadRelationshipsOptions();
    });
  }

  compareSociety = (o1: ISociety | null, o2: ISociety | null): boolean => this.societyService.compareSociety(o1, o2);

  // … the rest is unchanged …
  byteSize(b64: string): string {
    return this.dataUtils.byteSize(b64);
  }
  openFile(b64: string, ct?: string): void {
    this.dataUtils.openFile(b64, ct);
  }
  setFileData(evt: Event, f: string, img: boolean): void {
    this.dataUtils.loadFileToForm(evt, this.editForm, f, img).subscribe({
      error: (err: FileLoadError) =>
        this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: err.message })),
    });
  }
  clearInputImage(f: string, fct: string, id: string): void {
    this.editForm.patchValue({ [f]: null, [fct]: null });
    const inp = document.querySelector<HTMLInputElement>(`#${id}`);
    if (inp) inp.value = '';
  }
  previousState(): void {
    window.history.back();
  }
  save(): void {
    this.isSaving = true;
    const evt = this.eventFormService.getEvent(this.editForm);
    const obs: Observable<HttpResponse<IEvent>> = evt.id !== null ? this.eventService.update(evt) : this.eventService.create(evt);
    obs.pipe(finalize(() => (this.isSaving = false))).subscribe({
      next: res => {
        this.saveSuccess.emit(res.body!);
        this.previousState();
      },
      error: () => this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Save failed.' })),
    });
  }

  confirmDelete(): void {
    if (!this.event?.id) {
      return;
    }
    // simple browser confirm
    if (window.confirm('Are you sure you want to delete this event?')) {
      this.deleteEvent(this.event.id);
    }
  }

  protected loadRelationshipsOptions(): void {
    this.isLoadingSocieties = true;

    this.societyService
      .query({ page: 0, size: 10000, sort: ['title,asc'] })
      .pipe(
        // unwrap { content: ISociety[] } if your backend wraps it
        map((res: HttpResponse<any>) => {
          const json = res.body;
          if (Array.isArray(json)) {
            return json as ISociety[];
          }
          if (json && Array.isArray(json.content)) {
            return json.content as ISociety[];
          }
          return [];
        }),
        finalize(() => (this.isLoadingSocieties = false)),
      )
      .subscribe({
        next: (list: ISociety[]) => {
          // ignore case when sorting societies by title
          this.societiesSharedCollection = list.sort((a, b) => {
            if (!a.title || !b.title) return 0;
            return a.title.localeCompare(b.title, undefined, { sensitivity: 'base' });
          });

          // rebuild the typeahead off the loaded list
          this.societySuggestions = this.societySearch.valueChanges.pipe(
            startWith(''),
            debounceTime(200),
            distinctUntilChanged(),
            map(text => list.filter(s => s.title?.toLowerCase().includes(text.toLowerCase())).slice(0, 10)),
          );

          if (this.societyId != null) {
            const found = list.find(s => s.id === this.societyId);
            if (found) {
              this.selectSociety(found);
            }
          }
        },
        error: () => {
          this.societiesSharedCollection = [];
        },
      });
  }

  private deleteEvent(id: number): void {
    this.isSaving = true; // reuse flag if you like
    this.eventService
      .delete(id)
      .pipe(finalize(() => (this.isSaving = false)))
      .subscribe({
        next: () => this.previousState(),
        error: () => this.eventManager.broadcast(new EventWithContent<AlertError>('teamproject24App.error', { message: 'Delete failed.' })),
      });
  }

  private applyQuerySocietyId(): void {
    // only run once
    this.activatedRoute.queryParamMap.pipe(take(1)).subscribe(params => {
      const sid = params.get('societyId');
      if (!sid) {
        return;
      }
      const wantedId = +sid;
      const existing = this.societiesSharedCollection.find(s => s.id === wantedId);
      if (existing) {
        this.selectSociety(existing);
      }
    });
  }

  private selectSociety(soc: ISociety): void {
    this.editForm.patchValue({ society: soc });
    this.societySearch.setValue(soc.title ?? '', { emitEvent: false });
  }
}
