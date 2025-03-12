import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ITeamAdmin } from '../team-admin.model';
import { TeamAdminService } from '../service/team-admin.service';

@Component({
  standalone: true,
  templateUrl: './team-admin-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class TeamAdminDeleteDialogComponent {
  teamAdmin?: ITeamAdmin;

  protected teamAdminService = inject(TeamAdminService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.teamAdminService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
