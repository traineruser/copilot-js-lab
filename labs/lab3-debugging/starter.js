/**
 * Lab 3 — Debugging with GitHub Copilot Chat
 * =============================================
 * This file contains 6 intentional bugs.
 * Your job: use Copilot Chat to identify and fix each one.
 *
 * HOW TO USE COPILOT CHAT FOR DEBUGGING:
 *   1. Select the buggy code (highlight it)
 *   2. Press Ctrl+Shift+I to open Copilot Chat
 *   3. Ask: "What is wrong with this code?"
 *   4. Or right-click → Copilot → Fix
 *
 * Do NOT just look at the solutions below — try Copilot first!
 */

// ════════════════════════════════════════════════════════════════════════════
// BUG 1: Async/Await Mistake
// ════════════════════════════════════════════════════════════════════════════
// Problem: This crashes at runtime. What's wrong?

async function fetchUserData(userId) {
  const response = fetch(`https://api.example.com/users/${userId}`);  // ← bug here
  const data = response.json();
  return data;
}

// Test it:
// fetchUserData('123').then(console.log).catch(console.error);

// ════════════════════════════════════════════════════════════════════════════
// BUG 2: Array Method Misuse
// ════════════════════════════════════════════════════════════════════════════
// Problem: This function should return the names of users over 18.
// It runs but returns wrong results. Why?

function getAdultNames(users) {
  return users.filter(user => user.age > 18).map(user => {
    return user.name;
    console.log('Processing:', user.name); // ← suspicious line
  });
}

const testUsers = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 16 },
  { name: 'Carol', age: 30 },
];

console.log('Adult names:', getAdultNames(testUsers));

// ════════════════════════════════════════════════════════════════════════════
// BUG 3: Closure / Variable Scope
// ════════════════════════════════════════════════════════════════════════════
// Problem: This should print 0, 1, 2. What does it actually print? Why?

function runCounters() {
  for (var i = 0; i < 3; i++) {  // ← bug here
    setTimeout(() => {
      console.log('Counter:', i);
    }, i * 100);
  }
}

runCounters();

// ════════════════════════════════════════════════════════════════════════════
// BUG 4: Object Mutation Side Effect
// ════════════════════════════════════════════════════════════════════════════
// Problem: updateUser modifies the original object. This causes hidden bugs.
// Fix it so the original is never mutated.

function updateUser(user, updates) {
  user.name = updates.name || user.name;  // ← mutates original
  user.email = updates.email || user.email;
  user.updatedAt = new Date();
  return user;
}

const originalUser = { id: 1, name: 'Alice', email: 'alice@example.com' };
const updatedUser = updateUser(originalUser, { name: 'Alice Smith' });

console.log('Original (should be unchanged):', originalUser);
console.log('Updated:', updatedUser);

// ════════════════════════════════════════════════════════════════════════════
// BUG 5: Promise Error Not Handled
// ════════════════════════════════════════════════════════════════════════════
// Problem: If saveToDatabase rejects, the error is silently swallowed.
// This causes an UnhandledPromiseRejection warning in Node.js 15+.

async function saveToDatabase(data) {
  // Simulating a database operation that might fail
  return new Promise((resolve, reject) => {
    if (!data.id) {
      reject(new Error('ID is required'));
    }
    resolve({ saved: true, id: data.id });
  });
}

async function processAndSave(data) {
  const result = await saveToDatabase(data);  // ← bug: no error handling
  console.log('Saved:', result);
  return result;
}

processAndSave({ name: 'Test' }); // Missing 'id' — will this crash gracefully?

// ════════════════════════════════════════════════════════════════════════════
// BUG 6: Off-By-One + Wrong Logic
// ════════════════════════════════════════════════════════════════════════════
// Problem: This pagination function has two bugs.
// Expected: page=1, limit=10 → skip=0; page=2, limit=10 → skip=10

function getPaginationParams(page, limit) {
  const skip = page * limit;  // ← bug 1
  const pageLimit = limit > 100 ? limit : 100;  // ← bug 2 (logic is inverted)
  return { skip, limit: pageLimit };
}

console.log('Page 1:', getPaginationParams(1, 10));   // Expected: { skip: 0, limit: 10 }
console.log('Page 2:', getPaginationParams(2, 10));   // Expected: { skip: 10, limit: 10 }
console.log('Page 1, big limit:', getPaginationParams(1, 150)); // Expected: { skip: 0, limit: 100 }

// ════════════════════════════════════════════════════════════════════════════
// 📝 YOUR FIXES GO HERE
// ════════════════════════════════════════════════════════════════════════════
// After using Copilot Chat to understand each bug, write your fixed
// versions below. Name them: fixedBug1, fixedBug2, etc.

// Bug 1 Fix:


// Bug 2 Fix:


// Bug 3 Fix:


// Bug 4 Fix:


// Bug 5 Fix:


// Bug 6 Fix:
