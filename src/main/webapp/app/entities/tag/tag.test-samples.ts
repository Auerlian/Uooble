import dayjs from 'dayjs/esm';

import { ITag, NewTag } from './tag.model';

export const sampleWithRequiredData: ITag = {
  id: 20598,
  label: 'abscond weird',
  createdAt: dayjs('2025-02-26T23:14'),
};

export const sampleWithPartialData: ITag = {
  id: 19199,
  label: 'gosh regarding fairly',
  createdAt: dayjs('2025-02-26T21:57'),
};

export const sampleWithFullData: ITag = {
  id: 5949,
  label: 'scrabble cow',
  createdAt: dayjs('2025-02-27T09:48'),
  lastUpdatedAt: dayjs('2025-02-27T03:09'),
};

export const sampleWithNewData: NewTag = {
  label: 'including mothball round',
  createdAt: dayjs('2025-02-27T03:35'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
