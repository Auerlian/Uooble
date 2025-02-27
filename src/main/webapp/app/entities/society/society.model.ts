import { ITag } from 'app/entities/tag/tag.model';
import { SocietyCategory } from 'app/entities/enumerations/society-category.model';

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
}

export type NewSociety = Omit<ISociety, 'id'> & { id: null };
