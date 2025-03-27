import dayjs from 'dayjs/esm';

import { IAdmin, NewAdmin } from './admin.model';

export const sampleWithRequiredData: IAdmin = {
  id: 32699,
  adminName: 'gullible',
  role: 'ADMIN',
  email: 'Rosie.Kuphal@hotmail.com',
  createdAt: dayjs('2025-02-26T17:06'),
};

export const sampleWithPartialData: IAdmin = {
  id: 705,
  adminName: 'woot yum',
  role: 'STUDENT',
  email: 'Ruth.Cummerata94@hotmail.com',
  createdAt: dayjs('2025-02-26T17:17'),
};

export const sampleWithFullData: IAdmin = {
  id: 23296,
  adminName: 'giving',
  role: 'ADMIN',
  email: 'Darryl59@hotmail.com',
  createdAt: dayjs('2025-02-26T13:04'),
};

export const sampleWithNewData: NewAdmin = {
  adminName: 'bewail',
  role: 'ADMIN',
  email: 'Kenyatta22@hotmail.com',
  createdAt: dayjs('2025-02-26T20:02'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
