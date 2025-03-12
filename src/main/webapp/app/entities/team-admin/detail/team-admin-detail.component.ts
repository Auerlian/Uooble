import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { ITeamAdmin } from '../team-admin.model';

@Component({
  standalone: true,
  selector: 'jhi-team-admin-detail',
  templateUrl: './team-admin-detail.component.html',
  imports: [SharedModule, RouterModule, DurationPipe, FormatMediumDatetimePipe, FormatMediumDatePipe],
})
export class TeamAdminDetailComponent {
  teamAdmin = input<ITeamAdmin | null>(null);

  previousState(): void {
    window.history.back();
  }
}
