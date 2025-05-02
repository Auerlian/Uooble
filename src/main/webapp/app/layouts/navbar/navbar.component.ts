import { Component, OnInit, OnDestroy, ChangeDetectorRef, inject, signal, effect } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { Subject, of } from 'rxjs';
import { catchError, filter, switchMap, takeUntil } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';

import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';
import SharedModule from 'app/shared/shared.module';
import HasAnyAuthorityDirective from 'app/shared/auth/has-any-authority.directive';
import { VERSION } from 'app/app.constants';
import { AccountService } from 'app/core/auth/account.service';
import { LoginService } from 'app/login/login.service';
import { ProfileService } from 'app/layouts/profiles/profile.service';
import { EntityNavbarItems } from 'app/entities/entity-navbar-items';
import NavbarItem from './navbar-item.model';
import { NavbarService } from './navbar.service';
import { UserService } from 'app/entities/user/service/user.service';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'jhi-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  imports: [RouterModule, SharedModule, FormsModule],
})
export default class NavbarComponent implements OnInit, OnDestroy {
  searchQuery = '';
  currentUrl = '';
  inProduction?: boolean;
  isNavbarCollapsed = signal(true);
  openAPIEnabled?: boolean;
  version = '';
  account = inject(AccountService).trackCurrentAccount();
  entitiesNavbarItems: NavbarItem[] = [];
  visible$ = this.navbarService.visible$;
  userId: number | null | undefined = undefined;
  isSystemUser = true;
  isAdmin = signal(false);

  private readonly destroy$ = new Subject<void>();
  private readonly loginService = inject(LoginService);
  private readonly profileService = inject(ProfileService);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);

  private readonly adminEffect = effect(
    () => {
      const account = this.account();
      if (account?.authorities) {
        const isAdmin =
          Array.isArray(account.authorities) &&
          account.authorities.some((auth: any) => (typeof auth === 'string' ? auth === 'ROLE_ADMIN' : auth.name === 'ROLE_ADMIN'));
        this.isAdmin.set(isAdmin);
      } else {
        this.isAdmin.set(false);
      }
    },
    { allowSignalWrites: true }, // ✅ this is the key
  );

  constructor(
    private accountService: AccountService,
    private http: HttpClient,
    private teamProUserService: TeamProUserService,
    private navbarService: NavbarService,
    private cdr: ChangeDetectorRef,
  ) {
    if (VERSION) {
      this.version = VERSION.toLowerCase().startsWith('v') ? VERSION : `v${VERSION}`;
    }
  }

  ngOnInit(): void {
    this.entitiesNavbarItems = EntityNavbarItems;
    this.profileService.getProfileInfo().subscribe(profileInfo => {
      this.inProduction = profileInfo.inProduction;
      this.openAPIEnabled = profileInfo.openAPIEnabled;
    });
    this.currentUrl = this.router.url;
    this.router.events
      .pipe(
        filter(e => e instanceof NavigationEnd),
        takeUntil(this.destroy$),
      )
      .subscribe(e => {
        this.currentUrl = e.urlAfterRedirects;
        this.refreshUserId();
      });

    this.refreshUserId();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  submitSearch(): void {
    const trimmedQuery = this.searchQuery.trim();
    if (trimmedQuery) {
      this.router.navigate(['/search-engine'], { queryParams: { q: trimmedQuery } });
      this.searchQuery = ''; // Optional: reset field
    }
  }

  isActivePage(paths: string | string[]): boolean {
    if (typeof paths === 'string') {
      return paths === '/' ? this.currentUrl === '/' : this.currentUrl.includes(paths);
    } else {
      return paths.some(path => (path === '/' ? this.currentUrl === '/' : this.currentUrl.includes(path)));
    }
  }

  login(): void {
    this.router.navigate(['/login']);
  }

  logout(): void {
    this.loginService.logout();
    this.router.navigate(['']);
  }

  routeToAccessibility(accessibilityid: number): void {
    // eslint-disable-next-line no-console
    console.log('attempting to route to accessibility');
    this.router.navigate(['/accessibility', accessibilityid, 'edit']);
  }

  searchAndNavigateAcessibility(): void {
    // get ID of the current signed in user
    let matchingUser = null;
    const user = this.account() as { id: number } | null;
    if (user !== null) {
      // eslint-disable-next-line no-console
      console.log(user.id);
      // At this point we should lookup TeamProUser to see which userID matched

      this.teamProUserService.query().subscribe({
        next: response => {
          const teamProUsers = response.body ?? [];
          // find matching tprouser
          matchingUser = teamProUsers.find(teamProUser => teamProUser.sysuser?.id.toString() === user.id.toString());
          if (matchingUser?.accessibility?.id) {
            this.routeToAccessibility(matchingUser.accessibility.id); // Now `this` refers to the class
          } else {
            console.error('No matching user accessibility found');
          }
        },
        // eslint-disable-next-line object-shorthand
        error: err => {
          console.error('Error fetching TeamProUsers:', err);
        },
      });
    } else {
      // guest hitting button will end up here
      this.router.navigate(['/accessibility', 'dummy']);
    }
  }

  goToProfile(): void {
    this.router.navigate(['/account']);
  }

  openSettings(): void {
    this.router.navigate(['/settings']);
  }

  toggleUserMenu(): void {
    // Optionally implement logic to toggle the user menu manually if not relying solely on CSS.
  }

  private refreshUserId(): void {
    this.teamProUserService
      .getCurrentUserTeamPro()
      .pipe(
        switchMap(res => of(res.body?.id ?? -1)),
        catchError(() => of(-2)),
      )
      .subscribe(id => {
        this.userId = id;
        this.isSystemUser = id === -1 || id === -2;
        this.cdr.markForCheck();
      });
  }
}
