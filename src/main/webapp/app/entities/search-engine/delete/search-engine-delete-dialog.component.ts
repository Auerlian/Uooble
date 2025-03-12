import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ISearchEngine } from '../search-engine.model';
import { SearchEngineService } from '../service/search-engine.service';

@Component({
  standalone: true,
  templateUrl: './search-engine-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class SearchEngineDeleteDialogComponent {
  searchEngine?: ISearchEngine;

  protected searchEngineService = inject(SearchEngineService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: number): void {
    this.searchEngineService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}
