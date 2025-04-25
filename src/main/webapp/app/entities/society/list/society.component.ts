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
  imports: [RouterModule, FormsModule, SharedModule],
  styleUrls: ['./society.component.scss'],
})
export class SocietyComponent implements OnInit, OnDestroy {
  // ── PUBLIC STATE ──────────────────────────────────────────────────────────────
  societies: ISociety[] = [];
  isLoading = false;

  /** signal-backed client-side sort state */
  sortState = sortStateSignal({});

  // ── PRIVATE INJECTIONS & FIELDS ───────────────────────────────────────────────
  private subscription!: Subscription;
  private readonly router = inject(Router);
  private readonly societyService = inject(SocietyService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly sortService = inject(SortService);
  private readonly dataUtils = inject(DataUtils);
  private readonly modalService = inject(NgbModal);
  private readonly ngZone = inject(NgZone);

  // ── TRACK BY ───────────────────────────────────────────────────────────────────
  trackId = (_: number, item: ISociety): number => this.societyService.getSocietyIdentifier(item);

  // ── LIFECYCLE ─────────────────────────────────────────────────────────────────
  ngOnInit(): void {
    this.subscription = combineLatest([this.activatedRoute.queryParamMap, this.activatedRoute.data])
      .pipe(
        tap(([params, data]) => {
          // update sort state
          const sort = params.get(SORT) ?? data[DEFAULT_SORT_DATA];
          this.sortState.set(this.sortService.parseSortParam(sort));
          // reload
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

  // ── DATA LOADING & NAVIGATION ─────────────────────────────────────────────────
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

  // ── BACKEND / SORTING ─────────────────────────────────────────────────────────
  protected queryBackend(): Observable<EntityArrayResponseType> {
    this.isLoading = true;
    const queryObject: any = {
      page: 0,
      size: 1000, // bump this if you ever exceed 1k societies
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    return this.societyService.query(queryObject).pipe(tap(() => (this.isLoading = false)));
  }

  protected onResponseSuccess(response: EntityArrayResponseType): void {
    // response.body might be an array (normal) or an object with .content (if
    // your backend ever wraps in a Page<T>), so normalize here:
    const raw = response.body;
    let list: ISociety[] = [];

    if (Array.isArray(raw)) {
      list = raw;
    } else if (Array.isArray((raw as any).content)) {
      list = (raw as any).content;
    } else {
      console.warn('Unexpected /api/societies response format', raw);
    }

    // apply client-side sort
    const { predicate, order } = this.sortState();
    this.societies = predicate && order ? list.sort(this.sortService.startSort({ predicate, order })) : list;
  }
}
