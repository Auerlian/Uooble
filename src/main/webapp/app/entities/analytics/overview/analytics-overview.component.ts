import { Component } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ApexAxisChartSeries, ApexChart, ApexXAxis, ApexTitleSubtitle, ApexPlotOptions } from 'ng-apexcharts';

export type ChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  title: ApexTitleSubtitle;
  plotOptions: ApexPlotOptions;
};

@Component({
  standalone: true,
  selector: 'jhi-analytics-overview',
  templateUrl: './analytics-overview.component.html',
  styleUrls: ['./analytics-overview.component.scss'],
  imports: [NgApexchartsModule],
})
export class AnalyticsOverviewComponent {
  // Holds the currently selected time frame tab
  public selectedTab: 'Days' | 'Weeks' | 'Months' = 'Days';

  // Define chart options; we'll update the series and x-axis categories based on the selected tab
  public chartOptions: ChartOptions = {
    series: [
      {
        name: 'Sales',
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
      text: 'Sales Data',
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
      categories: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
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
    this.chartOptions.series = [{ name: 'Sales', data: series }];
    this.chartOptions.xaxis = { categories };
  }

  // Called when user clicks a tab
  onTabChange(tab: 'Days' | 'Weeks' | 'Months'): void {
    this.selectedTab = tab;
    this.updateChartData();
  }
}
