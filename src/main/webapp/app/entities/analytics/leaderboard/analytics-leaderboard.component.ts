import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AnalyticsService } from '../service/analytics.service';

import * as echarts from 'echarts/core';
import { PieChart } from 'echarts/charts';
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';

echarts.use([PieChart, TitleComponent, TooltipComponent, LegendComponent, CanvasRenderer]);

export interface Society {
  name: string;
  views: number;
  profilePicture?: string; // Base64 image
}

@Component({
  standalone: true,
  selector: 'jhi-analytics-leaderboard',
  templateUrl: './analytics-leaderboard.component.html',
  styleUrls: ['./analytics-leaderboard.component.scss'],
  imports: [CommonModule, NgxEchartsDirective],
  providers: [provideEchartsCore({ echarts })],
})
export class AnalyticsLeaderboardComponent implements OnInit {
  societies: Society[] = [];
  podium1: Society | undefined;
  podium2: Society | undefined;
  podium3: Society | undefined;
  chartOptionPie: any;

  constructor(private analyticsService: AnalyticsService) {}

  ngOnInit(): void {
    this.analyticsService.getLeaderboardStatistics().subscribe(response => {
      const top5 = response.top5Societies || [];
      const other = response.other;

      // Map data to Society objects with profile pictures
      this.societies = [
        ...top5.map((s: any) => ({
          name: s.societyName,
          views: s.views,
          profilePicture: s.societyPictureBase64 || undefined,
        })),
        {
          name: other.societyName,
          views: other.views,
          profilePicture: other.societyPictureBase64 || undefined,
        },
      ];

      // Podium logic
      this.podium1 = this.societies[0];
      this.podium2 = this.societies[1];
      this.podium3 = this.societies[2];

      // Update chart
      this.chartOptionPie = {
        title: {
          text: 'Top 5 Societies Distribution',
          left: 'center',
        },
        tooltip: {
          trigger: 'item',
          formatter: '{a} <br/>{b}: {c} ({d}%)',
        },
        legend: {
          orient: 'horizontal',
          bottom: 10,
        },
        series: [
          {
            name: 'Views',
            type: 'pie',
            radius: '50%',
            label: {
              formatter: '{b}: {d}%',
            },
            data: this.societies.map(society => ({
              name: society.name,
              value: society.views,
            })),
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)',
              },
            },
          },
        ],
      };
    });
  }
}
