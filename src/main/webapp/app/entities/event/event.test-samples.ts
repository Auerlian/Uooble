import dayjs from 'dayjs/esm';

import { IEvent, NewEvent } from './event.model';

export const sampleWithRequiredData: IEvent = {
  id: 23843,
  title: 'minister nor',
  location: 'beard furiously spirit',
  date: dayjs('2025-02-27T03:06'),
  duration: 12998,
};

export const sampleWithPartialData: IEvent = {
  id: 32337,
  title: 'cautiously finally',
  location: 'able married repeatedly',
  date: dayjs('2025-02-26T11:31'),
  duration: 32443,
};

export const sampleWithFullData: IEvent = {
  id: 26847,
  title: 'yuck if hm',
  description: 'down loftily untrue',
  location: 'rundown',
  date: dayjs('2025-02-26T17:42'),
  duration: 4368,
  ticketPrice: 7576.05,
  eventPoster: '../fake-data/blob/hipster.png',
  eventPosterContentType: 'unknown',
};

export const sampleWithNewData: NewEvent = {
  title: 'save packaging',
  location: 'geez qua pip',
  date: dayjs('2025-02-27T00:36'),
  duration: 477,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
