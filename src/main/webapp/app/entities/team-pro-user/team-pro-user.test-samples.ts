import dayjs from 'dayjs/esm';

import { ITeamProUser, NewTeamProUser } from './team-pro-user.model';

export const sampleWithRequiredData: ITeamProUser = {
  id: 20823,
  userID: 'bashfully',
  username: 'too',
  email: 'Melissa.Pollich85@hotmail.com',
  password: 'sweetly',
  activated: true,
  authority: 'NORMAL',
};

export const sampleWithPartialData: ITeamProUser = {
  id: 29056,
  userID: 'vague energetically',
  username: 'indolent',
  email: 'Sydnie.Ryan@gmail.com',
  password: 'queasily until',
  activated: false,
  authority: 'DEVELOPER',
};

export const sampleWithFullData: ITeamProUser = {
  id: 6018,
  userID: 'dapper unabashedly',
  username: 'woot however',
  email: 'Abbey.Kuvalis@gmail.com',
  password: 'thigh subdued poor',
  avatar: '../fake-data/blob/hipster.png',
  avatarContentType: 'unknown',
  creationtime: dayjs('2025-02-27T02:51'),
  activated: false,
  authority: 'ADMIN',
};

export const sampleWithNewData: NewTeamProUser = {
  userID: 'probable geez till',
  username: 'definite',
  email: 'Ronny.Feeney-Bechtelar11@gmail.com',
  password: 'toward joy',
  activated: false,
  authority: 'NORMAL',
  id: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
