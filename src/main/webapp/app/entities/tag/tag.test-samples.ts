import dayjs from 'dayjs/esm';

import { ITag, NewTag } from './tag.model';

export const sampleWithRequiredData: ITag = {
  id: 3983,
  label: 'revoke excepting',
  createdAt: dayjs('2025-02-26T18:19'),
};

export const sampleWithPartialData: ITag = {
  id: 2960,
  label: 'dual inside',
  createdAt: dayjs('2025-02-26T11:29'),
  lastUpdatedAt: dayjs('2025-02-26T20:46'),
};

export const sampleWithFullData: ITag = {
  id: 15858,
  label: 'coincide however',
  createdAt: dayjs('2025-02-26T16:12'),
  lastUpdatedAt: dayjs('2025-02-27T00:22'),
};

export const sampleWithNewData: NewTag = {
  label: 'in oof',
  createdAt: dayjs('2025-02-26T19:46'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
