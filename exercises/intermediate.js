/**
 * Extra Exercises — Copilot Practice
 * =====================================
 * Additional challenges to practice Copilot prompting.
 * Try each one using ONLY Copilot suggestions.
 * Write the comment, wait for suggestion, accept or modify.
 *
 * ⭐ = Beginner | ⭐⭐ = Intermediate | ⭐⭐⭐ = Challenge
 */

// ════════════════════════════════════════════════════════════════════════════
// ⭐ EXERCISE 1: Password Validator
// ════════════════════════════════════════════════════════════════════════════
// Write a comment and let Copilot generate:
// Function: validatePassword(password)
// Rules: min 8 chars, at least 1 uppercase, 1 number, 1 special char
// Returns: { valid: boolean, errors: string[] }

// YOUR COMMENT HERE ↓


// ════════════════════════════════════════════════════════════════════════════
// ⭐ EXERCISE 2: Format Currency
// ════════════════════════════════════════════════════════════════════════════
// Function: formatCurrency(amount, currencyCode, locale)
// Example: formatCurrency(1234567.89, 'INR', 'en-IN') → '₹12,34,567.89'
// Default: currencyCode = 'USD', locale = 'en-US'

// YOUR COMMENT HERE ↓


// ════════════════════════════════════════════════════════════════════════════
// ⭐ EXERCISE 3: Debounce Function
// ════════════════════════════════════════════════════════════════════════════
// Classic utility function:
// debounce(fn, delay) → returns a debounced version of fn
// The debounced function fires only after delay ms of inactivity

// YOUR COMMENT HERE ↓


// ════════════════════════════════════════════════════════════════════════════
// ⭐⭐ EXERCISE 4: Express Middleware — Rate Limiter
// ════════════════════════════════════════════════════════════════════════════
// Write a simple in-memory rate limiter middleware for Express
// Limits each IP to maxRequests per windowMs
// Returns 429 Too Many Requests when exceeded
// Usage: app.use(rateLimiter({ maxRequests: 100, windowMs: 60000 }))

// YOUR COMMENT HERE ↓


// ════════════════════════════════════════════════════════════════════════════
// ⭐⭐ EXERCISE 5: Async Queue
// ════════════════════════════════════════════════════════════════════════════
// Class: AsyncQueue
// Processes async tasks one at a time (concurrency = 1)
// Methods: add(fn), getSize(), isRunning()
// Automatically starts processing when first task is added

// YOUR COMMENT HERE ↓


// ════════════════════════════════════════════════════════════════════════════
// ⭐⭐⭐ CHALLENGE: Build a Mini Event Bus
// ════════════════════════════════════════════════════════════════════════════
// Class: EventBus (singleton pattern)
// Methods:
//   subscribe(event, handler) → returns unsubscribe function
//   publish(event, payload)
//   publishAsync(event, payload) → awaits all handlers
//   once(event, handler) → fires once then auto-unsubscribes
//   listEvents() → returns array of event names with subscriber counts

// YOUR COMMENT HERE ↓


// ════════════════════════════════════════════════════════════════════════════
// ⭐⭐⭐ CHALLENGE: JWT Utility Module
// ════════════════════════════════════════════════════════════════════════════
// Module with these functions (use jsonwebtoken package):
//   generateToken(payload, expiresIn) → signed JWT string
//   verifyToken(token) → decoded payload or throws
//   refreshToken(token) → new token with same payload, fresh expiry
//   blacklistToken(token) → adds to in-memory blacklist
//   isBlacklisted(token) → boolean

// NOTE: This exercises the security prompt — review Copilot output carefully!
// Ask yourself: What did Copilot get right? What would you change?

// YOUR COMMENT HERE ↓
