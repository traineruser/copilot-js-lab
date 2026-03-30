/**
 * Lab 3 — SOLUTION: Debugging with Copilot Chat
 * ================================================
 * All 6 bugs fixed with explanations.
 */

// ════════════════════════════════════════════════════════════════════════════
// BUG 1 FIX: Missing await keywords
// ════════════════════════════════════════════════════════════════════════════
// Root cause: fetch() and response.json() are both async — they return Promises.
// Without await, you're working with Promise objects, not the resolved values.

async function fetchUserData(userId) {
  const response = await fetch(`https://api.example.com/users/${userId}`); // ✅ await added
  const data = await response.json(); // ✅ await added
  return data;
}

// ════════════════════════════════════════════════════════════════════════════
// BUG 2 FIX: Unreachable code after return
// ════════════════════════════════════════════════════════════════════════════
// Root cause: console.log after return is never executed.
// The map callback returns correctly, but the log is dead code.
// Also: map returns the result of the function body — the return value is correct,
// but the intent was likely just to return user.name.

function getAdultNames(users) {
  return users
    .filter(user => user.age > 18)
    .map(user => user.name); // ✅ simplified — console.log removed (was unreachable)
}

// ════════════════════════════════════════════════════════════════════════════
// BUG 3 FIX: var → let (or use closure)
// ════════════════════════════════════════════════════════════════════════════
// Root cause: var is function-scoped, not block-scoped.
// By the time the setTimeout callbacks fire, the for loop has completed
// and i = 3 for all three callbacks.
// Fix: use let (block-scoped) or an IIFE closure.

function runCounters() {
  for (let i = 0; i < 3; i++) { // ✅ let instead of var
    setTimeout(() => {
      console.log('Counter:', i);
    }, i * 100);
  }
}

// ════════════════════════════════════════════════════════════════════════════
// BUG 4 FIX: Avoid mutating the original object
// ════════════════════════════════════════════════════════════════════════════
// Root cause: Direct property assignment mutates the object passed by reference.
// Fix: create a new object using spread operator.

function updateUser(user, updates) {
  return { // ✅ returns a new object instead of mutating
    ...user,
    ...updates,
    updatedAt: new Date(),
  };
}

// ════════════════════════════════════════════════════════════════════════════
// BUG 5 FIX: Add try/catch error handling
// ════════════════════════════════════════════════════════════════════════════
// Root cause: Unawaited rejected promises crash the process in Node.js 15+.
// Fix: wrap in try/catch (or add .catch() on the call site).

async function processAndSave(data) {
  try { // ✅ wrapped in try/catch
    const result = await saveToDatabase(data);
    console.log('Saved:', result);
    return result;
  } catch (err) {
    console.error('Failed to save:', err.message);
    throw err; // re-throw so caller knows it failed
  }
}

async function saveToDatabase(data) {
  return new Promise((resolve, reject) => {
    if (!data.id) {
      reject(new Error('ID is required'));
    }
    resolve({ saved: true, id: data.id });
  });
}

// ════════════════════════════════════════════════════════════════════════════
// BUG 6 FIX: Off-by-one and inverted condition
// ════════════════════════════════════════════════════════════════════════════
// Bug 1: skip = page * limit → should be (page - 1) * limit
//   page=1 → skip=0 (start of data), page=2 → skip=10
// Bug 2: limit > 100 ? limit : 100 → should be limit > 100 ? 100 : limit
//   Cap limit at 100 max, not enforce minimum of 100

function getPaginationParams(page, limit) {
  const skip = (page - 1) * limit;           // ✅ off-by-one fixed
  const pageLimit = limit > 100 ? 100 : limit; // ✅ logic inverted, now correctly caps at 100
  return { skip, limit: pageLimit };
}

// Verify:
console.log('Page 1:', getPaginationParams(1, 10));       // { skip: 0, limit: 10 } ✅
console.log('Page 2:', getPaginationParams(2, 10));       // { skip: 10, limit: 10 } ✅
console.log('Big limit:', getPaginationParams(1, 150));   // { skip: 0, limit: 100 } ✅
