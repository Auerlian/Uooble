import { LandingPage } from 'app/entities/enumerations/landing-page.model';
import { Language } from 'app/entities/enumerations/language.model';
import { FontSize } from 'app/entities/enumerations/font-size.model';

export interface IAccessibility {
  id: number;
  darkMode?: boolean | null;
  highContrast?: boolean | null;
  reducedMotion?: boolean | null;
  landingPage?: keyof typeof LandingPage | null;
  language?: keyof typeof Language | null;
  fontSize?: keyof typeof FontSize | null;
}

export type NewAccessibility = Omit<IAccessibility, 'id'> & { id: null };
