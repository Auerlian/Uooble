import { Component, ElementRef, ViewChild, inject, input, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { DataUtils } from 'app/core/util/data-util.service';
import { IEvent } from '../event.model';
import { Location } from '@angular/common';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import duration from 'dayjs/plugin/duration';

dayjs.extend(customParseFormat);
dayjs.extend(duration);

@Component({
  standalone: true,
  selector: 'jhi-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrl: './event-detail.component.scss',
  imports: [SharedModule, RouterModule, DurationPipe, FormatMediumDatetimePipe, FormatMediumDatePipe],
})
export class EventDetailComponent implements OnInit, OnDestroy {
  event = input<IEvent | null>(null);

  isDescriptionExpanded = false;
  isLightboxOpen = false;
  countdown: string | null = null;

  @ViewChild('lightboxOverlay') lightboxOverlayRef?: ElementRef<HTMLDivElement>;

  protected dataUtils = inject(DataUtils);

  private previouslyFocusedElement: HTMLElement | null = null;
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private countdownIntervalId: any;

  ngOnInit(): void {
    this.updateCountdown();
    this.countdownIntervalId = setInterval(() => this.updateCountdown(), 1000);
  }

  ngOnDestroy(): void {
    if (this.countdownIntervalId) clearInterval(this.countdownIntervalId);
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  goBack(): void {
    if (window.history.length > 1) {
      this.location.back();
    } else {
      this.router.navigate(['/']); // Replace with a more relevant fallback if needed
    }
  }

  toggleDescription(): void {
    this.isDescriptionExpanded = !this.isDescriptionExpanded;
  }

  get isLongDescription(): boolean {
    const desc = this.event()?.description;
    return !!desc && desc.length > 300;
  }

  getFormattedDescription(): string {
    const desc = this.event()?.description ?? '';

    const shortDesc = this.isDescriptionExpanded || desc.length <= 300 ? desc : desc.slice(0, 300) + '...';

    return shortDesc.replace(/(?:\r\n|\r|\n)/g, '<br />'); // Replace line breaks with <br>
  }

  openPosterLightbox(): void {
    this.previouslyFocusedElement = document.activeElement as HTMLElement;
    this.isLightboxOpen = true;

    // Delay slightly to allow *ngIf to render
    setTimeout(() => {
      this.lightboxOverlayRef?.nativeElement.focus();
    });
  }

  closePosterLightbox(): void {
    this.isLightboxOpen = false;

    // Restore focus to previous element (poster image)
    setTimeout(() => {
      this.previouslyFocusedElement?.focus();
    });
  }

  onLightboxKeydown(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      const focusableElements = this.lightboxOverlayRef?.nativeElement.querySelectorAll<HTMLElement>(
        'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );

      if (!focusableElements || focusableElements.length === 0) {
        event.preventDefault();
        return;
      }

      const focusable = Array.from(focusableElements);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      const isShift = event.shiftKey;

      if (isShift && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!isShift && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
      // Otherwise, let Tab or Shift+Tab behave normally within lightbox
    } else if (event.key === 'Escape') {
      this.closePosterLightbox();
    }
  }

  formatDuration(eventDuration: number | null | undefined): string {
    if (eventDuration == null) return '';

    const hours = Math.floor(eventDuration);
    const minutes = Math.round((eventDuration - hours) * 60);

    if (minutes === 0) {
      return `${hours}h`;
    } else {
      return `${hours}h ${minutes}m`;
    }
  }

  private updateCountdown(): void {
    const eventDate = this.event()?.date;
    if (!eventDate || !dayjs(eventDate.toDate()).isValid()) {
      this.countdown = null;
      return;
    }

    const now = dayjs();
    const diff = dayjs(eventDate.toDate()).diff(now);

    if (diff <= 0) {
      this.countdown = 'Event is live or has ended';
      clearInterval(this.countdownIntervalId);
      return;
    }

    const countdownDuration = dayjs.duration(diff);
    const days = countdownDuration.days();
    const hours = countdownDuration.hours();
    const minutes = countdownDuration.minutes();
    const seconds = countdownDuration.seconds();

    this.countdown = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }
}
