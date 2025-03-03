import { IPage, NewPage } from './page.model';

export const sampleWithRequiredData: IPage = {
  id: 10060,
  pageURL: 'through vicinity',
};

export const sampleWithPartialData: IPage = {
  id: 25098,
  pageURL: 'than unearth indeed',
};

export const sampleWithFullData: IPage = {
  id: 348,
  pageURL: 'though',
  title: 'delightfully now fondly',
};

export const sampleWithNewData: NewPage = {
  pageURL: 'fooey whereas',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
