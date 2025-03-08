import { ISociety, NewSociety } from './society.model';

export const sampleWithRequiredData: ISociety = {
  id: 2489,
  title: 'underneath',
  email: 'Jannie_Abshire@hotmail.com',
};

export const sampleWithPartialData: ISociety = {
  id: 12420,
  title: 'devoted yet victoriously',
  tagline: 'whenever',
  email: 'Amir_Prosacco@gmail.com',
  logo: '../fake-data/blob/hipster.png',
  logoContentType: 'unknown',
  societyPicture: '../fake-data/blob/hipster.png',
  societyPictureContentType: 'unknown',
  searchInfo: 'excitedly browse',
  website: 'astride viciously stable',
  category: 'HOBBY',
  keywords: '../fake-data/blob/hipster.txt',
};

export const sampleWithFullData: ISociety = {
  id: 21716,
  title: 'converse lamp down',
  tagline: 'apropos hmph',
  description: '../fake-data/blob/hipster.txt',
  email: 'Carlos34@yahoo.com',
  logo: '../fake-data/blob/hipster.png',
  logoContentType: 'unknown',
  societyPicture: '../fake-data/blob/hipster.png',
  societyPictureContentType: 'unknown',
  searchInfo: 'for mmm',
  website: 'along iridescence hoick',
  active: true,
  ratingAverage: 2924.03,
  category: 'IDENTITY',
  keywords: '../fake-data/blob/hipster.txt',
};

export const sampleWithNewData: NewSociety = {
  title: 'precious',
  email: 'Dion30@hotmail.com',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
