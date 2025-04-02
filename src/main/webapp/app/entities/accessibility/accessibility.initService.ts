import { Injectable } from '@angular/core';
import { ThemeService } from './service/accessibility.service';

@Injectable({ providedIn: 'root' })
export class AccessibilityInitService {
  constructor(private themeService: ThemeService) {
    this.initializeAccessibilityFromCookies();
  }

  private initializeAccessibilityFromCookies(): void {
    const darkMode = this.getCookie('darkMode') === 'true';

    // Run functions or set properties based on cookie values
    this.themeService.setTheme(darkMode ? 'dark' : 'light');
  }

  private getCookie(name: string): string | null {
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
}
