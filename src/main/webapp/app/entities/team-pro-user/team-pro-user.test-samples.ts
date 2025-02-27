import dayjs from 'dayjs/esm';

import { ITeamProUser, NewTeamProUser } from './team-pro-user.model';

export const sampleWithRequiredData: ITeamProUser = {
  id: 16238,
  userID: 'than regarding',
  username: 'elderly angrily',
  email: 'Jed.Kiehn@yahoo.com',
  password: 'mill failing',
  activated: true,
  authority: 'ADMIN',
};

export const sampleWithPartialData: ITeamProUser = {
  id: 21394,
  userID: 'precedent helpfully',
  username: 'through before gee',
  email: 'Athena_Oberbrunner81@gmail.com',
  password: 'overconfidently',
  creationtime: dayjs('2025-02-27T01:48'),
  activated: false,
  authority: 'DEVELOPER',
};

export const sampleWithFullData: ITeamProUser = {
  id: 24399,
  userID: 'jubilant bustling seemingly',
  username: 'book woot',
  email: 'Amani_Davis57@hotmail.com',
  password: 'yowza',
  avatar: '../fake-data/blob/hipster.png',
  avatarContentType: 'unknown',
  creationtime: dayjs('2025-02-26T12:51'),
  activated: false,
  authority: 'ADMIN',
};

export const sampleWithNewData: NewTeamProUser = {
  userID: 'yahoo as',
  username: 'woot positively yearn',
  email: 'Riley_Huel79@hotmail.com',
  password: 'toady under so',
  activated: true,
  authority: 'DEVELOPER',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
