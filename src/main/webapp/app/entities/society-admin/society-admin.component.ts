// society-admin.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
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
import { ISocialMediaProfile } from '../social-media-profile/social-media-profile.model';
import { SocialMediaPlatform } from '../enumerations/social-media-platform.model';
import { SocialMediaProfileService } from '../social-media-profile/service/social-media-profile.service';
import { NewSocialMediaProfile } from '../social-media-profile/social-media-profile.model';
import { EMPTY, forkJoin } from 'rxjs';
import { catchError, take } from 'rxjs/operators';
import { TeamAdminService } from '../team-admin/service/team-admin.service';
import { AccountService } from 'app/core/auth/account.service';
import { TagService } from '../tag/service/tag.service';
import { ITag } from '../tag/tag.model';

@Component({
  selector: 'jhi-society-admin',
  templateUrl: './society-admin.component.html',
  styleUrls: ['./society-admin.component.scss'],
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterModule, AnalyticsPageComponent],
  standalone: true,
})
export class SocietyAdminComponent implements OnInit {
  societyId!: number;
  society: ISociety | null = null;
  detailsForm!: FormGroup;
  socialMediaForm!: FormGroup;

  // for the manual tabs:
  tabs = ['Details', 'Events', 'Social Media', 'Members', 'Feedback', 'Analytics'];
  selectedTab = this.tabs[0];

  events: IEvent[] = [];
  memberships: ISocietyMembership[] = [];
  feedbacks: ISocietyFeedback[] = [];
  socialMediaProfiles: ISocialMediaProfile[] = [];
  socialMediaPlatforms = Object.values(SocialMediaPlatform);

  totalMembers = 0;
  totalEvents = 0;
  averageRating = 0;

  userId = -1;
  societyAdmins: { id: number }[] = [];
  isAdmin = false;
  globalAdmin = false;

