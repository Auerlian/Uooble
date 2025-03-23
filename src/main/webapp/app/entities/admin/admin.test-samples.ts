import dayjs from 'dayjs/esm';

import { IAdmin, NewAdmin } from './admin.model';

export const sampleWithRequiredData: IAdmin = {
  id: 20509,
  adminName: 'modulo',
  role: 'SUPER_ADMIN',
  email: 'Jacynthe84@hotmail.com',
  createdAt: dayjs('2025-02-26T21:06'),
};

export const sampleWithPartialData: IAdmin = {
  id: 19879,
  adminName: 'huzzah misguided',
  role: 'ADMIN',
  email: 'Bill73@gmail.com',
  createdAt: dayjs('2025-02-26T17:15'),
};

export const sampleWithFullData: IAdmin = {
  id: 28480,
  adminName: 'throughout past',
  role: 'STUDENT',
  email: 'Celestine_Kautzer86@hotmail.com',
  createdAt: dayjs('2025-02-27T05:56'),
};

export const sampleWithNewData: NewAdmin = {
  adminName: 'restfully whoever',
  role: 'ADMIN',
  email: 'Ernie_Kovacek-Wolf@gmail.com',
  createdAt: dayjs('2025-02-26T18:34'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
