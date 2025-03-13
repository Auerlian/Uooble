import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// ECharts core + pie chart + required components
import * as echarts from 'echarts/core';
import { PieChart } from 'echarts/charts';
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

// NgxEcharts: directive + provider
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';

// Register the ECharts pieces needed
echarts.use([PieChart, TitleComponent, TooltipComponent, LegendComponent, CanvasRenderer]);

// Types
export interface Society {
  name: string;
  views: number;
}

@Component({
  standalone: true,
  selector: 'jhi-analytics-leaderboard',
  templateUrl: './analytics-leaderboard.component.html',
  styleUrls: ['./analytics-leaderboard.component.scss'],
  imports: [
    CommonModule,
    NgxEchartsDirective, // Use the ngx-echarts directive for your pie chart
  ],
  providers: [provideEchartsCore({ echarts })],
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

  // For the podium, use the top three societies (assume they're sorted by "views" descending)
  podium1 = this.societies[0];
  podium2 = this.societies[1];
  podium3 = this.societies[2];

  // Pie chart option using ECharts
  public chartOptionPie = {
    title: {
      text: 'Top 5 Societies Distribution',
      left: 'center',
    },
    tooltip: {
      trigger: 'item',
      // Similar to Highcharts' pointFormat; we show {a} (series name), {b} (item name), {c} (value), {d}% (percentage)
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
        // Replicate data labels (e.g., show {b}: {d}%)
        label: {
          formatter: '{b}: {d}%',
        },
        data: this.societies.map(society => ({
          name: society.name,
          value: society.views, // ECharts pie expects "value" (not "y")
        })),
        emphasis: {
          itemStyle: {
            // Slight highlight on hover
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  };
}
