import dayjs from 'dayjs/esm';
import { ISociety } from 'app/entities/society/society.model';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { UserSocietyAuthorityType } from 'app/entities/enumerations/user-society-authority-type.model';

export interface ISocietyMembership {
  id: number;
  joiningTime?: dayjs.Dayjs | null;
  membership?: boolean | null;
  societyrank?: keyof typeof UserSocietyAuthorityType | null;
  society?: ISociety | null;
  user?: ITeamProUser | null;
}

export type NewSocietyMembership = Omit<ISocietyMembership, 'id'> & { id: null };
