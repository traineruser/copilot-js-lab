/**
 * Lab 4 — SOLUTION: Unit Tests
 * ==============================
 * Complete test suites for all 5 functions.
 * Note: Your Copilot-generated tests may look different — that's fine!
 * What matters is coverage of: happy path, edge cases, error cases.
 */

const {
  calculateTax,
  isValidEmail,
  truncateString,
  groupBy,
  deepMerge,
} = require('./starter.test');

// ════════════════════════════════════════════════════════════════════════════
// calculateTax
// ════════════════════════════════════════════════════════════════════════════
describe('calculateTax', () => {
  it('returns 0 for income at or below 2,50,000', () => {
    expect(calculateTax(0)).toBe(0);
    expect(calculateTax(250000)).toBe(0);
    expect(calculateTax(100000)).toBe(0);
  });

  it('applies 5% slab for income between 2.5L and 5L', () => {
    expect(calculateTax(300000)).toBe(2500);   // (300000-250000)*0.05
    expect(calculateTax(500000)).toBe(12500);  // (500000-250000)*0.05
  });

  it('applies 20% slab for income between 5L and 10L', () => {
    expect(calculateTax(600000)).toBe(32500);  // 12500 + (600000-500000)*0.2
    expect(calculateTax(1000000)).toBe(112500);
  });

  it('applies 30% slab for income above 10L', () => {
    expect(calculateTax(1500000)).toBe(262500); // 112500 + (1500000-1000000)*0.3
  });

  it('throws an error for negative income', () => {
    expect(() => calculateTax(-1000)).toThrow('Income cannot be negative');
  });

  it('handles boundary value at 2,50,000 exactly', () => {
    expect(calculateTax(250000)).toBe(0);
    expect(calculateTax(250001)).toBeGreaterThan(0);
  });
});

// ════════════════════════════════════════════════════════════════════════════
// isValidEmail
// ════════════════════════════════════════════════════════════════════════════
describe('isValidEmail', () => {
  it('returns true for valid email addresses', () => {
    expect(isValidEmail('user@example.com')).toBe(true);
    expect(isValidEmail('user.name+tag@sub.domain.org')).toBe(true);
    expect(isValidEmail('test123@company.co.in')).toBe(true);
  });

  it('returns false for emails missing @', () => {
    expect(isValidEmail('notanemail')).toBe(false);
    expect(isValidEmail('missing-at.com')).toBe(false);
  });

  it('returns false for emails missing domain', () => {
    expect(isValidEmail('user@')).toBe(false);
  });

  it('returns false for emails missing TLD', () => {
    expect(isValidEmail('user@domain')).toBe(false);
  });

  it('returns false for null, undefined, or non-string', () => {
    expect(isValidEmail(null)).toBe(false);
    expect(isValidEmail(undefined)).toBe(false);
    expect(isValidEmail(12345)).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });

  it('handles emails with leading/trailing spaces', () => {
    expect(isValidEmail('  user@example.com  ')).toBe(true);
  });
});

// ════════════════════════════════════════════════════════════════════════════
// truncateString
// ════════════════════════════════════════════════════════════════════════════
describe('truncateString', () => {
  it('returns the string unchanged if within limit', () => {
    expect(truncateString('Hello', 10)).toBe('Hello');
    expect(truncateString('Hello', 5)).toBe('Hello');
  });

  it('truncates and appends ... if over the limit', () => {
    const result = truncateString('This is a very long string', 10);
    expect(result).toBe('This is...');
    expect(result.length).toBe(10);
  });

  it('uses default maxLength of 50 when not provided', () => {
    const longStr = 'a'.repeat(60);
    const result = truncateString(longStr);
    expect(result.length).toBe(50);
    expect(result.endsWith('...')).toBe(true);
  });

  it('returns empty string for null, undefined, or non-string', () => {
    expect(truncateString(null)).toBe('');
    expect(truncateString(undefined)).toBe('');
    expect(truncateString(123)).toBe('');
  });

  it('handles empty string', () => {
    expect(truncateString('')).toBe('');
  });
});

// ════════════════════════════════════════════════════════════════════════════
// groupBy
// ════════════════════════════════════════════════════════════════════════════
describe('groupBy', () => {
  const products = [
    { name: 'iPhone', category: 'electronics' },
    { name: 'Shirt', category: 'clothing' },
    { name: 'MacBook', category: 'electronics' },
    { name: 'Jeans', category: 'clothing' },
    { name: 'Bread', category: 'food' },
  ];

  it('groups items by the specified key', () => {
    const result = groupBy(products, 'category');
    expect(result['electronics']).toHaveLength(2);
    expect(result['clothing']).toHaveLength(2);
    expect(result['food']).toHaveLength(1);
  });

  it('returns an empty object for an empty array', () => {
    expect(groupBy([], 'category')).toEqual({});
  });

  it('handles key not present in some items', () => {
    const data = [{ name: 'A', type: 'x' }, { name: 'B' }];
    const result = groupBy(data, 'type');
    expect(result['x']).toHaveLength(1);
    expect(result['undefined']).toHaveLength(1);
  });
});

// ════════════════════════════════════════════════════════════════════════════
// deepMerge
// ════════════════════════════════════════════════════════════════════════════
describe('deepMerge', () => {
  it('merges flat objects, source overrides target', () => {
    const result = deepMerge({ a: 1, b: 2 }, { b: 99, c: 3 });
    expect(result).toEqual({ a: 1, b: 99, c: 3 });
  });

  it('deeply merges nested objects', () => {
    const target = { user: { name: 'Alice', role: 'user' } };
    const source = { user: { role: 'admin', age: 30 } };
    const result = deepMerge(target, source);
    expect(result.user.name).toBe('Alice');
    expect(result.user.role).toBe('admin');
    expect(result.user.age).toBe(30);
  });

  it('does not mutate the original objects', () => {
    const target = { a: 1 };
    const source = { b: 2 };
    deepMerge(target, source);
    expect(target).toEqual({ a: 1 });
    expect(source).toEqual({ b: 2 });
  });

  it('handles arrays by replacing, not merging', () => {
    const result = deepMerge({ tags: ['a', 'b'] }, { tags: ['c'] });
    expect(result.tags).toEqual(['c']);
  });

  it('merges empty objects correctly', () => {
    expect(deepMerge({}, { a: 1 })).toEqual({ a: 1 });
    expect(deepMerge({ a: 1 }, {})).toEqual({ a: 1 });
  });
});
