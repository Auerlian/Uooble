import dayjs from 'dayjs/esm';

export interface IUserPreferences {
  id: number;
  preferredCategories?: string | null;
  eventPreference?: string | null;
  availableDays?: string | null;
  selectionFactors?: string | null;
  createdAt?: dayjs.Dayjs | null;
  lastUpdatedAt?: dayjs.Dayjs | null;
}

export type NewUserPreferences = Omit<IUserPreferences, 'id'> & { id: null };
