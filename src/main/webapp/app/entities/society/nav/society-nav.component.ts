// society-nav.component.ts
import { Component, Input, ChangeDetectionStrategy, HostListener, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'jhi-society-nav',
  templateUrl: './society-nav.component.html',
  styleUrls: ['./society-nav.component.scss'],
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocietyNavComponent implements AfterViewInit {
  /** toggle “sticky” styling */
  @Input() sticky = false;

  /** which button is lit */
  activeSection: 'info' | 'calendar' | 'reviews' | null = null;

  private readonly scrollOffset = 155;
  private readonly activationOffset = 155;

  /** typed list of your three sections */
  private sectionEls: { el: HTMLElement; key: 'info' | 'calendar' | 'reviews' }[] = [];

  ngAfterViewInit(): void {
    // non-null assert so TS knows these are HTMLElements
    this.sectionEls = [
      { el: document.getElementById('info-section')!, key: 'info' },
      { el: document.getElementById('calendar-section')!, key: 'calendar' },
      { el: document.getElementById('reviews-section')!, key: 'reviews' },
    ];
    // pick up the correct active on load (in case you land mid-page)
    this.onScroll();
  }

  /** re-calculate activeSection whenever you scroll */
  @HostListener('window:scroll')
  onScroll(): void {
    let current: 'info' | 'calendar' | 'reviews' | null = null;

    for (const { el, key } of this.sectionEls) {
      // only mark as active once its top is ≤ 155px from viewport top
      if (el.getBoundingClientRect().top <= this.activationOffset) {
        current = key;
      }
    }

    this.activeSection = current;
  }

  /** smooth-scroll so the section sits 155px from the top */
  scrollTo(id: 'info-section' | 'calendar-section' | 'reviews-section'): void {
    const el = document.getElementById(id);
    if (!el) {
      return;
    }

    const absoluteY = el.getBoundingClientRect().top + window.scrollY;
    const targetY = absoluteY - this.scrollOffset;

    window.scrollTo({ top: targetY, behavior: 'smooth' });
  }
}
