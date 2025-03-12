import { IPage, NewPage } from './page.model';

export const sampleWithRequiredData: IPage = {
  id: 23658,
  pageURL: 'ick phooey',
};

export const sampleWithPartialData: IPage = {
  id: 31070,
  pageURL: 'wildly cautiously how',
};

export const sampleWithFullData: IPage = {
  id: 24474,
  pageURL: 'muscat per',
  title: 'irritably uh-huh',
};

export const sampleWithNewData: NewPage = {
  pageURL: 'thread fidget',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
