import { Component, OnInit, inject, signal, effect } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import HasAnyAuthorityDirective from 'app/shared/auth/has-any-authority.directive';
import { VERSION } from 'app/app.constants';
import { AccountService } from 'app/core/auth/account.service';
import { LoginService } from 'app/login/login.service';
import { ProfileService } from 'app/layouts/profiles/profile.service';
import { EntityNavbarItems } from 'app/entities/entity-navbar-items';
import NavbarItem from './navbar-item.model';
import { UserService } from 'app/entities/user/service/user.service';
import { HttpClient } from '@angular/common/http';
import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';

@Component({
  standalone: true,
  selector: 'jhi-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  imports: [RouterModule, SharedModule, HasAnyAuthorityDirective],
})
export default class NavbarComponent implements OnInit {
  inProduction?: boolean;
  isNavbarCollapsed = signal(true);
  openAPIEnabled?: boolean;
  version = '';
  account = inject(AccountService).trackCurrentAccount();
  entitiesNavbarItems: NavbarItem[] = [];
  userId?: number | null;

  private readonly loginService = inject(LoginService);
  private readonly profileService = inject(ProfileService);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService); // Inject UserService

  constructor(
    private accountService: AccountService,
    private http: HttpClient,
    private teamProUserService: TeamProUserService, // 加这一项
  ) {}
  /* eslint-disable object-shorthand*/
  // prettier-ignore
  ngOnInit = (): void => {
    this.entitiesNavbarItems = EntityNavbarItems;
    this.profileService.getProfileInfo().subscribe(profileInfo => {
      this.inProduction = profileInfo.inProduction;
      this.openAPIEnabled = profileInfo.openAPIEnabled;
    });
    this.teamProUserService.getCurrentUserTeamPro().subscribe({
      next: res => {
        const id = res.body?.id;
        if (id) {
          this.userId = id;
        } else {
          console.warn('No TeamProUser entity');
          this.userId = null;
        }
      },
      error: err => {
        console.warn('TeamProUser status error', err);
        this.userId = null;
      },
    });
  };
  /* eslint-enable object-shorthand */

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

  toggleNavbar(): void {
    this.isNavbarCollapsed.update(isNavbarCollapsed => !isNavbarCollapsed);
  }
}
