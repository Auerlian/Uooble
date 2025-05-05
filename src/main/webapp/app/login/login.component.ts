import { AfterViewInit, Component, ElementRef, OnInit, inject, signal, viewChild } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { LoginService } from 'app/login/login.service';
import { AccountService } from 'app/core/auth/account.service';
import { TeamProUserService } from 'app/entities/team-pro-user/service/team-pro-user.service';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { ThemeService } from 'app/entities/accessibility/service/accessibility.service';
import { AccessibilityService } from 'app/entities/accessibility/service/accessibility.service';

@Component({
  standalone: true,
  selector: 'jhi-login',
  imports: [SharedModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export default class LoginComponent implements OnInit, AfterViewInit {
  username = viewChild.required<ElementRef>('username');

  authenticationError = signal(false);
  account = inject(AccountService).trackCurrentAccount();

  loginForm = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    rememberMe: new FormControl(false, { nonNullable: true, validators: [Validators.required] }),
  });

  private readonly accountService = inject(AccountService);
  private readonly accessibilityService = inject(AccessibilityService);
  private teamProUserService = inject(TeamProUserService);
  private themeService = inject(ThemeService);
  private readonly loginService = inject(LoginService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    // if already authenticated then navigate to home page
    this.accountService.identity().subscribe(() => {
      if (this.accountService.isAuthenticated()) {
        this.router.navigate(['']);
      }
    });
  }

  ngAfterViewInit(): void {
    this.username().nativeElement.focus();
  }

  login(): void {
    this.loginService.login(this.loginForm.getRawValue()).subscribe({
      next: () => {
        this.getUserSettingsandApply();
        this.authenticationError.set(false);
        if (!this.router.getCurrentNavigation()) {
          // There were no routing during login (eg from navigationToStoredUrl)
          this.router.navigate(['']);
        }
      },
      error: () => this.authenticationError.set(true),
    });
  }

  getUserSettingsandApply(): void {
    // get current users accessibility and apply cookies
    const user = this.account() as { id: number } | null;
    if (user !== null) {
      this.teamProUserService.query().subscribe({
        next: response => {
          const teamProUsers = response.body ?? [];
          // find matching tprouser
          let matchingUser: ITeamProUser | undefined = undefined;
          matchingUser = teamProUsers.find(teamProUser => teamProUser.sysuser?.id.toString() === user.id.toString());
          if (matchingUser?.accessibility) {
            const accessibility = matchingUser.accessibility;
            // eslint-disable-next-line no-console
            console.log('found matching user', matchingUser);
            this.accessibilityService.query().subscribe({
              next: responseaccess => {
                const accessibilities = responseaccess.body ?? [];
                // find matching accessibility
                const matchingAccessibility = accessibilities.find(
                  accessibilityItem => accessibilityItem.id.toString() === matchingUser.accessibility?.id.toString(),
                );
                if (matchingAccessibility) {
                  // eslint-disable-next-line no-console
                  console.log('found matching user accessibility', matchingAccessibility);
                  this.setCookie('darkMode', matchingAccessibility.darkMode ? 'true' : 'false', 30);
                  this.setCookie('highContrast', matchingAccessibility.highContrast ? 'true' : 'false', 30);
                  this.setCookie('reducedMotion', matchingAccessibility.reducedMotion ? 'true' : 'false', 30);
                  this.setCookie('landingPage', matchingAccessibility.landingPage ?? '', 30);
                  this.setCookie('language', matchingAccessibility.language ?? '', 30);
                  this.setCookie('fontSize', matchingAccessibility.fontSize?.toLowerCase() ?? '', 30);
                  this.applyCookies();
                }
              },
              error(err) {
                console.error('Error fetching accessibilities:', err);
              },
            });
          }
        },
        error(err) {
          console.error('Error fetching TeamProUsers:', err);
        },
      });
    }
  }

  getCookie(name: string): string | null {
    const nameEQ = `${name}=`;
    const cookies = document.cookie.split(';');
    for (const cookie of cookies) {
      const trimmedCookie = cookie.trim();
      if (trimmedCookie.indexOf(nameEQ) === 0) {
        return trimmedCookie.substring(nameEQ.length, trimmedCookie.length);
      }
    }
    return null;
  }

  applyCookies(): void {
    const darkMode = this.getCookie('darkMode') === 'true';
    const highContrast = this.getCookie('highContrast') === 'true';
    const reducedMotion = this.getCookie('reducedMotion') === 'true';
    const landingPage = this.getCookie('landingPage');
    const language = this.getCookie('language');
    if (highContrast) {
      this.themeService.setTheme('high-contrast');
    } else {
      this.themeService.setTheme(darkMode ? 'dark' : 'light');
    }
    const fontSize = this.getCookie('fontSize')?.toLowerCase() ?? 'default';
    this.themeService.setFontSize(fontSize);
  }

  setCookie(name: string, value: string, days: number): void {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/`;
  }
}
