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

  onAvatarSelected(event: Event): void {
    const inputa = event.target as HTMLInputElement;
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    if (inputa.files?.[0] && this.teamProUser()) {
      const file = inputa.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const base64Data = (reader.result as string).split(',')[1];
        const user = this.teamProUser()!;
        user.avatar = base64Data;
        user.avatarContentType = file.type;
        this.saveAvatarToServer(user);
      };
      reader.readAsDataURL(file);
    }
  }
  saveAvatarToServer(user: ITeamProUser): void {
    this.http.put<ITeamProUser>(`/api/team-pro-users/${user.id}`, user).subscribe({
      next() {
        window.alert('头像更新成功');
      },
      error(err) {
        console.error('头像更新失败', err);
      },
    });
  }
}
