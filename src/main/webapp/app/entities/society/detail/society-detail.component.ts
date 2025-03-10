import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { ISociety } from '../society.model';

@Component({
  standalone: true,
  selector: 'jhi-society-detail',
  templateUrl: './society-detail.component.html',
  imports: [SharedModule, RouterModule, DurationPipe, FormatMediumDatetimePipe, FormatMediumDatePipe],
})
export class SocietyDetailComponent {
  society = input<ISociety | null>(null);

  previousState(): void {
    window.history.back();
  }
}
