import dayjs from 'dayjs/esm';

import { IUserPreferences, NewUserPreferences } from './user-preferences.model';

export const sampleWithRequiredData: IUserPreferences = {
  id: 7897,
  preferredCategories: 'misjudge partial',
  eventPreference: 'hm querulous qua',
  availableDays: 'readily clamour',
  createdAt: dayjs('2025-02-27T08:08'),
};

export const sampleWithPartialData: IUserPreferences = {
  id: 30370,
  preferredCategories: 'gosh finally oh',
  eventPreference: 'juggernaut psst',
  availableDays: 'bog cannon',
  createdAt: dayjs('2025-02-27T10:23'),
  lastUpdatedAt: dayjs('2025-02-27T02:38'),
};

export const sampleWithFullData: IUserPreferences = {
  id: 4659,
  preferredCategories: 'adjudge meadow before',
  eventPreference: 'polite naturally lace',
  availableDays: 'fedora finally before',
  selectionFactors: 'admonish',
  createdAt: dayjs('2025-02-26T23:37'),
  lastUpdatedAt: dayjs('2025-02-27T10:16'),
};

export const sampleWithNewData: NewUserPreferences = {
  preferredCategories: 'once before yum',
  eventPreference: 'near yahoo almost',
  availableDays: 'ack aha bewail',
  createdAt: dayjs('2025-02-27T08:10'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
