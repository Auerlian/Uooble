import { Component, effect, inject, input, HostListener } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { DataUtils } from 'app/core/util/data-util.service';
import { ISociety } from '../society.model';

import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CalendarOptions } from '@fullcalendar/core';

import { AnalyticsTrackerWrapperComponent } from 'app/entities/analytics/analytics-tracker-wrapper/analytics-tracker-wrapper.component';
import { SocietyFeedbackUpdateComponent } from '../../society-feedback/update/society-feedback-update.component';
import { SocietyFeedbackComponent } from '../../society-feedback/list/society-feedback.component';
import { PageService } from 'app/entities/page/service/page.service';

import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'jhi-society-detail',
  templateUrl: './society-detail.component.html',
  styleUrls: ['./society-detail.scss'],
  imports: [
    SharedModule,
    RouterModule,
    FullCalendarModule,
    AnalyticsTrackerWrapperComponent,
    SocietyFeedbackComponent,
    SocietyFeedbackUpdateComponent,
  ],
})
export class SocietyDetailComponent {
  // Calendar settings
  calendarPlugins = [dayGridPlugin, timeGridPlugin, interactionPlugin];
  calendarEvents = [];
  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    plugins: [dayGridPlugin],
    events: [
      { title: 'Welcome Fair', date: '2025-04-21' },
      { title: 'Hackathon', date: '2025-04-25' },
    ],
  };

  activeSection = 'info';

  // Society signal input
  society = input<ISociety | null>(null);
  pageId?: number;
  isFavorite = false;
  userId = -1;
  isMember = false;
  membershipStartTime: string | null = null;
  membershipId: number | null = null;
  isAdmin = false;
  sticky = false;
  protected dataUtils = inject(DataUtils);
  private readonly stickyThreshold = 142;
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  constructor(protected pageService: PageService) {
    // Use an effect to react whenever the society signal is updated.
    effect(() => {
      const soc = this.society();
      if (soc?.id) {
        // Fetch additional page details (public endpoint).
        this.pageService.getBySociety(soc.id).subscribe({
          next: res => {
            const detailPage = res.body?.find(p => p.title?.toLowerCase().includes('detail'));
            if (detailPage) {
              this.pageId = detailPage.id;
            }
          },
          error: err => console.warn('Error fetching page details', err),
        });

        // Fetch society membership status (this endpoint is permitted anonymously).
        this.http
          .get<{
            id?: number;
            membership: boolean;
            joiningTime?: string;
            societyrank?: 'NORMAL' | 'ADMIN' | 'OWNER';
          }>(`/api/society-memberships/status/${soc.id}`)
          .subscribe({
            next: res => {
              this.isMember = res.membership;
              this.membershipStartTime = res.joiningTime ?? null;
              this.membershipId = res.id ?? null;
              this.isAdmin = res.societyrank !== 'NORMAL' && res.societyrank !== undefined;
            },
            error: err => {
              console.warn('Error fetching membership status', err);
              this.isMember = false;
              this.membershipStartTime = null;
            },
          });

        // Only fetch user-specific details if the user is logged in.
        if (this.isLoggedIn()) {
          this.http.get<{ id: number }>('/api/team-pro-users/me').subscribe({
            next: res => {
              this.userId = res.id;
              // Fetch favorites.
              this.http.get<ISociety[]>(`/api/team-pro-users/${this.userId}/favorites`).subscribe({
                next: favorites => {
                  this.isFavorite = favorites.some(fav => fav.id === soc.id);
                },
                error: err => {
                  console.warn('Error fetching favorites', err);
                  this.isFavorite = false;
                },
              });
            },
            error: err => {
              console.warn('Error fetching user data. Possibly not logged in.', err);
              this.userId = -1;
            },
          });
        } else {
          // In anonymous mode set default user values.
          this.userId = -1;
          this.isFavorite = false;
        }
      }
    });
  }

  /**
   * Checks for an authentication token in localStorage.
   * Adjust this check to suit your app's auth mechanism.
   */
  isLoggedIn(): boolean {
    return !!localStorage.getItem('authenticationToken');
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    // Check the vertical scroll position
    const offset = window.scrollY || document.documentElement.scrollTop;
    this.sticky = offset > this.stickyThreshold;
  }

  setActiveSection(section: string): void {
    this.activeSection = section;
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  previousState(): void {
    window.history.back();
  }

  getIcon(platform: string): string {
    switch (platform.toUpperCase()) {
      case 'DISCORD':
        return 'assets/icons/discord.png';
      case 'INSTAGRAM':
        return 'assets/icons/instagram.png';
      case 'FACEBOOK':
        return 'assets/icons/facebook.png';
      case 'TWITTER':
        return 'assets/icons/twitter.png';
      case 'WHATSAPP':
        return 'assets/icons/whatsapp.png';
      case 'YOUTUBE':
        return 'assets/icons/youtube.png';
      default:
        return 'assets/icons/other.png';
    }
  }

  getAverageRating(feedbacks: any[] | null | undefined): number {
    if (!feedbacks || feedbacks.length === 0) {
      return 0;
    }
    const sum = feedbacks.reduce((acc: number, curr: { rating: number }) => acc + curr.rating, 0);
    return Math.round((sum / feedbacks.length) * 10) / 10;
  }

  /**
   * Toggle favorites only if the user is authenticated.
   */
  toggleFavorite(): void {
    const society = this.society();
    if (!society?.id) return;
    if (!this.isLoggedIn()) {
      alert('Please log in to manage favorites.');
      return;
    }
    const url = `/api/team-pro-users/${this.userId}/favorites/${society.id}`;
    if (!this.isFavorite) {
      this.http.post(url, {}).subscribe({
        next: () => {
          this.isFavorite = true;
        },
        error: err => console.error('Error adding favorite', err),
      });
    } else {
      this.http.delete(url).subscribe({
        next: () => {
          this.isFavorite = false;
        },
        error: err => console.error('Error removing favorite', err),
      });
    }
  }

  /**
   * Toggle membership only if the user is authenticated.
   */
  toggleMembership(): void {
    if (!this.isLoggedIn()) {
      alert('Please log in to join or change membership.');
      return;
    }
    const society = this.society();
    if (!society?.id) return;
    this.http
      .post<{ id: number; membership: boolean; joiningTime?: string }>(`/api/society-memberships/toggle`, {
        societyId: society.id,
      })
      .subscribe({
        next: res => {
          this.isMember = res.membership;
          this.membershipStartTime = res.joiningTime ?? null;
          this.membershipId = res.id;
        },
        error: err => console.error('Error toggling membership', err),
      });
  }

  goToMembership(): void {
    if (this.membershipId !== null) {
      this.router.navigate(['/society-membership', this.membershipId, 'view']);
    }
  }
}
