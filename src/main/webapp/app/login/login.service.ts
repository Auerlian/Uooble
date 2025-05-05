import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { Account } from 'app/core/auth/account.model';
import { AccountService } from 'app/core/auth/account.service';
import { AuthServerProvider } from 'app/core/auth/auth-jwt.service';
import { Login } from './login.model';
import { LandingPage } from 'app/entities/enumerations/landing-page.model';
import { Language } from 'app/entities/enumerations/language.model';
import { FontSize } from 'app/entities/enumerations/font-size.model';
import { ThemeService } from 'app/entities/accessibility/service/accessibility.service';

@Injectable({ providedIn: 'root' })
export class LoginService {
  private readonly accountService = inject(AccountService);
  private readonly authServerProvider = inject(AuthServerProvider);
  private themeService = inject(ThemeService);

  login(credentials: Login): Observable<Account | null> {
    return this.authServerProvider.login(credentials).pipe(mergeMap(() => this.accountService.identity(true)));
  }

  logout(): void {
    this.setCookie('darkMode', 'false', 30);
    this.setCookie('highContrast', 'false', 30);
    this.setCookie('reducedMotion', 'false', 30);
    this.setCookie('landingPage', LandingPage.HOME, 30);
    this.setCookie('language', Language.ENGLISH, 30);
    this.setCookie('fontSize', FontSize.DEFAULT, 30);
    this.themeService.setTheme('light');
    this.themeService.setFontSize('default');
    this.authServerProvider.logout().subscribe({ complete: () => this.accountService.authenticate(null) });
  }

  setCookie(name: string, value: string, days: number): void {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = `expires=${date.toUTCString()}`;
    document.cookie = `${name}=${value};${expires};path=/`;
  }
}
