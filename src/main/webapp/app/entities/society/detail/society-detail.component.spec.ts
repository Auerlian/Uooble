import { Component, OnInit, AfterViewInit, Input } from '@angular/core';
import { DataUtils } from 'app/core/util/data-util.service';
import { ISociety } from '../society.model';

// jQuery and FullCalendar imports
import $ from 'jquery';
import { Calendar } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';

/**
 * Simple interface for Review objects.
 */
interface Review {
  rating: number;
  text: string;
  date: Date;
}

@Component({
  selector: 'jhi-society-detail',
  templateUrl: './society-detail.component.html',
  styleUrls: ['./society-detail.main.scss', './society-detail.sections.scss', './society-detail.review.scss'],
})
export class SocietyDetailComponent implements OnInit, AfterViewInit {
  @Input() society: ISociety | null = null;

  // Additional data & references
  reviewsData: Review[] = [];
  currentRating = 0;
  calendar: Calendar | null = null;

  constructor(protected dataUtils: DataUtils) {}

  // Required for the OnInit interface
  ngOnInit(): void {
    // You can do any initial logic here if needed
  }

  // Required for the AfterViewInit interface
  ngAfterViewInit(): void {
    // ---------- jQuery-based DOM Manipulation & Logic ----------

    // Helper to toggle which section is visible
    const showSection = (sectionId: string, navSelector: string): void => {
      $('section').addClass('hidden');
      $('.main-nav a').removeClass('active');
      $(sectionId).removeClass('hidden');
      $(navSelector).addClass('active');
    };

    // Helper to show/hide membership
    const showMembership = (membership: boolean): void => {
      if (membership) {
        $('#no-membership').addClass('hidden');
        $('#has-membership').removeClass('hidden');
        $('.member-tabs').css('display', 'block');
      } else {
        $('#no-membership').removeClass('hidden');
        $('#has-membership').addClass('hidden');
        $('.member-tabs').css('display', 'none');
      }
    };

    // Membership buttons
    $('#membership-btn').on('click', () => showMembership(true));
    $('#cancel-btn').on('click', () => showMembership(false));

    // Nav tabs
    $('#nav-info').on('click', () => showSection('#info-section', '#nav-info'));
    $('#nav-calendar').on('click', () => {
      showSection('#calendar-section', '#nav-calendar');
      if (this.calendar) {
        this.calendar.render();
      }
    });
    $('#nav-reviews').on('click', () => showSection('#reviews-section', '#nav-reviews'));

    // Show info section by default
    showSection('#info-section', '#nav-info');

    // ---------- FullCalendar Setup ----------
    const calendarEl = document.getElementById('calendar');
    if (calendarEl) {
      this.calendar = new Calendar(calendarEl, {
        plugins: [dayGridPlugin, timeGridPlugin],
        initialView: 'dayGridMonth',
        events: [
          { title: 'Event 1', start: '2025-03-10' },
          { title: 'Event 2', start: '2025-03-15' },
        ],
      });
      this.calendar.render();
    }

    // Calendar view buttons
    $('#view-day').on('click', () => {
      if (this.calendar) {
        this.calendar.changeView('timeGridDay');
      }
      $('.calendar-views a').removeClass('active');
      $('#view-day').addClass('active');
    });
    $('#view-week').on('click', () => {
      if (this.calendar) {
        this.calendar.changeView('timeGridWeek');
      }
      $('.calendar-views a').removeClass('active');
      $('#view-week').addClass('active');
    });
    $('#view-month').on('click', () => {
      if (this.calendar) {
        this.calendar.changeView('dayGridMonth');
      }
      $('.calendar-views a').removeClass('active');
      $('#view-month').addClass('active');
    });

    // ---------- Review & Star Rating ----------
    $('#star-rating .star').on('mouseenter', event => {
      const hoverValue = parseInt($(event.currentTarget).data('value') as string, 10);
      $('#star-rating .star').each((_, elem) => {
        const starValue = parseInt($(elem).data('value') as string, 10);
        if (starValue <= hoverValue) {
          $(elem).addClass('hover');
        } else {
          $(elem).removeClass('hover');
        }
      });
    });

    $('#star-rating .star').on('mouseleave', () => {
      $('#star-rating .star').removeClass('hover');
    });

    $('#star-rating .star').on('click', event => {
      this.currentRating = parseInt($(event.currentTarget).data('value') as string, 10);
      $('#star-rating .star').each((_, elem) => {
        const starValue = parseInt($(elem).data('value') as string, 10);
        if (starValue <= this.currentRating) {
          $(elem).addClass('active');
        } else {
          $(elem).removeClass('active');
        }
      });
    });

    const updateReviewStats = (): void => {
      const total = this.reviewsData.length;
      $('#total-reviews').text(total.toString());

      if (total === 0) {
        $('#avg-score').text('0');
        $('#avg-stars').html('');
        return;
      }

      let sum = 0;
      this.reviewsData.forEach(r => (sum += r.rating));
      const avg = sum / total;
      const roundedAvg = Math.round(avg * 10) / 10;
      $('#avg-score').text(roundedAvg.toString());

      const fullStars = Math.floor(avg);
      const halfStar = avg - fullStars >= 0.5;
      const starHtml: string[] = [];

      for (let i = 0; i < fullStars; i++) {
        starHtml.push('&#9733;');
      }
      if (halfStar && fullStars < 5) {
        starHtml.push('&#189;');
      }
      while (starHtml.length < 5) {
        starHtml.push('&#9734;');
      }

      $('#avg-stars').html(starHtml.join(''));
    };

    $('#submit-review').on('click', () => {
      const rating = this.currentRating;
      const reviewText = (($('#review-text').val() as string) || '').trim();
      if (reviewText === '') {
        alert('Please enter a review comment.');
        return;
      }
      if (rating === 0) {
        alert('Please select a star rating.');
        return;
      }

      const now = new Date();
      const newReview: Review = {
        rating,
        text: reviewText,
        date: now,
      };
      this.reviewsData.push(newReview);

      const dateStr = now.toLocaleDateString('en-GB');
      let ratingStars = '';
      for (let i = 0; i < rating; i++) {
        ratingStars += '&#9733;';
      }

      const reviewHtml = `
        <div class="single-review">
          <div class="single-review-header">
            <div>
              <strong>${rating}</strong>
              <span class="stars">${ratingStars}</span>
            </div>
            <div class="single-review-date">${dateStr}</div>
          </div>
          <div class="single-review-text">
            ${reviewText}
          </div>
        </div>
      `;
      $('#reviews-list').append(reviewHtml);
      updateReviewStats();
      $('#review-text').val('');
      this.currentRating = 0;
      $('#star-rating .star').removeClass('active');
    });

    // Initialize stats on load
    updateReviewStats();
  }

  // ---------- Original Utility Methods ----------
  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  previousState(): void {
    window.history.back();
  }

  // Example helper methods if needed for your template
  getIcon(platform: string): string {
    switch (platform.toUpperCase()) {
      case 'DISCORD':
        return 'assets/icons/discord.png';
      case 'INSTAGRAM':
        return 'assets/icons/instagram.png';
      case 'FACEBOOK':
        return 'assets/icons/facebook.png';
      case 'TWITTER':
        return 'assets/icons/twitter.png';
      case 'WHATSAPP':
        return 'assets/icons/whatsapp.png';
      case 'YOUTUBE':
        return 'assets/icons/youtube.png';
      default:
        return 'assets/icons/other.png';
    }
  }

  getAverageRating(reviews: Review[] | undefined): number {
    if (!reviews || reviews.length === 0) {
      return 0;
    }
    const sum = reviews.reduce((total, review) => total + review.rating, 0);
    const avg = sum / reviews.length;
    return Math.round(avg * 10) / 10;
  }
}
