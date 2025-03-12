import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ISocietyFeedback } from '../society-feedback.model';
import { SocietyFeedbackService } from '../service/society-feedback.service';

@Component({
  standalone: true,
  templateUrl: './society-feedback-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class SocietyFeedbackDeleteDialogComponent {
  societyFeedback?: ISocietyFeedback;

  protected societyFeedbackService = inject(SocietyFeedbackService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.societyFeedbackService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
