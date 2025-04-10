import { Component, OnInit, inject, runInInjectionContext, signal, effect } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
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
export default class NavbarComponent implements OnInit {
  searchQuery = '';
  currentUrl = '';
  inProduction?: boolean;
  isNavbarCollapsed = signal(true);
  openAPIEnabled?: boolean;
  version = '';
  account = inject(AccountService).trackCurrentAccount();
  entitiesNavbarItems: NavbarItem[] = [];
  visible$ = this.navbarService.visible$;
  userId?: number | null;
  isAdmin = signal(false);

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
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.currentUrl = event.urlAfterRedirects;
      }
    });
    this.teamProUserService.getCurrentUserTeamPro().subscribe({
      next: res => {
        const id = res.body?.id;
        this.userId = id ?? -1;
      },
      error: err => {
        console.warn('TeamProUser status error', err);
        this.userId = -2;
      },
    });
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

  collapseNavbar(): void {
    this.isNavbarCollapsed.set(true);
  }

  login(): void {
    this.router.navigate(['/login']);
  }

  logout(): void {
    this.collapseNavbar();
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
      // eslint-disable-next-line object-shorthand
      this.teamProUserService.query().subscribe({
        next: response => {
          // Use an arrow function here
          const teamProUsers = response.body ?? [];
          // iterate through all team pro users, printing each one individually
          matchingUser = teamProUsers.find(teamProUser => teamProUser.sysuser?.id.toString() === user.id.toString());
          if (matchingUser?.accessibility?.id) {
            // eslint-disable-next-line no-console
            console.log('Accesibility ID: ' + matchingUser.accessibility.id.toString());
            this.routeToAccessibility(matchingUser.accessibility.id); // Now `this` refers to the class
          } else {
            // eslint-disable-next-line no-console
            console.error('No matching user accessibility found');
          }
        },
        // eslint-disable-next-line object-shorthand
        error: err => {
          // Use an arrow function here as well
          // eslint-disable-next-line no-console
          console.error('Error fetching TeamProUsers:', err);
        },
      });
    } else {
      // eslint-disable-next-line no-console
      console.log('User not found');
      // guest hitting button will end up here
      this.router.navigate(['/accessibility', 'dummy']);
    }
  }

  toggleNavbar(): void {
    this.isNavbarCollapsed.update(isNavbarCollapsed => !isNavbarCollapsed);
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
}
