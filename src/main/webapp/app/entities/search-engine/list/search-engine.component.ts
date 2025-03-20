import { Component, NgZone, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Data, ParamMap, Router, RouterModule } from '@angular/router';
import { Observable, Subscription } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { SortByDirective, SortDirective, SortService, type SortState, sortStateSignal } from 'app/shared/sort';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { DataUtils } from 'app/core/util/data-util.service';
import { ISearchEngine } from '../search-engine.model';
import { SearchEngineService } from '../service/search-engine.service';
import { SearchEngineDeleteDialogComponent } from '../delete/search-engine-delete-dialog.component';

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
  results: string[] = [];
  isLoading = false;

  public readonly router = inject(Router);
  protected readonly searchEngineService = inject(SearchEngineService);
  protected readonly activatedRoute = inject(ActivatedRoute);
  protected readonly sortService = inject(SortService);
  protected dataUtils = inject(DataUtils);
  protected modalService = inject(NgbModal);
  protected ngZone = inject(NgZone);
  protected http = inject(HttpClient); // Inject HttpClient

  ngOnInit(): void {
    // 从 URL 查询参数获取搜索关键字 ?q=xxx
    this.activatedRoute.queryParams.subscribe(params => {
      this.searchTerm = params['q'] || '';
      this.doSearch();
    });
  }

  doSearch(): void {
    if (!this.searchTerm) {
      this.results = [];
      return;
    }

    this.isLoading = true;
    this.searchEngineService.search(this.searchTerm).subscribe({
      next: data => {
        this.results = data ? [data] : []; // API 可能返回单个对象，需要转成数组
        this.isLoading = false;
      },
      error: () => {
        this.results = [];
        this.isLoading = false;
      },
    });
  }

  delete(searchEngine: ISearchEngine): void {
    const modalRef = this.modalService.open(SearchEngineDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.searchEngine = searchEngine;
    modalRef.closed.subscribe(reason => {
      if (reason === 'deleted') {
        this.doSearch(); // Refresh after delete
      }
    });
  }
}
