import dayjs from 'dayjs/esm';

import { ITag, NewTag } from './tag.model';

export const sampleWithRequiredData: ITag = {
  id: 16749,
  label: 'why',
  createdAt: dayjs('2025-02-27T06:02'),
};

export const sampleWithPartialData: ITag = {
  id: 30404,
  label: 'loaf serene yum',
  createdAt: dayjs('2025-02-26T21:39'),
};

export const sampleWithFullData: ITag = {
  id: 32137,
  label: 'instead',
  createdAt: dayjs('2025-02-26T17:17'),
  lastUpdatedAt: dayjs('2025-02-26T17:51'),
};

export const sampleWithNewData: NewTag = {
  label: 'overwork breakable cluttered',
  createdAt: dayjs('2025-02-27T00:40'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
