import { ITag } from 'app/entities/tag/tag.model';
import { SocietyCategory } from 'app/entities/enumerations/society-category.model';
import { ISocietyMembership } from 'app/entities/society-membership/society-membership.model';
import { IEvent } from 'app/entities/event/event.model';
import { ISocietyFeedback } from 'app/entities/society-feedback/society-feedback.model';
import { ISocialMediaProfile } from 'app/entities/social-media-profile/social-media-profile.model';

export interface ISocialProfile {
  type: string;
  url: string;
}

export interface ISociety {
  id: number;
  title?: string | null;
  tagline?: string | null;
  description?: string | null;
  email?: string | null;
  logo?: string | null;
  logoContentType?: string | null;
  societyPicture?: string | null;
  societyPictureContentType?: string | null;
  searchInfo?: string | null;
  website?: string | null;
  active?: boolean | null;
  ratingAverage?: number | null;
  category?: keyof typeof SocietyCategory | null;
  keywords?: string | null;
  tags?: ITag[] | null;
  socialMediaProfiles?: ISocialProfile[] | null;
  societyFeedbacks?: ISocietyFeedback[] | null;
  memberships?: ISocietyMembership[];
  events?: IEvent[];
}

export type NewSociety = Omit<ISociety, 'id'> & { id: null };
