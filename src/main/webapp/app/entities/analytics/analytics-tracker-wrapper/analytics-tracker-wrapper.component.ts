import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { AnalyticsService } from '../service/analytics.service';
import { AccountService } from 'app/core/auth/account.service';

@Component({
  selector: 'jhi-analytics-tracker-wrapper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics-tracker-wrapper.component.html',
})
export class AnalyticsTrackerWrapperComponent implements OnInit, OnDestroy {
  @Input() pageId?: number;

  private startTime!: Date;

  constructor(
    private analyticsService: AnalyticsService,
    private accountService: AccountService,
  ) {}

  ngOnInit(): void {
    this.startTime = new Date();
  }

  ngOnDestroy(): void {
    const endTime = new Date();

    const session = {
      startTime: this.startTime.toISOString(),
      endTime: endTime.toISOString(),
      browser: this.getBrowserInfo(),
      deviceType: this.getDeviceType(),
      pageId: this.pageId,
    };

    // eslint-disable-next-line no-console
    console.log('session', session);

    if (this.pageId === undefined) return;

    this.analyticsService.recordSession(session).subscribe();
  }

  private getBrowserInfo(): string {
    const ua = navigator.userAgent;
    if (ua.includes('Firefox')) return 'Firefox';
    if (ua.includes('Edg')) return 'Edge';
    if (ua.includes('Chrome') && !ua.includes('Edg')) return 'Chrome';
    if (ua.includes('Safari') && !ua.includes('Chrome')) return 'Safari';
    return 'Unknown';
  }

  private getDeviceType(): string {
    const ua = navigator.userAgent;
    if (/Mobi|Android/i.test(ua)) return 'MOBILE';
    if (/Tablet|iPad/i.test(ua)) return 'TABLET';
    if (/Windows|Macintosh/i.test(ua)) return 'DESKTOP';
    return 'OTHER';
  }
}
