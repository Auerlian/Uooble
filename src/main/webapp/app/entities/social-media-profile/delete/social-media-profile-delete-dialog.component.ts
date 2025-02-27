import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ISocialMediaProfile } from '../social-media-profile.model';
import { SocialMediaProfileService } from '../service/social-media-profile.service';

@Component({
  standalone: true,
  templateUrl: './social-media-profile-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class SocialMediaProfileDeleteDialogComponent {
  socialMediaProfile?: ISocialMediaProfile;

  protected socialMediaProfileService = inject(SocialMediaProfileService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.socialMediaProfileService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
