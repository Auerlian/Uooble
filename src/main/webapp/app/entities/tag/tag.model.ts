import dayjs from 'dayjs/esm';
import { IUserPreferences } from 'app/entities/user-preferences/user-preferences.model';

export interface ITag {
  id: number;
  label?: string | null;
  createdAt?: dayjs.Dayjs | null;
  lastUpdatedAt?: dayjs.Dayjs | null;
  userPreferences?: IUserPreferences[] | null;
}

export type NewTag = Omit<ITag, 'id'> & { id: null };
