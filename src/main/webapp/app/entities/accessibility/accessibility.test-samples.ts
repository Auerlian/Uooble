import { IAccessibility, NewAccessibility } from './accessibility.model';

export const sampleWithRequiredData: IAccessibility = {
  id: 18718,
  darkMode: true,
  highContrast: true,
  reducedMotion: true,
  landingPage: 'ANALYTICS',
  language: 'ENGLISH',
  fontSize: 'SMALL',
};

export const sampleWithPartialData: IAccessibility = {
  id: 6542,
  darkMode: false,
  highContrast: false,
  reducedMotion: false,
  landingPage: 'ANALYTICS',
  language: 'ENGLISH',
  fontSize: 'LARGE',
};

export const sampleWithFullData: IAccessibility = {
  id: 28085,
  darkMode: true,
  highContrast: false,
  reducedMotion: false,
  landingPage: 'ANALYTICS',
  language: 'CHINESE',
  fontSize: 'LARGE',
};

export const sampleWithNewData: NewAccessibility = {
  darkMode: true,
  highContrast: false,
  reducedMotion: false,
  landingPage: 'ANALYTICS',
  language: 'CHINESE',
  fontSize: 'SMALL',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
