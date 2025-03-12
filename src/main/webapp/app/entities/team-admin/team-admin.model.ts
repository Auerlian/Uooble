import dayjs from 'dayjs/esm';
import { UserRole } from 'app/entities/enumerations/user-role.model';

export interface ITeamAdmin {
  id: number;
  adminID?: number | null;
  adminName?: string | null;
  role?: keyof typeof UserRole | null;
  email?: string | null;
  createdAt?: dayjs.Dayjs | null;
}

export type NewTeamAdmin = Omit<ITeamAdmin, 'id'> & { id: null };
