import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { ISocialMediaProfile } from '../social-media-profile.model';

@Component({
  standalone: true,
  selector: 'jhi-social-media-profile-detail',
  templateUrl: './social-media-profile-detail.component.html',
  imports: [SharedModule, RouterModule, DurationPipe, FormatMediumDatetimePipe, FormatMediumDatePipe],
})
export class SocialMediaProfileDetailComponent {
  socialMediaProfile = input<ISocialMediaProfile | null>(null);

  previousState(): void {
    window.history.back();
  }
}
