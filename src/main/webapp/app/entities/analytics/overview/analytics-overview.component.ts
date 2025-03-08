import { Component } from '@angular/core';
import * as Highcharts from 'highcharts';
import { HighchartsChartModule } from 'highcharts-angular';

@Component({
  standalone: true,
  selector: 'jhi-analytics-overview',
  templateUrl: './analytics-overview.component.html',
  styleUrls: ['./analytics-overview.component.scss'],
  imports: [HighchartsChartModule],
})
export class AnalyticsOverviewComponent {
  // Highcharts reference for the wrapper
  Highcharts: typeof Highcharts = Highcharts;

  // Average time text data
  public averageTime = 5;
  public timeUnit = 'Minutes';

  // Bar chart (page views) configuration using Highcharts
  public selectedTab: 'Days' | 'Weeks' | 'Months' = 'Days';
  public chartOptionsBar: Highcharts.Options = {
    chart: {
      type: 'column',
      height: 350,
      backgroundColor: 'transparent',
    },
    title: {
      text: 'CSS Society Page Views',
      style: {
        fontSize: '32px',
        fontWeight: 'bold',
      },
    },
    xAxis: {
      categories: [],
    },
    yAxis: {
      title: {
        text: 'Page Views',
      },
    },
    series: [{ name: 'Page Views', type: 'column', data: [] }],
  };

  // Line chart (distribution) configuration using Highcharts
  public chartOptionsLine: Highcharts.Options = {
    chart: {
      type: 'spline',
      height: 350,
      backgroundColor: 'transparent',
    },
    title: {
      text: 'Time Spent Distribution',
    },
    xAxis: {
      categories: ['0-1', '1-2', '2-3', '3-4', '4-5', '5-6', '6-7', '7-8', '8-9'],
    },
    yAxis: {
      title: {
        text: 'No. People',
      },
    },
    legend: {
      enabled: false,
    },
    series: [{ name: 'No. People', type: 'spline', data: [5, 15, 20, 35, 40, 30, 25, 15, 10] }],
    tooltip: {
      enabled: true,
    },
    plotOptions: {
      spline: {
        marker: {
          enabled: true,
        },
        lineWidth: 2,
        states: {
          hover: {
            lineWidth: 3,
          },
        },
      },
    },
  };

  // Sample data for each time frame for the bar chart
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
    // Initialize bar chart with default data (Days)
    this.updateChartData();
  }

  // Update bar chart data based on selected tab
  updateChartData(): void {
    const { series, categories } = this.dataByTimeFrame[this.selectedTab];
    this.chartOptionsBar = {
      ...this.chartOptionsBar,
      xAxis: { categories },
      series: [{ name: 'Page Views', type: 'column', data: series }],
    };
  }

  // Handle tab change event
  onTabChange(tab: 'Days' | 'Weeks' | 'Months'): void {
    this.selectedTab = tab;
    this.updateChartData();
  }
}
