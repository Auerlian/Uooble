import dayjs from 'dayjs/esm';

import { IAdmin, NewAdmin } from './admin.model';

export const sampleWithRequiredData: IAdmin = {
  id: 22414,
  adminName: 'that drat',
  role: 'ADMIN',
  email: 'Kylie_Kulas@gmail.com',
  createdAt: dayjs('2025-02-27T00:15'),
};

export const sampleWithPartialData: IAdmin = {
  id: 3848,
  adminName: 'massage atop pronoun',
  role: 'SUPER_ADMIN',
  email: 'Roxanne.Spencer24@gmail.com',
  createdAt: dayjs('2025-02-26T19:49'),
};

export const sampleWithFullData: IAdmin = {
  id: 828,
  adminName: 'after formula when',
  role: 'SUPER_ADMIN',
  email: 'Aron.Casper8@gmail.com',
  createdAt: dayjs('2025-02-27T08:14'),
};

export const sampleWithNewData: NewAdmin = {
  adminName: 'when guide',
  role: 'STUDENT',
  email: 'Susana10@yahoo.com',
  createdAt: dayjs('2025-02-26T21:45'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
