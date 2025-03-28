import { Component, NgZone, OnInit, inject } from '@angular/core';
import { ActivatedRoute, ParamMap, Router, RouterModule } from '@angular/router';
import { Observable, Subscription, filter, tap } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { SortByDirective, SortDirective, SortService, type SortState, sortStateSignal } from 'app/shared/sort';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { FormsModule } from '@angular/forms';
import { DEFAULT_SORT_DATA, ITEM_DELETED_EVENT, SORT } from 'app/config/navigation.constants';
import { DataUtils } from 'app/core/util/data-util.service';
import { ISearchEngine } from '../search-engine.model';
import { EntityArrayResponseType, SearchEngineService } from '../service/search-engine.service';
import { SearchEngineDeleteDialogComponent } from '../delete/search-engine-delete-dialog.component';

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
  searchTerm = '';
  results: any[] = [];
  isLoading = false;

  sortState = sortStateSignal({});

  public readonly router = inject(Router);
  protected readonly searchEngineService = inject(SearchEngineService);
  protected readonly activatedRoute = inject(ActivatedRoute);
  protected readonly sortService = inject(SortService);
  protected dataUtils = inject(DataUtils);
  protected modalService = inject(NgbModal);
  protected ngZone = inject(NgZone);

  ngOnInit(): void {
    this.activatedRoute.queryParamMap.subscribe(params => {
      const filterType = params.get('filterType');
      const filterParams = params.getAll('filter');
      const query = params.get('q');

      this.searchTerm = query ?? ''; // ✅ assign it before checking

      if (!this.searchTerm && filterType === 'quizResults' && filterParams.length > 0) {
        const tagIds: number[] = filterParams.map(Number).filter(id => !isNaN(id));
        // prettier-ignore
        // eslint-disable-next-line no-console
        console.log('🔍 Running quiz-based search with tag IDs:', tagIds);
        this.handleQuizResultSearch(tagIds);
      } else {
        this.doSearch();
        // prettier-ignore
        // eslint-disable-next-line no-console
        console.log('🔍 Running regular search with term:', this.searchTerm);
      }
    });
  }

  handleQuizResultSearch(tagIds: number[]): void {
    // eslint-disable-next-line no-console
    console.log('🔍 Running quiz-based search with tag IDs:', tagIds);
    this.results = []; // clear results for now
  }

  doSearch(): void {
    if (!this.searchTerm) {
      this.results = [];
      return;
    }

    this.isLoading = true;
    this.searchEngineService.searchSocieties(this.searchTerm).subscribe({
      next: res => {
        this.results = res;
        this.isLoading = false;
      },
      error: () => {
        this.results = [];
        this.isLoading = false;
      },
    });
  }

  goToSociety(id: number): void {
    this.router.navigate([`/society/${id}/view`]);
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    return this.dataUtils.openFile(base64String, contentType);
  }

  delete(searchEngine: ISearchEngine): void {
    const modalRef = this.modalService.open(SearchEngineDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.searchEngine = searchEngine;
    modalRef.closed
      .pipe(
        filter(reason => reason === ITEM_DELETED_EVENT),
        tap(() => this.load()),
      )
      .subscribe();
  }

  load(): void {
    this.queryBackend().subscribe({
      next: (res: EntityArrayResponseType) => {
        this.onResponseSuccess(res);
      },
    });
  }

  protected onResponseSuccess(response: EntityArrayResponseType): void {
    const dataFromBody = this.fillComponentAttributesFromResponseBody(response.body);
    this.results = dataFromBody;
  }

  protected fillComponentAttributesFromResponseBody(data: ISearchEngine[] | null): ISearchEngine[] {
    return data ?? [];
  }

  protected queryBackend(): Observable<EntityArrayResponseType> {
    const queryObject: any = {
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    return this.searchEngineService.query(queryObject);
  }
}
