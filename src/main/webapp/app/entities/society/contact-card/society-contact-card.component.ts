import { Component, ChangeDetectionStrategy, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FaIconLibrary, FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faDiscord, faInstagram, faFacebook, faTwitter, faWhatsapp, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faGlobe, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { ISociety } from 'app/entities/society/society.model';
import { ISocialMediaProfile } from 'app/entities/social-media-profile/social-media-profile.model';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

export interface ContactItem {
  type: string;
  href: string;
  display: string;
}

@Component({
  standalone: true,
  selector: 'jhi-society-contact-card',
  templateUrl: './society-contact-card.component.html',
  styleUrls: ['./society-contact-card.component.scss'],
  imports: [CommonModule, FontAwesomeModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocietyContactCardComponent {
  @Input({ required: true }) society!: ISociety;
  @Input() profiles: ISocialMediaProfile[] = [];

  constructor(iconLib: FaIconLibrary) {
    iconLib.addIcons(faDiscord, faInstagram, faFacebook, faTwitter, faWhatsapp, faYoutube, faGlobe, faEnvelope);
  }

  /**
   * Build the list of contact items.
   */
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

  /**
   * Track list items by their unique type to optimize re-rendering.
   */
  trackByType(_index: number, item: ContactItem): string {
    return item.type;
  }

  iconFor(type: string | undefined | null): IconDefinition {
    switch (type?.toUpperCase()) {
      case 'DISCORD':
        return faDiscord as unknown as IconDefinition;
      case 'INSTAGRAM':
        return faInstagram as unknown as IconDefinition;
      case 'FACEBOOK':
        return faFacebook as unknown as IconDefinition;
      case 'TWITTER':
        return faTwitter as unknown as IconDefinition;
      case 'WHATSAPP':
        return faWhatsapp as unknown as IconDefinition;
      case 'YOUTUBE':
        return faYoutube as unknown as IconDefinition;
      case 'WEBSITE':
        return faGlobe as unknown as IconDefinition;
      case 'EMAIL':
        return faEnvelope as unknown as IconDefinition;
      default:
        return faGlobe as unknown as IconDefinition;
    }
  }

  private stripProtocol(url: string): string {
    return url.replace(/^https?:\/\//, '');
  }
}
