import dayjs from 'dayjs/esm';

import { ISearchEngine, NewSearchEngine } from './search-engine.model';

export const sampleWithRequiredData: ISearchEngine = {
  id: 2015,
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-26T15:05'),
};

export const sampleWithPartialData: ISearchEngine = {
  id: 19080,
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-27T04:21'),
};

export const sampleWithFullData: ISearchEngine = {
  id: 17639,
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-27T09:22'),
  matchedSociety: '../fake-data/blob/hipster.txt',
  matchedEvents: '../fake-data/blob/hipster.txt',
};

export const sampleWithNewData: NewSearchEngine = {
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-27T09:49'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
