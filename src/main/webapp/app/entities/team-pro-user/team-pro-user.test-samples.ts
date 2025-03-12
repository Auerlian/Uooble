import dayjs from 'dayjs/esm';

import { ITeamProUser, NewTeamProUser } from './team-pro-user.model';

export const sampleWithRequiredData: ITeamProUser = {
  id: 26577,
  userID: 'season supposing opposite',
  username: 'overvalue out summary',
  email: 'Madison.Terry6@yahoo.com',
  password: 'tedious',
  activated: true,
  authority: 'DEVELOPER',
};

export const sampleWithPartialData: ITeamProUser = {
  id: 29769,
  userID: 'mom boohoo rue',
  username: 'plain',
  email: 'Major.Wiza@gmail.com',
  password: 'before meanwhile ick',
  avatar: '../fake-data/blob/hipster.png',
  avatarContentType: 'unknown',
  creationtime: dayjs('2025-02-26T20:53'),
  activated: false,
  authority: 'ADMIN',
};

export const sampleWithFullData: ITeamProUser = {
  id: 6720,
  userID: 'gummy politely',
  username: 'smoggy probable',
  email: 'Betty_Bashirian52@gmail.com',
  password: 'char',
  avatar: '../fake-data/blob/hipster.png',
  avatarContentType: 'unknown',
  creationtime: dayjs('2025-02-27T08:24'),
  activated: false,
  authority: 'DEVELOPER',
};

export const sampleWithNewData: NewTeamProUser = {
  userID: 'geez woot within',
  username: 'off',
  email: 'Sigurd88@yahoo.com',
  password: 'knuckle mom as',
  activated: true,
  authority: 'DEVELOPER',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
