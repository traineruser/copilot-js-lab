/**
 * Lab 4 — Generate Unit Tests with GitHub Copilot
 * =================================================
 * INSTRUCTIONS:
 *   1. Read each function below carefully
 *   2. Place your cursor BELOW each function (or in the test section)
 *   3. Start typing: describe('functionName', () => {
 *   4. Let Copilot generate the test cases — it reads the function!
 *   5. Press Tab to accept, review each test
 *   6. Run: npm test
 *
 * TIP: You can also open Copilot Chat, select a function,
 *      and type: /tests — it generates a full test suite!
 */

// ════════════════════════════════════════════════════════════════════════════
// FUNCTIONS TO TEST — Do not modify these
// ════════════════════════════════════════════════════════════════════════════

/**
 * Calculates income tax based on Indian tax slabs (simplified).
 * @param {number} income - Annual income in INR
 * @returns {number} Tax amount
 * @throws {Error} If income is negative
 */
function calculateTax(income) {
  if (income < 0) throw new Error('Income cannot be negative');
  if (income <= 250000) return 0;
  if (income <= 500000) return (income - 250000) * 0.05;
  if (income <= 1000000) return 12500 + (income - 500000) * 0.2;
  return 112500 + (income - 1000000) * 0.3;
}

/**
 * Validates an email address format.
 * @param {string} email
 * @returns {boolean} true if valid
 */
function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}

/**
 * Truncates a string to a maximum length and appends '...' if truncated.
 * @param {string} str - Input string
 * @param {number} maxLength - Maximum length (default 50)
 * @returns {string} Truncated string
 */
function truncateString(str, maxLength = 50) {
  if (!str || typeof str !== 'string') return '';
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
}

/**
 * Groups an array of objects by a specified key.
 * @param {Object[]} array - Array of objects
 * @param {string} key - Key to group by
 * @returns {Object} Grouped object
 */
function groupBy(array, key) {
  return array.reduce((result, item) => {
    const groupKey = item[key];
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {});
}

/**
 * Deeply merges two objects (second overrides first).
 * @param {Object} target
 * @param {Object} source
 * @returns {Object} Merged object
 */
function deepMerge(target, source) {
  const result = { ...target };
  for (const key of Object.keys(source)) {
    if (
      source[key] &&
      typeof source[key] === 'object' &&
      !Array.isArray(source[key])
    ) {
      result[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      result[key] = source[key];
    }
  }
  return result;
}

// ════════════════════════════════════════════════════════════════════════════
// YOUR TESTS GO HERE
// ════════════════════════════════════════════════════════════════════════════
// Start typing `describe('calculateTax', () => {` and let Copilot help!
// Each describe block should have at least 3-4 test cases.

// calculateTax tests:


// isValidEmail tests:


// truncateString tests:


// groupBy tests:


// deepMerge tests:


// ════════════════════════════════════════════════════════════════════════════
// Export for solution comparison
// ════════════════════════════════════════════════════════════════════════════
module.exports = { calculateTax, isValidEmail, truncateString, groupBy, deepMerge };
