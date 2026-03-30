# 💬 Copilot Prompting Guide

> The single biggest factor in Copilot output quality is **your comment quality**.

---

## The Golden Rule

```
Comment quality  →  Suggestion quality
```

Treat every comment like a user story or a spec. The more specific you are,
the closer Copilot gets on the first suggestion.

---

## Pattern 1: Route / Endpoint Comments

**Template:**
```js
// [METHOD] /path — one-sentence description
// Body/Params: { field: type, field2: type }
// Returns: status + { field: type }
// Errors: 400 if X, 404 if Y, 409 if duplicate, 500 on DB error
```

**Example — Low quality:**
```js
// post user
```

**Example — High quality:**
```js
// POST /api/users — create a new user
// Body: { name: string (required), email: string (required, valid format) }
// Returns: 201 + created user object
// Errors: 400 if fields missing, 409 if email exists, 500 on server error
```

---

## Pattern 2: Function / Utility Comments

**Template:**
```js
// Function: functionName(param1, param2)
// Does: [what it does in plain English]
// Returns: [type and description]
// Throws: [error type and when]
```

**Example:**
```js
// Function: paginateResults(array, page, limit)
// Returns a slice of the array for the given page and limit
// Returns: { data: T[], total: number, page: number, totalPages: number }
// Throws: RangeError if page < 1 or limit < 1
```

---

## Pattern 3: Schema / Model Comments

**Template:**
```js
// Mongoose schema for [ModelName]
// Fields: field1 (type, constraints), field2 (type, constraints), ...
// Indexes: [which fields], auto timestamps
```

**Example:**
```js
// Mongoose schema for Product
// Fields: name (string, required, max 100 chars),
//         price (number, positive, required),
//         category (enum: electronics|clothing|food),
//         stock (number, non-negative, default 0),
//         isAvailable (boolean, default true)
// Auto timestamps. Index on category.
```

---

## Pattern 4: Test Comments

**Template:**
```js
// Jest tests for [functionName]
// Test: [case 1 description] → expected result
// Test: [case 2 description] → expected result
// Test: [edge case] → expected result
// Test: [error case] → expected error
```

**Example:**
```js
// Jest tests for validatePassword
// Test: valid password ('Abc123!@') → { valid: true, errors: [] }
// Test: too short ('Ab1!') → { valid: false, errors: ['min 8 chars'] }
// Test: no uppercase ('abc123!') → includes uppercase error
// Test: empty string → { valid: false, errors includes all rules }
```

---

## Pattern 5: Refactoring Comments

Used with Copilot Chat — select old code and type:

```
Refactor this to use async/await instead of callbacks
Convert to ES6: use const/let, arrow functions, destructuring
Split this into smaller single-responsibility functions
Add error handling to each async operation
Make this more readable without changing the logic
```

---

## Pattern 6: Class / Service Comments

```js
// Class: OrderService
// Responsibilities:
//   - createOrder(userId, items) → validates stock, creates order, deducts stock
//   - cancelOrder(orderId, reason) → marks cancelled, restores stock
//   - getOrderHistory(userId, page, limit) → paginated order history
// Dependencies: Order model, Product model, NotificationService
// Throws: InsufficientStockError, OrderNotFoundError
```

---

## Improving Suggestions Iteratively

If the first suggestion is wrong, don't just retry — **improve the comment**:

| Issue | Solution |
|-------|----------|
| Output is too generic | Add more specific requirements to the comment |
| Missing validation | Add `// Validates: X, Y, Z` to the comment |
| Wrong return type | Add `// Returns: { field: type }` |
| Missing error handling | Add `// Errors: 400 if X, 500 on DB fail` |
| Wrong library used | Specify `// Using: express-validator for validation` |
| Function too long | Add `// Keep under 20 lines, extract helpers if needed` |

---

## Quick Test: Is your comment good enough?

Ask yourself: **"Could a developer with zero context build this from my comment alone?"**

- ✅ Yes → Good prompt
- ❌ No → Add more detail
