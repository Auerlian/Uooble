import { ISociety, NewSociety } from './society.model';

export const sampleWithRequiredData: ISociety = {
  id: 19690,
  title: 'marketplace nautical',
  email: 'Jaquan81@gmail.com',
};

export const sampleWithPartialData: ISociety = {
  id: 3373,
  title: 'oof yearningly',
  tagline: 'never executor graceful',
  description: '../fake-data/blob/hipster.txt',
  email: 'Rowena43@yahoo.com',
  logo: '../fake-data/blob/hipster.png',
  logoContentType: 'unknown',
  societyPicture: '../fake-data/blob/hipster.png',
  societyPictureContentType: 'unknown',
  searchInfo: 'merry nephew rubbery',
  active: true,
};

export const sampleWithFullData: ISociety = {
  id: 15570,
  title: 'kooky',
  tagline: 'across',
  description: '../fake-data/blob/hipster.txt',
  email: 'Zella_Hagenes@gmail.com',
  logo: '../fake-data/blob/hipster.png',
  logoContentType: 'unknown',
  societyPicture: '../fake-data/blob/hipster.png',
  societyPictureContentType: 'unknown',
  searchInfo: 'inasmuch',
  website: 'coincide till tasty',
  active: true,
  ratingAverage: 12376.14,
  category: 'CAREER',
  keywords: '../fake-data/blob/hipster.txt',
};

export const sampleWithNewData: NewSociety = {
  title: 'blink',
  email: 'Verlie34@hotmail.com',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
