import { z } from 'zod';
export const OpenSearchRequestSchema = z.object({
  service: z.string(),
  version: z.string(),
  method: z.string(),
  path: z.string(),
  status: z.number(),
  durationMs: z.number().optional(),
  requestId: z.string().optional(),
  query: z.string().optional(),
  body: z.string().optional(),
  msg: z.string().optional(),
  timestamp: z.string().optional(),
  app: z.string().optional(),
  platform: z.string().optional(),
  appVersion: z.string().optional(),
});
export type OpenSearchRequest = z.infer<typeof OpenSearchRequestSchema>;
