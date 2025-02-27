import dayjs from 'dayjs/esm';

import { ISocietyFeedback, NewSocietyFeedback } from './society-feedback.model';

export const sampleWithRequiredData: ISocietyFeedback = {
  id: 7975,
  rating: 886.17,
};

export const sampleWithPartialData: ISocietyFeedback = {
  id: 6668,
  comment: '../fake-data/blob/hipster.txt',
  rating: 25369.02,
  createdDate: dayjs('2025-02-26T12:52'),
};

export const sampleWithFullData: ISocietyFeedback = {
  id: 12051,
  comment: '../fake-data/blob/hipster.txt',
  rating: 29436.11,
  createdDate: dayjs('2025-02-26T21:04'),
};

export const sampleWithNewData: NewSocietyFeedback = {
  rating: 625.52,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
