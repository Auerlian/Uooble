// src/main/webapp/app/entities/society/header/society-header.component.ts
import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { ISociety } from 'app/entities/society/society.model';

@Component({
  standalone: true,
  selector: 'jhi-society-header',
  templateUrl: './society-header.component.html',
  styleUrls: ['./society-header.component.scss'],
  imports: [CommonModule, FontAwesomeModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocietyHeaderComponent {
  /* ---------- INPUTS from parent ---------- */
  @Input({ required: true }) society!: ISociety;
  @Input() isMember = false;
  @Input() membershipId: number | null = null;
  @Input() isFavorite = false;
  @Input() isAdmin = false;
  @Input() sticky = false;

  /** Parent controls showing/hiding the contact sheet */
  @Input() showContactPopup = false;

  /* ---------- OUTPUTS to parent ---------- */
  @Output() joinToggle = new EventEmitter<void>();
  @Output() favoriteToggle = new EventEmitter<void>();
  @Output() openMembership = new EventEmitter<void>();

  /** Fires when user clicks the “contact” icon */
  @Output() contactToggle = new EventEmitter<void>();

  private readonly stickyThreshold = 133;

  /* ---------- template helpers ---------- */
  get noTags(): boolean {
    return (this.society.tags?.length ?? 0) === 0;
  }

  /** Just emit the event—parent will flip the boolean */
  public toggleContactPopup(): void {
    this.contactToggle.emit();
  }

  /** drive the `.sticky` input from window scroll */
  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.sticky = (window.scrollY || document.documentElement.scrollTop) > this.stickyThreshold;
  }
}
