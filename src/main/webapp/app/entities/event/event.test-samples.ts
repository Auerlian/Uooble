import dayjs from 'dayjs/esm';

import { IEvent, NewEvent } from './event.model';

export const sampleWithRequiredData: IEvent = {
  id: 7685,
  title: 'bug expansion ick',
  location: 'meh',
  date: dayjs('2025-02-27T04:37'),
  duration: 31871,
};

export const sampleWithPartialData: IEvent = {
  id: 17332,
  title: 'on which pace',
  location: 'blacken',
  date: dayjs('2025-02-26T18:52'),
  duration: 6492,
  ticketPrice: 16947.73,
  eventPoster: '../fake-data/blob/hipster.png',
  eventPosterContentType: 'unknown',
};

export const sampleWithFullData: IEvent = {
  id: 1473,
  title: 'gnaw upward',
  description: 'reassuringly misjudge till',
  location: 'ugh finer',
  date: dayjs('2025-02-26T19:37'),
  duration: 4280,
  ticketPrice: 24209.5,
  eventPoster: '../fake-data/blob/hipster.png',
  eventPosterContentType: 'unknown',
};

export const sampleWithNewData: NewEvent = {
  title: 'indeed receptor supposing',
  location: 'junior whoa',
  date: dayjs('2025-02-26T16:47'),
  duration: 6801,
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
