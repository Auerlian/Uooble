import dayjs from 'dayjs/esm';

import { ITag, NewTag } from './tag.model';

export const sampleWithRequiredData: ITag = {
  id: 8712,
  label: 'whoever whoever',
  createdAt: dayjs('2025-02-26T17:23'),
};

export const sampleWithPartialData: ITag = {
  id: 15418,
  label: 'economise as gaseous',
  createdAt: dayjs('2025-02-27T03:27'),
};

export const sampleWithFullData: ITag = {
  id: 3046,
  label: 'practical',
  createdAt: dayjs('2025-02-27T00:35'),
  lastUpdatedAt: dayjs('2025-02-27T04:11'),
};

export const sampleWithNewData: NewTag = {
  label: 'book rigidly',
  createdAt: dayjs('2025-02-27T08:15'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
