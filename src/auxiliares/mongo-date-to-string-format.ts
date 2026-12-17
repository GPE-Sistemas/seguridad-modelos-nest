import { z } from 'zod';
export const MongoDateToStringFormatSchema = z.enum([
  '%Y-%m-%d',
  '%V',
  '%Y-%m',
  '%Y',
]);
export type IMongoDateToStringFormat = z.infer<
  typeof MongoDateToStringFormatSchema
>;

export enum MongoDateToStringFormat {
  DIA = '%Y-%m-%d',
  SEMANA = '%V',
  MES = '%Y-%m',
  ANIO = '%Y',
}
