import { Component, NgZone, OnInit, inject, Renderer2 } from '@angular/core';
import { ActivatedRoute, Data, ParamMap, Router, RouterModule } from '@angular/router';
import { Observable, Subscription, combineLatest, filter, tap } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { SortByDirective, SortDirective, SortService, type SortState, sortStateSignal } from 'app/shared/sort';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { FormsModule } from '@angular/forms';
import { DEFAULT_SORT_DATA, ITEM_DELETED_EVENT, SORT } from 'app/config/navigation.constants';
import { ITeamAdmin } from '../team-admin.model';
import { EntityArrayResponseType, TeamAdminService } from '../service/team-admin.service';
import { TeamAdminDeleteDialogComponent } from '../delete/team-admin-delete-dialog.component';
import { DatePipe } from '@angular/common';

@Component({
  standalone: true,
  selector: 'jhi-team-admin',
  templateUrl: './team-admin.component.html',
  imports: [
    RouterModule,
    FormsModule,
    SharedModule,
    SortDirective,
    SortByDirective,
    DurationPipe,
    FormatMediumDatetimePipe,
    FormatMediumDatePipe,
    DatePipe,
  ],
})
export class TeamAdminComponent implements OnInit {
  teamAdmins?: ITeamAdmin[];
  filteredAdmins: ITeamAdmin[] = [];
  searchTerm = '';
  currentTab = 'user';

  fontSize: number = 16;

  private router = inject(Router);
  private teamAdminService = inject(TeamAdminService);
  private modalService = inject(NgbModal);
  private renderer = inject(Renderer2);

  ngOnInit(): void {
    this.loadAdmins();
  }

  loadAdmins(): void {
    this.teamAdminService.query().subscribe(response => {
      this.teamAdmins = response.body ?? [];
      this.filteredAdmins = [...(this.teamAdmins ?? [])];
    });
  }

  filterAdmins(): void {
    if (this.searchTerm.trim() === '') {
      this.filteredAdmins = [...(this.teamAdmins ?? [])];
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredAdmins = (this.teamAdmins ?? []).filter(admin => admin.adminName?.toLowerCase().includes(term));
    }
  }

  showTab(tabName: string): void {
    this.currentTab = tabName;
    this.searchTerm = '';
    if (tabName === 'user') {
      this.loadAdmins();
    }
    // 如果有society和events数据，调用对应load方法加载数据
  }

  confirmDelete(id: number | undefined): void {
    if (id == null || !this.teamAdmins) {
      return;
    }
    const teamAdminToDelete = this.teamAdmins.find(admin => admin.id === id);
    if (teamAdminToDelete) {
      const modalRef = this.modalService.open(TeamAdminDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
      modalRef.componentInstance.teamAdmin = teamAdminToDelete;
      modalRef.closed.subscribe(() => this.loadAdmins());
    }
  }

  editAdmin(id: number | undefined): void {
    if (id == null) {
      return;
    }
    this.router.navigate(['/team-admin', id, 'edit']);
  }

  // --------- 🔥 辅助功能新增的方法 ---------

  toggleHighContrast(): void {
    const body = document.body;
    if (body.classList.contains('high-contrast')) {
      this.renderer.removeClass(body, 'high-contrast');
    } else {
      this.renderer.addClass(body, 'high-contrast');
    }
  }

  increaseFontSize(): void {
    this.fontSize += 2;
    this.renderer.setStyle(document.body, 'font-size', `${this.fontSize}px`);
  }

  decreaseFontSize(): void {
    if (this.fontSize > 10) {
      this.fontSize -= 2;
      this.renderer.setStyle(document.body, 'font-size', `${this.fontSize}px`);
    }
  }
}
