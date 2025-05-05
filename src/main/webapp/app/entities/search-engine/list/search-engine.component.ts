import { Component, NgZone, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, Router, RouterModule } from '@angular/router';
import { Observable, Subscription, filter, finalize, of, tap } from 'rxjs';
import { catchError, map, shareReplay } from 'rxjs/operators';
import { HttpResponse } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import dayjs from 'dayjs/esm';

import { SearchResultDTO } from '../search-engine.model';

import SharedModule from 'app/shared/shared.module';
import { SortByDirective, SortDirective } from 'app/shared/sort';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { FormsModule } from '@angular/forms';
import { DataUtils } from 'app/core/util/data-util.service';
import { SearchEngineService } from '../service/search-engine.service';
import { ASC, DESC, SORT, ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ITEMS_PER_PAGE, PAGE_HEADER, TOTAL_COUNT_RESPONSE_HEADER } from 'app/config/pagination.constants';
import { RatingStarsComponent } from '../../../shared/rating-stars/rating-stars.component';
import { ISocietyFeedback } from 'app/entities/society-feedback/society-feedback.model';
import { HttpClient } from '@angular/common/http';

interface Tag {
  id: number;
  label: string;
}

interface Society {
  id: number;
  name: string;
  tags?: Tag[];
}

@Component({
  standalone: true,
  selector: 'jhi-search-engine',
  templateUrl: './search-engine.component.html',
  styleUrls: ['./search-engine.component.scss'],
  imports: [RouterModule, FormsModule, SharedModule, FormatMediumDatePipe, RatingStarsComponent],
})
export class SearchEngineComponent implements OnInit {
  searchTerm = signal('');
  results = signal<SearchResultDTO[]>([]);
  isLoading = signal(false);
  elapsedMs = signal(0);

  currentFilter = signal<'all' | 'society' | 'event'>('all');
  currentSort = signal<'similarity' | 'date'>('similarity');
  quizTagIds = signal<number[]>([]);
  startDate = signal<string | null>(null);
  endDate = signal<string | null>(null);

  page = signal(1);
  itemsPerPage = signal(ITEMS_PER_PAGE);
  totalItems = signal(0);

  totalPages = computed(() => {
    const total = this.totalItems();
    const perPage = this.itemsPerPage();
    return perPage > 0 ? Math.ceil(total / perPage) : 0;
  });

  resultCount = computed(() => this.results().length);
  feedbacks: ISocietyFeedback[] = [];
  readonly ceil = Math.ceil;

  public readonly router = inject(Router);
  protected readonly searchEngineService = inject(SearchEngineService);
  protected readonly activatedRoute = inject(ActivatedRoute);
  protected dataUtils = inject(DataUtils);
  protected modalService = inject(NgbModal);
  protected ngZone = inject(NgZone);

