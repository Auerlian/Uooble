import dayjs from 'dayjs/esm';
import { IPage } from 'app/entities/page/page.model';
import { ITeamProUser } from 'app/entities/team-pro-user/team-pro-user.model';
import { DeviceType } from 'app/entities/enumerations/device-type.model';

export interface ISession {
  id: number;
  startTime?: dayjs.Dayjs | null;
  endTime?: dayjs.Dayjs | null;
  browser?: string | null;
  ipAddress?: string | null;
  deviceType?: keyof typeof DeviceType | null;
  page?: IPage | null;
  user?: ITeamProUser | null;
}

export type NewSession = Omit<ISession, 'id'> & { id: null };
