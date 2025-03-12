import { ISocialMediaProfile, NewSocialMediaProfile } from './social-media-profile.model';

export const sampleWithRequiredData: ISocialMediaProfile = {
  id: 11681,
  type: 'INSTAGRAM',
  url: 'https://light-skyscraper.biz',
};

export const sampleWithPartialData: ISocialMediaProfile = {
  id: 6869,
  type: 'INSTAGRAM',
  url: 'https://pale-conversation.biz/',
};

export const sampleWithFullData: ISocialMediaProfile = {
  id: 23119,
  type: 'WHATSAPP',
  url: 'https://livid-perfection.net/',
};

export const sampleWithNewData: NewSocialMediaProfile = {
  type: 'INSTAGRAM',
  url: 'https://sophisticated-bookend.net/',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
