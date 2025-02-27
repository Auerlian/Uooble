import dayjs from 'dayjs/esm';
import { ISociety } from 'app/entities/society/society.model';

export interface IEvent {
  id: number;
  title?: string | null;
  description?: string | null;
  location?: string | null;
  date?: dayjs.Dayjs | null;
  duration?: number | null;
  ticketPrice?: number | null;
  eventPoster?: string | null;
  eventPosterContentType?: string | null;
  society?: ISociety | null;
}

export type NewEvent = Omit<IEvent, 'id'> & { id: null };
