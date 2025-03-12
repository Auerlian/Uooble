import dayjs from 'dayjs/esm';

import { ITeamAdmin, NewTeamAdmin } from './team-admin.model';

export const sampleWithRequiredData: ITeamAdmin = {
  id: 10580,
  adminID: 8807,
  adminName: 'spattering optimistically onto',
  role: 'ADMIN',
  email: 'Neoma14@hotmail.com',
  createdAt: dayjs('2025-03-12T13:04'),
};

export const sampleWithPartialData: ITeamAdmin = {
  id: 7844,
  adminID: 21426,
  adminName: 'gulp',
  role: 'STUDENT',
  email: 'Lavina.Boehm@yahoo.com',
  createdAt: dayjs('2025-03-12T04:41'),
};

export const sampleWithFullData: ITeamAdmin = {
  id: 24517,
  adminID: 2595,
  adminName: 'when',
  role: 'STUDENT',
  email: 'Amalia.Jacobson51@gmail.com',
  createdAt: dayjs('2025-03-11T23:26'),
};

export const sampleWithNewData: NewTeamAdmin = {
  adminID: 18906,
  adminName: 'since',
  role: 'SUPER_ADMIN',
  email: 'Logan.Reinger10@gmail.com',
  createdAt: dayjs('2025-03-12T01:18'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
