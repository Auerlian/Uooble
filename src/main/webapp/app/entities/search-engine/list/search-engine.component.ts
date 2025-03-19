import { Component, NgZone, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Data, ParamMap, Router, RouterModule } from '@angular/router';
import { Observable, Subscription, combineLatest, filter, tap } from 'rxjs';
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
import { HttpClient } from '@angular/common/http';
import Fuse from 'fuse.js';

@Component({
  standalone: true,
  selector: 'jhi-search-engine',
  templateUrl: './search-engine.component.html',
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
  subscription: Subscription | null = null;
  searchEngines?: ISearchEngine[];
  isLoading = false;
  sortState = sortStateSignal({});
  data = [{ title: 'sport' }, { title: 'student' }, { title: 'css' }, { title: 'football club' }, { title: 'single club' }];
  fuse: Fuse<any>;
  public readonly router = inject(Router);
  protected readonly searchEngineService = inject(SearchEngineService);
  protected readonly activatedRoute = inject(ActivatedRoute);
  protected readonly sortService = inject(SortService);
  protected dataUtils = inject(DataUtils);
  protected modalService = inject(NgbModal);
  protected ngZone = inject(NgZone);

  constructor(private route: ActivatedRoute) {
    // 配置 Fuse.js
    const options = {
      keys: ['title'],
      threshold: 0.3,
    };
    this.fuse = new Fuse(this.data, options);
  }
  trackId = (item: ISearchEngine): number => this.searchEngineService.getSearchEngineIdentifier(item);
  ngOnInit(): void {
    // 从 URL 查询参数获取搜索关键字 ?q=xxx
    this.route.queryParams.subscribe(params => {
      this.searchTerm = params['q'] || '';
      this.doSearch();
    });
  }
  doSearch(): void {
    if (!this.searchTerm) {
      // 没有输入关键词就不显示任何结果
      this.results = [];
      return;
    }
    // 用 Fuse.js 在 data 中查找匹配项
    this.results = this.fuse.search(this.searchTerm);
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
    // unsubscribe not needed because closed completes on modal close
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

  navigateToWithComponentValues(event: SortState): void {
    this.handleNavigation(event);
  }

  protected fillComponentAttributeFromRoute(params: ParamMap, data: Data): void {
    this.sortState.set(this.sortService.parseSortParam(params.get(SORT) ?? data[DEFAULT_SORT_DATA]));
  }

  protected onResponseSuccess(response: EntityArrayResponseType): void {
    const dataFromBody = this.fillComponentAttributesFromResponseBody(response.body);
    this.searchEngines = this.refineData(dataFromBody);
  }

  protected refineData(data: ISearchEngine[]): ISearchEngine[] {
    const { predicate, order } = this.sortState();
    return predicate && order ? data.sort(this.sortService.startSort({ predicate, order })) : data;
  }

  protected fillComponentAttributesFromResponseBody(data: ISearchEngine[] | null): ISearchEngine[] {
    return data ?? [];
  }

  protected queryBackend(): Observable<EntityArrayResponseType> {
    this.isLoading = true;
    const queryObject: any = {
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    return this.searchEngineService.query(queryObject).pipe(tap(() => (this.isLoading = false)));
  }

  protected handleNavigation(sortState: SortState): void {
    const queryParamsObj = {
      sort: this.sortService.buildSortParam(sortState),
    };

    this.ngZone.run(() => {
      this.router.navigate(['./'], {
        relativeTo: this.activatedRoute,
        queryParams: queryParamsObj,
      });
    });
  }
}
