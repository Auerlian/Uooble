import dayjs from 'dayjs/esm';

import { IEvent, NewEvent } from './event.model';

export const sampleWithRequiredData: IEvent = {
  id: 14715,
  eventID: 6970,
  title: 'unless smooth mesh',
  location: 'caption',
  date: dayjs('2025-03-03T08:59'),
  duration: 14892,
  createdAt: dayjs('2025-03-03T08:40'),
};

export const sampleWithPartialData: IEvent = {
  id: 20641,
  eventID: 14302,
  title: 'as',
  description: 'finally hateful first',
  location: 'aw ew final',
  date: dayjs('2025-03-03T05:08'),
  duration: 12135,
  ticketPrice: 11580.2,
  eventPoster: '../fake-data/blob/hipster.png',
  eventPosterContentType: 'unknown',
  createdAt: dayjs('2025-03-03T03:17'),
  lastUpdatedAt: dayjs('2025-03-02T15:00'),
};

export const sampleWithFullData: IEvent = {
  id: 27305,
  eventID: 26945,
  title: 'before highly never',
  description: 'hence sightseeing neatly',
  location: 'why across bar',
  date: dayjs('2025-03-03T01:39'),
  duration: 21618,
  ticketPrice: 3542.11,
  eventPoster: '../fake-data/blob/hipster.png',
  eventPosterContentType: 'unknown',
  createdAt: dayjs('2025-03-02T18:21'),
  lastUpdatedAt: dayjs('2025-03-03T01:30'),
};

export const sampleWithNewData: NewEvent = {
  eventID: 27661,
  title: 'pfft',
  location: 'fooey gadzooks scoop',
  date: dayjs('2025-03-02T22:47'),
  duration: 8994,
  createdAt: dayjs('2025-03-02T15:52'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
