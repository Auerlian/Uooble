import { Component, Input, OnChanges, SimpleChanges, HostListener, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { forkJoin, mapTo, Observable, of } from 'rxjs';
import { switchMap, tap, map, finalize, shareReplay } from 'rxjs/operators';
import { signal, computed } from '@angular/core';

import { ISociety } from '../society.model';
import { ISocietyFeedback } from '../../society-feedback/society-feedback.model';
import { ISocialMediaProfile } from 'app/entities/social-media-profile/social-media-profile.model';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';

import { SocialMediaProfileService } from 'app/entities/social-media-profile/service/social-media-profile.service';
import { PageService } from 'app/entities/page/service/page.service';
import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { AccountService } from 'app/core/auth/account.service';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { SocietyService } from 'app/entities/society/service/society.service';

import { AnalyticsTrackerWrapperComponent } from 'app/entities/analytics/analytics-tracker-wrapper/analytics-tracker-wrapper.component';
import { SocietyHeaderComponent } from '../header/society-header.component';
import { SocietyNavComponent } from '../nav/society-nav.component';
import { SocietyInfoCardComponent } from '../info-card/society-info-card.component';
import { SocietyCalendarComponent } from '../calendar/society-calendar.component';
import { SocietyReviewsComponent } from '../reviews/society-reviews.component';
import { SocietyContactCardComponent } from '../contact-card/society-contact-card.component';
import { SocietyContactSheetComponent } from '../contact-sheet/society-contact-sheet.component';
import { EventWithContent } from '../../../core/util/event-manager.service';
import { AlertError } from '../../../shared/alert/alert-error.model';

@Component({
  standalone: true,
  selector: 'jhi-society-detail',
  templateUrl: './society-detail.component.html',
  styleUrls: ['./society-detail.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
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
  @Input() society: ISociety | null = null;

  sticky = false;
  showContactPopup = false;

  isMember = false;
  membershipId: number | null = null;
  isFavorite = false;
  userId = -1;
  isAdmin = computed(() => this.globalAdminSignal() || this.societySpecificAdminSignal());

  // New: store admins list
  societyAdmins: ITeamProUser[] = [];

  pageId?: number;
  socialMediaProfiles: ISocialMediaProfile[] = [];
  private readonly stickyThreshold = 210;
  private userId$ = this.http.get<{ id: number }>('/api/team-pro-users/me').pipe(
    map(r => {
      this.userId = r.id;
      return r.id;
    }),
    shareReplay(1),
  );

  // Signal-based admin status
  private globalAdminSignal = signal(false);
  private societySpecificAdminSignal = signal(false);

  constructor(
    private http: HttpClient,
    private smService: SocialMediaProfileService,
    private pageService: PageService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private authServer: AuthServerProvider,
    private config: ApplicationConfigService,
    private teamProUserService: TeamProUserService,
    private societyService: SocietyService,
    private accountService: AccountService,
  ) {
    this.accountService.getAuthenticationState().subscribe(account => {
      let hasGlobalAdminAuth = false;
      if (account?.authorities) {
        hasGlobalAdminAuth = account.authorities.some((auth: any) =>
          typeof auth === 'string' ? auth === 'ROLE_ADMIN' : auth.name === 'ROLE_ADMIN',
        );
      }
      this.globalAdminSignal.set(hasGlobalAdminAuth);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    // eslint-disable-next-line no-console
    console.log('SocietyDetailComponent: ngOnChanges triggered', changes);

    // eslint-disable-next-line no-console
    console.log('SocietyDetailComponent: Checking globalAdmin status (signal):', this.globalAdminSignal());

    // eslint-disable-next-line no-console
    console.log('SocietyDetailComponent: Checking society input:', this.society);
    if (!this.society?.id) {
      // eslint-disable-next-line no-console
      console.log('SocietyDetailComponent: Society input is invalid or has no ID, returning.');
      // Reset society specific admin status if society is cleared
      this.societySpecificAdminSignal.set(false);
      return;
    }
    const id = this.society.id;
    // eslint-disable-next-line no-console
    console.log(`SocietyDetailComponent: Proceeding with data loading for society ID: ${id}`);

    // Observables to determine society-specific admin status
    const memberAdminCheck$: Observable<boolean> = this.loadMembershipStatus$(id);
    const listedAdminCheck$: Observable<boolean> = this.userId$.pipe(
      switchMap(uid => {
        if (uid === -1 || uid === -2) {
          return of(false);
        }
        return this.loadAdmins$(uid, id);
      }),
    );
    const fav$: Observable<void> = this.userId$.pipe(
      switchMap(uid => {
        if (uid === -1 || uid === -2) {
          return of(undefined);
        }
        return this.loadFavoriteFlag$(uid, id);
      }),
    );

    forkJoin({
      memberAdmin: memberAdminCheck$,
      listedAdmin: listedAdminCheck$,
      favLoaded: fav$,
    }).subscribe(results => {
      const isSocietyAdmin = results.memberAdmin || results.listedAdmin;
      this.societySpecificAdminSignal.set(isSocietyAdmin);

      // eslint-disable-next-line no-console
      console.log('SocietyDetailComponent: Base data loaded (membership, fav, admins).');
      // eslint-disable-next-line no-console
      console.log(`SocietyDetailComponent: SocietySpecificAdminSignal: ${this.societySpecificAdminSignal()}`);
      // eslint-disable-next-line no-console
      console.log(`SocietyDetailComponent: Final isAdmin computed signal status after checks: ${this.isAdmin()}`);
    });

    // eslint-disable-next-line no-console
    console.log(`SocietyDetailComponent: Calling loadPageDetails(${id})`);
    this.pageId = id;
    this.loadPageDetails(id);
    this.loadSocialMediaProfiles(id);
    this.loadFeedbacks(id);
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    const nowSticky = (window.scrollY || document.documentElement.scrollTop) > this.stickyThreshold;
    if (nowSticky !== this.sticky) {
      this.sticky = nowSticky;
      this.cdr.markForCheck();
    }
  }

  loadFeedbacks(id: number): void {
    this.http.get<ISocietyFeedback[]>(`/api/society-feedbacks?societyId.equals=${id}`).subscribe(feeds => {
      if (this.society) {
        this.society.societyFeedbacks = feeds;
        this.cdr.markForCheck();
      }
    });
  }

  toggleContactPopup(): void {
    this.showContactPopup = !this.showContactPopup;
  }

  toggleFavorite(): void {
    if (!this.society?.id) {
      return;
    }
    this.guardLoggedInAndPro('manage favourites').subscribe(can => {
      if (!can) {
        return;
      }
      const url = `/api/team-pro-users/${this.userId}/favorites/${this.society!.id}`;
      const req = this.isFavorite ? this.http.delete(url) : this.http.post(url, {});
      req.subscribe({
        next: () => {
          this.isFavorite = !this.isFavorite;
          this.cdr.markForCheck();
        },
        error: () => alert('Updating favourites failed.'),
      });
    });
  }

  toggleMembership(): void {
    if (!this.society?.id) {
      return;
    }
    this.guardLoggedInAndPro('change membership').subscribe(can => {
      if (!can) {
        return;
      }

      this.http
        .post<{
          id: number;
          membership: boolean;
          societyrank?: string;
        }>('/api/society-memberships/toggle', { societyId: this.society!.id })
        .subscribe({
          next: res => {
            this.isMember = res.membership;
            this.membershipId = res.id;
            const societyRankIsAdmin = !!res.societyrank && res.societyrank !== 'NORMAL';
            this.societySpecificAdminSignal.set(societyRankIsAdmin);
            this.cdr.markForCheck();
          },
          error: () => alert('Updating membership failed.'),
        });
    });
  }

  goToMembership(): void {
    if (this.membershipId != null) {
      this.router.navigate(['/society-membership', this.membershipId, 'view']);
    }
  }

  private loadMembershipStatus$(socId: number): Observable<boolean> {
    return this.http.get<{ id?: number; membership: boolean; societyrank?: string }>(`/api/society-memberships/status/${socId}`).pipe(
      map(res => {
        this.isMember = res.membership;
        this.membershipId = res.id ?? null;
        return !!res.societyrank && res.societyrank !== 'NORMAL';
      }),
    );
  }

  private loadFavoriteFlag$(userId: number, socId: number): Observable<void> {
    if (userId === -1 || userId === -2) {
      this.isFavorite = false;
      return of(undefined);
    }
    return this.http.get<ISociety[]>(`/api/team-pro-users/${userId}/favorites`).pipe(
      tap(favs => (this.isFavorite = favs.some(f => f.id === socId))),
      map(() => void 0),
    );
  }

  private loadAdmins$(userId: number, socId: number): Observable<boolean> {
    if (userId === -1 || userId === -2) {
      this.societyAdmins = [];
      return of(false);
    }
    return this.societyService.getSocietyAdmins(socId).pipe(
      map(res => {
        this.societyAdmins = res.body ?? [];
        return this.societyAdmins.some(a => a.id === userId);
      }),
    );
  }

  private loadSocietyAdmins(id: number): void {
    this.societyService.getSocietyAdmins(id).subscribe({
      next: (res: HttpResponse<ITeamProUser[]>) => {
        this.societyAdmins = res.body ?? [];
        this.checkAdminFromList();
        this.cdr.markForCheck();
      },
      error: () => console.error('Failed to load society admins'),
    });
  }

  private checkAdminFromList(): void {
    if (this.userId !== -1 && this.societyAdmins.some(admin => admin.id === this.userId)) {
      this.societySpecificAdminSignal.set(true);
    }
  }

  private loadMembershipStatus(id: number): void {
    this.http.get<{ id?: number; membership: boolean; societyrank?: string }>(`/api/society-memberships/status/${id}`).subscribe(res => {
      this.isMember = res.membership;
      this.membershipId = res.id ?? null;
      this.checkAdminFromList();
      this.cdr.markForCheck();
    });
  }

  private loadStaticSocietyData(id: number): void {
    this.loadPageDetails(id);
    this.loadSocialMediaProfiles(id);
    this.loadFeedbacks(id);
  }

  private guardLoggedInAndPro(action: string): Observable<boolean> {
    const token = this.authServer.getToken();
    if (!token) {
      alert(`Please log in to ${action}`);
      return of(false);
    }

    return this.http.get<any>(this.config.getEndpointFor('api/account')).pipe(
      switchMap(account => {
        const userId = account?.id as number | undefined;
        if (!userId) {
          alert(`Unable to determine your user identity to ${action}`);
          return of(false);
        }
        return this.teamProUserService.query({ 'sysuserId.equals': userId }).pipe(
          map((resp: HttpResponse<ITeamProUser[]>) => (resp.body?.length ?? 0) > 0),
          tap(hasPro => {
            if (!hasPro) {
              alert(`You need a Team Pro account to ${action}`);
            }
          }),
        );
      }),
    );
  }

  private loadSocialMediaProfiles(id: number): void {
    this.smService.query().subscribe(response => {
      this.socialMediaProfiles = (response.body ?? []).filter(p => p.society?.id === id);
      this.cdr.markForCheck();
    });
  }

  private loadPageDetails(id: number): void {
    // eslint-disable-next-line no-console
    console.log('Attempting to load page details for society ID:', id);
    this.pageService.getBySociety(id).subscribe({
      next: res => {
        // eslint-disable-next-line no-console
        console.log('Received page data response:', res.body);
        const detailPage = res.body?.find(p => p.title?.toLowerCase().includes('detail'));
        // eslint-disable-next-line no-console
        console.log('Found detail page:', detailPage);
        this.pageId = detailPage?.id ?? this.pageId;
        // eslint-disable-next-line no-console
        console.log('Set pageId to:', this.pageId);
        if (this.pageId === undefined) {
          console.warn('Could not find a detail page for society ID:', id);
        }
        this.cdr.markForCheck();
      },
      error: err => {
        console.error('Error loading page details:', err);
        this.pageId = undefined; // Explicitly ensure pageId remains undefined on error
        this.cdr.markForCheck(); // Still need to trigger CD potentially
      },
    });
  }

  private ensureUserId(): Observable<void> {
    if (this.userId !== -1) {
      return of(void 0);
    }
    return this.http.get<{ id: number }>('/api/team-pro-users/me').pipe(
      tap(res => (this.userId = res.id)),
      map(() => void 0),
    );
  }

  private refreshFavoriteFlag(societyId: number): void {
    if (this.userId === -1 || this.userId === -2) return;
    this.http.get<ISociety[]>(`/api/team-pro-users/${this.userId}/favorites`).subscribe(favs => {
      this.isFavorite = favs.some(f => f.id === societyId);
      this.cdr.markForCheck();
    });
  }
}
