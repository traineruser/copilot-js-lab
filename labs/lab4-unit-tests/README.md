# Lab 4 — Generate Unit Tests with GitHub Copilot

**Duration:** 10 minutes  
**Difficulty:** ⭐⭐  
**Focus:** Generating comprehensive Jest test suites from function signatures

---

## 🎯 Objective

Generate complete Jest test suites for 5 utility functions — using Copilot suggestions and Copilot Chat's `/tests` command.

---

## 📝 Instructions

### Method A — Inline (recommended for practice)
1. Open `starter.test.js`
2. Place cursor below a function
3. Start typing: `describe('calculateTax', () => {`
4. Let Copilot complete the test cases
5. Repeat for each function

### Method B — Copilot Chat
1. Select an entire function
2. Open Copilot Chat (`Ctrl+Shift+I`)
3. Type: `/tests`
4. Copy the generated tests into `starter.test.js`

### Running Tests
```bash
npm install
npm test          # Run once
npm run test:watch   # Watch mode
npm run test:coverage  # With coverage report
```

---

## ✅ Success Criteria

- [ ] All 5 functions have test suites
- [ ] Each suite has at least 3 test cases
- [ ] Edge cases are covered (empty input, null, boundaries)
- [ ] `npm test` passes with no failures

---

## 💡 Tips

- Copilot is great at **happy-path tests** — push it for edge cases
- After accepting, ask: *"What edge cases did you miss?"*
- Boundary values (exact limits) are often missed — check them manually
