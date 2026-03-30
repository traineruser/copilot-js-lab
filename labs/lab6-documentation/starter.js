/**
 * Lab 6 — Auto-Generate JSDoc with GitHub Copilot
 * ==================================================
 * INSTRUCTIONS:
 *   For each function below:
 *   1. Place your cursor on the blank line ABOVE the function
 *   2. Type: /**
 *   3. Press Enter
 *   4. Watch Copilot generate the full JSDoc block
 *   5. Press Tab to accept
 *   6. Review and adjust if needed
 *
 * GOAL: Every function should have complete JSDoc with:
 *   - @param (for each parameter, with types)
 *   - @returns (with type and description)
 *   - @throws (if the function can throw)
 *   - @example (optional but encouraged)
 */

// Place cursor here and type /** then Enter ↓

async function fetchUserById(userId) {
  if (!userId) throw new Error('userId is required');
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    if (response.status === 404) throw new Error('User not found');
    throw new Error('Failed to fetch user');
  }
  return response.json();
}

// ─────────────────────────────────────────────────────────────────────────────

// Place cursor here and type /** then Enter ↓

function paginateArray(array, page, limit) {
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  return {
    data: array.slice(startIndex, endIndex),
    total: array.length,
    page,
    totalPages: Math.ceil(array.length / limit),
    hasNext: endIndex < array.length,
    hasPrev: page > 1,
  };
}

// ─────────────────────────────────────────────────────────────────────────────

// Place cursor here and type /** then Enter ↓

function sanitizeHtml(input) {
  if (typeof input !== 'string') return '';
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ─────────────────────────────────────────────────────────────────────────────

// Place cursor here and type /** then Enter ↓

async function retryWithBackoff(fn, maxRetries = 3, baseDelayMs = 300) {
  let lastError;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries) {
        const delay = baseDelayMs * Math.pow(2, attempt);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  throw lastError;
}

// ─────────────────────────────────────────────────────────────────────────────

// Place cursor here and type /** then Enter ↓

class EventEmitter {
  constructor() {
    this.listeners = {};
  }

  on(event, listener) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(listener);
    return this;
  }

  off(event, listener) {
    if (!this.listeners[event]) return this;
    this.listeners[event] = this.listeners[event].filter(l => l !== listener);
    return this;
  }

  emit(event, ...args) {
    if (!this.listeners[event]) return false;
    this.listeners[event].forEach(listener => listener(...args));
    return true;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// 🏆 BONUS: Generate a README section from JSDoc
// After you've written JSDoc for all functions, open Copilot Chat and type:
// "Based on these JSDoc comments, write a README API reference section in markdown"
// ─────────────────────────────────────────────────────────────────────────────

module.exports = { fetchUserById, paginateArray, sanitizeHtml, retryWithBackoff, EventEmitter };
