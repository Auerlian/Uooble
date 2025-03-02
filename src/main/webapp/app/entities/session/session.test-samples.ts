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
  deviceType: 'OTHER',
};

export const sampleWithFullData: ISession = {
<<<<<<< HEAD
  id: 27069,
  startTime: dayjs('2025-02-27T02:35'),
  endTime: dayjs('2025-02-26T20:44'),
  browser: 'near',
  ipAddress: 'flimsy hungrily',
  deviceType: 'MOBILE',
};

export const sampleWithNewData: NewSession = {
  startTime: dayjs('2025-02-26T23:21'),
  endTime: dayjs('2025-02-26T16:49'),
=======
  id: 22409,
  startTime: dayjs('2025-02-27T02:38'),
  endTime: dayjs('2025-02-27T04:01'),
};

export const sampleWithNewData: NewSession = {
  startTime: dayjs('2025-02-26T12:36'),
  endTime: dayjs('2025-02-27T01:13'),
>>>>>>> 6c5bed0 (Added empty Analytics entity for Analytics URL)
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
