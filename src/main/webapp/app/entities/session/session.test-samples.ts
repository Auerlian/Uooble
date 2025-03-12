import dayjs from 'dayjs/esm';

import { ISession, NewSession } from './session.model';

export const sampleWithRequiredData: ISession = {
  id: 30270,
  startTime: dayjs('2025-02-26T15:32'),
  endTime: dayjs('2025-02-26T13:31'),
};

export const sampleWithPartialData: ISession = {
  id: 22135,
  startTime: dayjs('2025-02-27T05:49'),
  endTime: dayjs('2025-02-27T03:02'),
  browser: 'yowza',
  deviceType: 'TABLET',
};

export const sampleWithFullData: ISession = {
  id: 11408,
  startTime: dayjs('2025-02-26T14:32'),
  endTime: dayjs('2025-02-26T18:00'),
  browser: 'plus generously',
  ipAddress: 'since gasp goat',
  deviceType: 'TABLET',
};

export const sampleWithNewData: NewSession = {
  startTime: dayjs('2025-02-26T11:27'),
  endTime: dayjs('2025-02-26T12:13'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
