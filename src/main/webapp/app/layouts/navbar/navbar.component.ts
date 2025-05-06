import { Component, OnInit, OnDestroy, ChangeDetectorRef, inject, signal, effect, ViewChild, ElementRef } from '@angular/core';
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
import { AccessibilityService } from 'app/entities/accessibility/service/accessibility.service';
import { EntityNavbarItems } from 'app/entities/entity-navbar-items';
import NavbarItem from './navbar-item.model';
import { NavbarService } from './navbar.service';
import { UserService } from 'app/entities/user/service/user.service';
import { HttpClient } from '@angular/common/http';

import { LandingPage } from 'app/entities/enumerations/landing-page.model';
import { Language } from 'app/entities/enumerations/language.model';
import { FontSize } from 'app/entities/enumerations/font-size.model';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { ThemeService } from 'app/entities/accessibility/service/accessibility.service';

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
  isUserMenuOpen = signal(false);

  private readonly destroy$ = new Subject<void>();
  private readonly loginService = inject(LoginService);
  private readonly profileService = inject(ProfileService);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);
  private readonly accessibilityService = inject(AccessibilityService);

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
    private themeService: ThemeService,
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

    const user = this.account() as { id: number } | null;
    if (user !== null) {
      // eslint-disable-next-line no-console
      console.log(user.id);
      // At this point we should lookup TeamProUser to see which userID matched

      this.teamProUserService.query().subscribe({
        next: response => {
          const teamProUsers = response.body ?? [];
          // find matching tprouser
          let matchingUser: ITeamProUser | undefined = undefined;
          matchingUser = teamProUsers.find(teamProUser => teamProUser.sysuser?.id.toString() === user.id.toString());
          if (matchingUser?.accessibility?.id) {
            this.routeToAccessibility(matchingUser.accessibility.id); // Now `this` refers to the class
          } else if (matchingUser) {
            // Create new accessibility and bind it to the matching user
            const newAccessibility = {
              id: null, // ID autogenerated
              // Add other default properties for accessibility here
              darkMode: false,
              highContrast: false,
              reducedMotion: false,
              landingPage: LandingPage.HOME,
              language: Language.ENGLISH,
              fontSize: FontSize.DEFAULT,
            };
            this.accessibilityService.create(newAccessibility).subscribe({
              next: createdAccessibility => {
                console.log('New accessibility created:', createdAccessibility.body); // eslint-disable-line no-console
                // Now bind this new accessibility to the matching user
                // update matching user to contain accessiiblity

                const updatedUser = {
                  id: matchingUser.id,
                  userID: matchingUser.userID,
                  username: matchingUser.username,
                  email: matchingUser.email,
                  password: matchingUser.password,
                  avatar: matchingUser.avatar,
                  avatarContentType: matchingUser.avatarContentType,
                  activated: matchingUser.activated,
                  authority: matchingUser.authority,
                  sysuser: matchingUser.sysuser,
                  preferences: matchingUser.preferences,
                  favoriteds: matchingUser.favoriteds,
                  creationtime: matchingUser.creationtime,
                  accessibility: createdAccessibility.body,
                };

                this.teamProUserService.update(updatedUser).subscribe({
                  next: updatedTeamProUser => {
                    console.log('Accessibility successfully linked to TeamProUser', updatedTeamProUser); // eslint-disable-line no-console
                    if (createdAccessibility.body?.id) {
                      this.routeToAccessibility(createdAccessibility.body.id); // Navigate to the new accessibility
                    }
                  },
                  error(err) {
                    console.error('Error updating TeamProUser:', err);
                  },
                });
                console.log('binded accessibility'); // eslint-disable-line no-console
              },
              error(err) {
                console.error('Error creating new accessibility:', err);
              },
            });
          } else {
            console.error('No matching user found');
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
    const currentMenuState = this.isUserMenuOpen();
    this.isUserMenuOpen.set(!currentMenuState);

    if (!currentMenuState) {
      // Menu is opening
      this.cdr.detectChanges(); // Ensure DOM is updated for *ngIf
      setTimeout(() => {
        const firstItem = document.querySelector('.user-menu button:not([hidden]), .user-menu a:not([hidden])') as HTMLElement;
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        firstItem?.focus();
      }, 0); // Adjusted to ensure Prettier is okay with this common structure
    }
  }

  toggleUserMenuFromKeyboard(event: Event): void {
    // Prevent default action only if it's a KeyboardEvent and the space key
    if (event instanceof KeyboardEvent && event.key === ' ') {
      event.preventDefault(); // Prevent space from scrolling the page
      this.toggleUserMenu();
    }
  }

  closeUserMenuAndFocusButton(): void {
    if (this.isUserMenuOpen()) {
      this.isUserMenuOpen.set(false);
      // Refocus the toggle button
      setTimeout(() => {
        const toggleButton = document.querySelector('.user-dropdown-toggle') as HTMLElement;
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        toggleButton?.focus();
      }, 0); // Adjusted for Prettier
    }
  }

  handleDropdownFocusOut(event: FocusEvent): void {
    const userDropdownElement = (event.currentTarget as HTMLElement).closest('.user-dropdown');
    // Check if the relatedTarget (where focus is going) is outside the user-dropdown container
    // A small delay helps prevent premature closing if focus briefly leaves then returns (e.g. during complex interactions or with screen readers)
    setTimeout(() => {
      const activeElement = document.activeElement;
      if (this.isUserMenuOpen() && userDropdownElement && !userDropdownElement.contains(activeElement)) {
        this.isUserMenuOpen.set(false); // Corrected indentation
      }
    }, 50); // Corrected indentation/spacing
  }

  triggerClickAndClose(event: Event): void {
    if (event.target instanceof HTMLElement) {
      const targetElement = event.target; // TS now knows this is HTMLElement
      if (typeof targetElement.click === 'function') {
        targetElement.click();
      }
    }
    this.closeUserMenuAndFocusButton();
  }

  triggerLogoutAndClose(): void {
    this.logout();
    this.closeUserMenuAndFocusButton();
  }

  navigateToHome(): void {
    this.router.navigate(['/']);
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
