import { Component } from '@angular/core';
import * as Highcharts from 'highcharts';
import { HighchartsChartModule } from 'highcharts-angular';

@Component({
  standalone: true,
  selector: 'jhi-analytics-leaderboard',
  templateUrl: './analytics-leaderboard.component.html',
  styleUrls: ['./analytics-leaderboard.component.scss'],
  imports: [HighchartsChartModule],
})
export class AnalyticsLeaderboardComponent {
  // Podium data
  podium1 = { society: 'CSS', views: 456 };
  podium2 = { society: 'HTML', views: 123 };
  podium3 = { society: 'JS', views: 78 };

  // Highcharts reference for the pie chart
  Highcharts: typeof Highcharts = Highcharts;

  // Pie chart configuration: a transparent-background pie chart that shows society distribution
  pieChartOptions: Highcharts.Options = {
    chart: {
      type: 'pie',
      backgroundColor: 'transparent',
    },
    title: {
      text: 'Society Distribution',
    },
    tooltip: {
      pointFormat: '{series.name}: <b>{point.y}</b>',
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: 'pointer',
        dataLabels: {
          enabled: true,
          format: '<b>{point.name}</b>: {point.percentage:.1f} %',
        },
      },
    },
    series: [
      {
        type: 'pie',
        name: 'Views',
        data: [
          { name: this.podium1.society, y: this.podium1.views },
          { name: this.podium2.society, y: this.podium2.views },
          { name: this.podium3.society, y: this.podium3.views },
        ],
      },
    ],
  };
}
