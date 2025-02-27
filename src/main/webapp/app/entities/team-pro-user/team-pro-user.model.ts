import dayjs from 'dayjs/esm';
import { IUserPreferences } from 'app/entities/user-preferences/user-preferences.model';
import { IAccessibility } from 'app/entities/accessibility/accessibility.model';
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
  preferences?: IUserPreferences | null;
  accessibility?: IAccessibility | null;
}

export type NewTeamProUser = Omit<ITeamProUser, 'id'> & { id: null };
