import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faStar as solidStar, faStarHalfAlt } from '@fortawesome/free-solid-svg-icons';
import { faStar as regularStar } from '@fortawesome/free-regular-svg-icons';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';

@Component({
  standalone: true,
  selector: 'jhi-app-rating-stars',
  templateUrl: './rating-stars.component.html',
  styleUrls: ['./rating-stars.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FaIconComponent],
})
export class RatingStarsComponent {
  /** Current rating (0–maxStars) */
  @Input() rating = 0;

  /** Total number of stars to display */
  @Input() maxStars = 5;

  /** Size of each star (CSS length) */
  @Input() size = '1.2rem';

  /** Star color */
  @Input() color = 'var(--t41-orange)';

  /** Star color on hover/focus */
  @Input() hoverColor = 'var(--t41-orange-dark)';

  /** Spacing between stars */
  @Input() spacing = '2px';

  /** Emits when user clicks or keyboard-selects a star */
  @Output() ratingChange = new EventEmitter<number>();

  // FontAwesome icon refs
  solidStar: IconDefinition = solidStar;
  halfStar: IconDefinition = faStarHalfAlt;

  // workaround cast to satisfy TS when regularStar pulls from a different copy of fontawesome-common-types
  emptyStar: IconDefinition = regularStar as unknown as IconDefinition;

  /** trackByFn to prevent unnecessary re-renders */
  trackByIndex(index: number): number {
    return index;
  }

  /** click/enter handler */
  onRate(value: number): void {
    this.ratingChange.emit(value);
  }

  /**
   * Builds a full|half|empty array of length `maxStars`
   */
  get stars(): ('full' | 'half' | 'empty')[] {
    const out: ('full' | 'half' | 'empty')[] = [];
    let r = Math.max(0, Math.min(this.maxStars, this.rating));
    for (let i = 1; i <= this.maxStars; i++) {
      if (r >= 1) {
        out.push('full');
      } else if (r >= 0.5) {
        out.push('half');
      } else {
        out.push('empty');
      }
      r -= 1;
    }
    return out;
  }
}
