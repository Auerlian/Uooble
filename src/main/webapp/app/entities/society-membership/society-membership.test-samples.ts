import dayjs from 'dayjs/esm';

import { ISocietyMembership, NewSocietyMembership } from './society-membership.model';

export const sampleWithRequiredData: ISocietyMembership = {
  id: 707,
  societyrank: 'OWNER',
};

export const sampleWithPartialData: ISocietyMembership = {
  id: 4292,
  joiningTime: dayjs('2025-02-27T08:51'),
  societyrank: 'NORMAL',
};

export const sampleWithFullData: ISocietyMembership = {
  id: 5379,
  joiningTime: dayjs('2025-02-26T12:00'),
  membership: true,
  societyrank: 'NORMAL',
};

export const sampleWithNewData: NewSocietyMembership = {
  societyrank: 'NORMAL',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
