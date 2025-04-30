import { Component, AfterViewInit, QueryList, ViewChildren, ElementRef } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';

import UserManagementComponent from 'app/admin/user-management/list/user-management.component';
import { SocietyComponent } from 'app/entities/society/list/society.component';
import { EventComponent } from 'app/entities/event/list/event.component';
import { SitewideAnalyticsComponent } from 'app/entities/analytics/sitewide-analytics/sitewide-analytics.component';

@Component({
  standalone: true,
  selector: 'jhi-team-admin-page',
  imports: [NgIf, NgClass, UserManagementComponent, SocietyComponent, EventComponent, SitewideAnalyticsComponent],
  templateUrl: './team-admin-page.component.html',
  styleUrls: ['./team-admin-page.component.scss'],
})
export class AdminPageComponent implements AfterViewInit {
  // Public properties
  tabs: ('user' | 'society' | 'events' | 'analytics')[] = ['user', 'society', 'events', 'analytics'];
  activeTab: 'user' | 'society' | 'events' | 'analytics' = 'user';

  // ViewChildren (should come before private properties according to common style guides/lint rules)
  @ViewChildren('tabButton') tabButtons!: QueryList<ElementRef>;
  @ViewChildren('tabPanel') tabPanels!: QueryList<ElementRef>;

  // Private properties
  private activeTabIndex = 0;

  ngAfterViewInit(): void {
    this.updateTabIndices();
    // Optionally focus the first tab on init if desired
    // this.tabButtons.first?.nativeElement.focus();
  }

  setTab(tab: 'user' | 'society' | 'events' | 'analytics', index: number): void {
    this.activeTab = tab;
    this.activeTabIndex = index;
    this.updateTabIndices();
    // Optional: focus the corresponding panel after tab selection via click
    // setTimeout(() => this.tabPanels.toArray()[index]?.nativeElement.focus(), 0);
  }

  onKeydown(event: KeyboardEvent): void {
    let nextIndex: number | null = null;

    // Handle tab navigation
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

    // Allow Ctrl+Tab/Ctrl+Shift+Tab for browser tab switching if needed
    // (Usually not necessary to handle explicitly unless preventing default)
  }

  private updateTabIndices(): void {
    setTimeout(() => {
      this.tabButtons.forEach((button, index) => {
        button.nativeElement.setAttribute('tabindex', index === this.activeTabIndex ? '0' : '-1');
      });
      // Ensure panels also have correct tabindex (only active panel potentially focusable, though content inside takes precedence)
      this.tabPanels.forEach((panel, index) => {
        // Panel itself remains focusable with 0 if active, -1 otherwise, to enter it from the tab.
        // Once inside, Tab key navigates elements within the panel.
        panel.nativeElement.setAttribute('tabindex', index === this.activeTabIndex ? '0' : '-1');
      });
    });
  }
}
