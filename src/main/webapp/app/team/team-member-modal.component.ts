import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, style, animate, transition, state } from '@angular/animations';
import { TeamMember } from './team.types';

@Component({
  selector: 'jhi-team-member-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="backdrop" @backdrop (click)="closed.emit()" aria-hidden="true"></div>

    <article class="dialog" @dialog role="dialog" aria-modal="true">
      <button class="close" (click)="closed.emit()" aria-label="Close">×</button>

      <header>
        <img [src]="member?.image" [alt]="member?.name" />
        <h2>
          {{ member?.name }} <br /><small>({{ member?.role }})</small>
        </h2>
      </header>

      <p class="responsibility">{{ member?.responsibility }}</p>
      <p class="key-areas">
        <strong>Key areas: </strong>
        {{ member?.keyAreas?.join(', ') }}
      </p>
    </article>
  `,
  styleUrls: ['./team-member-modal.component.scss'],
})
export class TeamMemberModalComponent {
  @Input() member!: TeamMember | null;
  @Output() closed = new EventEmitter<void>();
}
