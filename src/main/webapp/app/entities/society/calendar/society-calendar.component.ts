import {
  Component,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  AfterViewInit,
  inject,
  ChangeDetectorRef,
} from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FullCalendarModule, FullCalendarComponent } from '@fullcalendar/angular';
import { CalendarOptions, EventClickArg, ViewApi } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

import dayjs, { Dayjs } from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import utc from 'dayjs/plugin/utc';

import { IEvent } from 'app/entities/event/event.model';
import { ISociety } from '../society.model';

import { FaIconComponent, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faChevronLeft, faChevronRight, faAngleDoubleLeft, faAngleDoubleRight } from '@fortawesome/free-solid-svg-icons';
import { EventInput } from '@fullcalendar/core';

dayjs.extend(utc);
dayjs.extend(isBetween);

@Component({
  standalone: true,
  selector: 'jhi-society-calendar',
  templateUrl: './society-calendar.component.html',
  styleUrls: ['./society-calendar.component.scss'],
  imports: [CommonModule, FullCalendarModule, FaIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocietyCalendarComponent implements AfterViewInit {
  _events: IEvent[] = [];

  @Input({ required: true })
  set events(value: IEvent[]) {
    this._events = [...value];
    if (this.viewReady) {
      const api = this.calendarComp.getApi();
      api.refetchEvents();
      this.updateEventCount(api.view);
      this.adjustTimeWindow(api.view);
    }
  }
  get events(): IEvent[] {
    return this._events;
  }

  @Input({ required: true }) society!: ISociety;

  @Output() eventSelected = new EventEmitter<number>();

  activeView: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay' = 'dayGridMonth';
  calendarTitle = '';
  eventCountText = '';
  noEventsInRange = false;

  readonly calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    headerToolbar: false,
    initialView: 'dayGridMonth',
    nowIndicator: true,
    dayMaxEventRows: 4,
    contentHeight: 'auto',

    events: (_info, success) => success(this.toFullCalendarEvents(this._events)),

    datesSet: ({ view }) => {
      this.activeView = view.type as any;
      this.updateCalendarTitle(view);
      this.updateEventCount(view);
      this.adjustTimeWindow(view);
      this.cdr.markForCheck();
    },

    eventClick: info => this.onEventClick(info),
  };

  @ViewChild('fc', { static: true }) private calendarComp!: FullCalendarComponent;

  private viewReady = false;
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  constructor(iconLib: FaIconLibrary) {
    iconLib.addIcons(faChevronLeft, faChevronRight);
  }

  ngAfterViewInit(): void {
    this.viewReady = true;
    /* Force‑render the initial title (datesSet has already run once). */
    this.updateCalendarTitle(this.calendarComp.getApi().view);
    this.cdr.detectChanges();
  }

  prev(): void {
    this.calendarComp.getApi().prev();
  }

  next(): void {
    this.calendarComp.getApi().next();
  }

  today(): void {
    this.calendarComp.getApi().today();
  }

  setCalendarView(view: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay'): void {
    this.calendarComp.getApi().changeView(view);
  }

  prevEvent(): void {
    this.goToAdjacentEvent(-1);
  }

  nextEvent(): void {
    this.goToAdjacentEvent(1);
  }

  private onEventClick(info: EventClickArg): void {
    info.jsEvent.preventDefault();
    const id = Number(info.event.id);
    if (id) {
      this.eventSelected.emit(id);
      this.router.navigate(['/event', id, 'view']);
    }
  }

  private toFullCalendarEvents(src: IEvent[]): EventInput[] {
    return src
      .filter(e => e.date)
      .map(e => {
        const startUtc = dayjs.utc(e.date as any);
        return {
          id: String(e.id),
          title: e.title ?? '',
          start: startUtc.toDate(),
          end: e.duration ? startUtc.add(e.duration, 'hours').toDate() : undefined,
        };
      });
  }

  private updateEventCount(view: ViewApi): void {
    const start = dayjs(view.activeStart);
    const end = dayjs(view.activeEnd).subtract(1, 'millisecond');

    const count = this._events.filter(ev => {
      if (!ev.date) return false;
      const when = dayjs.utc(ev.date as any);
      return when.isBetween(start, end, null, '[]'); // inclusive
    }).length;

    const unit =
      view.type === 'dayGridMonth'
        ? count === 1
          ? 'event this month'
          : 'events this month'
        : view.type === 'timeGridWeek'
          ? count === 1
            ? 'event this week'
            : 'events this week'
          : count === 1
            ? 'event today'
            : 'events today'; // timeGridDay

    this.eventCountText = `${count} ${unit}`;
  }

  private updateCalendarTitle(view: ViewApi): void {
    const calDate = view.calendar.getDate();
    const fmt = new Intl.DateTimeFormat(navigator.language, {
      month: 'long',
      year: 'numeric',
    });

    if (view.type === 'dayGridMonth') {
      this.calendarTitle = fmt.format(calDate);
      return;
    }

    if (view.type === 'timeGridDay') {
      this.calendarTitle = new Intl.DateTimeFormat(navigator.language, {
        dateStyle: 'full',
      }).format(calDate);
      return;
    }

    const start = view.activeStart;
    const end = new Date(view.activeEnd.getTime() - 86_400_000);
    const shortFmt = new Intl.DateTimeFormat(navigator.language, {
      month: 'short',
      day: 'numeric',
    });
    const longFmt = new Intl.DateTimeFormat(navigator.language, {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    const sameYear = start.getFullYear() === end.getFullYear();
    const sameMonth = sameYear && start.getMonth() === end.getMonth();

    if (sameMonth) {
      this.calendarTitle = `${this.ordinal(start.getDate())} - ${this.ordinal(end.getDate())} ${fmt.format(start)}`;
    } else if (sameYear) {
      this.calendarTitle = `${shortFmt.format(start)} - ${shortFmt.format(end)} ${start.getFullYear()}`;
    } else {
      this.calendarTitle = `${longFmt.format(start)} - ${longFmt.format(end)}`;
    }
  }

  private ordinal(n: number): string {
    const rule = new Intl.PluralRules('en', { type: 'ordinal' }).select(n);
    const suffix: Record<string, string> = { one: 'st', two: 'nd', few: 'rd', other: 'th' };
    return `${n}${suffix[rule] ?? 'th'}`;
  }

  private goToAdjacentEvent(direction: -1 | 1): void {
    if (this._events.length === 0) return;

    const cal = this.calendarComp.getApi();
    const anchor = dayjs.utc(cal.getDate());

    const starts = this._events
      .filter(e => e.date)
      .map(e => dayjs.utc(e.date as any))
      .sort((a, b) => a.valueOf() - b.valueOf());

    const target = direction === 1 ? starts.find(d => d.isAfter(anchor)) : [...starts].reverse().find(d => d.isBefore(anchor));

    if (target) {
      cal.gotoDate(target.toDate());
    }
  }

  private adjustTimeWindow(view: ViewApi): void {
    // Only for timeGrid views
    if (view.type !== 'timeGridDay' && view.type !== 'timeGridWeek') {
      this.noEventsInRange = false;
      return;
    }

    const viewStart = dayjs(view.activeStart);
    const viewEnd = dayjs(view.activeEnd).subtract(1, 'millisecond');

    /* ---------- 1) collect events that overlap the view ---------- */
    const overlaps = this._events
      .filter(e => e.date)
      .map(e => {
        const start = dayjs.utc(e.date as any);
        const end = e.duration ? start.add(e.duration, 'hour') : start;

        // keep only if they intersect
        return start.isBefore(viewEnd) && end.isAfter(viewStart)
          ? {
              start: start.isBefore(viewStart) ? viewStart : start,
              end: end.isAfter(viewEnd) ? viewEnd : end,
            }
          : null;
      })
      .filter(Boolean) as { start: Dayjs; end: Dayjs }[];

    /* ---------- 2) no overlaps → overlay + default grid ---------- */
    if (overlaps.length === 0) {
      this.noEventsInRange = true;
      this.resetTimeWindow();
      return;
    }

    this.noEventsInRange = false;

    /* ---------- 3) find earliest & latest *hours* inside the view ---------- */
    let earliestHour = 24; // 0‑based
    let latestHour = 0;

    for (const { start, end } of overlaps) {
      earliestHour = Math.min(earliestHour, start.hour());
      // round *up* if any minutes/seconds
      const endHour = end.minute() || end.second() ? end.hour() + 1 : end.hour();
      latestHour = Math.max(latestHour, endHour);
    }

    // Add a 1‑hour buffer, clamp to 0‑24
    earliestHour = Math.max(0, earliestHour - 1);
    latestHour = Math.min(24, latestHour + 1);

    // Safety – if the span still collapses (e.g. 00‑24 already) reset
    if (latestHour <= earliestHour || (earliestHour === 0 && latestHour === 24)) {
      this.resetTimeWindow();
      return;
    }

    /* ---------- 4) apply to FullCalendar ---------- */
    const pad = (n: number): string => n.toString().padStart(2, '0');
    const minStr = `${pad(earliestHour)}:00:00`;
    const maxStr = `${pad(latestHour)}:00:00`;

    const api = this.calendarComp.getApi();
    api.setOption('slotMinTime', minStr);
    api.setOption('slotMaxTime', maxStr);
    api.setOption('scrollTime', minStr);
  }

  private setTimeWindow(min: Dayjs, max: Dayjs): void {
    const api = this.calendarComp.getApi();
    api.setOption('slotMinTime', min.format('HH:mm:ss'));
    api.setOption('slotMaxTime', max.format('HH:mm:ss'));
    api.setOption('scrollTime', min.format('HH:mm:ss'));
  }

  private resetTimeWindow(): void {
    const api = this.calendarComp.getApi();
    api.setOption('slotMinTime', '00:00:00');
    api.setOption('slotMaxTime', '24:00:00');
    api.setOption('scrollTime', '00:00:00');
  }
}
