import { Component, ChangeDetectionStrategy, Input, ViewChild, inject, ChangeDetectorRef } from '@angular/core'; // Removed AfterViewInit
import { Router } from '@angular/router';

import { FullCalendarModule, FullCalendarComponent } from '@fullcalendar/angular';
import { CalendarOptions, EventClickArg, EventSourceInput, CalendarApi, ViewApi } from '@fullcalendar/core'; // Added ViewApi
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
// Import dayjs types if you are using dayjs objects for dates (as suggested by .toDate() and .add())
// import dayjs from 'dayjs'; // Make sure dayjs is imported if used in IEvent

import { IEvent } from 'app/entities/event/event.model'; // Adjust path if necessary
import { FaIconComponent, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { ISociety } from '../society.model';

@Component({
  standalone: true,
  selector: 'jhi-society-calendar',
  templateUrl: './society-calendar.component.html',
  styleUrls: ['./society-calendar.component.scss'],
  imports: [FullCalendarModule, FaIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
// Removed 'implements AfterViewInit'
export class SocietyCalendarComponent {
  activeView: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay' = 'dayGridMonth';
  @Input({ required: true }) events: IEvent[] = [];
  @Input({ required: true }) society!: ISociety;

  readonly calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    headerToolbar: false,
    initialView: this.activeView,
    nowIndicator: true,
    weekNumbers: true,
    dayMaxEventRows: 4,
    contentHeight: 'auto',
    eventClick: info => this.onEventClick(info),
    datesSet: dateInfo => {
      // dateInfo.view is type View from FullCalendar
      this.activeView = dateInfo.view.type as 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay';
      this.updateCalendarTitle(dateInfo.view); // Pass the view object
      this.changeDetector.markForCheck();
    },
  };

  calendarTitle = '';

  private readonly router = inject(Router);
  private readonly changeDetector = inject(ChangeDetectorRef);

  @ViewChild('fc') private calendarComp!: FullCalendarComponent;

  constructor(iconLib: FaIconLibrary) {
    iconLib.addIcons(faChevronLeft, faChevronRight);
  }

  get eventSources(): EventSourceInput[] {
    // --- FIX 1: Removed '?? []' as this.events should always be an array ---
    const validEvents = this.events;

    return [
      {
        events: validEvents.map(e => ({
          id: String(e.id),
          title: e.title ?? '', // Keep handling potential null/undefined from IEvent
          start: e.date?.toDate(),
          end: e.date && e.duration != null ? e.date.add(e.duration, 'minute').toDate() : undefined,
        })),
      },
    ];
  }

  /* ------------------ lifecycle ------------------ */

  // --- FIX 2: Removed empty ngAfterViewInit() method ---

  /* ------------------ template handlers ------------------ */

  prev(): void {
    this.calendarComp.getApi().prev();
  }

  next(): void {
    this.calendarComp.getApi().next();
  }

  setCalendarView(view: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay'): void {
    // No need to update activeView here, datesSet callback handles it
    this.calendarComp.getApi().changeView(view);
  }

  /* ------------------ private helpers ------------------ */

  private onEventClick(clickInfo: EventClickArg): void {
    clickInfo.jsEvent.preventDefault();
    if (clickInfo.event.id) {
      this.router.navigate(['/event', clickInfo.event.id, 'view']);
    }
  }

  /** Updates the calendar title based on the current view and date range */
  // Accept ViewApi type from FullCalendar for more type safety
  private updateCalendarTitle(currentView: ViewApi): void {
    const api = currentView.calendar; // Get calendar API from the view
    const d = api.getDate();

    const fmtDay = (date: Date, opts: Intl.DateTimeFormatOptions): string => {
      return date.toLocaleDateString(navigator.language, opts);
    };

    if (currentView.type === 'timeGridDay') {
      this.calendarTitle = fmtDay(d, { dateStyle: 'full' });
    } else if (currentView.type === 'timeGridWeek') {
      const start = currentView.activeStart;
      const end = new Date(currentView.activeEnd.getTime() - 24 * 60 * 60 * 1000);

      // Check the logic around here (approx line 134 in previous code) for the ESLint error
      const fmt = (dt: Date): string => fmtDay(dt, { month: 'short', day: 'numeric' });

      if (start.getFullYear() !== end.getFullYear()) {
        this.calendarTitle = `${fmtDay(start, { dateStyle: 'medium' })} – ${fmtDay(end, { dateStyle: 'medium' })}`;
      } else if (start.getMonth() !== end.getMonth()) {
        this.calendarTitle = `${fmtDay(start, { month: 'long', day: 'numeric' })} – ${fmtDay(end, { month: 'long', day: 'numeric' })}, ${end.getFullYear()}`;
      } else {
        this.calendarTitle = `${fmt(start)} – ${this.ordinal(end.getDate())}, ${fmtDay(end, { month: 'long', year: 'numeric' })}`;
      }
    } else {
      // dayGridMonth or other month views
      this.calendarTitle = fmtDay(d, { month: 'long', year: 'numeric' });
    }
  }

  private ordinal(n: number): string {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
  }
}
