import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { ISocietyMembership } from '../society-membership.model';

@Component({
  standalone: true,
  selector: 'jhi-society-membership-detail',
  templateUrl: './society-membership-detail.component.html',
  imports: [SharedModule, RouterModule, DurationPipe, FormatMediumDatetimePipe, FormatMediumDatePipe],
})
export class SocietyMembershipDetailComponent {
  societyMembership = input<ISocietyMembership | null>(null);

  previousState(): void {
    window.history.back();
  }
}
