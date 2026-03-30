/**
 * Lab 2 — Generate Boilerplate with GitHub Copilot
 * ==================================================
 * Each comment block below is a "prompt".
 * Press Enter after each comment and watch Copilot scaffold the code.
 * Accept with Tab, then move to the next section.
 *
 * Goal: generate a complete Express + Mongoose app scaffold
 * using ONLY Copilot suggestions driven by your comments.
 */

// ─── SECTION 1 ────────────────────────────────────────────────────────────────
// Express app with cors, dotenv, morgan logger, helmet security headers
// Load env vars, set up all middleware, export app for testing


// ─── SECTION 2 ────────────────────────────────────────────────────────────────
// MongoDB connection function using mongoose
// Uses MONGO_URI from env, logs connected/error, graceful exit on failure
// Exports connectDB async function


// ─── SECTION 3 ────────────────────────────────────────────────────────────────
// Generic async error handler wrapper for Express route handlers
// Wraps async fn, catches errors, passes to next()
// Usage: router.get('/', asyncHandler(async (req, res) => { ... }))


// ─── SECTION 4 ────────────────────────────────────────────────────────────────
// Custom ApiError class extending Error
// Constructor: (statusCode, message, isOperational=true)
// Static methods: badRequest(msg), notFound(msg), unauthorized(msg), conflict(msg)


// ─── SECTION 5 ────────────────────────────────────────────────────────────────
// Express global error handler middleware (4 params)
// Handles ApiError instances with their statusCode
// All other errors → 500 Internal Server Error
// In development: include stack trace. In production: hide it.


// ─── BONUS ────────────────────────────────────────────────────────────────────
// Request logger middleware
// Logs: [timestamp] METHOD /path → statusCode (responseTimeMs)
// Colorise: green for 2xx, yellow for 3xx-4xx, red for 5xx
