import { Component, Input, QueryList, ViewChildren, ElementRef, AfterViewInit } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';
import { AnalyticsOverviewComponent } from '../overview/analytics-overview.component';
import { AnalyticsLeaderboardComponent } from '../leaderboard/analytics-leaderboard.component';

@Component({
  standalone: true,
  selector: 'jhi-analytics-page',
  imports: [NgIf, NgClass, AnalyticsOverviewComponent, AnalyticsLeaderboardComponent],
  templateUrl: './analytics-page.component.html',
  styleUrls: ['./analytics-page.component.scss'],
})
export class AnalyticsPageComponent implements AfterViewInit {
  @Input() societyId!: number;
  @ViewChildren('tabButton') tabButtons!: QueryList<ElementRef>;

  tabs: ('overview' | 'leaderboard')[] = ['overview', 'leaderboard'];
  activeTab: 'overview' | 'leaderboard' = 'overview';
  private activeTabIndex = 0;

  ngAfterViewInit(): void {
    // Ensure initial tabindex is set correctly
    this.updateTabIndices();
  }

  setTab(tab: 'overview' | 'leaderboard', index: number): void {
    this.activeTab = tab;
    this.activeTabIndex = index;
    this.updateTabIndices(); // Update indices after setting tab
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
      event.preventDefault(); // Prevent default scrolling for arrow keys
      this.setTab(this.tabs[nextIndex], nextIndex);
      // Focus the newly selected tab button
      this.tabButtons.toArray()[nextIndex].nativeElement.focus();
    }
  }

  private updateTabIndices(): void {
    // Use setTimeout to ensure elements are available after ngIf/ngFor updates
    setTimeout(() => {
      this.tabButtons.forEach((button, index) => {
        const tabIndex = index === this.activeTabIndex ? 0 : -1;
        button.nativeElement.setAttribute('tabindex', tabIndex.toString());
      });
    });
  }
}
