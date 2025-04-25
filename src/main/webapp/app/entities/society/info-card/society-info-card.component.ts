import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ISociety } from 'app/entities/society/society.model';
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
    return item; // small arrays – index is fine
  }
}
