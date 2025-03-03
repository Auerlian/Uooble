import { Component, input, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import GdprPolicyComponent from 'app/gdpr-policy/gdpr-policy.component';
import { IAccessibility } from '../accessibility.model';

@Component({
  standalone: true,
  selector: 'jhi-accessibility-detail',
  templateUrl: './accessibility-detail.component.html',
  styleUrl: './accessibility-detail.component.scss',
  imports: [SharedModule, RouterModule, DurationPipe, FormatMediumDatetimePipe, FormatMediumDatePipe, GdprPolicyComponent],
})
export class AccessibilityDetailComponent {
  accessibility = input<IAccessibility | null>(null);
  activeTab = 'accessibility'; // default active tab

  private readonly router = inject(Router);

  previousState(): void {
    window.history.back();
  }

  gohome(): void {
    this.router.navigate(['/']);
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }
}
