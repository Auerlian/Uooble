import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ISocietyMembership } from '../society-membership.model';
import { FormatMediumDatetimePipe } from 'app/shared/date';

@Component({
  selector: 'jhi-society-membership-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormatMediumDatetimePipe],
  templateUrl: './society-membership-detail.component.html',
  styleUrls: ['./society-membership-detail.component.scss'],
})
export class SocietyMembershipDetailComponent {
  membership: ISocietyMembership | null = null;
  private readonly http = inject(HttpClient);
  private readonly route = inject(ActivatedRoute);

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.http.get<ISocietyMembership>(`/api/society-memberships/${id}`).subscribe({
        next: res => (this.membership = res),
        error: err => console.error('Failed to load membership', err),
      });
    }
  }
  getIcon(platform: string): string {
    switch (platform.toUpperCase()) {
      case 'DISCORD':
        return 'assets/icons/discord.png';
      case 'INSTAGRAM':
        return 'assets/icons/instagram.png';
      case 'FACEBOOK':
        return 'assets/icons/facebook.png';
      case 'TWITTER':
        return 'assets/icons/twitter.png';
      case 'WHATSAPP':
        return 'assets/icons/whatsapp.png';
      case 'YOUTUBE':
        return 'assets/icons/youtube.png';
      default:
        return 'assets/icons/other.png';
    }
  }
}
