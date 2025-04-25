import { Component, inject, input } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { DurationPipe, FormatMediumDatePipe, FormatMediumDatetimePipe } from 'app/shared/date';
import { DataUtils } from 'app/core/util/data-util.service';
import { ITeamProUser } from '../team-pro-user.model';
import { HttpClient } from '@angular/common/http';
import { ISociety } from 'app/entities/society/society.model';
import { effect, OnDestroy } from '@angular/core';
import { LoginService } from 'app/login/login.service';
import { ISocietyMembership } from 'app/entities/society-membership/society-membership.model';

@Component({
  standalone: true,
  selector: 'jhi-team-pro-user-detail',
  templateUrl: './team-pro-user-detail.component.html',
  imports: [SharedModule, RouterModule, DurationPipe, FormatMediumDatetimePipe, FormatMediumDatePipe],
})
export class TeamProUserDetailComponent implements OnDestroy {
  teamProUser = input<ITeamProUser | null>(null);
  favoriteSocieties: ISociety[] = [];
  membershipList: ISocietyMembership[] = [];
  isMobile = false;

  protected dataUtils = inject(DataUtils);
  private router = inject(Router);
  private readonly loginService = inject(LoginService);
  private readonly http = inject(HttpClient);

  constructor() {
    this.setupMobileCheck();
    effect(() => {
      const user = this.teamProUser();
      if (user?.id) {
        this.http.get<ISociety[]>(`/api/team-pro-users/${user.id}/favorites`).subscribe({
          next: favs => (this.favoriteSocieties = favs),
          error: err => console.warn('加载收藏失败', err),
        });

        this.http.get<ISocietyMembership[]>(`/api/team-pro-users/${user.id}/memberships`).subscribe({
          next: res => (this.membershipList = res),
          error: err => console.warn('加载 membership 失败', err),
        });
      }
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('resize', this.checkIsMobile.bind(this));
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
  goToMembership(membershipId: number): void {
    this.router.navigate(['/society-membership', membershipId, 'view']); // 跳转到 membership 页面
  }
  logout(): void {
    this.loginService.logout();
    this.router.navigate(['']);
  }
  private setupMobileCheck(): void {
    this.checkIsMobile();
    window.addEventListener('resize', this.checkIsMobile.bind(this));
  }

  private checkIsMobile(): void {
    this.isMobile = window.innerWidth < 768;
  }
}
