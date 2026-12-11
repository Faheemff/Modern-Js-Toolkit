import { describe, it, expect } from 'vitest';
import { safeLocalStorage } from '../../src/storage/safeLocalStorage.js';
describe('safeLocalStorage', () => {
  it('stores and reads JSON values', () => {
    const data = new Map();
    const storage = {
      getItem: (k) => data.get(k) ?? null,
      setItem: (k, v) => data.set(k, v),
      removeItem: (k) => data.delete(k),
    };
    const store = safeLocalStorage(storage);
    expect(store.set('x', { n: 1 })).toBe(true);
    expect(store.get('x')).toEqual({ n: 1 });
  });
  it('returns the fallback when data is missing', () =>
    expect(safeLocalStorage(undefined).get('x', 3)).toBe(3));
  it('returns false when storage throws', () =>
    expect(
      safeLocalStorage({
        setItem() {
          throw Error('denied');
        },
      }).set('x', 1),
    ).toBe(false));
});
