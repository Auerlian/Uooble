import { ISociety, NewSociety } from './society.model';

export const sampleWithRequiredData: ISociety = {
  id: 25313,
  title: 'experience knavishly',
  email: 'Leone.Miller55@hotmail.com',
};

export const sampleWithPartialData: ISociety = {
  id: 11086,
  title: 'blissfully pluck tedious',
  tagline: 'than as partridge',
  description: '../fake-data/blob/hipster.txt',
  email: 'Monty40@hotmail.com',
  logo: '../fake-data/blob/hipster.png',
  logoContentType: 'unknown',
  societyPicture: '../fake-data/blob/hipster.png',
  societyPictureContentType: 'unknown',
  website: 'alongside however',
  active: false,
};

export const sampleWithFullData: ISociety = {
  id: 14003,
  title: 'provider geez',
  tagline: 'geez',
  description: '../fake-data/blob/hipster.txt',
  email: 'June_Carroll@yahoo.com',
  logo: '../fake-data/blob/hipster.png',
  logoContentType: 'unknown',
  societyPicture: '../fake-data/blob/hipster.png',
  societyPictureContentType: 'unknown',
  searchInfo: 'bouncy grizzled etch',
  website: 'by if off',
  active: true,
  ratingAverage: 12553.13,
  category: 'ACADEMIC',
  keywords: '../fake-data/blob/hipster.txt',
};

export const sampleWithNewData: NewSociety = {
  title: 'though',
  email: 'Hilda_Hermann@gmail.com',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
