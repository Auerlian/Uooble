import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ChangeDetectorRef,
  ViewChild,
  ElementRef,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import dayjs, { Dayjs } from 'dayjs';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { AccountService } from 'app/core/auth/account.service';
import { ISocietyFeedback } from 'app/entities/society-feedback/society-feedback.model';
import { RatingStarsComponent } from 'app/shared/rating-stars/rating-stars.component';

@Component({
  standalone: true,
  selector: 'jhi-society-reviews',
  templateUrl: './society-reviews.component.html',
  styleUrls: ['./society-reviews.component.scss'],
  imports: [CommonModule, ReactiveFormsModule, FontAwesomeModule, RatingStarsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocietyReviewsComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input({ required: true }) societyId!: number;
  @Input() feedbacks: ISocietyFeedback[] = [];
  @Output() submitted = new EventEmitter<void>();

  @ViewChild('reviews', { static: true })
  public reviewsSectionEl!: ElementRef<HTMLElement>;

  readonly faStar = faStar;
  public isLoggedIn = false;

  // DI helpers
  public readonly fb = inject(FormBuilder);
  public feedbackForm = this.fb.group({
    comment: this.fb.control<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    rating: this.fb.control<number | null>(null, {
      validators: [Validators.required, Validators.min(1)],
    }),
  });
  private readonly http = inject(HttpClient);
  private readonly accountService = inject(AccountService);
  private readonly cdr = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.accountService
      .getAuthenticationState()
      .pipe(takeUntil(this.destroy$))
      .subscribe(account => {
        this.isLoggedIn = account != null;
        this.cdr.markForCheck();
      });
  }

  ngAfterViewInit(): void {
    // measure and expose the section height
    const el = this.reviewsSectionEl.nativeElement;
    const h = el.getBoundingClientRect().height;
    el.style.setProperty('--reviews-h', `${h}px`);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /** Only feedbacks belonging to this society */
  get ownFeedbacks(): ISocietyFeedback[] {
    return this.feedbacks.filter(f => f.society?.id === this.societyId);
  }

  get reviewCount(): number {
    return this.ownFeedbacks.length;
  }

  get ratingAverage(): number {
    const arr = this.ownFeedbacks;
    return arr.length === 0 ? 0 : arr.reduce((sum, f) => sum + (f.rating ?? 0), 0) / arr.length;
  }

  trackById(_: number, f: ISocietyFeedback): number {
    return f.id;
  }

  /** Convert Dayjs or ISO string into native Date */
  toNativeDate(d?: string | Date | Dayjs | null): Date | string | null {
    if (!d) return null;
    return typeof d === 'string' || d instanceof Date ? d : d.toDate();
  }

  submit(): void {
    if (!this.isLoggedIn || this.feedbackForm.invalid) {
      return;
    }
    const { comment, rating } = this.feedbackForm.value;
    const createdDate = dayjs().toDate();

    this.http
      .post('/api/society-feedbacks', {
        comment,
        rating,
        societyId: this.societyId,
        createdDate,
      })
      .subscribe({
        next: () => {
          this.feedbackForm.reset({
            comment: '',
            rating: null,
          });
          this.submitted.emit();
        },
        error: () => alert('Could not save feedback. Please try again.'),
      });
  }
}
