import { IAccessibility, NewAccessibility } from './accessibility.model';

export const sampleWithRequiredData: IAccessibility = {
  id: 25409,
  darkMode: true,
  highContrast: true,
  reducedMotion: true,
  landingPage: 'QUIZ',
  language: 'CHINESE',
  fontSize: 'LARGE',
};

export const sampleWithPartialData: IAccessibility = {
  id: 11191,
  darkMode: false,
  highContrast: false,
  reducedMotion: false,
  landingPage: 'ANALYTICS',
  language: 'SPANISH',
  fontSize: 'LARGE',
};

export const sampleWithFullData: IAccessibility = {
  id: 27089,
  darkMode: true,
  highContrast: true,
  reducedMotion: true,
  landingPage: 'ADMIN',
  language: 'FRENCH',
  fontSize: 'LARGE',
};

export const sampleWithNewData: NewAccessibility = {
  darkMode: false,
  highContrast: true,
  reducedMotion: false,
  landingPage: 'HOME',
  language: 'SPANISH',
  fontSize: 'LARGE',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
