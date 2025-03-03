import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'jhi-analytics-leaderboard',
  styleUrls: ['./analytics-leaderboard.component.scss'],
  templateUrl: './analytics-leaderboard.component.html',
})
export class AnalyticsLeaderboardComponent {
  podium1 = { society: 'CSS', views: 456 };
  podium2 = { society: 'HTML', views: 123 };
  podium3 = { society: 'JS', views: 78 };
}
