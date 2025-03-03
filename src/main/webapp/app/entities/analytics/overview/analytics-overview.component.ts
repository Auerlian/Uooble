import { Component } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ApexAxisChartSeries, ApexChart, ApexXAxis, ApexTitleSubtitle, ApexPlotOptions, ApexStroke, ApexTooltip } from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  title: ApexTitleSubtitle;
  plotOptions: ApexPlotOptions;
};

export type DistributionChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  title: ApexTitleSubtitle;
  stroke: ApexStroke;
  tooltip: ApexTooltip;
};

@Component({
  standalone: true,
  selector: 'jhi-analytics-overview',
  templateUrl: './analytics-overview.component.html',
  styleUrls: ['./analytics-overview.component.scss'],
  imports: [NgApexchartsModule],
})
export class AnalyticsOverviewComponent {
  public averageTime = 5; // sample value
  public timeUnit = 'Minutes';

  public distributionChartOptions: DistributionChartOptions = {
    series: [
      {
        name: 'No. People',
        data: [5, 15, 20, 35, 40, 30, 25, 15, 10],
      },
    ],
    chart: {
      type: 'line',
      height: 350,
      zoom: {
        enabled: false,
      },
    },
    stroke: {
      curve: 'smooth',
    },
    title: {
      text: 'Time Spent Distribution',
    },
    xaxis: {
      categories: ['0-1', '1-2', '2-3', '3-4', '4-5', '5-6', '6-7', '7-8', '8-9'],
    },
    tooltip: {
      enabled: true,
    },
  };

  // Bar Chart

  public selectedTab: 'Days' | 'Weeks' | 'Months' = 'Days';

  public chartOptions: ChartOptions = {
    series: [
      {
        name: 'Page Views',
        data: [],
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
      text: 'XXX Society Page Views',
    },
    xaxis: {
      categories: [],
    },
  };

  // Sample data for each time frame
  private dataByTimeFrame = {
    Days: {
      series: [10, 20, 30, 40, 50, 60, 70],
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    Weeks: {
      series: [100, 200, 150, 300],
      categories: ['W/C 10/02/2025', 'W/C 17/02/2025', 'W/C 24/02/2025', 'W/C 03/03/2025'],
    },
    Months: {
      series: [400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400, 1500],
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
  };

  constructor() {
    // Initialize chart with default time frame (Days)
    this.updateChartData();
  }

  // Call this method when a new tab is selected
  updateChartData(): void {
    const { series, categories } = this.dataByTimeFrame[this.selectedTab];
    this.chartOptions.series = [{ name: 'Page Views', data: series }];
    this.chartOptions.xaxis = { categories };
  }

  // Called when user clicks a tab
  onTabChange(tab: 'Days' | 'Weeks' | 'Months'): void {
    this.selectedTab = tab;
    this.updateChartData();
  }
}
