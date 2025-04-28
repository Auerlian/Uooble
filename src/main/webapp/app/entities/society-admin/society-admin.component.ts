// society-admin.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SocietyService } from '../society/service/society.service';
import { EventService } from '../event/service/event.service';
import { SocietyMembershipService } from '../society-membership/service/society-membership.service';
import { SocietyFeedbackService } from '../society-feedback/service/society-feedback.service';

import { ISociety } from '../society/society.model';
import { IEvent } from '../event/event.model';
import { ISocietyMembership } from '../society-membership/society-membership.model';
import { ISocietyFeedback } from '../society-feedback/society-feedback.model';
import { AnalyticsPageComponent } from '../analytics/page/analytics-page.component';

@Component({
  selector: 'jhi-society-admin',
  templateUrl: './society-admin.component.html',
  styleUrls: ['./society-admin.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    AnalyticsPageComponent,
    // for routerLink / navigate
  ],
  standalone: true,
})
export class SocietyAdminComponent implements OnInit {
  societyId!: number;
  society: ISociety | null = null;
  detailsForm!: FormGroup;

  // for the manual tabs:
  tabs = ['Details', 'Events', 'Analytics', 'Members', 'Feedback'];
  selectedTab = this.tabs[0];

  events: IEvent[] = [];
  memberships: ISocietyMembership[] = [];
  feedbacks: ISocietyFeedback[] = [];

  totalMembers = 0;
  totalEvents = 0;
  averageRating = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private societyService: SocietyService,
    private eventService: EventService,
    private membershipService: SocietyMembershipService,
    private feedbackService: SocietyFeedbackService,
  ) {}

  ngOnInit(): void {
    this.societyId = +this.route.snapshot.paramMap.get('id')!;
    this.buildForm();
    this.loadAll();
  }

  selectTab(tab: string): void {
    this.selectedTab = tab;
  }

  saveDetails(): void {
    if (this.detailsForm.invalid || !this.society) {
      return;
    }
    const updated: ISociety = { ...this.society, ...this.detailsForm.value };
    this.societyService.update(updated).subscribe(() => this.loadAll());
  }

  createEvent(): void {
    void this.router.navigate(['/event/new'], { queryParams: { societyId: this.societyId } });
  }

  editEvent(ev: IEvent): void {
    void this.router.navigate(['/event', ev.id, 'edit']);
  }

  removeMember(m: ISocietyMembership): void {
    const name = m.user?.username ?? 'that user';
    if (confirm(`Remove membership for ${name}?`)) {
      this.membershipService.delete(m.id).subscribe(() => this.loadAll());
    }
  }

  deleteFeedback(f: ISocietyFeedback): void {
    if (confirm(`Delete feedback from ${f.createdDate?.toLocaleString() || 'unknown date'}?`)) {
      this.feedbackService.delete(f.id).subscribe(() => this.loadAll());
    }
  }

  private buildForm(): void {
    this.detailsForm = this.fb.group({
      title: ['', Validators.required],
      tagline: [''],
      description: [''],
      email: ['', [Validators.required, Validators.email]],
      searchInfo: [''],
      website: [''],
      category: ['OTHER'],
      active: [true],
      keywords: [''],
    });
  }

  private loadAll(): void {
    // Society
    this.societyService.find(this.societyId).subscribe(res => {
      this.society = res.body;
      if (this.society) {
        this.detailsForm.patchValue(this.society);
      }
    });

    // Events
    this.eventService.query({ 'societyId.equals': this.societyId }).subscribe(res => {
      this.events = res.body ?? [];
      this.totalEvents = this.events.length;
    });

    // Memberships
    this.membershipService.query({ 'societyId.equals': this.societyId }).subscribe(res => {
      this.memberships = res.body ?? [];
      this.totalMembers = this.memberships.length;
    });

    // Feedback
    this.feedbackService.query({ 'societyId.equals': this.societyId }).subscribe(res => {
      this.feedbacks = res.body ?? [];
      this.computeAverageRating();
    });
  }

  private computeAverageRating(): void {
    const ratings = this.feedbacks.map(f => f.rating).filter((r): r is number => r != null);
    this.averageRating = ratings.length ? ratings.reduce((sum, r) => sum + r, 0) / ratings.length : 0;
  }
}
