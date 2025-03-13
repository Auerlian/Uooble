import { Component } from '@angular/core';
import { EChartsCoreOption } from 'echarts/core';

// ECharts core + charts/components
import * as echarts from 'echarts/core';
import { BarChart, LineChart } from 'echarts/charts';
import { GridComponent, TitleComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

// NgxEcharts directive + provider
import { NgxEchartsDirective, provideEchartsCore } from 'ngx-echarts';

// Register required ECharts components
echarts.use([BarChart, LineChart, GridComponent, TitleComponent, TooltipComponent, CanvasRenderer]);

@Component({
  standalone: true,
  selector: 'jhi-analytics-overview',
  templateUrl: './analytics-overview.component.html',
  styleUrls: ['./analytics-overview.component.scss'],
  imports: [NgxEchartsDirective],
  providers: [provideEchartsCore({ echarts })],
})
export class AnalyticsOverviewComponent {
  // Display text for average user time
  public averageTime = 5;
  public timeUnit = 'Minutes';

  // Bar chart (dummy data), full width on top
  public chartOptionBar: EChartsCoreOption = {
    title: {
      text: 'Dummy Bar Chart',
    },
    tooltip: {
      trigger: 'axis',
    },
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

  // Line chart (dummy data), displayed to the right of the average-time text
  public chartOptionLine: EChartsCoreOption = {
    title: {
      text: 'Dummy Line Chart',
    },
    tooltip: {
      trigger: 'axis',
    },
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
      },
    ],
  };
}
