import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import SharedModule from 'app/shared/shared.module';
import { AccountService } from 'app/core/auth/account.service';
import { SocietyService } from 'app/entities/society/service/society.service';
import { Account } from 'app/core/auth/account.model';

@Component({
  standalone: true,
  selector: 'jhi-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [SharedModule, RouterModule, FormsModule],
})
export class HomeComponent implements OnInit, OnDestroy {
  searchTerm = ''; // added
  private readonly _accountSignal = signal<Account | null>(null);
  private readonly destroy$ = new Subject<void>();

  private readonly accountService = inject(AccountService);
  private readonly societyService = inject(SocietyService);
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

  navigateToSearch(filterType: 'society' | 'event'): void {
    this.router.navigate(['/search-engine'], {
      queryParams: { filterType },
    });
  }

  /**
   * Called when the user clicks the I'm feeling lucky button.
   * Will navigate to a random society page
   */
  navigateToRandomSociety(): void {
    this.societyService.query().subscribe({
      next: this.handleSocietyResponse.bind(this),
      error: this.handleSocietyError.bind(this),
    });
  }

  private handleSocietyResponse(response: { body: { id: number }[] | null }): void {
    const societies = response.body ?? [];
    if (societies.length > 0) {
      const randomSociety = societies[Math.floor(Math.random() * societies.length)];
      this.router.navigate(['/society', randomSociety.id, 'view']);
    } else {
      //eslint-disable-next-line no-console
      console.warn('No societies available to navigate to.'); // eslint-disable-line no-console
    }
  }

  private handleSocietyError(err: any): void {
    //eslint-disable-next-line no-console
    console.error('Error fetching societies:', err); // eslint-disable-line no-console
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
