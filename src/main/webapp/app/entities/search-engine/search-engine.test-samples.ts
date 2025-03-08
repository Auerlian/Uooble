import dayjs from 'dayjs/esm';

import { ISearchEngine, NewSearchEngine } from './search-engine.model';

export const sampleWithRequiredData: ISearchEngine = {
  id: 525,
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-27T09:57'),
};

export const sampleWithPartialData: ISearchEngine = {
  id: 29698,
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-26T17:49'),
  matchedSociety: '../fake-data/blob/hipster.txt',
};

export const sampleWithFullData: ISearchEngine = {
  id: 17548,
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-27T07:49'),
  matchedSociety: '../fake-data/blob/hipster.txt',
  matchedEvents: '../fake-data/blob/hipster.txt',
};

export const sampleWithNewData: NewSearchEngine = {
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-27T00:55'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
