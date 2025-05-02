// society-calendar.component.ts
import {
  Component,
  ChangeDetectionStrategy,
  Input,
  ViewChild,
  inject,
  ChangeDetectorRef,
  OnChanges,
  SimpleChanges,
  AfterViewInit,
} from '@angular/core';
import { Router } from '@angular/router';

import { FullCalendarModule, FullCalendarComponent } from '@fullcalendar/angular';
import { CalendarOptions, EventClickArg, EventSourceInput, ViewApi } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

import dayjs from 'dayjs';

import { IEvent } from 'app/entities/event/event.model';
import { ISociety } from '../society.model';
import { FaIconComponent, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

@Component({
  standalone: true,
  selector: 'jhi-society-calendar',
  templateUrl: './society-calendar.component.html',
  styleUrls: ['./society-calendar.component.scss'],
  imports: [FullCalendarModule, FaIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocietyCalendarComponent implements OnChanges, AfterViewInit {
  activeView: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay' = 'dayGridMonth';

  @Input({ required: true }) events: IEvent[] = [];
  @Input({ required: true }) society!: ISociety;

  calendarTitle = '';
  readonly calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    headerToolbar: false,
    initialView: 'dayGridMonth',
    nowIndicator: true,
    weekNumbers: false,
    dayMaxEventRows: 4,
    contentHeight: 'auto',
    eventClick: info => this.onEventClick(info),
    datesSet: dateInfo => {
      this.activeView = dateInfo.view.type as any;
      this.updateCalendarTitle(dateInfo.view);
      this.changeDetector.markForCheck();
    },
    events: (fetchInfo, successCallback, failureCallback) => {
      const validEvents = this.events.filter(e => e.date != null);
      const formatted = validEvents.map(e => {
        const d = dayjs(e.date);
        return {
          id: String(e.id),
          title: e.title ?? '',
          start: d.toDate(),
          end: e.duration != null ? d.add(e.duration, 'minute').toDate() : undefined,
        };
      });
      successCallback(formatted);
    },
  };

  @ViewChild('fc') private calendarComp!: FullCalendarComponent;
  private viewInitialized = false;
  private readonly router = inject(Router);
  private readonly changeDetector = inject(ChangeDetectorRef);

  constructor(iconLib: FaIconLibrary) {
    iconLib.addIcons(faChevronLeft, faChevronRight);
  }

  /** On input changes, refetch events so that eventSources getter runs again */
  ngOnChanges(changes: SimpleChanges): void {
    if (this.viewInitialized) {
      this.calendarComp.getApi().refetchEvents();
      this.changeDetector.markForCheck();
    }
  }

  /** Once the calendar DOM/API is ready, immediately set the title */
  ngAfterViewInit(): void {
    this.viewInitialized = true;
    const api = this.calendarComp.getApi();
    const initialView: ViewApi = api.view;
    this.updateCalendarTitle(initialView);
    this.changeDetector.markForCheck();
  }

  /** Always wrap incoming dates in dayjs so .toDate() & .add() exist */
  get eventSources(): EventSourceInput[] {
    const validEvents = this.events.filter(e => e.date != null);
    return [
      {
        events: validEvents.map(e => {
          const d = dayjs(e.date);
          return {
            id: String(e.id),
            title: e.title ?? '',
            start: d.toDate(),
            end: e.duration != null ? d.add(e.duration, 'minute').toDate() : undefined,
          };
        }),
      },
    ];
  }

  prev(): void {
    this.calendarComp.getApi().prev();
  }

  next(): void {
    this.calendarComp.getApi().next();
  }

  setCalendarView(view: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay'): void {
    this.calendarComp.getApi().changeView(view);
  }

  private onEventClick(clickInfo: EventClickArg): void {
    clickInfo.jsEvent.preventDefault();
    if (clickInfo.event.id) {
      this.router.navigate(['/event', clickInfo.event.id, 'view']);
    }
  }

  private updateCalendarTitle(currentView: ViewApi): void {
    const api = currentView.calendar;
    const d = api.getDate();
    const fmtDay = (date: Date, opts: Intl.DateTimeFormatOptions): string => date.toLocaleDateString(navigator.language, opts);

    if (currentView.type === 'timeGridDay') {
      this.calendarTitle = fmtDay(d, { dateStyle: 'full' });
    } else if (currentView.type === 'timeGridWeek') {
      const start = currentView.activeStart;
      const end = new Date(currentView.activeEnd.getTime() - 86400000);
      const fmt = (dt: Date): string => fmtDay(dt, { month: 'short', day: 'numeric' });

      if (start.getFullYear() !== end.getFullYear()) {
        this.calendarTitle = `${fmtDay(start, { dateStyle: 'medium' })} – ` + fmtDay(end, { dateStyle: 'medium' });
      } else if (start.getMonth() !== end.getMonth()) {
        this.calendarTitle =
          `${fmtDay(start, { month: 'long', day: 'numeric' })} – ` +
          `${fmtDay(end, { month: 'long', day: 'numeric' })}, ${end.getFullYear()}`;
      } else {
        this.calendarTitle = `${fmt(start)} – ${this.ordinal(end.getDate())}, ` + fmtDay(end, { month: 'long', year: 'numeric' });
      }
    } else {
      this.calendarTitle = fmtDay(d, { month: 'long', year: 'numeric' });
    }
  }

  private ordinal(n: number): string {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
  }
}
