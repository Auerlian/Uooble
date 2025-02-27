import dayjs from 'dayjs/esm';

import { IEvent, NewEvent } from './event.model';

export const sampleWithRequiredData: IEvent = {
  id: 29541,
  title: 'psst',
  location: 'stormy allocation',
  date: dayjs('2025-02-26T21:35'),
  duration: 9200,
};

export const sampleWithPartialData: IEvent = {
  id: 18769,
  title: 'gray',
  description: 'wherever because',
  location: 'uh-huh implode by',
  date: dayjs('2025-02-27T01:08'),
  duration: 5161,
  ticketPrice: 3132.35,
};

export const sampleWithFullData: IEvent = {
  id: 5589,
  title: 'truly until beneath',
  description: 'lend',
  location: 'before underneath who',
  date: dayjs('2025-02-27T09:14'),
  duration: 3213,
  ticketPrice: 14760.81,
  eventPoster: '../fake-data/blob/hipster.png',
  eventPosterContentType: 'unknown',
};

export const sampleWithNewData: NewEvent = {
  title: 'first misfire gratefully',
  location: 'or upon',
  date: dayjs('2025-02-26T17:21'),
  duration: 20688,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
