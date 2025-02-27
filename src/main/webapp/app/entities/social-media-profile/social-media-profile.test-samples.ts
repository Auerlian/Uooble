import { ISocialMediaProfile, NewSocialMediaProfile } from './social-media-profile.model';

export const sampleWithRequiredData: ISocialMediaProfile = {
  id: 469,
  type: 'WHATSAPP',
  url: 'https://hefty-mouser.biz/',
};

export const sampleWithPartialData: ISocialMediaProfile = {
  id: 3274,
  type: 'FACEBOOK',
  url: 'https://gracious-ostrich.name/',
};

export const sampleWithFullData: ISocialMediaProfile = {
  id: 30977,
  type: 'DISCORD',
  url: 'https://straight-formula.info/',
};

export const sampleWithNewData: NewSocialMediaProfile = {
  type: 'FACEBOOK',
  url: 'https://authorized-coordination.biz/',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
