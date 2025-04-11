import { Component } from '@angular/core';
import { NgIf, NgClass } from '@angular/common';

import UserManagementComponent from 'app/admin/user-management/list/user-management.component';
import { SocietyComponent } from 'app/entities/society/list/society.component';
import { EventComponent } from 'app/entities/event/list/event.component';
import { SitewideAnalyticsComponent } from 'app/entities/analytics/sitewide-analytics/sitewide-analytics.component';
import { s } from '@fullcalendar/core/internal-common';

@Component({
  standalone: true,
  selector: 'jhi-team-admin-page',
  imports: [NgIf, NgClass, UserManagementComponent, SocietyComponent, EventComponent, SitewideAnalyticsComponent],
  templateUrl: './team-admin-page.component.html',
  styleUrls: ['./team-admin-page.component.scss'],
})
export class AdminPageComponent {
  activeTab: 'user' | 'society' | 'events' | 'analytics' = 'user';

  setTab(tab: 'user' | 'society' | 'events' | 'analytics'): void {
    this.activeTab = tab;
  }
}
