// society-detail.component.ts
import { Component, effect, inject, input, HostListener, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import SharedModule from 'app/shared/shared.module';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { DataUtils } from 'app/core/util/data-util.service';
import { ISociety } from '../society.model';

import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CalendarOptions } from '@fullcalendar/core';

import { SocialMediaProfileService } from 'app/entities/social-media-profile/service/social-media-profile.service';
import { ISocialMediaProfile } from 'app/entities/social-media-profile/social-media-profile.model';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faDiscord, faInstagram, faFacebook, faTwitter, faWhatsapp, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faGlobe, faEnvelope } from '@fortawesome/free-solid-svg-icons';

import { AnalyticsTrackerWrapperComponent } from 'app/entities/analytics/analytics-tracker-wrapper/analytics-tracker-wrapper.component';
import { SocietyFeedbackUpdateComponent } from '../../society-feedback/update/society-feedback-update.component';
import { SocietyFeedbackComponent } from '../../society-feedback/list/society-feedback.component';
import { PageService } from 'app/entities/page/service/page.service';
import { finalize, switchMap } from 'rxjs/operators';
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
export class SocietyDetailComponent {
  // Calendar settings
  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    events: [],
  };

  activeSection = 'info';

  // Signals
  society = input<ISociety | null>(null);

  // Page & membership
  pageId?: number;
  isMember = false;
  membershipStartTime: string | null = null;
  membershipId: number | null = null;
  isAdmin = false;

  // Favorites & user
  isFavorite = false;
  userId = -1;

  // Social media
  socialMediaProfiles: ISocialMediaProfile[] = [];
  loadingProfiles = false;
  public showContactPopup = false;

  // Utils & thresholds
  sticky = false;
  protected dataUtils = inject(DataUtils);
  private readonly stickyThreshold = 142;

  // Services
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly pageService = inject(PageService);
  private readonly smService = inject(SocialMediaProfileService);
  private readonly cdr = inject(ChangeDetectorRef);

  constructor(iconLib: FaIconLibrary) {
    // Register FontAwesome icons
    iconLib.addIcons(faDiscord, faInstagram, faFacebook, faTwitter, faWhatsapp, faYoutube, faGlobe, faEnvelope);

    // React to society changes
    effect(() => {
      const soc = this.society();
      if (!soc?.id) {
        return;
      }

      this.loadPageDetails(soc.id);
      this.loadMembershipStatus(soc.id);
      this.loadSocialMediaProfiles(soc.id);

      if (this.isLoggedIn()) {
        this.loadUserFavorites();
      } else {
        this.userId = -1;
        this.isFavorite = false;
      }
    });
  }

  /** Checks auth token presence */
  public isLoggedIn(): boolean {
    return !!localStorage.getItem('authenticationToken');
  }

  @HostListener('window:scroll', [])
  public onWindowScroll(): void {
    const offset = window.scrollY || document.documentElement.scrollTop;
    this.sticky = offset > this.stickyThreshold;
  }

  public setActiveSection(section: string): void {
    this.activeSection = section;
  }

  public byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  public openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  public previousState(): void {
    window.history.back();
  }

  public toggleContactPopup(): void {
    this.showContactPopup = !this.showContactPopup;
  }

  public toggleFavorite(): void {
    const soc = this.society();
    if (!soc?.id) {
      return;
    }
    if (!this.isLoggedIn()) {
      alert('Please log in to manage favorites.');
      return;
    }

    const url = `/api/team-pro-users/${this.userId}/favorites/${soc.id}`;
    if (this.isFavorite) {
      this.http.delete(url).subscribe({
        next: () => {
          this.isFavorite = false;
        },
      });
    } else {
      this.http.post(url, {}).subscribe({
        next: () => {
          this.isFavorite = true;
        },
      });
    }
  }

  public toggleMembership(): void {
    if (!this.isLoggedIn()) {
      alert('Please log in to join or change membership.');
      return;
    }
    const soc = this.society();
    if (!soc?.id) {
      return;
    }

    this.http
      .post<{
        id: number;
        membership: boolean;
        joiningTime?: string;
      }>(`/api/society-memberships/toggle`, { societyId: soc.id })
      .subscribe({
        next: res => {
          this.isMember = res.membership;
          this.membershipStartTime = res.joiningTime ?? null;
          this.membershipId = res.id;
        },
      });
  }

  public goToMembership(): void {
    if (this.membershipId !== null) {
      this.router.navigate(['/society-membership', this.membershipId, 'view']);
    }
  }

  public trackById(index: number, item: ISocialMediaProfile): number {
    return item.id;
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
        list.push({
          type: p.type,
          href: p.url,
          display: p.url,
        });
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

  // ----------------------------------
  // Private helper methods
  // ----------------------------------

  private loadPageDetails(societyId: number): void {
    this.pageService.getBySociety(societyId).subscribe({
      next: res => {
        this.pageId = res.body?.find(p => p.title?.toLowerCase().includes('detail'))?.id;
      },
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
      .subscribe({
        next: res => {
          this.isMember = res.membership;
          this.membershipStartTime = res.joiningTime ?? null;
          this.membershipId = res.id ?? null;
          this.isAdmin = !!res.societyrank && res.societyrank !== 'NORMAL';
        },
      });
  }

  private loadSocialMediaProfiles(societyId: number): void {
    this.smService.query({ 'societyId.equals': societyId }).subscribe({
      next: res => {
        const all = res.body ?? [];
        this.socialMediaProfiles = all.filter(p => p.society?.id === societyId);
        this.cdr.markForCheck();
      },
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
      .subscribe({
        next: favorites => {
          const soc = this.society();
          this.isFavorite = !!soc && favorites.some(fav => fav.id === soc.id);
        },
      });
  }
}
