import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ITeamProUser } from '../team-pro-user.model';
import { TeamProUserService } from '../service/team-pro-user.service';

@Component({
  standalone: true,
  templateUrl: './team-pro-user-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class TeamProUserDeleteDialogComponent {
  teamProUser?: ITeamProUser;

  protected teamProUserService = inject(TeamProUserService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.teamProUserService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
