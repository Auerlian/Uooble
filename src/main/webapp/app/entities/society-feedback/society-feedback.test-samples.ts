import dayjs from 'dayjs/esm';

import { ISocietyFeedback, NewSocietyFeedback } from './society-feedback.model';

export const sampleWithRequiredData: ISocietyFeedback = {
  id: 22099,
  rating: 27764.17,
};

export const sampleWithPartialData: ISocietyFeedback = {
  id: 8196,
  comment: '../fake-data/blob/hipster.txt',
  rating: 31458.22,
  createdDate: dayjs('2025-02-26T12:07'),
};

export const sampleWithFullData: ISocietyFeedback = {
  id: 4981,
  comment: '../fake-data/blob/hipster.txt',
  rating: 14645.05,
  createdDate: dayjs('2025-02-26T16:58'),
};

export const sampleWithNewData: NewSocietyFeedback = {
  rating: 15331.3,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
