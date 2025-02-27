import dayjs from 'dayjs/esm';
import { ISociety } from 'app/entities/society/society.model';

export interface ISocietyFeedback {
  id: number;
  comment?: string | null;
  rating?: number | null;
  createdDate?: dayjs.Dayjs | null;
  society?: ISociety | null;
}

export type NewSocietyFeedback = Omit<ISocietyFeedback, 'id'> & { id: null };
