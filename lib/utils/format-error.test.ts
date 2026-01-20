import { describe, expect, it } from 'vitest';
import { ZodError } from 'zod';
import { formatErrorMessage } from './format-error';

describe('formatErrorMessage', () => {
  it('should return the first Zod error message', () => {
    const zodError = new ZodError([
      {
        code: 'custom',
        message:
          'Connection string must start with postgresql:// or postgres://',
        path: [],
      },
    ]);

    const result = formatErrorMessage(zodError, 'Failed to connect');
    expect(result).toBe(
      'Connection string must start with postgresql:// or postgres://'
    );
  });

  it('should return Error message for standard Error instances', () => {
    const error = new Error('Database connection failed');
    const result = formatErrorMessage(error, 'Failed to connect');
    expect(result).toBe('Database connection failed');
  });

  it('should return fallback message for unknown error types', () => {
    const result = formatErrorMessage('some string error', 'Failed to connect');
    expect(result).toBe('Failed to connect');
  });

  it('should return fallback message when Zod error has no issues', () => {
    const zodError = new ZodError([]);
    const result = formatErrorMessage(zodError, 'Failed to connect');
    expect(result).toBe('Failed to connect');
  });
});
