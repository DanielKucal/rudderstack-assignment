import { describe, expect, it } from 'vitest';
import { setNestedValue } from './set-nested-value';

describe('setNestedValue', () => {
  describe('basic functionality', () => {
    it('should set a top-level property', () => {
      const obj = {};
      const result = setNestedValue(obj, 'name', 'John');

      expect(result).toEqual({ name: 'John' });
      expect(result).toBe(obj); // Should mutate the original object
    });

    it('should set a nested property', () => {
      const obj = {};
      setNestedValue(obj, 'user.name', 'John');

      expect(obj).toEqual({ user: { name: 'John' } });
    });

    it('should set a deeply nested property', () => {
      const obj = {};
      setNestedValue(obj, 'user.address.city', 'New York');

      expect(obj).toEqual({
        user: {
          address: {
            city: 'New York',
          },
        },
      });
    });

    it('should handle multiple levels of nesting', () => {
      const obj = {};
      setNestedValue(obj, 'a.b.c.d.e.f', 'deep value');

      expect(obj).toEqual({
        a: {
          b: {
            c: {
              d: {
                e: {
                  f: 'deep value',
                },
              },
            },
          },
        },
      });
    });
  });

  describe('existing properties', () => {
    it('should preserve existing properties at the same level', () => {
      const obj = { existing: 'value' };
      setNestedValue(obj, 'new', 'property');

      expect(obj).toEqual({
        existing: 'value',
        new: 'property',
      });
    });

    it('should preserve existing nested properties', () => {
      const obj = { user: { name: 'John', age: 30 } };
      setNestedValue(obj, 'user.email', 'john@example.com');

      expect(obj).toEqual({
        user: {
          name: 'John',
          age: 30,
          email: 'john@example.com',
        },
      });
    });

    it('should overwrite existing property value', () => {
      const obj = { user: { name: 'John' } };
      setNestedValue(obj, 'user.name', 'Jane');

      expect(obj).toEqual({ user: { name: 'Jane' } });
    });

    it('should overwrite non-object intermediate values', () => {
      const obj = { user: 'not an object' };
      setNestedValue(obj, 'user.name', 'John');

      expect(obj).toEqual({ user: { name: 'John' } });
    });

    it('should overwrite null intermediate values', () => {
      const obj = { user: null };
      setNestedValue(obj, 'user.name', 'John');

      expect(obj).toEqual({ user: { name: 'John' } });
    });
  });

  describe('value types', () => {
    it('should handle string values', () => {
      const obj = {};
      setNestedValue(obj, 'path', 'string value');

      expect(obj).toEqual({ path: 'string value' });
    });

    it('should handle number values', () => {
      const obj = {};
      setNestedValue(obj, 'path', 42);

      expect(obj).toEqual({ path: 42 });
    });

    it('should handle boolean values', () => {
      const obj = {};
      setNestedValue(obj, 'path', true);

      expect(obj).toEqual({ path: true });
    });

    it('should handle null values', () => {
      const obj = {};
      setNestedValue(obj, 'path', null);

      expect(obj).toEqual({ path: null });
    });

    it('should handle undefined values', () => {
      const obj = {};
      setNestedValue(obj, 'path', undefined);

      expect(obj).toEqual({ path: undefined });
    });

    it('should handle array values', () => {
      const obj = {};
      const arr = [1, 2, 3];
      setNestedValue(obj, 'path', arr);

      expect(obj).toEqual({ path: [1, 2, 3] });
    });

    it('should handle object values', () => {
      const obj = {};
      const value = { nested: 'object' };
      setNestedValue(obj, 'path', value);

      expect(obj).toEqual({ path: { nested: 'object' } });
    });

    it('should handle Date values', () => {
      const obj = {};
      const date = new Date('2026-01-20');
      setNestedValue(obj, 'path', date);

      expect(obj).toEqual({ path: date });
    });
  });

  describe('edge cases', () => {
    it('should throw error for empty path', () => {
      const obj = {};

      expect(() => setNestedValue(obj, '', 'value')).toThrow(
        'Path cannot be empty'
      );
    });

    it('should throw error for path with empty segments', () => {
      const obj = {};

      expect(() => setNestedValue(obj, 'user..name', 'value')).toThrow(
        'Path cannot contain empty segments'
      );
    });

    it('should throw error for path starting with dot', () => {
      const obj = {};

      expect(() => setNestedValue(obj, '.user.name', 'value')).toThrow(
        'Path cannot contain empty segments'
      );
    });

    it('should throw error for path ending with dot', () => {
      const obj = {};

      expect(() => setNestedValue(obj, 'user.name.', 'value')).toThrow(
        'Path cannot contain empty segments'
      );
    });

    it('should handle path with single key', () => {
      const obj = {};
      setNestedValue(obj, 'key', 'value');

      expect(obj).toEqual({ key: 'value' });
    });
  });

  describe('complex scenarios', () => {
    it('should handle multiple sequential calls', () => {
      const obj = {};
      setNestedValue(obj, 'user.name', 'John');
      setNestedValue(obj, 'user.age', 30);
      setNestedValue(obj, 'user.address.city', 'New York');
      setNestedValue(obj, 'user.address.zip', '10001');

      expect(obj).toEqual({
        user: {
          name: 'John',
          age: 30,
          address: {
            city: 'New York',
            zip: '10001',
          },
        },
      });
    });

    it('should maintain object references', () => {
      const obj = {};
      const result1 = setNestedValue(obj, 'a.b', 1);
      const result2 = setNestedValue(obj, 'a.c', 2);

      expect(result1).toBe(obj);
      expect(result2).toBe(obj);
      expect(obj).toEqual({ a: { b: 1, c: 2 } });
    });

    it('should handle setting nested values in objects with existing deep structure', () => {
      const obj = {
        level1: {
          level2: {
            level3: {
              existing: 'value',
            },
          },
        },
      };

      setNestedValue(obj, 'level1.level2.level3.new', 'property');

      expect(obj).toEqual({
        level1: {
          level2: {
            level3: {
              existing: 'value',
              new: 'property',
            },
          },
        },
      });
    });
  });

  describe('type safety', () => {
    it('should accept typed objects', () => {
      const user: Record<string, unknown> = {};
      setNestedValue(user, 'name', 'John');
      setNestedValue(user, 'address.city', 'New York');

      expect(user).toEqual({
        name: 'John',
        address: { city: 'New York' },
      });
    });

    it('should work with Record types', () => {
      const obj: Record<string, unknown> = {};
      setNestedValue(obj, 'dynamic.path', 'value');

      expect(obj).toEqual({ dynamic: { path: 'value' } });
    });
  });
});
