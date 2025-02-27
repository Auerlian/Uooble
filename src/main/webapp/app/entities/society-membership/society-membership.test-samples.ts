import dayjs from 'dayjs/esm';

import { ISocietyMembership, NewSocietyMembership } from './society-membership.model';

export const sampleWithRequiredData: ISocietyMembership = {
  id: 807,
  societyrank: 'OWNER',
};

export const sampleWithPartialData: ISocietyMembership = {
  id: 3284,
  joiningTime: dayjs('2025-02-27T10:03'),
  societyrank: 'NORMAL',
};

export const sampleWithFullData: ISocietyMembership = {
  id: 13775,
  joiningTime: dayjs('2025-02-26T12:37'),
  membership: false,
  societyrank: 'ADMIN',
};

export const sampleWithNewData: NewSocietyMembership = {
  societyrank: 'OWNER',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
