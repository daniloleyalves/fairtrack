import { z } from 'zod';

export const clientEnvSchema = z.object({
  TINYMCE_KEY: z.string(),
  MAPBOX_TOKEN: z.string().optional(),
});
