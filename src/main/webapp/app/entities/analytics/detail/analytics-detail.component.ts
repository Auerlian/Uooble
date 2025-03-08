import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { IAnalytics } from '../analytics.model';

@Component({
  standalone: true,
  selector: 'jhi-analytics-detail',
  templateUrl: './analytics-detail.component.html',
  imports: [SharedModule, RouterModule, DurationPipe, FormatMediumDatetimePipe, FormatMediumDatePipe],
})
export class AnalyticsDetailComponent {
  analytics = input<IAnalytics | null>(null);

  previousState(): void {
    window.history.back();
  }
}
