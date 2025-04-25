// src/main/webapp/app/entities/society-admin/society-admin.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

import { AnalyticsTrackerWrapperComponent } from '../analytics/analytics-tracker-wrapper/analytics-tracker-wrapper.component';
import { SocietyHeaderComponent } from '../society/header/society-header.component';
import { SocietyNavComponent } from '../society/nav/society-nav.component';
import { SocietyUpdateComponent } from '../society/update/society-update.component';
import { EventUpdateComponent } from '../event/update/event-update.component';
import { AnalyticsPageComponent } from '../analytics/page/analytics-page.component';

import { ISociety } from 'app/entities/society/society.model';
import { IEvent } from 'app/entities/event/event.model';
import { ISocietyMembership } from 'app/entities/society-membership/society-membership.model';
import { SocietyService } from 'app/entities/society/service/society.service';

@Component({
  selector: 'jhi-society-admin',
  standalone: true,
  imports: [
    CommonModule,
    AnalyticsTrackerWrapperComponent,
    SocietyHeaderComponent,
    SocietyNavComponent,
    SocietyUpdateComponent,
    EventUpdateComponent,
    AnalyticsPageComponent,
  ],
  templateUrl: './society-admin.component.html',
  styleUrls: ['./society-admin.component.scss'],
})
export class SocietyAdminComponent implements OnInit {
  pageId = Date.now();
  society?: ISociety;

  isMember = false;
  membershipId: number | null = null;
  // you can re-enable this if you wire up favorites
  isFavorite = false;

  sticky = false;
  showContactPopup = false;

  soc!: ISociety;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private societyService: SocietyService,
  ) {}

  ngOnInit(): void {
    // support both /society-admin/123 and /society-admin?id=123
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id') ?? params.get('societyId');
      if (!idParam) return;

      const id = Number(idParam);
      this.societyService.find(id).subscribe(resp => {
        this.society = resp.body!;

        // pick out any membership entity where membership===true
        const member: ISocietyMembership | undefined = this.society.memberships?.find(m => m.membership);
        this.membershipId = member?.id ?? null;
        this.isMember = !!member;

        // if you expose `favoritebyuser` on ISociety and know current user,
        // you could do something similar here for isFavorite.
      });
    });
  }

  // UI helpers
  toggleContactPopup(): void {
    this.showContactPopup = !this.showContactPopup;
  }

  toggleMembership(): void {
    this.isMember = !this.isMember;
    // TODO: call your SocietyMembershipService to join/leave,
    //       then refresh `this.society!.memberships`
  }

  toggleFavorite(): void {
    this.isFavorite = !this.isFavorite;
    // TODO: call your favorite service here
  }

  goToMembership(): void {
    if (this.membershipId != null) {
      this.router.navigate(['/membership', this.membershipId]);
    }
  }

  // Callbacks from child components
  onSocietyUpdated(updated: ISociety): void {
    this.society = updated;
  }

  onEventCreated(event: IEvent): void {
    this.society?.events?.unshift(event);
  }
}
