import { ISociety } from 'app/entities/society/society.model';
import { SocialMediaPlatform } from 'app/entities/enumerations/social-media-platform.model';

export interface ISocialMediaProfile {
  id: number;
  type?: keyof typeof SocialMediaPlatform | null;
  url?: string | null;
  society?: ISociety | null;
}

export type NewSocialMediaProfile = Omit<ISocialMediaProfile, 'id'> & { id: null };
