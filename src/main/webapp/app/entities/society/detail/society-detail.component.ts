import { Component, Input, OnChanges, SimpleChanges, HostListener, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common'; // ⬅️  NEW
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

import { ISociety } from '../society.model';
import { ISocietyFeedback } from '../../society-feedback/society-feedback.model';
import { ISocialMediaProfile } from 'app/entities/social-media-profile/social-media-profile.model';

import { SocialMediaProfileService } from 'app/entities/social-media-profile/service/social-media-profile.service';
import { PageService } from 'app/entities/page/service/page.service';

import { AnalyticsTrackerWrapperComponent } from 'app/entities/analytics/analytics-tracker-wrapper/analytics-tracker-wrapper.component';
import { SocietyHeaderComponent } from '../header/society-header.component';
import { SocietyNavComponent } from '../nav/society-nav.component';
import { SocietyInfoCardComponent } from '../info-card/society-info-card.component';
import { SocietyCalendarComponent } from '../calendar/society-calendar.component';
import { SocietyReviewsComponent } from '../reviews/society-reviews.component';
import { SocietyContactCardComponent } from '../contact-card/society-contact-card.component';
import { SocietyContactSheetComponent } from '../contact-sheet/society-contact-sheet.component';
import { of, Observable, tap, map } from 'rxjs';

@Component({
  standalone: true,
  selector: 'jhi-society-detail',
  templateUrl: './society-detail.component.html',
  styleUrls: ['./society-detail.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule, // ⬅️  NEW
    AnalyticsTrackerWrapperComponent,
    SocietyHeaderComponent,
    SocietyNavComponent,
    SocietyInfoCardComponent,
    SocietyCalendarComponent,
    SocietyReviewsComponent,
    SocietyContactCardComponent,
    SocietyContactSheetComponent,
  ],
})
export class SocietyDetailComponent implements OnChanges {
  /* ---------- input ---------- */
  @Input() society: ISociety | null = null;

  /* ---------- UI state ---------- */
  sticky = false;
  showContactPopup = false;

  /* ---------- user / membership ---------- */
  isMember = false;
  membershipId: number | null = null;
  isAdmin = false;
  isFavorite = false;
  userId = -1;

  /* ---------- auxiliary data ---------- */
  pageId?: number;
  socialMediaProfiles: ISocialMediaProfile[] = [];

  private readonly stickyThreshold = 142;

  constructor(
    private http: HttpClient,
    private smService: SocialMediaProfileService,
    private pageService: PageService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  /* ---------- lifecycle ---------- */
  ngOnChanges(_: SimpleChanges): void {
    if (!this.society?.id) return;
    const id = this.society.id;

    /* data that does NOT depend on the logged-in user */
    this.loadStaticSocietyData(id);

    /* chain user-dependent fetches after we’re sure we have userId */
    this.ensureUserId().subscribe(() => {
      this.refreshFavoriteFlag(id);
      this.loadMembershipStatus(id);
    });
  }

  /* ---------- host listener (order satisfies eslint) ---------- */
  @HostListener('window:scroll')
  onWindowScroll(): void {
    const nowSticky = (window.scrollY || document.documentElement.scrollTop) > this.stickyThreshold;
    if (nowSticky !== this.sticky) {
      this.sticky = nowSticky;
      this.cdr.markForCheck();
    }
  }

  /* ---------- data loaders (public first → eslint happy) ---------- */
  loadFeedbacks(id: number): void {
    this.http.get<ISocietyFeedback[]>(`/api/society-feedbacks?societyId.equals=${id}`).subscribe(feeds => {
      if (this.society) {
        this.society.societyFeedbacks = feeds;
        this.cdr.markForCheck();
      }
    });
  }

  /* ---------- child-component outputs ---------- */
  toggleContactPopup(): void {
    this.showContactPopup = !this.showContactPopup;
  }

  toggleFavorite(): void {
    if (!this.society?.id || !this.guardLoggedIn('manage favourites')) return;

    const url = `/api/team-pro-users/${this.userId}/favorites/${this.society.id}`;
    const req = this.isFavorite ? this.http.delete(url) : this.http.post(url, {});

    req.subscribe({
      next: () => {
        this.isFavorite = !this.isFavorite;
        this.cdr.markForCheck();
      },
      error: () => alert('Updating favourites failed.'),
    });
  }

  toggleMembership(): void {
    if (!this.society?.id || !this.guardLoggedIn('change membership')) return;

    this.http
      .post<{ id: number; membership: boolean; societyrank?: string }>('/api/society-memberships/toggle', { societyId: this.society.id })
      .subscribe({
        next: res => {
          this.isMember = res.membership;
          this.membershipId = res.id;
          this.isAdmin = !!res.societyrank && res.societyrank !== 'NORMAL';
          this.cdr.markForCheck();
        },
        error: () => alert('Updating membership failed.'),
      });
  }

  goToMembership(): void {
    if (this.membershipId != null) {
      this.router.navigate(['/society-membership', this.membershipId, 'view']);
    }
  }

  /* ---------- private helpers ---------- */
  private guardLoggedIn(action: string): boolean {
    if (this.isLoggedIn()) return true;
    alert(`Please log in to ${action}`);
    return false;
  }

  private isLoggedIn(): boolean {
    return !!localStorage.getItem('authenticationToken');
  }

  private loadSocialMediaProfiles(id: number): void {
    this.smService.query().subscribe(response => {
      this.socialMediaProfiles = (response.body ?? []).filter(p => p.society?.id === id);
      this.cdr.markForCheck();
    });
  }

  private loadPageDetails(id: number): void {
    this.pageService.getBySociety(id).subscribe(res => {
      this.pageId = res.body?.find(p => p.title?.toLowerCase().includes('detail'))?.id;
      this.cdr.markForCheck();
    });
  }

  private loadUserFavorites(): void {
    this.http.get<{ id: number }>('/api/team-pro-users/me').subscribe(user => {
      this.userId = user.id;
      this.http.get<ISociety[]>(`/api/team-pro-users/${user.id}/favorites`).subscribe(favs => {
        this.isFavorite = !!this.society && favs.some(f => f.id === this.society!.id);
        this.cdr.markForCheck();
      });
    });
  }

  private loadStaticSocietyData(id: number): void {
    this.loadPageDetails(id);
    this.loadSocialMediaProfiles(id);
    this.loadFeedbacks(id);
  }

  /* ---------- replace the helper ---------- */
  private ensureUserId(): Observable<void> {
    // already cached → return a completed Observable
    if (this.userId !== -1) {
      return of(void 0);
    }

    // fetch once then cache
    return this.http.get<{ id: number }>('/api/team-pro-users/me').pipe(
      tap(res => (this.userId = res.id)),
      map(() => void 0), // map to void so both branches match
    );
  }

  private refreshFavoriteFlag(societyId: number): void {
    this.http.get<ISociety[]>(`/api/team-pro-users/${this.userId}/favorites`).subscribe(favs => {
      this.isFavorite = favs.some(f => f.id === societyId);
      this.cdr.markForCheck();
    });
  }

  private loadMembershipStatus(id: number): void {
    this.http.get<{ id?: number; membership: boolean; societyrank?: string }>(`/api/society-memberships/status/${id}`).subscribe(res => {
      this.isMember = res.membership;
      this.membershipId = res.id ?? null;
      this.isAdmin = !!res.societyrank && res.societyrank !== 'NORMAL';
      this.cdr.markForCheck();
    });
  }
}