  // Tag Management Properties
  allTags: ITag[] = [];
  currentTags: ITag[] = [];
  tagInput = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private http: HttpClient,
    private societyService: SocietyService,
    private teamAdminService: TeamAdminService,
    private eventService: EventService,
    private membershipService: SocietyMembershipService,
    private feedbackService: SocietyFeedbackService,
    private socialMediaService: SocialMediaProfileService,
    private accountService: AccountService,
    private tagService: TagService,
  ) {}

  ngOnInit(): void {
    this.societyId = +this.route.snapshot.paramMap.get('id')!;
    this.accountService
      .getAuthenticationState()
      .pipe(take(1))
      .subscribe(account => {
        this.globalAdmin =
          Array.isArray(account?.authorities) &&
          account.authorities.some((auth: any) => (typeof auth === 'string' ? auth === 'ROLE_ADMIN' : auth.name === 'ROLE_ADMIN'));

        if (this.globalAdmin) {
          this.isAdmin = true;
          this.buildForm();
          this.buildSocialMediaForm();
          this.loadAll();
        } else {
          this.initSocietyAdminChecks();
        }
      });
  }

  selectTab(tab: string): void {
    this.selectedTab = tab;
  }

  saveDetails(): void {
    if (this.detailsForm.invalid || !this.society) {
      return;
    }
    const updated: ISociety = {
      ...this.society,
      ...this.detailsForm.value,
      tags: this.currentTags,
    };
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

  addSocialMedia(): void {
    if (this.socialMediaForm.invalid) {
      return;
    }

    const type = this.socialMediaForm.get('type')!.value as SocialMediaPlatform;
    const rawUrl = this.socialMediaForm.get('url')!.value as string;
    let formattedUrl = rawUrl.trim();
    if (!/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = `https://${formattedUrl}`;
    }

    const newProfile: NewSocialMediaProfile = {
      id: null,
      type,
      url: formattedUrl,
      society: { id: this.societyId } as any,
    };

    this.socialMediaService.create(newProfile).subscribe(() => {
      this.socialMediaForm.reset();
      this.loadAll();
    });
  }

  deleteSocialMedia(smp: ISocialMediaProfile): void {
    if (confirm(`Delete ${smp.type} profile?`)) {
      this.socialMediaService.delete(smp.id).subscribe(() => this.loadAll());
    }
  }

  // --- Tag Management Methods ---

  addTag(): void {
    const tagName = this.tagInput.trim().toLowerCase();
    if (!tagName) return;

    const tagToAdd = this.allTags.find(t => t.label?.toLowerCase() === tagName);

    if (tagToAdd && !this.currentTags.some(t => t.id === tagToAdd.id)) {
      this.currentTags.push(tagToAdd);
      // Optionally: Save immediately or wait for Save Details button
      // this.saveDetails(); // Example: if you want immediate save
    }
    this.tagInput = ''; // Clear input
  }

  removeTag(tagToRemove: ITag): void {
    this.currentTags = this.currentTags.filter(t => t.id !== tagToRemove.id);
    // Optionally: Save immediately or wait for Save Details button
    // this.saveDetails(); // Example: if you want immediate save
  }

  // --- End Tag Management Methods ---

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

  // src/main/webapp/app/entities/society-admin/society-admin.component.ts

  private buildSocialMediaForm(): void {
    this.socialMediaForm = this.fb.group({
      type: [null, Validators.required],
      url: ['', Validators.required],
    });
  }

  private loadAll(): void {
    // Load all available tags
    this.tagService.query().subscribe(res => {
      this.allTags = res.body ?? [];
    });

    // Society
    this.societyService.find(this.societyId).subscribe(res => {
      this.society = res.body;
      if (this.society) {
        this.detailsForm.patchValue(this.society);
        this.currentTags = [...(this.society.tags ?? [])];
      }
    });

    // Events
    this.eventService.query().subscribe(res => {
      const all = res.body ?? [];
      this.events = all.filter(e => e.society?.id === this.societyId);
      this.totalEvents = this.events.length;
    });

    // Social media profiles
    this.socialMediaService.query().subscribe(res => {
      const all = res.body ?? [];
      this.socialMediaProfiles = all.filter(smp => smp.society?.id === this.societyId);
    });

    // Memberships
    this.membershipService.query().subscribe(res => {
      const all = res.body ?? [];
      this.memberships = all.filter(m => m.society?.id === this.societyId);
      this.totalMembers = this.memberships.length;
    });

    // Feedback
    this.feedbackService.query().subscribe(res => {
      const all = res.body ?? [];
      this.feedbacks = all.filter(f => f.society?.id === this.societyId);
      this.computeAverageRating();
    });
  }

  private computeAverageRating(): void {
    const ratings = this.feedbacks.map(f => f.rating).filter((r): r is number => r != null);
    this.averageRating = ratings.length ? ratings.reduce((sum, r) => sum + r, 0) / ratings.length : 0;
  }

  private initSocietyAdminChecks(): void {
    this.http
      .get<{ id: number }>('/api/team-pro-users/me')
      .pipe(
        take(1),
        catchError(() => {
          // not even a Team-Pro user → redirect out
          this.router.navigate(['/society', this.societyId, 'view']);
          return EMPTY;
        }),
      )
      .subscribe(me => {
        this.userId = me.id;

        forkJoin({
          membership: this.http.get<{ membership: boolean; societyrank?: string }>(`/api/society-memberships/status/${this.societyId}`),
          admins: this.societyService.getSocietyAdmins(this.societyId),
        }).subscribe(({ membership, admins }) => {
          const isSocAdm = !!membership.societyrank && membership.societyrank !== 'NORMAL';
          // only those returned by getSocietyAdmins for THIS society count
          const isSysAdm = (admins.body ?? []).some(u => u.id === this.userId);

          this.isAdmin = isSocAdm || isSysAdm;
          if (!this.isAdmin) {
            // kick out non-admins
            this.router.navigate(['/society', this.societyId, 'view']);
            return;
          }

          // real admins only get here
          this.buildForm();
          this.buildSocialMediaForm();
          this.loadAll();
        });
      });
  }
}
