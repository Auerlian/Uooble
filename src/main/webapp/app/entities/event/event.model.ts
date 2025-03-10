import dayjs from 'dayjs/esm';
import { ITag } from 'app/entities/tag/tag.model';
import { ISociety } from 'app/entities/society/society.model';
import { IUserPreferences } from 'app/entities/user-preferences/user-preferences.model';

export interface IEvent {
  id: number;
  eventID?: number | null;
  title?: string | null;
  description?: string | null;
  location?: string | null;
  date?: dayjs.Dayjs | null;
  duration?: number | null;
  ticketPrice?: number | null;
  eventPoster?: string | null;
  eventPosterContentType?: string | null;
  createdAt?: dayjs.Dayjs | null;
  lastUpdatedAt?: dayjs.Dayjs | null;
  tags?: ITag[] | null;
  society?: ISociety | null;
  users?: IUserPreferences[] | null;
}

export type NewEvent = Omit<IEvent, 'id'> & { id: null };
