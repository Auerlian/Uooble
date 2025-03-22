import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EChartsOption } from 'echarts';
import { GridComponent } from 'echarts/components';

import * as echarts from 'echarts/core';
import { BarChart, PieChart } from 'echarts/charts';
import { TitleComponent, TooltipComponent, LegendComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';

echarts.use([BarChart, PieChart, TitleComponent, TooltipComponent, LegendComponent, CanvasRenderer, GridComponent]);

interface TimeSeriesPoint {
  label: string;
  count: number;
}

interface SiteWideAnalyticsDTO {
  browserDistribution: Record<string, number>;
  deviceDistribution: Record<string, number>;
  uniqueVisitorsLast7Days: number;
  last7DaysViews: TimeSeriesPoint[];
}

@Component({
  standalone: true,
  selector: 'jhi-sitewide-analytics',
  templateUrl: './sitewide-analytics.component.html',
  styleUrls: ['./sitewide-analytics.component.scss'],
  imports: [NgxEchartsDirective],
  providers: [provideEchartsCore({ echarts })],
})
export class SitewideAnalyticsComponent implements OnInit {
  public chartOptionBar: EChartsOption = {};
  public chartOptionPieBrowsers: EChartsOption = {};
  public chartOptionPieDevices: EChartsOption = {};
  public uniqueVisitors = 0;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<SiteWideAnalyticsDTO>('/api/analytics/admin-statistics').subscribe(data => {
      this.uniqueVisitors = data.uniqueVisitorsLast7Days;

      // Bar chart - views over 7 days
      this.chartOptionBar = {
        color: ['#00aaff'],
        title: { text: 'Views Over Last 7 Days' },
        tooltip: { trigger: 'axis' },
        xAxis: {
          type: 'category',
          data: data.last7DaysViews.map(p => p.label),
          axisLabel: {
            interval: 0,
            rotate: 45,
          },
        },
        yAxis: {
          type: 'value',
        },
        series: [
          {
            name: 'Views',
            type: 'bar',
            data: data.last7DaysViews.map(p => p.count),
          },
        ],
      };

      // Pie chart - browsers
      this.chartOptionPieBrowsers = {
        title: { text: 'Browser Distribution', left: 'center' },
        tooltip: { trigger: 'item' },
        legend: { orient: 'vertical', left: 'left' },
        series: [
          {
            name: 'Browsers',
            type: 'pie',
            radius: '50%',
            data: Object.entries(data.browserDistribution).map(([name, value]) => ({ name, value })),
          },
        ],
      };

      // Pie chart - devices
      this.chartOptionPieDevices = {
        title: { text: 'Device Distribution', left: 'center' },
        tooltip: { trigger: 'item' },
        legend: { orient: 'vertical', left: 'left' },
        series: [
          {
            name: 'Devices',
            type: 'pie',
            radius: '50%',
            data: Object.entries(data.deviceDistribution).map(([name, value]) => ({ name, value })),
          },
        ],
      };

      // eslint-disable-next-line no-console
      console.log(
        'Bar chart labels:',
        data.last7DaysViews.map(p => p.label),
      );

      // eslint-disable-next-line no-console
      console.log(
        'Bar chart counts:',
        data.last7DaysViews.map(p => p.count),
      );
    });
  }
}
