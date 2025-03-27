import dayjs from 'dayjs/esm';
import { ISociety } from 'app/entities/society/society.model';

export interface ITag {
  id: number;
  label?: string | null;
  createdAt?: dayjs.Dayjs | null;
  lastUpdatedAt?: dayjs.Dayjs | null;
  question?: number | null;
  societies?: ISociety[] | null;
}

export type NewTag = Omit<ITag, 'id'> & { id: null };
