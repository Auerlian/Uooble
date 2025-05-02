import dayjs from 'dayjs/esm';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { ITag } from '../tag/tag.model';

export interface ISearchEngine {
  id: number;
  query?: string | null;
  searchTime?: dayjs.Dayjs | null;
  matchedSociety?: string | null;
  matchedEvents?: string | null;
  user?: ITeamProUser | null;
}

export interface SearchResultDTO {
  tags?: ITag[] | null;
  rating: number;
  isMember?: boolean;
  keywords?: string[];
  isFaved?: boolean;
  nextEventDate?: string;
  category: string;
  active: any;
  memberCount: number;
  eventCount: number;
  id: number;
  type: 'SOCIETY' | 'EVENT';
  title: string;
  subtitle: string; // tagline for society, location for event
  score: number;

  image?: string | null;
  imageContentType?: string | null;

  societyId?: number | null;
  societyTitle?: string | null;

  date?: string | null;
  duration?: number | null; // ⬅️ new
  price?: string | null; // ⬅️ new
}

export type NewSearchEngine = Omit<ISearchEngine, 'id'> & { id: null };
