import dayjs from 'dayjs/esm';

import { IAdmin, NewAdmin } from './admin.model';

export const sampleWithRequiredData: IAdmin = {
  id: 19774,
  adminName: 'ah',
  role: 'ADMIN',
  email: 'Jean_Kunze31@yahoo.com',
  createdAt: dayjs('2025-02-26T23:44'),
};

export const sampleWithPartialData: IAdmin = {
  id: 17371,
  adminName: 'famously within appropriate',
  role: 'STUDENT',
  email: 'America_Kuhic@gmail.com',
  createdAt: dayjs('2025-02-27T03:04'),
};

export const sampleWithFullData: IAdmin = {
  id: 24949,
  adminName: 'sand providence aw',
  role: 'STUDENT',
  email: 'Athena.Blick@hotmail.com',
  createdAt: dayjs('2025-02-26T20:20'),
};

export const sampleWithNewData: NewAdmin = {
  adminName: 'across shakily drat',
  role: 'ADMIN',
  email: 'Charity_Wilderman74@yahoo.com',
  createdAt: dayjs('2025-02-27T05:56'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
