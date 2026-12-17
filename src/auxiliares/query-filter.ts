import { z } from 'zod';
export const QueryParamSchema = z
  .object({
    page: z.union([z.string(), z.number()]).optional(),
    limit: z.union([z.string(), z.number()]).optional(),
    sort: z.string().optional(),
    filter: z.string().optional(),
    populate: z.string().optional(),
    select: z.string().optional(),
  })
  .catchall(z.any());
export type IQueryParam = z.infer<typeof QueryParamSchema>;
export const PopulateSchema = z
  .object({
    path: z.string().optional(),
    select: z.string().optional(),
    populate: z.custom<IPopulate>().optional(),
  })
  .catchall(z.any());

// Entidad: tipo escrito a mano, con la misma forma que el schema (ver
// CLAUDE.md §2). `npm run check:paridad` verifica que coincidan.
export interface IPopulate {
  path?: string;
  select?: string;
  populate?: IPopulate;
  [key: string]: any;
}

type mongoOperators = {
  $regex?: string;
  $in?: string[];
  $nin?: string[];
  $gte?: number | string;
  $lte?: number | string;
  $gt?: number | string;
  $lt?: number | string;
  $eq?: number | string | boolean | null;
  $ne?: number | string | boolean | null;
  $exists?: boolean;
  [key: string]: any;
};

type mongoFilter = number | string | boolean | null | mongoOperators;

export type IFilter<T> = {
  [K in keyof T]: undefined | mongoFilter | IFilter<T>[];
} & {
  $or?: IFilter<T>[];
  $and?: IFilter<T>[];
  $nor?: IFilter<T>[];
  $not?: mongoFilter;
};
