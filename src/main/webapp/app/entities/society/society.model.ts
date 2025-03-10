import dayjs from 'dayjs/esm';

export interface ISociety {
  id: number;
  societyID?: number | null;
  name?: string | null;
  description?: string | null;
  createdAt?: dayjs.Dayjs | null;
  lastUpdatedAt?: dayjs.Dayjs | null;
}

export type NewSociety = Omit<ISociety, 'id'> & { id: null };
