import { ISociety } from 'app/entities/society/society.model';

export interface IPage {
  id: number;
  pageURL?: string | null;
  title?: string | null;
  society?: ISociety | null;
}

export type NewPage = Omit<IPage, 'id'> & { id: null };
