import { IAccessibility, NewAccessibility } from './accessibility.model';

export const sampleWithRequiredData: IAccessibility = {
  id: 26139,
  darkMode: true,
  highContrast: false,
  reducedMotion: true,
  landingPage: 'ADMIN',
  language: 'FRENCH',
  fontSize: 'LARGE',
};

export const sampleWithPartialData: IAccessibility = {
  id: 28077,
  darkMode: false,
  highContrast: true,
  reducedMotion: false,
  landingPage: 'SOCIETIES',
  language: 'CHINESE',
  fontSize: 'LARGE',
};

export const sampleWithFullData: IAccessibility = {
  id: 31030,
  darkMode: true,
  highContrast: false,
  reducedMotion: false,
  landingPage: 'QUIZ',
  language: 'SPANISH',
  fontSize: 'DEFAULT',
};

export const sampleWithNewData: NewAccessibility = {
  darkMode: false,
  highContrast: true,
  reducedMotion: false,
  landingPage: 'QUIZ',
  language: 'SPANISH',
  fontSize: 'LARGE',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
