// File: src/main/webapp/app/entities/society/contact-sheet/society-contact-sheet.component.ts
import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faDiscord, faInstagram, faFacebook, faTwitter, faWhatsapp, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faGlobe, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import type { IconProp } from '@fortawesome/fontawesome-svg-core';
import { ISociety } from 'app/entities/society/society.model';
import { ISocialMediaProfile } from 'app/entities/social-media-profile/social-media-profile.model';

interface ContactItem {
  type: string;
  href: string;
  display: string;
}

@Component({
  standalone: true,
  selector: 'jhi-society-contact-sheet',
  templateUrl: './society-contact-sheet.component.html',
  styleUrls: ['./society-contact-sheet.component.scss'],
  imports: [CommonModule, FontAwesomeModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocietyContactSheetComponent {
  @Input({ required: true }) society!: ISociety;
  @Input() profiles: ISocialMediaProfile[] = [];
  @Output() closed = new EventEmitter<void>();

  constructor(iconLib: FaIconLibrary) {
    iconLib.addIcons(faDiscord, faInstagram, faFacebook, faTwitter, faWhatsapp, faYoutube, faGlobe, faEnvelope);
  }

  get items(): ContactItem[] {
    const list: ContactItem[] = [];
    if (this.society.website) {
      list.push({
        type: 'Website',
        href: this.society.website,
        display: this.stripProtocol(this.society.website),
      });
    }
    if (this.society.email) {
      list.push({
        type: 'Email',
        href: `mailto:${this.society.email}`,
        display: this.society.email,
      });
    }
    for (const p of this.profiles) {
      if (p.type && p.url) {
        list.push({
          type: p.type,
          href: p.url,
          display: this.stripProtocol(p.url),
        });
      }
    }
    return list;
  }

  trackByType(_index: number, item: ContactItem): string {
    return item.type;
  }

  /** Map platform string to a FontAwesome icon */
  iconFor(type?: string | null): IconProp {
    switch (type?.toUpperCase()) {
      case 'DISCORD':
        return faDiscord as IconProp;
      case 'INSTAGRAM':
        return faInstagram as IconProp;
      case 'FACEBOOK':
        return faFacebook as IconProp;
      case 'TWITTER':
        return faTwitter as IconProp;
      case 'WHATSAPP':
        return faWhatsapp as IconProp;
      case 'YOUTUBE':
        return faYoutube as IconProp;
      case 'WEBSITE':
        return faGlobe as IconProp;
      case 'EMAIL':
        return faEnvelope as IconProp;
      default:
        return faGlobe as IconProp;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closed.emit();
  }

  private stripProtocol(url: string): string {
    return url.replace(/^https?:\/\//, '');
  }
}
