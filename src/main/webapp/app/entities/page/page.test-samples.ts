import { IPage, NewPage } from './page.model';

export const sampleWithRequiredData: IPage = {
  id: 16474,
  pageURL: 'till',
};

export const sampleWithPartialData: IPage = {
  id: 26553,
  pageURL: 'rawhide busily',
};

export const sampleWithFullData: IPage = {
  id: 24180,
  pageURL: 'unearth indeed',
};

export const sampleWithNewData: NewPage = {
  pageURL: 'gape',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
