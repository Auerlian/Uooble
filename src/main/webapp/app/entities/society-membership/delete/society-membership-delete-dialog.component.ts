import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ISocietyMembership } from '../society-membership.model';
import { SocietyMembershipService } from '../service/society-membership.service';

@Component({
  standalone: true,
  templateUrl: './society-membership-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class SocietyMembershipDeleteDialogComponent {
  societyMembership?: ISocietyMembership;

  protected societyMembershipService = inject(SocietyMembershipService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.societyMembershipService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
