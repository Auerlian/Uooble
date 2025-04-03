import { Component, inject, input } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { DataUtils } from 'app/core/util/data-util.service';
import { ITeamProUser } from '../team-pro-user.model';
import { HttpClient } from '@angular/common/http';
import { ISociety } from 'app/entities/society/society.model';
import { effect } from '@angular/core';

@Component({
  standalone: true,
  selector: 'jhi-team-pro-user-detail',
  templateUrl: './team-pro-user-detail.component.html',
  imports: [SharedModule, RouterModule, DurationPipe, FormatMediumDatetimePipe, FormatMediumDatePipe],
})
export class TeamProUserDetailComponent {
  teamProUser = input<ITeamProUser | null>(null);
  favoriteSocieties: ISociety[] = [];

  protected dataUtils = inject(DataUtils);
  private router = inject(Router);
  private readonly http = inject(HttpClient);

  constructor() {
    effect(() => {
      const user = this.teamProUser();
      if (user?.id) {
        this.http.get<ISociety[]>(`/api/team-pro-users/${user.id}/favorites`).subscribe({
          next: favs => (this.favoriteSocieties = favs),
          error: err => console.warn('加载收藏失败', err),
        });
      }
    });
  }

  byteSize(base64String: string): string {
    return this.dataUtils.byteSize(base64String);
  }

  openFile(base64String: string, contentType: string | null | undefined): void {
    this.dataUtils.openFile(base64String, contentType);
  }

  previousState(): void {
    window.history.back();
  }

  goToSociety(societyId: number): void {
    this.router.navigate(['/society', societyId, 'view']);
  }
}
