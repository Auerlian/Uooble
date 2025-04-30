import { Component, Input, OnInit, ViewChildren, QueryList, ElementRef, AfterViewInit } from '@angular/core';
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
export class AnalyticsOverviewComponent implements OnInit, AfterViewInit {
  @Input() societyId!: number;
  @ViewChildren('tabButton') tabButtons!: QueryList<ElementRef>;

  public averageTime = 0;
  public timeUnit = 'Seconds';
  public selectedTab: TimeFrame = 'Days';
  public averageTimeLabel = '';

  public chartOptionBar: EChartsOption = {};
  public chartOptionLine: EChartsOption = {};

  private readonly tabs: TimeFrame[] = ['Days', 'Weeks', 'Months'];
  private activeTabIndex = 0; // Index for 'Days'

  private dataByTimeFrame: Record<TimeFrame, { categories: string[]; series: number[] }> = {
    Days: { categories: [], series: [] },
    Weeks: { categories: [], series: [] },
    Months: { categories: [], series: [] },
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadAnalytics();
  }

  ngAfterViewInit(): void {
    this.updateTabIndices();
  }

  public onTabChange(tab: TimeFrame, index: number): void {
    this.selectedTab = tab;
    this.activeTabIndex = index;
    this.updateBarChart();
    this.updateTabIndices();
  }

  onKeydown(event: KeyboardEvent): void {
    let nextIndex: number | null = null;

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = (this.activeTabIndex + 1) % this.tabs.length;
        break;
      case 'ArrowLeft':
        nextIndex = (this.activeTabIndex - 1 + this.tabs.length) % this.tabs.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = this.tabs.length - 1;
        break;
    }

    if (nextIndex !== null && nextIndex !== this.activeTabIndex) {
      event.preventDefault();
      this.onTabChange(this.tabs[nextIndex], nextIndex);
      // Focus the newly selected tab button
      this.tabButtons.toArray()[nextIndex].nativeElement.focus();
    }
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
      this.updateAverageTimeLabel();

      // Update both charts
      this.updateBarChart();
      this.updateLineChart(data.timeSpentDistributionBins);
    });
  }

  private updateAverageTimeLabel(): void {
    this.averageTimeLabel = `Users stay for an average of ${this.averageTime} ${this.timeUnit}`;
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
          label: {
            formatter: params => `Value for ${String(params.name)}: ${String(params.value)}`,
            show: false,
          },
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
          label: {
            formatter: params => `Value for ${String(params.name)}: ${String(params.value)}`,
            show: false,
          },
        },
      ],
    };
  }

  private updateTabIndices(): void {
    setTimeout(() => {
      this.tabButtons.forEach((button, index) => {
        const tabIndex = index === this.activeTabIndex ? 0 : -1;
        button.nativeElement.setAttribute('tabindex', tabIndex.toString());
      });
    });
  }
}
