import dayjs from 'dayjs/esm';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';

export interface ISearchEngine {
  id: number;
  query?: string | null;
  searchTime?: dayjs.Dayjs | null;
  matchedSociety?: string | null;
  matchedEvents?: string | null;
  user?: ITeamProUser | null;
}

export type NewSearchEngine = Omit<ISearchEngine, 'id'> & { id: null };
