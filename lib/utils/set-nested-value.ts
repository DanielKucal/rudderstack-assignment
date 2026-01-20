type NestedObject = Record<string, unknown>;

/**
 * Sets a value at a nested path in an object, creating intermediate objects as needed.
 * @param obj - The object to modify
 * @param path - The dot-separated path to the property (e.g., 'user.address.city')
 * @param value - The value to set at the specified path
 * @returns The modified object
 * @example
 * setNestedValue({}, 'user.name', 'John') // { user: { name: 'John' } }
 */
export function setNestedValue<T extends Record<string, unknown>>(
  obj: T,
  path: string,
  value: unknown
): T {
  if (!path) {
    throw new Error('Path cannot be empty');
  }

  const keys = path.split('.');
  let current: NestedObject = obj;

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];

    if (!key) {
      throw new Error('Path cannot contain empty segments');
    }

    // If we're at the last key, set the value
    if (i === keys.length - 1) {
      current[key] = value;
    } else {
      // If the key doesn't exist or isn't an object, create it
      if (!current[key] || typeof current[key] !== 'object') {
        current[key] = {};
      }
      current = current[key] as NestedObject;
    }
  }
  return obj;
}
