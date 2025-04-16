import { Component, NgZone, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, ParamMap, Router, RouterModule } from '@angular/router';
import { Observable, Subscription, filter, tap } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { SearchResultDTO } from '../search-engine.model';

import SharedModule from 'app/shared/shared.module';
import { SortByDirective, SortDirective } from 'app/shared/sort';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { FormsModule } from '@angular/forms';
import { DataUtils } from 'app/core/util/data-util.service';
import { SearchEngineService } from '../service/search-engine.service';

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

  resultCount = computed(() => this.results().length);

  public readonly router = inject(Router);
  protected readonly searchEngineService = inject(SearchEngineService);
  protected readonly activatedRoute = inject(ActivatedRoute);
  protected dataUtils = inject(DataUtils);
  protected modalService = inject(NgbModal);
  protected ngZone = inject(NgZone);

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe(params => {
      const filterTypeParam = params.get('filterType');
      const filterParams = params.getAll('filter');
      const query = params.get('q');

      this.searchTerm.set(query ?? '');

      this.currentFilter.set('all');
      this.currentSort.set('similarity');
      this.quizTagIds.set([]);

      if (filterTypeParam === 'quizResults' && filterParams.length > 0) {
        const tagIds: number[] = filterParams.map(Number).filter(id => !isNaN(id));
        this.quizTagIds.set(tagIds);
        this.currentFilter.set('society');
        this.fetchResults();
      } else if (this.searchTerm()) {
        this.fetchResults();
      } else if (filterTypeParam === 'events') {
        this.currentFilter.set('event');
        this.fetchResults();
      } else if (filterTypeParam === 'societies') {
        this.currentFilter.set('society');
        this.fetchResults();
      } else {
        this.fetchResults();
      }
    });
  }

  fetchResults(): void {
    this.isLoading.set(true);
    const start = performance.now();

    const params: any = {
      filterType: this.currentFilter(),
      sortBy: this.currentSort(),
    };

    if (this.searchTerm()) {
      params.q = this.searchTerm();
    }

    if (this.quizTagIds().length > 0) {
      params.tagIds = this.quizTagIds();
      params.filterType = 'society';
      this.currentFilter.set('society');
    }

    this.searchEngineService.executeQuery(params).subscribe({
      next: res => {
        const end = performance.now();
        this.results.set(res);
        this.elapsedMs.set(Math.round(end - start));
        this.isLoading.set(false);
      },
      error: err => {
        console.error('❌ Failed to fetch results:', err);
        this.results.set([]);
        this.elapsedMs.set(0);
        this.isLoading.set(false);
      },
    });
  }

  performSearch(): void {
    this.quizTagIds.set([]);
    this.fetchResults();
  }

  setFilter(newFilter: 'all' | 'society' | 'event'): void {
    if (this.quizTagIds().length > 0 && newFilter !== 'society') {
      console.warn('Cannot change filter during quiz-based search.');
      return;
    }

    this.currentFilter.set(newFilter);
    if (this.currentSort() === 'date' && newFilter !== 'event') {
      this.currentSort.set('similarity');
    }
    this.fetchResults();
  }

  setSort(sort: 'similarity' | 'date'): void {
    if (sort === 'date' && this.currentFilter() === 'society') {
      console.warn("Date sort is only available when 'event' or 'all' filter is selected.");
      return;
    }
    this.currentSort.set(sort);
    this.fetchResults();
  }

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
}
