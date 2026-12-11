import dayjs from 'dayjs/esm';

import { IUserManagement, NewUserManagement } from './user-management.model';

export const sampleWithRequiredData: IUserManagement = {
  login: 'Vsevolod_Lebedev',
  email: 'Agata_Gromov66@mail.ru',
};

export const sampleWithPartialData: IUserManagement = {
  id: 18824,
  login: 'Ivanna_Koshelev32',
  firstName: 'Пелагея',
  lastName: 'Суханов',
  email: 'Lyudmila.Kostina@ya.ru',
  activated: true,
  langKey: 'ru',
  lastModifiedBy: 'mash meanwhile youthfully',
  lastModifiedDate: dayjs('2026-12-10T20:11'),
};

export const sampleWithFullData: IUserManagement = {
  id: 26558,
  login: 'Valeriya25',
  firstName: 'Владилен',
  lastName: 'Маслов',
  email: 'Nadezhda.Tarasov27@gmail.com',
  activated: false,
  langKey: 'en',
  imageUrl: 'likewise',
  createdBy: 'nor',
  createdDate: dayjs('2026-12-11T00:14'),
  lastModifiedBy: 'pure',
  lastModifiedDate: dayjs('2026-12-10T16:07'),
};

export const sampleWithNewData: NewUserManagement = {
  email: 'Mstislav92@yandex.ru',
  login: null,
};

Object.freeze(sampleWithNewData);
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
