import { Component, OnDestroy, OnInit, AfterViewInit, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import SharedModule from 'app/shared/shared.module';
import { AccountService } from 'app/core/auth/account.service';
import { Account } from 'app/core/auth/account.model';

@Component({
  standalone: true,
  selector: 'jhi-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [SharedModule, RouterModule, FormsModule],
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  searchTerm = ''; // added
  private readonly _accountSignal = signal<Account | null>(null);
  private readonly destroy$ = new Subject<void>();

  private readonly accountService = inject(AccountService);
  private readonly router = inject(Router);

  // Define Uooble brand colors
  private readonly UOOBLE_COLORS: string[] = ['#4285f4', '#ea4335', '#fbbc05', '#34a853'];

  ngOnInit(): void {
    // Subscribe to authentication state changes
    this.accountService
      .getAuthenticationState()
      .pipe(takeUntil(this.destroy$))
      .subscribe(account => this._accountSignal.set(account));
  }
  goSearch(): void {
    // 将搜索关键词作为 Query Param（或路由参数）传递给 SearchResult 页面
    this.router.navigate(['/search-engine'], {
      queryParams: { q: this.searchTerm },
    });
  }

  ngAfterViewInit(): void {
    // Run the logo animation after the view is initialized
    this.animateLetters();

    // Wire up the "I'm Feeling Lucky" button to re-run the animation
    const luckyBtn = document.getElementById('lucky-btn');
    if (luckyBtn) {
      luckyBtn.addEventListener('click', () => this.animateLetters());
    }

    // Set up search input event listeners for dynamic border color changes
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('mouseover', () => this.randomizeSearchBarBorderColor());
      searchInput.addEventListener('focus', () => this.randomizeSearchBarBorderColor());
      searchInput.addEventListener('input', () => this.randomizeSearchBarBorderColor());
      searchInput.addEventListener('blur', () => {
        // Revert to default styling on blur
        searchInput.style.borderColor = '#ddd';
        searchInput.style.boxShadow = 'none';
      });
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

  // Returns a random RGB color string.
  getRandomColor(): string {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
  }

  // Animates each letter of the logo with random colors, then sets it to a final color.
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

  navigateToSearch(filterType: 'societies' | 'events'): void {
    this.router.navigate(['/search-engine'], {
      queryParams: { filterType },
    });
  }

  // Dynamically changes the search bar's border color.
  private randomizeSearchBarBorderColor(): void {
    const randomColor = this.UOOBLE_COLORS[Math.floor(Math.random() * this.UOOBLE_COLORS.length)];
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.style.borderColor = randomColor;
      searchInput.style.boxShadow = `0 0 0 2px ${randomColor}33`; // The '33' adds a subtle transparency.
    }
  }
}
