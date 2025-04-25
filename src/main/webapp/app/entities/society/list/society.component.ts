import { Component, OnInit, OnDestroy, NgZone, inject } from '@angular/core';
import { ActivatedRoute, Data, ParamMap, Router, RouterModule } from '@angular/router';
import { Observable, Subscription, combineLatest, tap } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { SortByDirective, SortDirective, SortService, type SortState, sortStateSignal } from 'app/shared/sort';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { FormsModule } from '@angular/forms';
import { DEFAULT_SORT_DATA, ITEM_DELETED_EVENT, SORT } from 'app/config/navigation.constants';
import { DataUtils } from 'app/core/util/data-util.service';
import { ISociety } from '../society.model';
import { EntityArrayResponseType, SocietyService } from '../service/society.service';
import { SocietyDeleteDialogComponent } from '../delete/society-delete-dialog.component';

@Component({
  standalone: true,
  selector: 'jhi-society',
  templateUrl: './society.component.html',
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
  styleUrls: ['./society.component.scss'],
})
export class SocietyComponent implements OnInit, OnDestroy {
  // ── PUBLIC FIELDS ─────────────────────────────────────────────────────────────
  societies: ISociety[] = [];
  isLoading = false;

  /** client‐side sort state (signal-backed) */
  sortState = sortStateSignal({});

  // ── PRIVATE FIELDS ────────────────────────────────────────────────────────────
  private subscription!: Subscription;

  private readonly router = inject(Router);
  private readonly societyService = inject(SocietyService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly sortService = inject(SortService);
  private readonly dataUtils = inject(DataUtils);
  private readonly modalService = inject(NgbModal);
  private readonly ngZone = inject(NgZone);

  // ── TRACKING & INIT ───────────────────────────────────────────────────────────
  trackId = (_: number, item: ISociety): number => this.societyService.getSocietyIdentifier(item);

  ngOnInit(): void {
    this.subscription = combineLatest([this.activatedRoute.queryParamMap, this.activatedRoute.data])
      .pipe(
        tap(([params, data]) => {
          const sort = params.get(SORT) ?? data[DEFAULT_SORT_DATA];
          this.sortState.set(this.sortService.parseSortParam(sort));
          this.load();
        }),
      )
      .subscribe();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  // ── UTILITIES ─────────────────────────────────────────────────────────────────
  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  // ── DELETE HANDLER ────────────────────────────────────────────────────────────
  delete(society: ISociety): void {
    const modalRef = this.modalService.open(SocietyDeleteDialogComponent, {
      size: 'lg',
      backdrop: 'static',
    });
    modalRef.componentInstance.society = society;
    modalRef.closed
      .pipe(
        tap(reason => {
          if (reason === ITEM_DELETED_EVENT) {
            this.load();
          }
        }),
      )
      .subscribe();
  }

  // ── LOAD & NAVIGATION ─────────────────────────────────────────────────────────
  load(): void {
    this.queryBackend().subscribe({
      next: response => this.onResponseSuccess(response),
    });
  }

  navigateToWithComponentValues(sortState: SortState): void {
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

  // ── BACKEND CALLS ─────────────────────────────────────────────────────────────
  protected queryBackend(): Observable<EntityArrayResponseType> {
    this.isLoading = true;
    const queryObject: any = {
      page: 0,
      size: 1000, // adjust if you expect more than 1 000 societies
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    return this.societyService.query(queryObject).pipe(tap(() => (this.isLoading = false)));
  }

  protected onResponseSuccess(response: EntityArrayResponseType): void {
    const body = response.body ?? [];
    const { predicate, order } = this.sortState();
    this.societies = predicate && order ? body.sort(this.sortService.startSort({ predicate, order })) : body;
  }
}
