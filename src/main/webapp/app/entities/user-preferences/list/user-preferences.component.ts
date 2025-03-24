import { Component, NgZone, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Data, ParamMap, Router, RouterModule } from '@angular/router';
import { Observable, Subscription, combineLatest, filter, tap } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { SortByDirective, SortDirective, SortService, type SortState, sortStateSignal } from 'app/shared/sort';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { FormsModule } from '@angular/forms';
import { DEFAULT_SORT_DATA, ITEM_DELETED_EVENT, SORT } from 'app/config/navigation.constants';
import { IUserPreferences } from '../user-preferences.model';
import { EntityArrayResponseType, UserPreferencesService } from '../service/user-preferences.service';
import { UserPreferencesDeleteDialogComponent } from '../delete/user-preferences-delete-dialog.component';
import { dayjs } from 'app/config/dayjs';
import { NewUserPreferences } from '../user-preferences.model';

@Component({
  standalone: true,
  selector: 'jhi-user-preferences',
  templateUrl: './user-preferences.component.html',
  styleUrls: ['./user-preferences.component.scss'],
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
export class UserPreferencesComponent implements OnInit {
  subscription: Subscription | null = null;
  userPreferences?: IUserPreferences[];
  isLoading = false;

  sortState = sortStateSignal({});
  userResponses: Record<number, Set<string>> = {};
  questions = [
    { id: 0, title: 'Social Club', options: ['Sports', 'Entertainment', 'Technology', 'Academic', 'Arts', 'International'] },
    { id: 1, title: 'Events', options: ['Club Nights', 'Housing', 'International', 'Social/Mixer', 'Campaigns', 'Group events'] },
    { id: 2, title: 'Interests', options: ['Social Work', 'Sports', 'Technology', 'Arts', 'Academic', 'Gaming'] },
    { id: 3, title: 'Meeting type', options: ['Online', 'Offline'] },
    { id: 4, title: 'Availability', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
    { id: 5, title: 'Factors', options: ['Activities', 'Society Size', 'Atmosphere', 'Other'] },
  ];

  currentQuestion = 0;

  public readonly router = inject(Router);
  protected readonly userPreferencesService = inject(UserPreferencesService);
  protected readonly activatedRoute = inject(ActivatedRoute);
  protected readonly sortService = inject(SortService);
  protected modalService = inject(NgbModal);
  protected ngZone = inject(NgZone);

  trackId = (item: IUserPreferences): number => this.userPreferencesService.getUserPreferencesIdentifier(item);
  ngOnInit(): void {
    this.subscription = combineLatest([this.activatedRoute.queryParamMap, this.activatedRoute.data])
      .pipe(
        tap(([params, data]) => this.fillComponentAttributeFromRoute(params, data)),
        tap(() => {
          if (!this.userPreferences || this.userPreferences.length === 0) {
            this.load();
          }
        }),
      )
      .subscribe();
  }
  showQuestion(index: number): void {
    if (index < 0 || index >= this.questions.length) return;
    this.currentQuestion = index;
  }
  toggleOption(questionIndex: number, option: string): void {
    if (!Object.prototype.hasOwnProperty.call(this.userResponses, questionIndex)) {
      this.userResponses[questionIndex] = new Set();
    }

    const selectedOptions = this.userResponses[questionIndex];

    if (selectedOptions.has(option)) {
      selectedOptions.delete(option);
    } else {
      selectedOptions.add(option);
    }
  }

  isSelected(questionIndex: number, option: string): boolean {
    return this.userResponses[questionIndex].has(option) || false;
  }
  submitQuiz(): void {
    const getAnswer = (index: number): string =>
      Object.prototype.hasOwnProperty.call(this.userResponses, index) ? Array.from(this.userResponses[index]).join(',') : '';
    const preferences: NewUserPreferences = {
      id: null,
      preferredCategories: getAnswer(0),
      eventPreference: getAnswer(1),
      availableDays: getAnswer(4),
      selectionFactors: getAnswer(5),
      createdAt: dayjs(),
      lastUpdatedAt: dayjs(),
    };
    this.userPreferencesService.create(preferences).subscribe({
      next: () => {
        alert('Your Preferences are saved！🎉');
        this.router.navigate(['/user-preferences/quiz-result']);
      },
      error(err) {
        console.error('Failed to save:', err);
        alert('Fail to save, try again later');
      },
    });
  }

  delete(userPreferences: IUserPreferences): void {
    const modalRef = this.modalService.open(UserPreferencesDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.userPreferences = userPreferences;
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
    this.userPreferences = this.refineData(dataFromBody);
  }

  protected refineData(data: IUserPreferences[]): IUserPreferences[] {
    const { predicate, order } = this.sortState();
    return predicate && order ? data.sort(this.sortService.startSort({ predicate, order })) : data;
  }

  protected fillComponentAttributesFromResponseBody(data: IUserPreferences[] | null): IUserPreferences[] {
    return data ?? [];
  }

  protected queryBackend(): Observable<EntityArrayResponseType> {
    this.isLoading = true;
    const queryObject: any = {
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    return this.userPreferencesService.query(queryObject).pipe(tap(() => (this.isLoading = false)));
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
