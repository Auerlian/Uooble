import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faStar as solidStar, faStarHalfAlt, faStar as regularStar } from '@fortawesome/free-solid-svg-icons';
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
  @Input() rating = 0;

  solidStar: IconDefinition = solidStar;
  halfStar: IconDefinition = faStarHalfAlt;
  emptyStar: IconDefinition = regularStar;

  /**
   * Returns an array of 5 values:
   *   'full' | 'half' | 'empty'
   * based on the decimal rating.
   */
  get stars(): ('full' | 'half' | 'empty')[] {
    const stars: ('full' | 'half' | 'empty')[] = [];
    let r = Math.max(0, Math.min(5, this.rating));
    for (let i = 1; i <= 5; i++) {
      if (r >= 1) {
        stars.push('full');
      } else if (r >= 0.5) {
        stars.push('half');
      } else {
        stars.push('empty');
      }
      r -= 1;
    }
    return stars;
  }
}
