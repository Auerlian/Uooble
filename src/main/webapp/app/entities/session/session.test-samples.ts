import dayjs from 'dayjs/esm';

import { ISession, NewSession } from './session.model';

export const sampleWithRequiredData: ISession = {
  id: 3135,
  startTime: dayjs('2025-02-26T22:46'),
  endTime: dayjs('2025-02-27T05:19'),
};

export const sampleWithPartialData: ISession = {
  id: 21987,
  startTime: dayjs('2025-02-27T10:12'),
  endTime: dayjs('2025-02-27T03:50'),
  browser: 'granular geez',
  deviceType: 'acknowledge ouch card',
};

export const sampleWithFullData: ISession = {
  id: 1343,
  startTime: dayjs('2025-02-26T16:35'),
  endTime: dayjs('2025-02-27T03:29'),
  browser: 'phew phew',
  ipAddress: 'gadzooks drat searchingly',
  deviceType: 'release nudge',
};

export const sampleWithNewData: NewSession = {
  startTime: dayjs('2025-02-26T18:38'),
  endTime: dayjs('2025-02-26T12:12'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
