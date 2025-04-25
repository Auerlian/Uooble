import { Component, NgZone, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, Router, RouterModule } from '@angular/router';
import { Observable, Subscription, filter, finalize, tap } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { SearchResultDTO } from '../search-engine.model';

import SharedModule from 'app/shared/shared.module';
import { SortByDirective, SortDirective } from 'app/shared/sort';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { FormsModule } from '@angular/forms';
import { DataUtils } from 'app/core/util/data-util.service';
import { SearchEngineService } from '../service/search-engine.service';
import { ASC, DESC, SORT, ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ITEMS_PER_PAGE, PAGE_HEADER, TOTAL_COUNT_RESPONSE_HEADER } from 'app/config/pagination.constants';

@Component({
  standalone: true,
  selector: 'jhi-search-engine',
  templateUrl: './search-engine.component.html',
  styleUrls: ['./search-engine.component.scss'],
  imports: [
    RouterModule,
    FormsModule,
    SharedModule,
    SortDirective,
    SortByDirective,
    DurationPipe,
    FormatMediumDatetimePipe,
    FormatMediumDatePipe,
  ],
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

  resultCount = computed(() => this.results().length);

  public readonly router = inject(Router);
  protected readonly searchEngineService = inject(SearchEngineService);
  protected readonly activatedRoute = inject(ActivatedRoute);
  protected dataUtils = inject(DataUtils);
  protected modalService = inject(NgbModal);
  protected ngZone = inject(NgZone);

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe(params => {
      const pageParam = params.get('page');
      this.page.set(pageParam ? parseInt(pageParam, 10) : 1);

      const filterTypeParam = params.get('filterType');
      const filterParams = params.getAll('filter');
      const query = params.get('q');
      const sortByParam = params.get('sortBy');
      const startDateParam = params.get('startDate');
      const endDateParam = params.get('endDate');

      const newSearchTerm = query ?? '';
      const newTagIds =
        filterTypeParam === 'quizResults' && filterParams.length > 0 ? filterParams.map(Number).filter(id => !isNaN(id)) : [];

      let newFilter: 'all' | 'society' | 'event' = 'all';
      if (newTagIds.length > 0) {
        newFilter = 'society';
      } else if (filterTypeParam === 'event') {
        newFilter = 'event';
      } else if (filterTypeParam === 'society') {
        newFilter = 'society';
      }

      let newSort: 'similarity' | 'date' = 'similarity';
      if (sortByParam === 'date' && newFilter !== 'society') {
        newSort = 'date';
      }

      const newStartDate = startDateParam ?? null;
      const newEndDate = endDateParam ?? null;

      this.searchTerm.set(newSearchTerm);

      const filterChanged = this.currentFilter() !== newFilter;
      const quizChanged = JSON.stringify(this.quizTagIds()) !== JSON.stringify(newTagIds);
      const dateChanged = this.startDate() !== newStartDate || this.endDate() !== newEndDate;

      this.currentFilter.set(newFilter);
      this.currentSort.set(newSort);
      this.quizTagIds.set(newTagIds);
      this.startDate.set(newStartDate);
      this.endDate.set(newEndDate);

      if (filterChanged || quizChanged || dateChanged || this.searchTerm() !== newSearchTerm) {
        this.page.set(1);
        this.updateUrl(true, {});
      } else {
        this.fetchResults();
      }
    });
  }

  fetchResults(): void {
    this.isLoading.set(true);
    const start = performance.now();

    const serviceParams: any = {
      filterType: this.currentFilter(),
      sortBy: this.currentSort(),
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
    if (this.quizTagIds().length > 0) return;

    const queryParams: any = { ...this.activatedRoute.snapshot.queryParams };

    if (newFilter === 'all') {
      delete queryParams.filterType;
    } else {
      queryParams.filterType = newFilter;
    }

    if (newFilter === 'society' && queryParams.sortBy === 'date') {
      delete queryParams.sortBy;
    }

    if (newFilter !== 'event') {
      delete queryParams.startDate;
      delete queryParams.endDate;
    }

    this.updateUrl(true, queryParams);
  }

  setSort(newSort: 'similarity' | 'date'): void {
    if (newSort === 'date' && this.currentFilter() === 'society') return;

    const queryParams: any = { ...this.activatedRoute.snapshot.queryParams };

    if (newSort === 'similarity') {
      delete queryParams.sortBy;
    } else {
      queryParams.sortBy = newSort;
    }

    this.updateUrl(true, queryParams);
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
      this.page.set(page);
      this.updateUrl(false, {});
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

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    return this.dataUtils.openFile(base64String, contentType);
  }

  // --- Private Helper Methods ---
  private updateDateParams(newStartDate: string | null, newEndDate: string | null, resetPage: boolean): void {
    const currentParams = this.activatedRoute.snapshot.queryParams;
    const queryParams: any = { ...currentParams };

    if (newStartDate) {
      queryParams.startDate = newStartDate;
    } else {
      delete queryParams.startDate;
    }

    if (newEndDate) {
      queryParams.endDate = newEndDate;
    } else {
      delete queryParams.endDate;
    }

    if (resetPage) {
      this.page.set(1);
    }

    this.updateUrl(resetPage, queryParams);
  }

  private updateUrl(resetPage: boolean, extraParams: any): void {
    // Always include the current page signal value unless resetting
    const finalQueryParams = {
      ...extraParams,
      page: resetPage ? 1 : this.page(), // Use 1 if resetting, else current page
    };

    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: finalQueryParams,
      queryParamsHandling: 'merge', // Merge with existing params (like search term, etc.)
    });
  }
}
