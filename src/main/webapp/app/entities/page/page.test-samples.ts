import { IPage, NewPage } from './page.model';

export const sampleWithRequiredData: IPage = {
  id: 453,
  pageURL: 'how incidentally round',
};

export const sampleWithPartialData: IPage = {
  id: 26402,
  pageURL: 'creaking mmm guilty',
};

export const sampleWithFullData: IPage = {
  id: 31103,
  pageURL: 'fooey',
};

export const sampleWithNewData: NewPage = {
  pageURL: 'safeguard after wring',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
