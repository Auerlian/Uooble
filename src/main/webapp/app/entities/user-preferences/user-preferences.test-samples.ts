import dayjs from 'dayjs/esm';

import { IUserPreferences, NewUserPreferences } from './user-preferences.model';

export const sampleWithRequiredData: IUserPreferences = {
  id: 19026,
  userId: 355,
  preferredCategories: 'deeply consequently wherever',
  eventPreference: 'within',
  availableDays: 'pixellate careless',
  createdAt: dayjs('2025-02-26T18:42'),
};

export const sampleWithPartialData: IUserPreferences = {
  id: 17360,
  userId: 28949,
  preferredCategories: 'afterwards',
  eventPreference: 'illiterate',
  availableDays: 'bin uselessly',
  createdAt: dayjs('2025-02-27T10:52'),
  lastUpdatedAt: dayjs('2025-02-27T08:37'),
};

export const sampleWithFullData: IUserPreferences = {
  id: 12125,
  userId: 16637,
  preferredCategories: 'ignorance yawningly woot',
  eventPreference: 'unlike within from',
  availableDays: 'thorn behind familiar',
  selectionFactors: 'hm',
  createdAt: dayjs('2025-02-26T20:15'),
  lastUpdatedAt: dayjs('2025-02-26T16:03'),
};

export const sampleWithNewData: NewUserPreferences = {
  userId: 864,
  preferredCategories: 'tensely briskly',
  eventPreference: 'aircraft cleave',
  availableDays: 'once',
  createdAt: dayjs('2025-02-26T17:51'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
