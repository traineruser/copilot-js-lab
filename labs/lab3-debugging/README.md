# Lab 3 — Debugging with GitHub Copilot Chat

**Duration:** 10 minutes  
**Focus:** Using Copilot Chat to understand and fix bugs

---

## 🎯 Objective

Fix 6 intentional bugs using **only Copilot Chat** — no Googling, no Stack Overflow.

---

## 📝 Instructions

1. Open `starter.js`
2. For each bug section, **select the buggy code**
3. Use one of these approaches:
   - `Ctrl+Shift+I` → Copilot Chat → describe the problem
   - Right-click → **Copilot → Fix**
   - Right-click → **Copilot → Explain** (understand first, then fix)
4. Write your fixed version in the section at the bottom
5. Run `node starter.js` to verify your fixes

---

## 🐛 The 6 Bugs

| # | Bug Type | Concept |
|---|----------|---------|
| 1 | Missing `await` | Async/Await |
| 2 | Unreachable code after `return` | Arrow functions |
| 3 | `var` in for loop + closure | Scope & closures |
| 4 | Object mutation side effect | Reference types |
| 5 | Unhandled promise rejection | Error handling |
| 6 | Off-by-one + inverted logic | Pagination logic |

---

## 💡 Copilot Chat Tips

- Be specific: *"Why does this throw 'Cannot read properties of undefined'?"*  
- Paste the error message directly into chat  
- Ask follow-ups: *"What's the best way to prevent this in future?"*
