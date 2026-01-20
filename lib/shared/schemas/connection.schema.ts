import { z } from 'zod';

export const connectionSchema = z
  .string()
  .min(1, 'Connection string is required')
  .regex(
    /^postgres(ql)?:\/\//,
    'Connection string must start with postgresql:// or postgres://'
  );
