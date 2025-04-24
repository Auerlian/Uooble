// File: src/main/webapp/app/entities/society/detail/society-detail.component.ts
import { Component, Input, OnChanges, SimpleChanges, ChangeDetectionStrategy, ChangeDetectorRef, HostListener } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import SharedModule from 'app/shared/shared.module';
import { DataUtils } from 'app/core/util/data-util.service';
import { ISociety } from '../society.model';
import { ISocietyFeedback } from '../../society-feedback/society-feedback.model';
import { SocietyCalendarComponent } from '../calendar/society-calendar.component';
import { AnalyticsTrackerWrapperComponent } from 'app/entities/analytics/analytics-tracker-wrapper/analytics-tracker-wrapper.component';
import { RatingStarsComponent } from 'app/shared/rating-stars/rating-stars.component';
import { SocialMediaProfileService } from 'app/entities/social-media-profile/service/social-media-profile.service';
import { ISocialMediaProfile } from 'app/entities/social-media-profile/social-media-profile.model';
import { IconDefinition, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faDiscord, faInstagram, faFacebook, faTwitter, faWhatsapp, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faGlobe, faEnvelope, faStar } from '@fortawesome/free-solid-svg-icons';
import { PageService } from 'app/entities/page/service/page.service';
import dayjs from 'dayjs';
import { SocietyContactCardComponent } from '../contact-card/society-contact-card.component';
import { SocietyContactSheetComponent } from '../contact-sheet/society-contact-sheet.component';
import { SocietyHeaderComponent } from '../header/society-header.component';

interface ContactItem {
  type: string;
  href: string;
  display: string;
}

@Component({
  standalone: true,
  selector: 'jhi-society-detail',
  templateUrl: './society-detail.component.html',
  styleUrls: ['./society-detail.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SharedModule,
    RouterModule,
    ReactiveFormsModule,
    AnalyticsTrackerWrapperComponent,
    RatingStarsComponent,
    SocietyCalendarComponent,
    SocietyContactCardComponent,
    SocietyContactSheetComponent,
    SocietyHeaderComponent,
  ],
})
export class SocietyDetailComponent implements OnChanges {
  @Input() society: ISociety | null = null;

  pageId?: number;
  isMember = false;
  membershipId: number | null = null;
  membershipStartTime: string | null = null;
  isAdmin = false;
  isFavorite = false;
  userId = -1;

  socialMediaProfiles: ISocialMediaProfile[] = [];
  showContactPopup = false;
  sticky = false;

  feedbackForm = this.fb.group({
    comment: [''],
    rating: [0, Validators.required],
  });

  readonly faStar = faStar;
  private readonly stickyThreshold = 142;

  constructor(
    private cdr: ChangeDetectorRef,
    private http: HttpClient,
    private pageService: PageService,
    private smService: SocialMediaProfileService,
    private fb: FormBuilder,
    private router: Router,
    private dataUtils: DataUtils,
    iconLib: FaIconLibrary,
  ) {
    iconLib.addIcons(faDiscord, faInstagram, faFacebook, faTwitter, faWhatsapp, faYoutube, faGlobe, faEnvelope, faStar);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.society?.id) {
      const id = this.society.id;

      this.loadPageDetails(id);
      this.loadMembershipStatus(id);
      this.loadSocialMediaProfiles(id);
      this.loadFeedbacks(id);

      if (this.isLoggedIn()) {
        this.loadUserFavorites();
      } else {
        this.userId = -1;
        this.isFavorite = false;
      }

      this.cdr.markForCheck();
    }
  }

  /** Fetches social-media profiles for this society */

  submitFeedback(): void {
    if (this.feedbackForm.invalid || !this.society?.id) {
      return;
    }
    const payload = {
      comment: this.feedbackForm.value.comment,
      rating: this.feedbackForm.value.rating,
      societyId: this.society.id,
    };
    this.http.post('/api/society-feedbacks', payload).subscribe(() => {
      this.loadFeedbacks(this.society!.id);
      this.feedbackForm.reset({ comment: '', rating: null });
    });
  }

  formatForDatePipe(d?: dayjs.Dayjs | string | null): Date | string | null {
    return d == null ? null : typeof d === 'string' ? d : d.toDate();
  }

  public isLoggedIn(): boolean {
    return !!localStorage.getItem('authenticationToken');
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.sticky = (window.scrollY || document.documentElement.scrollTop) > this.stickyThreshold;
  }

  public toggleContactPopup(): void {
    this.showContactPopup = !this.showContactPopup;
  }

  public toggleFavorite(): void {
    if (!this.society?.id) return;
    if (!this.isLoggedIn()) {
      alert('Please log in to manage favorites.');
      return;
    }
    const url = `/api/team-pro-users/${this.userId}/favorites/${this.society.id}`;
    const req = this.isFavorite ? this.http.delete(url) : this.http.post(url, {});
    req.subscribe(() => (this.isFavorite = !this.isFavorite));
  }

  public toggleMembership(): void {
    if (!this.isLoggedIn() || !this.society?.id) {
      alert('Please log in to join or change membership.');
      return;
    }
    this.http
      .post<{
        id: number;
        membership: boolean;
        joiningTime?: string;
      }>(`/api/society-memberships/toggle`, { societyId: this.society.id })
      .subscribe(res => {
        this.isMember = res.membership;
        this.membershipStartTime = res.joiningTime ?? null;
        this.membershipId = res.id;
      });
  }

  public goToMembership(): void {
    if (this.membershipId != null) {
      this.router.navigate(['/society-membership', this.membershipId, 'view']);
    }
  }

  /** Aggregates website, email, and social links */
  public get contactItems(): ContactItem[] {
    const list: ContactItem[] = [];
    if (this.society?.website) {
      list.push({ type: 'Website', href: this.society.website, display: this.society.website });
    }
    if (this.society?.email) {
      list.push({ type: 'Email', href: `mailto:${this.society.email}`, display: this.society.email });
    }
    for (const p of this.socialMediaProfiles) {
      if (p.type && p.url) {
        list.push({ type: p.type, href: p.url, display: p.url });
      }
    }
    return list;
  }

  /** Selects the FontAwesome icon for each contact type */
  public getIcon(type?: string | null): IconDefinition {
    switch (type?.toUpperCase()) {
      case 'DISCORD':
        return faDiscord;
      case 'INSTAGRAM':
        return faInstagram;
      case 'FACEBOOK':
        return faFacebook;
      case 'TWITTER':
        return faTwitter;
      case 'WHATSAPP':
        return faWhatsapp;
      case 'YOUTUBE':
        return faYoutube;
      case 'WEBSITE':
        return faGlobe;
      case 'EMAIL':
        return faEnvelope;
      default:
        return faGlobe;
    }
  }

  /** Placeholder for other data loaders */

  private loadSocialMediaProfiles(id: number): void {
    this.smService.query().subscribe(response => {
      const allProfiles = response.body ?? [];
      this.socialMediaProfiles = allProfiles.filter(profile => profile.society?.id === id);
      this.cdr.markForCheck();
    });
  }

  private loadPageDetails(id: number): void {
    /* … */
  }
  private loadMembershipStatus(id: number): void {
    /* … */
  }
  private loadUserFavorites(): void {
    /* … */
  }
  private loadFeedbacks(id: number): void {
    /* … */
  }
}