  private tagCache = new Map<number, Observable<Tag[]>>();

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe(params => {
      // 1. Read page parameter first and update signal
      const pageParam = params.get('page');
      const targetPage = pageParam ? parseInt(pageParam, 10) : 1;
      this.page.set(targetPage); // Update page signal immediately

      // 2. Read other parameters
      const filterTypeParam = params.get('filterType');
      const filterParams = params.getAll('filter');
      const query = params.get('q');
      const sortByParam = params.get('sortBy');
      const startDateParam = params.get('startDate');
      const endDateParam = params.get('endDate');
      // const pageParamNumber = this.page(); // No longer needed here

      // 3. Determine the target state for filters, sort, query etc.
      const targetQuery = query ?? '';
      const targetTagIds =
        filterTypeParam === 'quizResults' && filterParams.length > 0 ? filterParams.map(Number).filter(id => !isNaN(id)) : [];

      let targetFilter: 'all' | 'society' | 'event' = 'all';
      if (targetTagIds.length > 0) {
        targetFilter = 'society'; // Quiz results are always societies
      } else if (filterTypeParam === 'event') {
        targetFilter = 'event';
      } else if (filterTypeParam === 'society') {
        targetFilter = 'society';
      }

      let targetSort: 'similarity' | 'date' = 'similarity';
      if (sortByParam === 'date' && targetFilter !== 'society') {
        targetSort = 'date';
      }

      const targetStartDate = startDateParam ?? null;
      const targetEndDate = endDateParam ?? null;
      // const targetPage = pageParamNumber; // No longer needed here

      // 4. Always update signals to match the URL
      // REMOVED: Change detection logic - we always update signals to match the URL
      // const queryChanged = this.searchTerm() !== targetQuery;
      // const filterChanged = this.currentFilter() !== targetFilter;
      // const sortChanged = this.currentSort() !== targetSort;
      // const quizChanged = JSON.stringify(this.quizTagIds()) !== JSON.stringify(targetTagIds);
      // const dateChanged = this.startDate() !== targetStartDate || this.endDate() !== targetEndDate;
      // const nonPageStateChanged = queryChanged || filterChanged || sortChanged || quizChanged || dateChanged;

      // 5. Update signals
      // REMOVED: Conditional block - always update signals
      // if (nonPageStateChanged) {
      this.searchTerm.set(targetQuery);
      this.currentFilter.set(targetFilter);
      this.currentSort.set(targetSort);
      this.quizTagIds.set(targetTagIds);
      this.startDate.set(targetStartDate);
      this.endDate.set(targetEndDate);
      // Page signal already updated in step 1
      // Resetting page is handled by updateUrl in setFilter/setSort/clearDates
      // }

      // 6. ALWAYS fetch results after processing URL parameters and updating signals
      this.fetchResults();
    });
  }

  getTags(id: number): Observable<Tag[]> {
    if (!this.tagCache.has(id)) {
      const req$ = this.http.get<Society>(`/api/societies/${id}`).pipe(
        map(soc => soc.tags ?? []),
        shareReplay({ bufferSize: 1, refCount: false }),
        catchError(() => of([])),
      );

      this.tagCache.set(id, req$);
    }
    return this.tagCache.get(id)!;
  }

  fetchResults(): void {
    this.isLoading.set(true);
    const start = performance.now();

    const serviceParams: any = {
      filterType: this.currentFilter(),
      sortBy: this.currentSort(),
      // Convert 1-based page index from the UI to 0-based index for the backend API.
      page: this.page() - 1,
      size: this.itemsPerPage(),
    };

    if (this.searchTerm()) {
      serviceParams.q = this.searchTerm();
    }

    if (this.quizTagIds().length > 0) {
      serviceParams.tagIds = this.quizTagIds();
      this.currentFilter.set('society');
    }

    if (this.startDate()) {
      serviceParams.startDate = this.startDate();
    }

    if (this.endDate()) {
      serviceParams.endDate = this.endDate();
    }

    this.searchEngineService.executeQuery(serviceParams).subscribe({
      next: (res: HttpResponse<SearchResultDTO[]>) => {
        const end = performance.now();
        this.totalItems.set(Number(res.headers.get(TOTAL_COUNT_RESPONSE_HEADER)));
        this.results.set(res.body ?? []);
        this.elapsedMs.set(Math.round(end - start));
        this.isLoading.set(false);
      },
      error: err => {
        console.error('❌ Failed to fetch results:', err);
        this.results.set([]);
        this.totalItems.set(0);
        this.elapsedMs.set(0);
        this.isLoading.set(false);
      },
    });
  }

  setFilter(newFilter: 'all' | 'society' | 'event'): void {
    if (this.quizTagIds().length > 0) return; // Don't allow filter change if quiz results active

    const updates: any = {};
    if (newFilter === 'all') {
      updates.filterType = null; // Signal removal
    } else {
      updates.filterType = newFilter;
    }

    // If switching to society and sort is date, remove sort
    if (newFilter === 'society' && this.currentSort() === 'date') {
      updates.sortBy = null; // Signal removal
    }

    // If switching away from event, remove dates
    if (newFilter !== 'event') {
      updates.startDate = null;
      updates.endDate = null;
    }

    this.updateUrl(true, updates); // Reset page is true
  }

  setSort(newSort: 'similarity' | 'date'): void {
    // Prevent date sort for societies or quiz results
    if (newSort === 'date' && (this.currentFilter() === 'society' || this.quizTagIds().length > 0)) return;

    const updates: any = {};
    if (newSort === 'similarity') {
      updates.sortBy = null; // Signal removal
    } else {
      updates.sortBy = newSort;
    }

    this.updateUrl(true, updates); // Reset page is true
  }

  setStartDate(date: string | null): void {
    this.updateDateParams(date, this.endDate(), true);
  }

  setEndDate(date: string | null): void {
    const currentStartDate = this.startDate();
    if (currentStartDate && date && date < currentStartDate) {
      this.updateDateParams(currentStartDate, null, true);
    } else {
      this.updateDateParams(currentStartDate, date, true);
    }
  }

  clearDates(): void {
    this.updateDateParams(null, null, true);
  }

  loadPage(page: number): void {
    if (page !== this.page()) {
      // We don't need to set the signal here, ngOnInit will handle it after navigation
      this.updateUrl(false, { page }); // Pass page as an update
    }
  }

  // --- Navigation and Utility Methods ---
  goToSociety(id: number | undefined): void {
    if (id) {
      this.router.navigate([`/society/${id}/view`]);
    }
  }

  goToEvent(eventId: number | undefined): void {
    if (eventId) {
      this.router.navigate([`/event/${eventId}/view`]);
    }
  }

  memberCountFor(r: SearchResultDTO): number {
    return r.memberCount;
  }

  eventCountFor(r: SearchResultDTO): number {
    return r.eventCount;
  }

  ownFeedbacks(id: number): ISocietyFeedback[] {
    return this.feedbacks.filter(f => f.society?.id === id);
  }

  reviewCountFor(id: number): number {
    return this.ownFeedbacks(id).length;
  }

  ratingAverageFor(id: number): number {
    const arr = this.ownFeedbacks(id);
    return arr.length ? arr.reduce((sum, f) => sum + (f.rating ?? 0), 0) / arr.length : 0;
  }

  trackByResult(_: number, r: SearchResultDTO): number | undefined {
    return r.id;
  }

  // Helper to convert date string to Dayjs object for the pipe
  parseDate(dateString: string | null | undefined): dayjs.Dayjs | null {
    return dateString ? dayjs(dateString) : null;
  }

  toggleFavourite(result: SearchResultDTO): void {
    result.isFaved = !result.isFaved;
    this.searchEngineService.toggleFavourite(result.id, result.isFaved).subscribe({ error: () => (result.isFaved = !result.isFaved) });
  }

  toggleMembership(result: SearchResultDTO): void {
    result.isMember = !result.isMember;
    this.searchEngineService.toggleMembership(result.id).subscribe({ error: () => (result.isMember = !result.isMember) });
  }

  // --- Private Helper Methods ---
  private updateDateParams(newStartDate: string | null, newEndDate: string | null, resetPage: boolean): void {
    const updates: any = {};
    updates.startDate = newStartDate; // Use null to signal removal
    updates.endDate = newEndDate; // Use null to signal removal

    this.updateUrl(resetPage, updates);
  }

  private updateUrl(resetPage: boolean, updates: any): void {
    const finalParams: any = {};
    const baseParams = this.activatedRoute.snapshot.queryParams;
    const combinedParams = { ...baseParams, ...updates };

    // Handle page specifically
    if (resetPage) {
      combinedParams.page = 1;
    } else if (!Object.prototype.hasOwnProperty.call(updates, 'page') && baseParams.page) {
      combinedParams.page = baseParams.page;
    } else if (!Object.prototype.hasOwnProperty.call(updates, 'page') && !baseParams.page) {
      combinedParams.page = 1;
    }

    // Build the final parameter object, excluding any null or undefined values
    for (const key in combinedParams) {
      if (Object.prototype.hasOwnProperty.call(combinedParams, key)) {
        const value = combinedParams[key];
        if (value !== null && value !== undefined) {
          finalParams[key] = value;
        }
      }
    }

    // Ensure page is at least 1 if it exists, or default to 1 if it ended up undefined
    if (finalParams.page !== undefined && finalParams.page < 1) {
      finalParams.page = 1;
    } else if (finalParams.page === undefined) {
      finalParams.page = 1; // Default to page 1 if missing
    }

    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: finalParams, // Corrected object-shorthand
      onSameUrlNavigation: 'reload', // Ensure trailing comma if needed by prettier rules
    });
  }
}
