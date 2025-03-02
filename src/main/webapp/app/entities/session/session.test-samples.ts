import dayjs from 'dayjs/esm';

import { ISession, NewSession } from './session.model';

export const sampleWithRequiredData: ISession = {
  id: 12498,
  startTime: dayjs('2025-02-26T14:21'),
  endTime: dayjs('2025-02-27T01:26'),
};

export const sampleWithPartialData: ISession = {
  id: 21987,
  startTime: dayjs('2025-02-27T10:12'),
  endTime: dayjs('2025-02-27T03:50'),
  browser: 'granular geez',
  deviceType: 'OTHER',
};

export const sampleWithFullData: ISession = {
  id: 22409,
  startTime: dayjs('2025-02-27T02:38'),
  endTime: dayjs('2025-02-27T04:01'),
};

export const sampleWithNewData: NewSession = {
  startTime: dayjs('2025-02-26T12:36'),
  endTime: dayjs('2025-02-27T01:13'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);