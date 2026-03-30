# ⚡ GitHub Copilot Cheatsheet

> Print this or keep it open in a second tab during the lab.

---

## 🎹 Keyboard Shortcuts (VS Code)

| Action | Windows / Linux | Mac |
|--------|----------------|-----|
| Accept suggestion | `Tab` | `Tab` |
| Dismiss suggestion | `Escape` | `Escape` |
| Next suggestion | `Alt + ]` | `Option + ]` |
| Previous suggestion | `Alt + [` | `Option + [` |
| Open inline suggestions | `Alt + \` | `Option + \` |
| Open Copilot Chat | `Ctrl + Shift + I` | `Cmd + Shift + I` |
| Explain selected code | Select → right-click → Copilot → Explain | Same |
| Fix selected code | Select → right-click → Copilot → Fix | Same |
| Generate tests | Select → right-click → Copilot → Generate Tests | Same |

---

## 💬 Prompting Techniques

### ✅ Good Prompts (Specific & Contextual)

```js
// GET /api/products - returns paginated list
// Query params: page (number), limit (number, default 10)
// Returns: { data: Product[], total: number, page: number }
// Throws 400 if page < 1

// POST /api/orders - create a new order
// Body: { userId, items: [{productId, quantity}] }
// Validates: userId exists, items not empty, stock available
// Returns: 201 with order object or 409 if out of stock

// Mongoose schema for Product
// Fields: name (required), price (positive number), 
//         category (enum: electronics|clothing|food), 
//         stock (non-negative), createdAt (auto)
```

### ❌ Weak Prompts (Vague)

```js
// get products        ← too vague
// make a schema       ← what schema?
// handle errors       ← for what?
```

---

## 🏗️ Comment Patterns That Work

### For Functions
```js
/**
 * [What it does] — be specific
 * @param {type} name - description
 * @returns {type} - what comes back
 * @throws {ErrorType} - when it fails
 */
```

### For REST Routes
```js
// [METHOD] /path - one-line description
// Body: { field: type, field2: type }
// Returns: status + { field: type }
// Errors: 400 if X, 404 if Y, 500 on DB fail
```

### For Classes/Modules
```js
// Class: UserService
// Responsibilities: CRUD for users, email validation, password hashing
// Dependencies: User model (Mongoose), bcrypt, nodemailer
```

### For Tests
```js
// Jest tests for calculateTax()
// Test cases:
//   - income = 0 → returns 0
//   - income = 300000 → returns 5% of 300000
//   - income = 600000 → returns 20% of 600000
//   - negative income → throws InvalidInputError
```

---

## 🔄 Refactoring Prompts (Copilot Chat)

Paste your code into Copilot Chat with these prompts:

| Goal | Prompt |
|------|--------|
| Modernise async | `"Refactor this to use async/await instead of callbacks"` |
| Add error handling | `"Add proper try/catch error handling to this function"` |
| Split large function | `"Break this into smaller, single-responsibility functions"` |
| Add TypeScript types | `"Add TypeScript type annotations to this JavaScript code"` |
| Explain code | `"Explain what this code does, step by step"` |
| Find bugs | `"What potential bugs or edge cases does this code have?"` |
| Optimise | `"How can I make this more efficient or readable?"` |

---

## 🚦 Trust Traffic Light

| Code Type | Trust Level | Action |
|-----------|------------|--------|
| Boilerplate setup | 🟢 High | Accept, quick scan |
| CRUD operations | 🟡 Medium | Review logic carefully |
| Business logic | 🟡 Medium | Verify against requirements |
| Auth / security | 🔴 Low | Manual review + security scan |
| Financial calculations | 🔴 Low | Test every edge case |
| DB schema migrations | 🔴 Low | Never apply without expert review |

---

## 📋 JSDoc Trigger

Place cursor directly above any function and type:

```
/**
```

Then press `Enter` — Copilot fills in the full JSDoc block.

---

## 🔍 Copilot Chat Slash Commands

| Command | What it does |
|---------|-------------|
| `/explain` | Explains selected code |
| `/fix` | Suggests a fix for the issue |
| `/tests` | Generates tests for selected code |
| `/doc` | Generates documentation |
| `/simplify` | Makes code simpler |

---

## ⚠️ Remember

1. **Tab accepts. Escape dismisses.** Don't just Tab everything.
2. **Comments are prompts.** Garbage in = garbage out.
3. **Always run the code.** Never commit unrun AI-generated code.
4. **You are the senior dev.** Copilot is your fast typist.
5. **Security first.** Auth, tokens, encryption = manual review always.
