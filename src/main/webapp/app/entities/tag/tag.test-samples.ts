import dayjs from 'dayjs/esm';

import { ITag, NewTag } from './tag.model';

export const sampleWithRequiredData: ITag = {
  id: 17572,
  label: 'impact',
  createdAt: dayjs('2025-02-26T23:58'),
};

export const sampleWithPartialData: ITag = {
  id: 17404,
  label: 'agile ack bashfully',
  createdAt: dayjs('2025-02-26T14:46'),
};

export const sampleWithFullData: ITag = {
  id: 32570,
  label: 'flu',
  createdAt: dayjs('2025-02-27T09:06'),
  lastUpdatedAt: dayjs('2025-02-26T16:30'),
  question: 5000,
};

export const sampleWithNewData: NewTag = {
  label: 'wedge',
  createdAt: dayjs('2025-02-26T15:42'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
