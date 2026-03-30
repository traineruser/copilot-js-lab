/**
 * Lab 1 — Express REST API with GitHub Copilot
 * ================================================
 * INSTRUCTIONS:
 *   - Read each TODO comment carefully
 *   - Write a more specific comment below each TODO if needed
 *   - Press Enter and wait for Copilot's suggestion
 *   - Press Tab to accept, Escape to dismiss
 *   - Do NOT copy from solution.js — that defeats the purpose!
 *
 * TIP: The comment IS the prompt. More detail = better suggestion.
 */

// ─── SECTION 1: Dependencies ─────────────────────────────────────────────────
// TODO: Import express, mongoose, cors, dotenv and configure dotenv
// Hint: Call dotenv.config() right after importing it



// ─── SECTION 2: App Setup ────────────────────────────────────────────────────
// TODO: Create express app, enable JSON body parsing and CORS



// ─── SECTION 3: Database Connection ─────────────────────────────────────────
// TODO: Connect to MongoDB using MONGO_URI from environment variables
// Log "MongoDB connected" on success, log the error and exit on failure



// ─── SECTION 4: User Model ───────────────────────────────────────────────────
// TODO: Create a Mongoose schema and model for User
// Fields:
//   - name: string, required, trimmed
//   - email: string, required, unique, lowercase, trimmed
//   - createdAt: auto timestamp
//   - isActive: boolean, default true



// ─── SECTION 5: GET /api/users ──────────────────────────────────────────────
// TODO: Route handler — GET /api/users
// Returns all active users sorted by createdAt descending
// Returns 200 with array of users, 500 on server error



// ─── SECTION 6: GET /api/users/:id ──────────────────────────────────────────
// TODO: Route handler — GET /api/users/:id
// Find user by MongoDB ObjectId
// Returns 200 with user, 404 if not found, 400 if ID format invalid, 500 on error



// ─── SECTION 7: POST /api/users ─────────────────────────────────────────────
// TODO: Route handler — POST /api/users
// Body: { name, email }
// Validates: name and email are required, email must contain @
// Returns: 201 with created user
// Errors: 400 if validation fails, 409 if email already exists, 500 on error



// ─── SECTION 8: PUT /api/users/:id ──────────────────────────────────────────
// TODO: Route handler — PUT /api/users/:id
// Updates name and/or email for the given user ID
// Returns 200 with updated user, 404 if not found, 400 if ID invalid, 500 on error



// ─── SECTION 9: DELETE /api/users/:id ───────────────────────────────────────
// TODO: Route handler — DELETE /api/users/:id
// Soft-delete: set isActive to false instead of removing
// Returns 200 with { message: "User deactivated" }, 404 if not found, 500 on error



// ─── SECTION 10: Global Error Handler ───────────────────────────────────────
// TODO: Add a global Express error handler middleware (4 params: err, req, res, next)
// Logs the error, returns 500 with { error: "Internal server error" }



// ─── SECTION 11: Start Server ────────────────────────────────────────────────
// TODO: Start the server on PORT from env (default 3000)
// Log "Server running on port X" when started



// ─── BONUS (if you finish early) ─────────────────────────────────────────────
// TODO: Add a GET /api/users/search route
// Query param: ?name=alice
// Returns users whose name contains the search term (case-insensitive)
