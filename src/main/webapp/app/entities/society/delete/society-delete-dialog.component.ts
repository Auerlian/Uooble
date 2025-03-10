import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ISociety } from '../society.model';
import { SocietyService } from '../service/society.service';

@Component({
  standalone: true,
  templateUrl: './society-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class SocietyDeleteDialogComponent {
  society?: ISociety;

  protected societyService = inject(SocietyService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.societyService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
