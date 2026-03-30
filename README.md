# 🤖 GitHub Copilot for JavaScript & Node.js — Lab Repository

> **Corporate Training | Tata Elxsi | 90-Minute Hands-On Workshop**

Welcome to the official lab repository for the **GitHub Copilot for JS & Node.js** training session. This repo contains everything you need to follow along, practice, and take home.

---

## 🚀 Quick Start

```bash
# 1. Clone this repository
git clone https://github.com/YOUR_ORG/copilot-js-lab.git
cd copilot-js-lab

# 2. Install root dependencies (optional helper scripts)
npm install

# 3. Open in VS Code with Copilot enabled
code .
```

**Prerequisites checklist** (verify before the session starts):
- [ ] Node.js v18+ installed → `node --version`
- [ ] VS Code installed → https://code.visualstudio.com
- [ ] GitHub Copilot extension installed in VS Code
- [ ] Logged in to GitHub account with Copilot access
- [ ] MongoDB Atlas free account (for Labs 1 & demo) → https://mongodb.com/atlas

---

## 📁 Repository Structure

```
copilot-js-lab/
│
├── README.md                    ← You are here
├── SETUP.md                     ← Detailed environment setup guide
├── CHEATSHEET.md                ← Copilot prompting quick reference
│
├── labs/
│   ├── lab1-express-api/        ← Lab 1: Build a REST API with Copilot
│   ├── lab2-boilerplate/        ← Lab 2: Generate project scaffolding
│   ├── lab3-debugging/          ← Lab 3: Debugging with Copilot Chat
│   ├── lab4-unit-tests/         ← Lab 4: Generate Jest unit tests
│   ├── lab5-refactoring/        ← Lab 5: Refactor legacy code
│   └── lab6-documentation/      ← Lab 6: Auto-generate JSDoc
│
├── demo/
│   ├── starter/                 ← Trainer demo — starting point
│   └── solution/                ← Trainer demo — complete solution
│
├── exercises/
│   ├── beginner.js              ← Warm-up exercises
│   ├── intermediate.js          ← Core exercises
│   └── challenge.js             ← Stretch challenges
│
├── cheatsheets/
│   ├── prompting-guide.md       ← How to write great Copilot prompts
│   ├── keyboard-shortcuts.md    ← Copilot shortcuts in VS Code
│   └── dos-and-donts.md         ← Best practices quick reference
│
└── resources/
    ├── mcq-answers.md           ← MCQ quiz answer key
    └── further-reading.md       ← Links & resources to explore after
```

---

## 🧪 Labs Overview

| # | Lab | Focus | Duration |
|---|-----|-------|----------|
| 1 | [Express REST API](./labs/lab1-express-api/) | Write endpoints with Copilot | 15 min |
| 2 | [Boilerplate Generation](./labs/lab2-boilerplate/) | Scaffold a full project | 10 min |
| 3 | [Debugging](./labs/lab3-debugging/) | Use Copilot Chat to fix bugs | 10 min |
| 4 | [Unit Tests](./labs/lab4-unit-tests/) | Generate Jest tests | 10 min |
| 5 | [Refactoring](./labs/lab5-refactoring/) | Modernise legacy code | 10 min |
| 6 | [Documentation](./labs/lab6-documentation/) | Auto-generate JSDoc | 5 min |

Each lab folder contains:
- `README.md` — Lab instructions
- `starter.js` — File you will work in
- `solution.js` — Reference answer (don't peek until you're done!)

---

## 💡 How to Use Copilot During Labs

1. **Read** the lab README first
2. **Open** the `starter.js` file
3. **Write comments** describing what you want — be specific!
4. **Press Tab** to accept Copilot suggestions
5. **Press Escape** to dismiss / **Alt+]** to see next suggestion
6. **Review** every suggestion before moving on
7. **Compare** with `solution.js` when done

---

## 🤝 Getting Help

- Raise your hand — the trainer is here!
- Check the [Cheatsheet](./CHEATSHEET.md)
- Ask Copilot Chat: select your code → right-click → **Copilot → Explain**

---

## 📜 License

This lab content is for internal training purposes only. Do not distribute externally.

**© Tata Elxsi Training Team**
