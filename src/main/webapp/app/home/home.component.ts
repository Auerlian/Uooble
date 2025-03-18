import { Component, OnDestroy, OnInit, AfterViewInit, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { AccountService } from 'app/core/auth/account.service';
import { Account } from 'app/core/auth/account.model';

@Component({
  standalone: true,
  selector: 'jhi-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'], // corrected to styleUrls
  imports: [SharedModule, RouterModule],
})
export default class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  /**
   * Internal signal for the current Account.
   * We'll provide a getter method (account()) for test compatibility.
   */
  private readonly _accountSignal = signal<Account | null>(null);
  private readonly destroy$ = new Subject<void>();

  private readonly accountService = inject(AccountService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    // Subscribe to authentication state changes
    this.accountService
      .getAuthenticationState()
      .pipe(takeUntil(this.destroy$))
      .subscribe(account => this._accountSignal.set(account));
  }

  ngAfterViewInit(): void {
    // Run the animation after the view is initialized
    this.animateLetters();

    // Wire up the "I'm Feeling Lucky" button to re-run the animation
    const luckyBtn: HTMLElement | null = document.getElementById('lucky-btn');
    if (luckyBtn) {
      luckyBtn.addEventListener('click', () => this.animateLetters());
    }
  }

  async login(): Promise<void> {
    try {
      const navigationSucceeded = await this.router.navigate(['/login']);
      if (!navigationSucceeded) {
        console.error('Navigation to login failed.');
      }
    } catch (error) {
      console.error('Error during navigation:', error);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Getter method so the tests can call comp.account() and get the current Account value.
   */
  account(): Account | null {
    return this._accountSignal();
  }

  /**
   * Called when a card is activated; navigates to the specified route.
   */
  onCardActivate(route: string): void {
    this.router.navigate([route]);
  }

  // Returns a random rgb color string
  getRandomColor(): string {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
  }

  // Animates each letter of the logo with random colors, then sets it to a final color
  animateLetters(): void {
    const letters = document.querySelectorAll<HTMLSpanElement>('.uooble-logo .letter');
    const finalColors: string[] = ['#4285F4', '#EA4335', '#FBBC05', '#4285F4', '#34A853', '#EA4335'];

    letters.forEach((letter, i) => {
      const times = 6 + Math.floor(Math.random() * 5);
      let count = 0;
      const interval = window.setInterval(() => {
        letter.style.color = this.getRandomColor();
        count++;
        if (count === times) {
          clearInterval(interval);
          letter.style.color = finalColors[i];
        }
      }, 150);
    });
  }
}
