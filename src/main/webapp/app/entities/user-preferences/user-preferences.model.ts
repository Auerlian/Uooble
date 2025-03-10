import dayjs from 'dayjs/esm';
import { ITag } from 'app/entities/tag/tag.model';
import { IEvent } from 'app/entities/event/event.model';

export interface IUserPreferences {
  id: number;
  userId?: number | null;
  preferredCategories?: string | null;
  eventPreference?: string | null;
  availableDays?: string | null;
  selectionFactors?: string | null;
  createdAt?: dayjs.Dayjs | null;
  lastUpdatedAt?: dayjs.Dayjs | null;
  tags?: ITag[] | null;
  events?: IEvent[] | null;
}

export type NewUserPreferences = Omit<IUserPreferences, 'id'> & { id: null };
