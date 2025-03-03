import { Component } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ApexAxisChartSeries, ApexChart, ApexXAxis, ApexTitleSubtitle, ApexPlotOptions } from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  title: ApexTitleSubtitle;
  plotOptions: ApexPlotOptions; // Removed the "?" so it's no longer optional
};

@Component({
  standalone: true,
  selector: 'jhi-analytics-overview',
  templateUrl: './analytics-overview.component.html',
  imports: [NgApexchartsModule],
})
export class AnalyticsOverviewComponent {
  public chartOptions: ChartOptions = {
    series: [
      {
        name: 'Sales',
        data: [30, 40, 45, 50, 49, 60, 70, 91],
      },
    ],
    chart: {
      type: 'bar',
      height: 350,
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
      },
    },
    title: {
      text: 'Bar Chart Example',
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    },
  };
}
