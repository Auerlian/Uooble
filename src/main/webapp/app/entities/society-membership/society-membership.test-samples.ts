import dayjs from 'dayjs/esm';

import { ISocietyMembership, NewSocietyMembership } from './society-membership.model';

export const sampleWithRequiredData: ISocietyMembership = {
  id: 25630,
  societyrank: 'ADMIN',
};

export const sampleWithPartialData: ISocietyMembership = {
  id: 30651,
  societyrank: 'OWNER',
};

export const sampleWithFullData: ISocietyMembership = {
  id: 13161,
  joiningTime: dayjs('2025-02-27T11:01'),
  membership: false,
  societyrank: 'NORMAL',
};

export const sampleWithNewData: NewSocietyMembership = {
  societyrank: 'ADMIN',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
