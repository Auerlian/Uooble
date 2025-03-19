import { Component, Input } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';
import { AnalyticsOverviewComponent } from '../overview/analytics-overview.component';
import { AnalyticsLeaderboardComponent } from '../leaderboard/analytics-leaderboard.component';

@Component({
  standalone: true,
  selector: 'jhi-analytics-page',
  imports: [NgIf, NgClass, AnalyticsOverviewComponent, AnalyticsLeaderboardComponent],
  templateUrl: './analytics-page.component.html',
  styleUrls: ['./analytics-page.component.scss'],
})
export class AnalyticsPageComponent {
  @Input() societyId!: number;

  activeTab: 'overview' | 'leaderboard' = 'overview';

  setTab(tab: 'overview' | 'leaderboard'): void {
    this.activeTab = tab;
  }
}
