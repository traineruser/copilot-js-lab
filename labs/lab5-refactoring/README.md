# Lab 5 — Refactoring Legacy Code with Copilot

**Duration:** 10 minutes  
**Focus:** Using Copilot Chat to modernise old JavaScript patterns

---

## 🎯 Objective

Refactor 4 pieces of legacy JavaScript into clean, modern ES6+ code — guided entirely by Copilot Chat.

---

## 📝 Instructions

For each section in `starter.js`:
1. **Read** the legacy code and understand what it does
2. **Select** the entire original function
3. Open **Copilot Chat** and type one of these:
   - `"Refactor this to use async/await"`
   - `"Convert to ES6+ with arrow functions, destructuring, template literals"`
   - `"Split this into smaller single-responsibility functions"`
4. **Review** the suggestion carefully — does it preserve the original logic?
5. **Write** your refactored version below the original

---

## 🔄 What You're Refactoring

| # | From | To |
|---|------|----|
| 1 | Callback hell (4 levels deep) | async/await flat chain |
| 2 | `var` + `for` loops + string concat | `const`/`let`, `filter`/`map`, template literals |
| 3 | 60-line god function | Split into 4 single-responsibility functions |
| 4 | Verbose string building | Template literals + destructuring |

---

## ✅ Success Criteria

- [ ] Refactored code is flatter and more readable
- [ ] Logic is preserved (same inputs → same outputs)
- [ ] Original objects are not mutated (check Refactor 4)
- [ ] Each function has one clear responsibility (check Refactor 3)
- [ ] Bonus: JSDoc added using `/**` + Enter

---

## ⚠️ Review Checklist After Refactoring

Before accepting any Copilot refactoring:
- [ ] Does the error handling still work?
- [ ] Are all parameters still used?
- [ ] Is the return value the same structure?
- [ ] Are any async operations still properly awaited?
