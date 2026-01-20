import { z } from 'zod';
import { connectionSchema } from './connection.schema';

/**
 * Schema for connection test request body
 */
export const connectionRequestSchema = z.object({
  connectionString: connectionSchema,
});

/**
 * Schema for tables list request body
 */
export const tablesRequestSchema = z.object({
  connectionString: connectionSchema,
});

/**
 * Schema for columns list request body
 */
export const columnsRequestSchema = z.object({
  connectionString: connectionSchema,
  tableName: z.string().min(1, 'Table name is required'),
});

/**
 * Schema for a single mapping entry
 */
export const mappingSchema = z.object({
  sourceColumn: z.string().min(1, 'Source column is required'),
  targetField: z.string().min(1, 'Target field is required'),
});

/**
 * Schema for preview request body
 */
export const previewRequestSchema = z.object({
  connectionString: connectionSchema,
  tableName: z.string().min(1, 'Table name is required'),
  mappings: z.array(mappingSchema).min(1, 'At least one mapping is required'),
});

export type ConnectionRequest = z.infer<typeof connectionRequestSchema>;
export type TablesRequest = z.infer<typeof tablesRequestSchema>;
export type ColumnsRequest = z.infer<typeof columnsRequestSchema>;
export type PreviewRequest = z.infer<typeof previewRequestSchema>;
