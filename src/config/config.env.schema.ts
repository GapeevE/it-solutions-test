import z from 'zod';

export const configEnvSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_URL: z.url({
    protocol: /^postgres(ql)?$/,
    error: 'must be a postgress:// or postgresql:// URL',
  }),
});

export type ConfigEnv = z.infer<typeof configEnvSchema>;
