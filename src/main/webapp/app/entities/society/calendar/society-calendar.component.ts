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
import { CommonModule, NgIf } from '@angular/common';
import { FullCalendarModule, FullCalendarComponent } from '@fullcalendar/angular';
import { CalendarOptions, EventClickArg, ViewApi } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

import dayjs, { Dayjs } from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import utc from 'dayjs/plugin/utc';
import minMax from 'dayjs/plugin/minMax';

import { IEvent } from 'app/entities/event/event.model';
import { ISociety } from '../society.model';

import { FaIconComponent, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { EventInput } from '@fullcalendar/core';

dayjs.extend(utc);
dayjs.extend(isBetween);
dayjs.extend(isSameOrBefore);
dayjs.extend(minMax);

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
    timeZone: 'local',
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
    this.updateCalendarTitle(this.calendarComp.getApi().view);
    this.updateEventCount(this.calendarComp.getApi().view);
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

  get hideGrid(): boolean {
    return this.noEventsInRange && (this.activeView === 'timeGridDay' || this.activeView === 'timeGridWeek');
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
      .flatMap(e =>
        this.splitIntoDaySegments({
          id: String(e.id),
          title: e.title ?? '',
          date: e.date as any,
          duration: e.duration!,
        }),
      );
  }

  private updateEventCount(view: ViewApi): void {
    const vs = dayjs(view.activeStart);
    const ve = dayjs(view.activeEnd);

    const count = this._events.filter(ev => {
      if (!ev.date) return false;
      const when = dayjs.utc(ev.date as any);
      return when.isBetween(vs, ve, null, '[]');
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
    const end = dayjs(view.activeEnd).subtract(1, 'day').toDate();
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

  // Helpers to turn a minute-count into an HH:mm:ss string
  private minutesToHHMMSS(mins: number): string {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return dayjs().hour(h).minute(m).second(0).format('HH:mm:ss');
  }

  private goToAdjacentEvent(direction: -1 | 1): void {
    if (!this._events.length) return;

    const api = this.calendarComp.getApi();
    const anchor = dayjs(api.getDate());

    // sort by actual Date instead of “number[]”
    const segs = this.toFullCalendarEvents(this._events).sort((a, b) => {
      const aDate = a.start as Date;
      const bDate = b.start as Date;
      return aDate.getTime() - bDate.getTime();
    });

    const uniqueDates = Array.from(
      new Map(
        segs.map(ev => {
          const dt = dayjs(ev.start as Date);
          return [ev.id!, dt];
        }),
      ).values(),
    );

    const target = direction === 1 ? uniqueDates.find(d => d.isAfter(anchor)) : [...uniqueDates].reverse().find(d => d.isBefore(anchor));

    if (target) {
      api.gotoDate(target.toDate());
      if (this.activeView.startsWith('timeGrid')) {
        api.setOption('scrollTime', target.format('HH:mm:ss'));
      }
    }
  }

  // ───── 2) adjustTimeWindow ─────
  private adjustTimeWindow(view: ViewApi): void {
    const api = this.calendarComp.getApi();
    if (view.type !== 'timeGridDay' && view.type !== 'timeGridWeek') {
      this.noEventsInRange = false;
      this.resetTimeWindow();
      return;
    }

    const vs = dayjs(view.activeStart);
    const ve = dayjs(view.activeEnd);

    // build spans from the *split* events
    // Replace your “startParts/endParts” block with:
    const spans: { start: Dayjs; end: Dayjs }[] = [];
    for (const ev of this.toFullCalendarEvents(this._events)) {
      const s = dayjs(ev.start as Date);
      const e = dayjs(ev.end as Date);
      if (!e.isAfter(vs) || !s.isBefore(ve)) continue;
      spans.push({ start: dayjs.max(s, vs), end: dayjs.min(e, ve) });
    }

    if (spans.length === 0) {
      this.noEventsInRange = true;
      this.resetTimeWindow();
      return;
    }
    this.noEventsInRange = false;

    let minM = 24 * 60,
      maxM = 0;
    for (const { start, end } of spans) {
      const dayBegin = start.startOf('day');
      minM = Math.min(minM, start.diff(dayBegin, 'minute'));
      maxM = Math.max(maxM, end.diff(dayBegin, 'minute'));
    }

    // buffer ±60, clamp to [0,1440]
    minM = Math.max(0, minM - 60);
    maxM = Math.min(24 * 60, maxM + 60);
    if (maxM - minM < 60) {
      this.resetTimeWindow();
      return;
    }

    api.setOption('slotMinTime', this.minutesToHHMMSS(minM));
    api.setOption('slotMaxTime', this.minutesToHHMMSS(maxM));
    api.setOption('scrollTime', this.minutesToHHMMSS(minM));
  }

  private resetTimeWindow(): void {
    const api = this.calendarComp.getApi();
    api.setOption('slotMinTime', '00:00:00');
    api.setOption('slotMaxTime', '24:00:00');
    api.setOption('scrollTime', '00:00:00');
  }

  /** Turn one event (start + duration hours) into an array of day-clipped segments. */
  private splitIntoDaySegments(ev: { id: string; title: string; date: string; duration?: number }): EventInput[] {
    const segments: EventInput[] = [];
    const start = dayjs.utc(ev.date);
    const end = ev.duration ? start.clone().add(ev.duration, 'hour') : start.clone();

    // 1) Handle a zero-length event immediately:
    if (!ev.duration || end.isSame(start)) {
      return [
        {
          id: ev.id,
          title: ev.title,
          start: start.toDate(),
          allDay: false,
          extendedProps: { segmentKey: start.format('YYYY-MM-DD') },
        },
      ];
    }

    // 2) Slice it up day-by-day:
    let cursor = start.clone();
    while (cursor.isBefore(end)) {
      const dayBegin = cursor.clone().startOf('day');
      const dayEnd = dayBegin.clone().add(1, 'day');

      const segStart = dayjs.max(cursor, dayBegin);
      const segEnd = dayjs.min(end, dayEnd);

      if (segEnd.isAfter(segStart)) {
        segments.push({
          id: ev.id,
          title: ev.title,
          start: segStart.toDate(),
          end: segEnd.toDate(),
          allDay: false,
          extendedProps: { segmentKey: dayBegin.format('YYYY-MM-DD') },
        });
      }

      cursor = dayEnd;
    }

    return segments;
  }
}
