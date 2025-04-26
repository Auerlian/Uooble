import { Component, effect, inject, input } from '@angular/core';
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
import { AnalyticsPageComponent } from '../../analytics/page/analytics-page.component';
import { PageService } from 'app/entities/page/service/page.service';

import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'jhi-society-detail',
  templateUrl: './society-detail.component.html',
  styleUrls: ['./society-detail.main.scss', './society-detail.sections.scss', './society-detail.review.scss'],
  imports: [SharedModule, RouterModule, FullCalendarModule, AnalyticsPageComponent, AnalyticsTrackerWrapperComponent],
})
export class SocietyDetailComponent {
  calendarPlugins = [dayGridPlugin, timeGridPlugin, interactionPlugin];
  calendarEvents = [];

  calendarOptions: CalendarOptions = {
    initialView: 'dayGridMonth',
    plugins: [dayGridPlugin],
    events: [
      { title: 'Welcome Fair', date: '2025-03-21' },
      { title: 'Hackathon', date: '2025-03-25' },
    ],
  };

  activeSection = 'info';

  society = input<ISociety | null>(null);
  pageId?: number;
  isFavorite = false;
  userId = -1;
  isMember = false;
  membershipStartTime: string | null = null;
  membershipId: number | null = null;

  protected dataUtils = inject(DataUtils);

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router); // 注入 router

  constructor(protected pageService: PageService) {
    // 👇 react to input signal updates
    effect(() => {
      const soc = this.society(); // get the current society
      if (soc?.id) {
        this.pageService.getBySociety(soc.id).subscribe(res => {
          const detailPage = res.body?.find(p => p.title?.toLowerCase().includes('detail'));
          if (detailPage) {
            this.pageId = detailPage.id;
          }
        });
        this.http.get<{ id?: number; membership: boolean; joiningTime?: string }>(`/api/society-memberships/status/${soc.id}`).subscribe({
          next: res => {
            this.isMember = res.membership;
            this.membershipStartTime = res.joiningTime ?? null;
            this.membershipId = res.id ?? null; // ✅ 这行加上就能保存 ID 了
          },
          error: err => {
            console.warn('获取membership状态失败', err);
            this.isMember = false;
            this.membershipStartTime = null;
          },
        });
        // 获取用户ID并获取收藏状态
        this.http.get<{ id: number }>('/api/team-pro-users/me').subscribe({
          next: res => {
            this.userId = res.id;
            this.http.get<ISociety[]>(`/api/team-pro-users/${this.userId}/favorites`).subscribe({
              next: favorites => {
                this.isFavorite = favorites.some(fav => fav.id === soc.id);
              },
              error: err => {
                console.warn('获取收藏列表失败', err);
                this.isFavorite = false;
              },
            });
          },
          error: err => {
            console.warn('获取用户ID失败', err);
            this.userId = -1;
          },
        });
      }
    });
    this.http.get<{ id: number }>('/api/team-pro-users/me').subscribe({
      next: res => {
        this.userId = res.id;
      },
      error: err => {
        console.warn('获取用户ID失败', err);
        this.userId = -1;
      },
    });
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
    const avg = sum / feedbacks.length;
    return Math.round(avg * 10) / 10;
  }

  toggleFavorite(): void {
    const society = this.society();
    if (!society?.id) return;
    /* 从前端获取当前 TeamProUser 主键 ID 的逻辑 */
    const url = `/api/team-pro-users/${this.userId}/favorites/${society.id}`;

    if (!this.isFavorite) {
      this.http.post(url, {}).subscribe({
        next: () => {
          this.isFavorite = true;
        },
        error: err => console.error('收藏失败', err),
      });
    } else {
      this.http.delete(url).subscribe({
        next: () => {
          this.isFavorite = false;
        },
        error: err => console.error('取消收藏失败', err),
      });
    }
  }

  toggleMembership(): void {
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
          this.membershipId = res.id; // 👈 保存返回的 ID
        },
        error: err => console.error('Failed to join society', err),
      });
  }

  goToMembership(): void {
    if (this.membershipId !== null) {
      this.router.navigate(['/society-membership', this.membershipId, 'view']);
    }
  }
}
