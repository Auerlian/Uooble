import { Component } from '@angular/core';
import { EChartsOption } from 'echarts';

import * as echarts from 'echarts/core';
import { BarChart, LineChart } from 'echarts/charts';
import { GridComponent, TitleComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';

echarts.use([BarChart, LineChart, GridComponent, TitleComponent, TooltipComponent, CanvasRenderer]);

type TimeFrame = 'Days' | 'Weeks' | 'Months';

@Component({
  standalone: true,
  selector: 'jhi-analytics-overview',
  templateUrl: './analytics-overview.component.html',
  styleUrls: ['./analytics-overview.component.scss'],
  imports: [NgxEchartsDirective],
  providers: [provideEchartsCore({ echarts })],
})
export class AnalyticsOverviewComponent {
  // --- Public fields (placed before private fields) ---
  public averageTime = 5;
  public timeUnit = 'Minutes';

  public selectedTab: TimeFrame = 'Days';

  // Bar chart option (initialized with "Days")
  public chartOptionBar: EChartsOption = {
    color: ['#008ffb'],
    title: { text: 'Views Over Time' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: 'Views',
        type: 'bar',
        data: [10, 20, 30, 40, 50, 60, 70],
      },
    ],
  };

  // Line chart option (dummy data)
  public chartOptionLine: EChartsOption = {
    color: ['#008ffb'],
    title: { text: 'Distribution of Time on Pages' },
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: ['0-1', '1-2', '2-3', '3-4', '4-5', '5-6', '6-7', '7-8', '8-9'],
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: 'No. People',
        type: 'line',
        data: [5, 15, 20, 35, 40, 30, 25, 15, 10],
        smooth: true,
      },
    ],
  };

  // --- Private fields (after public fields) ---
  private dataByTimeFrame: Record<TimeFrame, { categories: string[]; series: number[] }> = {
    Days: {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      series: [10, 20, 30, 40, 50, 60, 70],
    },
    Weeks: {
      categories: ['W/C 10/02', 'W/C 17/02', 'W/C 24/02', 'W/C 03/03'],
      series: [100, 200, 150, 300],
    },
    Months: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      series: [400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400, 1500],
    },
  };

  // --- Public methods (after fields) ---
  public onTabChange(tab: TimeFrame): void {
    this.selectedTab = tab;
    this.updateBarChart();
  }

  // --- Private methods (last) ---
  private updateBarChart(): void {
    const { categories, series } = this.dataByTimeFrame[this.selectedTab];

    // If xAxis is an array, use the first item; otherwise, use the object
    let oldXAxis: any;
    if (Array.isArray(this.chartOptionBar.xAxis)) {
      oldXAxis = this.chartOptionBar.xAxis[0];
    } else {
      oldXAxis = this.chartOptionBar.xAxis;
    }

    // If series is an array, use the first item; otherwise, use the object
    let oldSeries: any;
    if (Array.isArray(this.chartOptionBar.series)) {
      oldSeries = this.chartOptionBar.series[0];
    } else {
      oldSeries = this.chartOptionBar.series;
    }

    // Overwrite the bar chart configuration
    this.chartOptionBar = {
      ...this.chartOptionBar,
      xAxis: {
        ...oldXAxis,
        data: categories,
      },
      series: [
        {
          ...oldSeries,
          data: series,
        },
      ],
    };
  }
}
