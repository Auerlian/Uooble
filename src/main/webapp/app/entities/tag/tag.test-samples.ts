import dayjs from 'dayjs/esm';

import { ITag, NewTag } from './tag.model';

export const sampleWithRequiredData: ITag = {
  id: 11743,
  label: 'dependent',
  createdAt: dayjs('2025-02-27T01:36'),
};

export const sampleWithPartialData: ITag = {
  id: 28817,
  label: 'perfumed',
  createdAt: dayjs('2025-02-27T04:48'),
  lastUpdatedAt: dayjs('2025-02-27T00:28'),
};

export const sampleWithFullData: ITag = {
  id: 5758,
  label: 'jealously',
  createdAt: dayjs('2025-02-27T11:42'),
  lastUpdatedAt: dayjs('2025-02-27T02:15'),
};

export const sampleWithNewData: NewTag = {
  label: 'noisily',
  createdAt: dayjs('2025-02-26T15:25'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
