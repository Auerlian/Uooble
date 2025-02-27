import dayjs from 'dayjs/esm';

import { IUserPreferences, NewUserPreferences } from './user-preferences.model';

export const sampleWithRequiredData: IUserPreferences = {
  id: 30410,
  preferredCategories: 'internalise how squid',
  eventPreference: 'furthermore runny',
  availableDays: 'questioningly offset absent',
  createdAt: dayjs('2025-02-27T04:38'),
};

export const sampleWithPartialData: IUserPreferences = {
  id: 31869,
  preferredCategories: 'jot reiterate',
  eventPreference: 'ouch',
  availableDays: 'including even gray',
  selectionFactors: 'teriyaki',
  createdAt: dayjs('2025-02-27T06:32'),
};

export const sampleWithFullData: IUserPreferences = {
  id: 9932,
  preferredCategories: 'apud browse',
  eventPreference: 'drain astride often',
  availableDays: 'though',
  selectionFactors: 'eek majority',
  createdAt: dayjs('2025-02-26T15:42'),
  lastUpdatedAt: dayjs('2025-02-27T09:36'),
};

export const sampleWithNewData: NewUserPreferences = {
  preferredCategories: 'patiently carp',
  eventPreference: 'inasmuch joshingly',
  availableDays: 'knuckle reckless cantaloupe',
  createdAt: dayjs('2025-02-26T13:36'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
