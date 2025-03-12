import dayjs from 'dayjs/esm';

import { ITeamAdmin, NewTeamAdmin } from './team-admin.model';

export const sampleWithRequiredData: ITeamAdmin = {
  id: 5829,
  adminName: 'disloyal amazing',
  role: 'ADMIN',
  email: 'Dusty74@hotmail.com',
  createdAt: dayjs('2025-03-12T12:53'),
};

export const sampleWithPartialData: ITeamAdmin = {
  id: 2985,
  adminName: 'hungrily for casement',
  role: 'ADMIN',
  email: 'Joana.Kulas@yahoo.com',
  createdAt: dayjs('2025-03-12T13:27'),
};

export const sampleWithFullData: ITeamAdmin = {
  id: 2595,
  adminName: 'when',
  role: 'STUDENT',
  email: 'Amalia.Jacobson51@gmail.com',
  createdAt: dayjs('2025-03-12T01:14'),
};

export const sampleWithNewData: NewTeamAdmin = {
  adminName: 'tensely enrich',
  role: 'STUDENT',
  email: 'Emilia_Mitchell@gmail.com',
  createdAt: dayjs('2025-03-11T19:42'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
