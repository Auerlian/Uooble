import { Component, NgZone, OnInit, inject, ChangeDetectorRef, ElementRef, HostListener, ViewChild } from '@angular/core';
import { ActivatedRoute, Data, ParamMap, Router, RouterModule } from '@angular/router';
import { Observable, Subscription, combineLatest, filter, tap } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { SortByDirective, SortDirective, SortService, type SortState, sortStateSignal } from 'app/shared/sort';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { FormsModule } from '@angular/forms';
import { DEFAULT_SORT_DATA, ITEM_DELETED_EVENT, SORT } from 'app/config/navigation.constants';
import { DataUtils } from 'app/core/util/data-util.service';
import { IEvent } from '../event.model';
import { EntityArrayResponseType, EventService } from '../service/event.service';
import { EventDeleteDialogComponent } from '../delete/event-delete-dialog.component';
import dayjs from 'dayjs/esm';
import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { NgbDatepickerModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  standalone: true,
  selector: 'jhi-event',
  templateUrl: './event.component.html',
  styleUrl: './event.component.scss',
  imports: [
    RouterModule,
    FormsModule,
    SharedModule,
    SortDirective,
    SortByDirective,
    DurationPipe,
    FormatMediumDatetimePipe,
    FormatMediumDatePipe,
    NgbDatepickerModule,
  ],
})
export class EventComponent implements OnInit {
  subscription: Subscription | null = null;
  events?: IEvent[];
  allEvents: IEvent[] = [];
  selectedEvent?: IEvent;
  selectedDate?: dayjs.Dayjs | null = null;
  showDateInput = false;
  isLoading = false;

  sortState = sortStateSignal({});

  @ViewChild('calendarWrapper') calendarWrapper!: ElementRef;

  public readonly router = inject(Router);
  protected readonly eventService = inject(EventService);
  protected readonly activatedRoute = inject(ActivatedRoute);
  protected readonly sortService = inject(SortService);
  protected dataUtils = inject(DataUtils);
  protected modalService = inject(NgbModal);
  protected ngZone = inject(NgZone);
  protected changeDetectorRef = inject(ChangeDetectorRef);

  trackId = (item: IEvent): number => this.eventService.getEventIdentifier(item);

  ngOnInit(): void {
    this.subscription = combineLatest([this.activatedRoute.queryParamMap, this.activatedRoute.data])
      .pipe(
        tap(([params, data]) => this.fillComponentAttributeFromRoute(params, data)),
        tap(() => {
          if (!this.events || this.events.length === 0) {
            this.load();
          }
        }),
      )
      .subscribe();
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    return this.dataUtils.openFile(base64String, contentType);
  }

  delete(event: IEvent): void {
    const modalRef = this.modalService.open(EventDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.event = event;
    // unsubscribe not needed because closed completes on modal close
    modalRef.closed
      .pipe(
        filter(reason => reason === ITEM_DELETED_EVENT),
        tap(() => this.load()),
      )
      .subscribe();
  }

  load(): void {
    this.queryBackend().subscribe({
      next: (res: EntityArrayResponseType) => {
        this.onResponseSuccess(res);
      },
    });
  }

  navigateToWithComponentValues(event: SortState): void {
    this.handleNavigation(event);
  }

  changeSelectedEvent(event: IEvent): void {
    this.selectedEvent = event;
    this.changeDetectorRef.detectChanges(); // Manually trigger change detection
  }

  clearSelectedEvent(): void {
    this.selectedEvent = undefined;
    this.changeDetectorRef.detectChanges(); // Manually trigger change detection
  }

  getEventPosterUrl(base64String: string): string {
    return `data:image/jpeg;base64,${base64String}`;
  }

  toggleDateInput(): void {
    this.showDateInput = !this.showDateInput;
  }

  onDateSelect(selected: NgbDateStruct): void {
    const month = String(selected.month).padStart(2, '0');
    const day = String(selected.day).padStart(2, '0');
    this.selectedDate = dayjs(`${selected.year}-${month}-${day}`);
    this.showDateInput = false; // Close the datepicker popup
    this.filterByDate(); // Filter the event list
  }

  filterByDate(): void {
    if (!this.selectedDate) {
      this.events = [...this.allEvents];
      return;
    }

    const selected = dayjs(this.selectedDate);

    this.events = this.allEvents.filter(event => {
      return event.date?.isSame(selected, 'day');
    });
  }

  resetDateFilter(): void {
    this.selectedDate = null;
    this.showDateInput = false;
    this.events = [...this.allEvents];
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    if (this.showDateInput && !this.calendarWrapper.nativeElement.contains(event.target)) {
      this.showDateInput = false;
    }
  }

  protected fillComponentAttributeFromRoute(params: ParamMap, data: Data): void {
    this.sortState.set(this.sortService.parseSortParam(params.get(SORT) ?? data[DEFAULT_SORT_DATA]));
  }

  protected onResponseSuccess(response: EntityArrayResponseType): void {
    const dataFromBody = this.fillComponentAttributesFromResponseBody(response.body);
    this.allEvents = this.refineData(dataFromBody); // save full list
    this.events = [...this.allEvents]; // display full list
  }

  protected refineData(data: IEvent[]): IEvent[] {
    const { predicate, order } = this.sortState();
    return predicate && order ? data.sort(this.sortService.startSort({ predicate, order })) : data;
  }

  protected fillComponentAttributesFromResponseBody(data: IEvent[] | null): IEvent[] {
    return data ?? [];
  }

  protected queryBackend(): Observable<EntityArrayResponseType> {
    this.isLoading = true;
    const queryObject: any = {
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    return this.eventService.query(queryObject).pipe(tap(() => (this.isLoading = false)));
  }

  protected handleNavigation(sortState: SortState): void {
    const queryParamsObj = {
      sort: this.sortService.buildSortParam(sortState),
    };

    this.ngZone.run(() => {
      this.router.navigate(['./'], {
        relativeTo: this.activatedRoute,
        queryParams: queryParamsObj,
      });
    });
  }
}
