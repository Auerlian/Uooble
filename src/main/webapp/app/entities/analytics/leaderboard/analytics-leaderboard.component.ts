import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as Highcharts from 'highcharts';
import { HighchartsChartModule } from 'highcharts-angular';

export interface Society {
  name: string;
  views: number;
}

@Component({
  standalone: true,
  selector: 'jhi-analytics-leaderboard',
  templateUrl: './analytics-leaderboard.component.html',
  styleUrls: ['./analytics-leaderboard.component.scss'],
  imports: [CommonModule, HighchartsChartModule],
})
export class AnalyticsLeaderboardComponent {
  // Five societies data
  societies: Society[] = [
    { name: 'CSS', views: 456 },
    { name: 'Football', views: 300 },
    { name: 'Video Games', views: 128 },
    { name: 'Tennis', views: 78 },
    { name: 'Other', views: 250 },
  ];

  // For the podium, use the top three societies (assume they are sorted already)
  podium1 = this.societies[0];
  podium2 = this.societies[1];
  podium3 = this.societies[2];

  // Highcharts reference for the pie chart
  Highcharts: typeof Highcharts = Highcharts;

  // Pie chart configuration for Top 5 Societies Distribution
  pieChartOptions: Highcharts.Options = {
    chart: {
      type: 'pie',
      backgroundColor: 'transparent',
    },
    title: {
      text: 'Top 5 Societies Distribution',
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
        data: this.societies.map(society => ({
          name: society.name,
          y: society.views,
        })),
      },
    ],
  };
}
