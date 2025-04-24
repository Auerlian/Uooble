// society-detail.component.ts
import {
  Component,
  ViewChild,
  effect,
  inject,
  input,
  HostListener,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  AfterViewInit,
} from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import SharedModule from 'app/shared/shared.module';
import { DataUtils } from 'app/core/util/data-util.service';
import { ISociety } from '../society.model';
import { IEvent } from 'app/entities/event/event.model';

import { FullCalendarModule, FullCalendarComponent } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CalendarOptions, EventClickArg } from '@fullcalendar/core';

import { SocialMediaProfileService } from 'app/entities/social-media-profile/service/social-media-profile.service';
import { ISocialMediaProfile } from 'app/entities/social-media-profile/social-media-profile.model';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faDiscord, faInstagram, faFacebook, faTwitter, faWhatsapp, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faGlobe, faEnvelope, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

import { AnalyticsTrackerWrapperComponent } from 'app/entities/analytics/analytics-tracker-wrapper/analytics-tracker-wrapper.component';
import { PageService } from 'app/entities/page/service/page.service';
import { switchMap } from 'rxjs/operators';
import { RatingStarsComponent } from 'app/shared/rating-stars/rating-stars.component';

interface ContactItem {
  type: string;
  href: string;
  display: string;
}

@Component({
  standalone: true,
  selector: 'jhi-society-detail',
  templateUrl: './society-detail.component.html',
  styleUrls: ['./society-detail.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SharedModule, RouterModule, FullCalendarModule, AnalyticsTrackerWrapperComponent, RatingStarsComponent],
})
export class SocietyDetailComponent implements AfterViewInit {
  // Grab the calendar API
  @ViewChild('fc') calendarComponent!: FullCalendarComponent;

  // Which view is active?
  activeView: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay' = 'dayGridMonth';

  // Set up FullCalendar
  calendarEvents: { id: string; title: string; start: Date; end?: Date }[] = [];

  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    initialView: this.activeView,
    headerToolbar: false,
    events: [],
    eventClick: info => this.onEventClick(info),
    nowIndicator: true,
    weekNumbers: true,
    dayMaxEventRows: 2,
    contentHeight: 600,
  };

  // Signals & state
  society = input<ISociety | null>(null);
  activeSection = 'info';

  pageId?: number;
  isMember = false;
  membershipStartTime: string | null = null;
  membershipId: number | null = null;
  isAdmin = false;

  isFavorite = false;
  userId = -1;
  calendarTitle = '';
  socialMediaProfiles: ISocialMediaProfile[] = [];
  public eventSources: { events: any[] }[] = [];
  public showContactPopup = false;

  sticky = false;
  protected dataUtils = inject(DataUtils);
  private readonly stickyThreshold = 142;

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly pageService = inject(PageService);
  private readonly smService = inject(SocialMediaProfileService);
  private readonly cdr = inject(ChangeDetectorRef);

  constructor(iconLib: FaIconLibrary) {
    // Register icons
    iconLib.addIcons(
      faDiscord,
      faInstagram,
      faFacebook,
      faTwitter,
      faWhatsapp,
      faYoutube,
      faGlobe,
      faEnvelope,
      faChevronLeft,
      faChevronRight,
    );

    // React whenever `society()` changes
    effect(() => {
      const soc = this.society();
      if (!soc?.id) {
        return;
      }

      // Load sidebar/header data
      this.loadPageDetails(soc.id);
      this.loadMembershipStatus(soc.id);
      this.loadSocialMediaProfiles(soc.id);

      if (this.isLoggedIn()) {
        this.loadUserFavorites();
      } else {
        this.userId = -1;
        this.isFavorite = false;
      }

      if (soc.events?.length) {
        const calEvents = soc.events.map(e => ({
          id: String(e.id),
          title: e.title ?? '',
          start: e.date!.toDate(),
          end: e.duration != null ? e.date!.add(e.duration, 'minute').toDate() : undefined,
        }));

        // overwrite the event‐source array with a brand‐new object
        this.eventSources = [{ events: calEvents }];

        // trigger OnPush change detection and force a redraw
        this.cdr.markForCheck();
        setTimeout(() => {
          this.calendarComponent.getApi().refetchEvents();
          this.updateCalendarTitle();
        }, 0);
      }
    });
  }

  // --- Calendar handlers ---

  /** For a mini-list fallback under the calendar */
  get upcomingEvents(): IEvent[] {
    const now = Date.now();
    // Force it to be an IEvent[] (never undefined)
    const events: IEvent[] = this.society()?.events ?? [];

    return events
      .filter(e => e.date != null && e.date.valueOf() >= now)
      .sort((a, b) => {
        // both .date are Dayjs, so .valueOf() is number
        return a.date!.valueOf() - b.date!.valueOf();
      });
  }

  // --- End calendar ---

  public isLoggedIn(): boolean {
    return !!localStorage.getItem('authenticationToken');
  }

  @HostListener('window:scroll', [])
  public onWindowScroll(): void {
    this.sticky = (window.scrollY || document.documentElement.scrollTop) > this.stickyThreshold;
  }

  public toggleContactPopup(): void {
    this.showContactPopup = !this.showContactPopup;
  }

  public toggleFavorite(): void {
    const soc = this.society();
    if (!soc?.id) return;
    if (!this.isLoggedIn()) {
      alert('Please log in to manage favorites.');
      return;
    }
    const url = `/api/team-pro-users/${this.userId}/favorites/${soc.id}`;
    if (this.isFavorite) {
      this.http.delete(url).subscribe(() => (this.isFavorite = false));
    } else {
      this.http.post(url, {}).subscribe(() => (this.isFavorite = true));
    }
  }

  public toggleMembership(): void {
    if (!this.isLoggedIn()) {
      alert('Please log in to join or change membership.');
      return;
    }
    const soc = this.society();
    if (!soc?.id) return;
    this.http
      .post<{
        id: number;
        membership: boolean;
        joiningTime?: string;
      }>(`/api/society-memberships/toggle`, {
        societyId: soc.id,
      })
      .subscribe(res => {
        this.isMember = res.membership;
        this.membershipStartTime = res.joiningTime ?? null;
        this.membershipId = res.id;
      });
  }

  public goToMembership(): void {
    if (this.membershipId != null) {
      this.router.navigate(['/society-membership', this.membershipId, 'view']);
    }
  }

  public get contactItems(): ContactItem[] {
    const soc = this.society();
    const list: ContactItem[] = [];
    if (soc?.website) {
      list.push({
        type: 'Website',
        href: soc.website,
        display: soc.website,
      });
    }
    if (soc?.email) {
      list.push({
        type: 'Email',
        href: `mailto:${soc.email}`,
        display: soc.email,
      });
    }
    for (const p of this.socialMediaProfiles) {
      if (p.type && p.url) {
        list.push({ type: p.type, href: p.url, display: p.url });
      }
    }
    return list;
  }

  public getIcon(type?: string | null): IconDefinition {
    switch (type?.toUpperCase()) {
      case 'DISCORD':
        return faDiscord as unknown as IconDefinition;
      case 'INSTAGRAM':
        return faInstagram as unknown as IconDefinition;
      case 'FACEBOOK':
        return faFacebook as unknown as IconDefinition;
      case 'TWITTER':
        return faTwitter as unknown as IconDefinition;
      case 'WHATSAPP':
        return faWhatsapp as unknown as IconDefinition;
      case 'YOUTUBE':
        return faYoutube as unknown as IconDefinition;
      case 'WEBSITE':
        return faGlobe as unknown as IconDefinition;
      case 'EMAIL':
        return faEnvelope as unknown as IconDefinition;
      default:
        return faGlobe as unknown as IconDefinition;
    }
  }

  public prev(): void {
    this.calendarComponent.getApi().prev();
    this.updateCalendarTitle();
  }
  public next(): void {
    this.calendarComponent.getApi().next();
    this.updateCalendarTitle();
  }
  public setCalendarView(view: 'dayGridMonth' | 'timeGridWeek' | 'timeGridDay'): void {
    this.activeView = view;
    this.calendarComponent.getApi().changeView(view);
    this.updateCalendarTitle();
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.updateCalendarTitle(), 0);
  }

  // ----------------------------------
  // Private helpers
  // ----------------------------------

  private getOrdinal(n: number): string {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return s[(v - 20) % 10] || s[v] || s[0];
  }

  private updateCalendarTitle(): void {
    const api = this.calendarComponent.getApi();
    const view = api.view;
    const start = view.activeStart; // inclusive
    const endExcl = view.activeEnd;
    if (this.activeView === 'timeGridDay') {
      const d = api.getDate();
      this.calendarTitle =
        `${d.toLocaleDateString('en-GB', { weekday: 'long' })} ` +
        `${d.getDate()}${this.getOrdinal(d.getDate())} ` +
        d.toLocaleDateString('en-GB', { month: 'long' });
    } else if (this.activeView === 'timeGridWeek') {
      const weekStart = start;
      const weekEnd = new Date(endExcl.getTime() - 1);
      const fmt = (dt: Date): string =>
        `${dt.toLocaleDateString('en-GB', { weekday: 'short' })} ` +
        `${dt.getDate()}${this.getOrdinal(dt.getDate())} ` +
        dt.toLocaleDateString('en-GB', { month: 'short' });
      this.calendarTitle = `${fmt(weekStart)} – ${fmt(weekEnd)}`;
    } else {
      const d = api.getDate();
      this.calendarTitle = `${d.toLocaleDateString('en-GB', { month: 'long' })} ${d.getFullYear()}`;
    }
  }

  private onEventClick(info: EventClickArg): void {
    info.jsEvent.preventDefault();
    this.router.navigate(['/event', info.event.id, 'view']);
  }

  private loadPageDetails(societyId: number): void {
    this.pageService.getBySociety(societyId).subscribe(res => {
      this.pageId = res.body?.find(p => p.title?.toLowerCase().includes('detail'))?.id;
    });
  }

  private loadMembershipStatus(societyId: number): void {
    this.http
      .get<{
        id?: number;
        membership: boolean;
        joiningTime?: string;
        societyrank?: string;
      }>(`/api/society-memberships/status/${societyId}`)
      .subscribe(res => {
        this.isMember = res.membership;
        this.membershipStartTime = res.joiningTime ?? null;
        this.membershipId = res.id ?? null;
        this.isAdmin = !!res.societyrank && res.societyrank !== 'NORMAL';
      });
  }

  private loadSocialMediaProfiles(societyId: number): void {
    this.smService.query({ 'societyId.equals': societyId }).subscribe(res => {
      this.socialMediaProfiles = (res.body ?? []).filter(p => p.society?.id === societyId);
      this.cdr.markForCheck();
    });
  }

  private loadUserFavorites(): void {
    this.http
      .get<{ id: number }>('/api/team-pro-users/me')
      .pipe(
        switchMap(user => {
          this.userId = user.id;
          return this.http.get<ISociety[]>(`/api/team-pro-users/${user.id}/favorites`);
        }),
      )
      .subscribe(favorites => {
        const soc = this.society();
        this.isFavorite = !!soc && favorites.some(fav => fav.id === soc.id);
      });
  }
}
