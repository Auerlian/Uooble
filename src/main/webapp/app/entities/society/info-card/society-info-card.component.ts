// society-info-card.component.ts
import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ISociety } from 'app/entities/society/society.model';
import { ISocietyFeedback } from 'app/entities/society-feedback/society-feedback.model';
import { RatingStarsComponent } from 'app/shared/rating-stars/rating-stars.component';

@Component({
  standalone: true,
  selector: 'jhi-society-info-card',
  templateUrl: './society-info-card.component.html',
  styleUrls: ['./society-info-card.component.scss'],
  imports: [CommonModule, RatingStarsComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocietyInfoCardComponent {
  /** Full society record – required */
  @Input({ required: true }) society!: ISociety;

  /**
   * All feedback items for all societies.
   * Pass in the same array you give to jhi-society-reviews.
   */
  @Input() feedbacks: ISocietyFeedback[] = [];

  @Input() sticky = false;

  /* ---------- template helpers ---------- */

  get memberCount(): number {
    return this.society.memberships?.length ?? 0;
  }

  get eventCount(): number {
    return this.society.events?.length ?? 0;
  }

  get keywords(): string[] {
    return this.society.keywords?.split(',').map(k => k.trim()) ?? [];
  }

  get hasKeywords(): boolean {
    return !!this.society.keywords?.length;
  }

  trackByIndex(_: number, item: unknown): unknown {
    return item;
  }

  /** Only feedbacks belonging to this society */
  get ownFeedbacks(): ISocietyFeedback[] {
    return this.feedbacks.filter(f => f.society?.id === this.society.id);
  }

  /** Number of reviews for this society */
  get reviewCount(): number {
    return this.ownFeedbacks.length;
  }

  /** Average rating (0 if no reviews) */
  get ratingAverage(): number {
    const arr = this.ownFeedbacks;
    return arr.length === 0 ? 0 : arr.reduce((sum, f) => sum + (f.rating ?? 0), 0) / arr.length;
  }
}
