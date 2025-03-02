import { ISocialMediaProfile, NewSocialMediaProfile } from './social-media-profile.model';

export const sampleWithRequiredData: ISocialMediaProfile = {
  id: 3240,
  type: 'TWITTER',
  url: 'https://knotty-orchid.net',
};

export const sampleWithPartialData: ISocialMediaProfile = {
  id: 14401,
  type: 'OTHER',
  url: 'https://beloved-omelet.com',
};

export const sampleWithFullData: ISocialMediaProfile = {
  id: 4240,
  type: 'OTHER',
  url: 'https://passionate-crest.net',
};

export const sampleWithNewData: NewSocialMediaProfile = {
  type: 'OTHER',
  url: 'https://drab-fun.org/',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
