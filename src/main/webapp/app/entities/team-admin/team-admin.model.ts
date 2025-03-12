import dayjs from 'dayjs/esm';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { UserRole } from 'app/entities/enumerations/user-role.model';

export interface ITeamAdmin {
  id: number;
  adminName?: string | null;
  role?: keyof typeof UserRole | null;
  email?: string | null;
  createdAt?: dayjs.Dayjs | null;
  teamProUser?: ITeamProUser | null;
}

export type NewTeamAdmin = Omit<ITeamAdmin, 'id'> & { id: null };
