import dayjs from 'dayjs/esm';

import { IUserPreferences, NewUserPreferences } from './user-preferences.model';

export const sampleWithRequiredData: IUserPreferences = {
  id: 14625,
  preferredCategories: 'beloved requirement but',
  eventPreference: 'geez',
  availableDays: 'how lazy',
  createdAt: dayjs('2025-02-26T17:08'),
};

export const sampleWithPartialData: IUserPreferences = {
  id: 24273,
  preferredCategories: 'book highlight',
  eventPreference: 'down rear',
  availableDays: 'congregate',
  selectionFactors: 'ferociously violin',
  createdAt: dayjs('2025-02-26T19:05'),
  lastUpdatedAt: dayjs('2025-02-27T05:01'),
};

export const sampleWithFullData: IUserPreferences = {
  id: 26870,
  preferredCategories: 'whoever',
  eventPreference: 'aboard tomorrow perspire',
  availableDays: 'robust after',
  selectionFactors: 'freight',
  createdAt: dayjs('2025-02-27T01:18'),
  lastUpdatedAt: dayjs('2025-02-27T04:19'),
};

export const sampleWithNewData: NewUserPreferences = {
  preferredCategories: 'bitterly kookily with',
  eventPreference: 'dulcimer cheerfully instantly',
  availableDays: 'smoggy supposing milky',
  createdAt: dayjs('2025-02-26T12:51'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
