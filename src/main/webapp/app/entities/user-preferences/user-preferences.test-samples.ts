import dayjs from 'dayjs/esm';

import { IUserPreferences, NewUserPreferences } from './user-preferences.model';

export const sampleWithRequiredData: IUserPreferences = {
  id: 26504,
  userId: 6846,
  preferredCategories: 'joyful suddenly meanwhile',
  eventPreference: 'smoothly',
  availableDays: 'geez',
  createdAt: dayjs('2025-02-27T06:14'),
};

export const sampleWithPartialData: IUserPreferences = {
  id: 4435,
  userId: 17695,
  preferredCategories: 'phooey positively',
  eventPreference: 'squid',
  availableDays: 'taut slight hungry',
  createdAt: dayjs('2025-02-27T00:59'),
};

export const sampleWithFullData: IUserPreferences = {
  id: 10647,
  userId: 23377,
  preferredCategories: 'if before acidly',
  eventPreference: 'though minus synergy',
  availableDays: 'edible',
  selectionFactors: 'republican as',
  createdAt: dayjs('2025-02-26T23:08'),
  lastUpdatedAt: dayjs('2025-02-26T19:45'),
};

export const sampleWithNewData: NewUserPreferences = {
  userId: 8139,
  preferredCategories: 'ownership down',
  eventPreference: 'gee as serve',
  availableDays: 'pulp athwart',
  createdAt: dayjs('2025-02-27T09:13'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
