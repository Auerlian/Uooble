import dayjs from 'dayjs/esm';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { UserRole } from 'app/entities/enumerations/user-role.model';

export interface IAdmin {
  id: number;
  adminName?: string | null;
  role?: keyof typeof UserRole | null;
  email?: string | null;
  createdAt?: dayjs.Dayjs | null;
  teamProUser?: ITeamProUser | null;
}

export type NewAdmin = Omit<IAdmin, 'id'> & { id: null };
