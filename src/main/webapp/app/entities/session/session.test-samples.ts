import dayjs from 'dayjs/esm';

import { ISession, NewSession } from './session.model';

export const sampleWithRequiredData: ISession = {
  id: 2015,
  startTime: dayjs('2025-02-26T14:04'),
  endTime: dayjs('2025-02-27T01:20'),
};

export const sampleWithPartialData: ISession = {
  id: 3135,
  startTime: dayjs('2025-02-26T22:46'),
  endTime: dayjs('2025-02-27T05:19'),
};

export const sampleWithFullData: ISession = {
  id: 6958,
  startTime: dayjs('2025-02-27T09:34'),
  endTime: dayjs('2025-02-26T11:45'),
};

export const sampleWithNewData: NewSession = {
  startTime: dayjs('2025-02-27T03:26'),
  endTime: dayjs('2025-02-27T10:12'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
