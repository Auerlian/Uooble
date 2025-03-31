import dayjs from 'dayjs/esm';
import { IAccessibility } from 'app/entities/accessibility/accessibility.model';
import { IUserPreferences } from 'app/entities/user-preferences/user-preferences.model';
import { IUser } from 'app/entities/user/user.model';
import { ISociety } from 'app/entities/society/society.model';
import { UserAuthorityType } from 'app/entities/enumerations/user-authority-type.model';

export interface ITeamProUser {
  id: number;
  userID?: string | null;
  username?: string | null;
  email?: string | null;
  password?: string | null;
  avatar?: string | null;
  avatarContentType?: string | null;
  creationtime?: dayjs.Dayjs | null;
  activated?: boolean | null;
  authority?: keyof typeof UserAuthorityType | null;
  accessibility?: IAccessibility | null;
  preferences?: IUserPreferences | null;
  sysuser?: Pick<IUser, 'id'> | null;
  favoriteds?: ISociety[] | null;
}

export type NewTeamProUser = Omit<ITeamProUser, 'id'> & { id: null };
