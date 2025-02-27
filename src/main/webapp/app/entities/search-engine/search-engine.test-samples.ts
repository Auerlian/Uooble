import dayjs from 'dayjs/esm';

import { ISearchEngine, NewSearchEngine } from './search-engine.model';

export const sampleWithRequiredData: ISearchEngine = {
  id: 15189,
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-26T14:39'),
};

export const sampleWithPartialData: ISearchEngine = {
  id: 386,
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-27T06:24'),
  matchedEvents: '../fake-data/blob/hipster.txt',
};

export const sampleWithFullData: ISearchEngine = {
  id: 22609,
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-27T01:37'),
  matchedSociety: '../fake-data/blob/hipster.txt',
  matchedEvents: '../fake-data/blob/hipster.txt',
};

export const sampleWithNewData: NewSearchEngine = {
  query: '../fake-data/blob/hipster.txt',
  searchTime: dayjs('2025-02-27T06:18'),
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
