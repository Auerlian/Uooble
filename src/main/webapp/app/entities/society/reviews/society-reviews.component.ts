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
  private resizeObserver?: ResizeObserver;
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
    const el = this.reviewsSectionEl.nativeElement;

    // Initial measurement (fonts may still load – ResizeObserver will catch growth)
    this.setSectionHeight(el.getBoundingClientRect().height);

    // Observe future size changes (reviews list loads, new review appended, etc.)
    this.resizeObserver = new ResizeObserver(entries => {
      for (const entry of entries) {
        // Prefer border‑box size if available (Chrome ≥ 111, Safari 16+, Firefox ≥ 110)
        let newHeight: number | undefined;
        const borderSize: any = (entry as any).borderBoxSize;
        if (borderSize) {
          if (Array.isArray(borderSize)) {
            newHeight = borderSize[0]?.blockSize;
          } else if (typeof borderSize === 'object') {
            newHeight = borderSize.blockSize;
          }
        }

        // Fallback for older browsers
        if (newHeight == null || isNaN(newHeight)) {
          newHeight = entry.target.getBoundingClientRect().height;
        }

        this.setSectionHeight(newHeight);
      }
    });

    // Tell the observer explicitly we want border-box if the browser supports it.
    try {
      (this.resizeObserver as any).observe(el, { box: 'border-box' });
    } catch {
      // Safari/Firefox ignore the option and still work fine.
      this.resizeObserver.observe(el);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.resizeObserver?.disconnect();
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
  toNativeDate(d: unknown): Date | null {
    if (d == null) return null;

    // Already a JS Date
    if (d instanceof Date) return d;

    // Dayjs instance → Date
    if (dayjs.isDayjs(d)) return d.toDate();

    // ISO string or epoch number → Date
    return new Date(d as string | number);
  }

  /**
   * Submit new feedback:
   * 1. Send it to the API **with** the society relation so the server stores it correctly.
   * 2. Optimistically append the returned feedback to the local list so the UI updates instantly.
   */
  submit(): void {
    if (!this.isLoggedIn || this.feedbackForm.invalid) {
      return;
    }

    const { comment, rating } = this.feedbackForm.value;
    const createdDate = dayjs().toDate();

    this.http
      .post<ISocietyFeedback>('/api/society-feedbacks', {
        comment,
        rating,
        createdDate,
        society: { id: this.societyId },
      })
      .subscribe({
        next: saved => {
          if (!saved.society) {
            saved = { ...saved, society: { id: this.societyId } } as ISocietyFeedback;
          }

          this.feedbacks = [...this.feedbacks, saved];

          this.feedbackForm.reset({ comment: '', rating: null });

          this.cdr.markForCheck();
          this.submitted.emit();
        },
        error: () => alert('Could not save feedback. Please try again.'),
      });
  }

  /** Update the CSS custom property */
  private setSectionHeight(h: number): void {
    this.reviewsSectionEl.nativeElement.style.setProperty('--reviews-h', `${h}px`);
  }
}
