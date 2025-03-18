import { Component, Input, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EChartsOption } from 'echarts';

import * as echarts from 'echarts/core';
import { BarChart, LineChart } from 'echarts/charts';
import { GridComponent, TitleComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';

echarts.use([BarChart, LineChart, GridComponent, TitleComponent, TooltipComponent, CanvasRenderer]);

type TimeFrame = 'Days' | 'Weeks' | 'Months';

interface TimeSeriesPoint {
  label: string;
  count: number;
}

interface TimeBin {
  rangeStart: number;
  rangeEnd: number;
  count: number;
}

interface SocietyAnalyticsDTO {
  last7DaysViews: TimeSeriesPoint[];
  last4WeeksViews: TimeSeriesPoint[];
  last12MonthsViews: TimeSeriesPoint[];
  averageTimeSpentSeconds: number;
  timeSpentDistributionBins: TimeBin[];
}

@Component({
  standalone: true,
  selector: 'jhi-analytics-overview',
  templateUrl: './analytics-overview.component.html',
  styleUrls: ['./analytics-overview.component.scss'],
  imports: [NgxEchartsDirective],
  providers: [provideEchartsCore({ echarts })],
})
export class AnalyticsOverviewComponent implements OnInit {
  @Input() societyId!: number;

  public averageTime = 0;
  public timeUnit = 'Seconds';
  public selectedTab: TimeFrame = 'Days';

  public chartOptionBar: EChartsOption = {};
  public chartOptionLine: EChartsOption = {};

  private dataByTimeFrame: Record<TimeFrame, { categories: string[]; series: number[] }> = {
    Days: { categories: [], series: [] },
    Weeks: { categories: [], series: [] },
    Months: { categories: [], series: [] },
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadAnalytics();
  }

  public onTabChange(tab: TimeFrame): void {
    this.selectedTab = tab;
    this.updateBarChart();
  }

  private loadAnalytics(): void {
    this.http.get<SocietyAnalyticsDTO>(`/api/analytics/society-statistics/${this.societyId}`).subscribe(data => {
      // Populate timeframes
      this.dataByTimeFrame.Days = {
        categories: data.last7DaysViews.map(d => d.label),
        series: data.last7DaysViews.map(d => d.count),
      };
      this.dataByTimeFrame.Weeks = {
        categories: data.last4WeeksViews.map(d => d.label),
        series: data.last4WeeksViews.map(d => d.count),
      };
      this.dataByTimeFrame.Months = {
        categories: data.last12MonthsViews.map(d => d.label),
        series: data.last12MonthsViews.map(d => d.count),
      };

      // Convert average time to minutes if long
      if (data.averageTimeSpentSeconds > 90) {
        this.averageTime = Math.round(data.averageTimeSpentSeconds / 60);
        this.timeUnit = 'Minutes';
      } else {
        this.averageTime = Math.round(data.averageTimeSpentSeconds);
        this.timeUnit = 'Seconds';
      }

      // Update both charts
      this.updateBarChart();
      this.updateLineChart(data.timeSpentDistributionBins);
    });
  }

  private updateBarChart(): void {
    const { categories, series } = this.dataByTimeFrame[this.selectedTab];

    this.chartOptionBar = {
      color: ['#008ffb'],
      title: { text: 'Views Over Time' },
      tooltip: { trigger: 'axis' },
      xAxis: {
        type: 'category',
        data: categories,
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          name: 'Views',
          type: 'bar',
          data: series,
        },
      ],
    };
  }

  private updateLineChart(bins: TimeBin[]): void {
    const labels = bins.map(bin => `${bin.rangeStart}-${bin.rangeEnd}s`);
    const values = bins.map(bin => bin.count);

    this.chartOptionLine = {
      color: ['#008ffb'],
      title: { text: 'Distribution of Time on Pages' },
      tooltip: { trigger: 'axis' },
      xAxis: {
        type: 'category',
        data: labels,
      },
      yAxis: {
        type: 'value',
      },
      series: [
        {
          name: 'No. People',
          type: 'line',
          data: values,
          smooth: true,
        },
      ],
    };
  }
}
