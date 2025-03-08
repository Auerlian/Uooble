import { IAnalytics } from './analytics.model';

export const sampleWithRequiredData: IAnalytics = {
  id: 22400,
};

export const sampleWithPartialData: IAnalytics = {
  id: 30311,
};

export const sampleWithFullData: IAnalytics = {
  id: 13116,
};
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
