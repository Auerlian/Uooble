import dayjs from 'dayjs/esm';

import { ITeamProUser, NewTeamProUser } from './team-pro-user.model';

export const sampleWithRequiredData: ITeamProUser = {
  id: 3776,
  userID: 'woefully extremely tricky',
  username: 'boss',
  email: 'Leif_Lubowitz@hotmail.com',
  password: 'psst',
  activated: true,
  authority: 'DEVELOPER',
};

export const sampleWithPartialData: ITeamProUser = {
  id: 22013,
  userID: 'potentially recklessly yuck',
  username: 'loudly why shout',
  email: 'Allison.Christiansen@yahoo.com',
  password: 'roughly forenenst upbeat',
  avatar: '../fake-data/blob/hipster.png',
  avatarContentType: 'unknown',
  activated: false,
  authority: 'ADMIN',
};

export const sampleWithFullData: ITeamProUser = {
  id: 32036,
  userID: 'fuss optimistically ha',
  username: 'tall',
  email: 'Reinhold_Kuhn51@yahoo.com',
  password: 'or pastel',
  avatar: '../fake-data/blob/hipster.png',
  avatarContentType: 'unknown',
  creationtime: dayjs('2025-02-27T02:53'),
  activated: false,
  authority: 'NORMAL',
};

export const sampleWithNewData: NewTeamProUser = {
  userID: 'pecan',
  username: 'guilt',
  email: 'Constantin5@hotmail.com',
  password: 'who amidst roadway',
  activated: true,
  authority: 'DEVELOPER',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
