import dayjs from 'dayjs/esm';

import { ISociety, NewSociety } from './society.model';

export const sampleWithRequiredData: ISociety = {
  id: 18987,
  societyID: 9276,
  name: 'properly',
  createdAt: dayjs('2025-03-03T10:44'),
};

export const sampleWithPartialData: ISociety = {
  id: 32254,
  societyID: 10298,
  name: 'crowded ah',
  description: 'where fixed',
  createdAt: dayjs('2025-03-03T11:20'),
};

export const sampleWithFullData: ISociety = {
  id: 24233,
  societyID: 10030,
  name: 'orchestrate',
  description: 'gah underneath',
  createdAt: dayjs('2025-03-03T12:33'),
  lastUpdatedAt: dayjs('2025-03-02T19:19'),
};

export const sampleWithNewData: NewSociety = {
  societyID: 29827,
  name: 'as',
  createdAt: dayjs('2025-03-02T17:47'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
