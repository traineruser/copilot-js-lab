# Lab 6 — Auto-Generate JSDoc with GitHub Copilot

**Duration:** 5 minutes  
**Focus:** Using the `/**` trigger to generate professional documentation instantly

---

## 🎯 Objective

Generate complete, accurate JSDoc for 5 functions and a class — in under 5 minutes.

---

## 📝 Instructions

For each function in `starter.js`:
1. Place your cursor on the **blank line directly above** the function
2. Type: `/**`
3. Press **Enter**
4. Copilot generates the full JSDoc — press `Tab` to accept
5. Review: are the `@param` types correct? Is `@throws` included if needed?

---

## ✅ What Good JSDoc Looks Like

```js
/**
 * Fetches a user by their unique ID.
 * @param {string} userId - The unique identifier of the user
 * @returns {Promise<Object>} The user object
 * @throws {Error} If userId is not provided
 * @throws {Error} If the user is not found (404)
 */
async function fetchUserById(userId) { ... }
```

---

## 🏆 Bonus Challenge

After completing all JSDoc, open Copilot Chat and type:

> *"Based on these JSDoc comments, write a README API reference section in Markdown"*

Watch Copilot generate professional API documentation from your comments!

---

## 💡 Pro Tip

JSDoc + VS Code = **IntelliSense superpower**.  
Once you've added JSDoc, hover over any call to `fetchUserById()` anywhere in your project
and see the full documentation inline. Your whole team benefits instantly.
