// src/main/webapp/app/entities/society/header/society-header.component.ts
import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import { ISociety } from 'app/entities/society/society.model';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  standalone: true,
  selector: 'jhi-society-header',
  templateUrl: './society-header.component.html',
  styleUrls: ['./society-header.component.scss'],
  imports: [CommonModule, FontAwesomeModule, RouterLinkActive, RouterLink],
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

  /* ---------- template helpers ---------- */
  get noTags(): boolean {
    return (this.society.tags?.length ?? 0) === 0;
  }
}
