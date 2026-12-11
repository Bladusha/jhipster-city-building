import { IUser } from './user.model';

export const sampleWithRequiredData: IUser = {
  id: 24814,
  login: 'Radim_Gavrilov',
};

export const sampleWithPartialData: IUser = {
  id: 966,
  login: 'Averkii_Rodionova',
};

export const sampleWithFullData: IUser = {
  id: 5440,
  login: 'Anikita.Ignatov17',
};
Object.freeze(sampleWithRequiredData);
Object.freeze(sampleWithPartialData);
Object.freeze(sampleWithFullData);
