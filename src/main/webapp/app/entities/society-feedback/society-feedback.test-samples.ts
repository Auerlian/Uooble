import dayjs from 'dayjs/esm';

import { ISocietyFeedback, NewSocietyFeedback } from './society-feedback.model';

export const sampleWithRequiredData: ISocietyFeedback = {
  id: 14236,
  rating: 30537.27,
};

export const sampleWithPartialData: ISocietyFeedback = {
  id: 15911,
  comment: '../fake-data/blob/hipster.txt',
  rating: 6021.43,
};

export const sampleWithFullData: ISocietyFeedback = {
  id: 834,
  comment: '../fake-data/blob/hipster.txt',
  rating: 2192.69,
  createdDate: dayjs('2025-02-27T03:25'),
};

export const sampleWithNewData: NewSocietyFeedback = {
  rating: 14383.83,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
