# Lab 1 — Build a REST API with GitHub Copilot

**Duration:** 15 minutes  
**Difficulty:** ⭐⭐ Intermediate  
**Focus:** Using comments as prompts to generate Express.js route handlers

---

## 🎯 Objective

Build a fully functional **Users REST API** using Copilot suggestions. You will write comments — Copilot writes the code.

By the end of this lab you will have:
- A working Express server
- A Mongoose User model
- Full CRUD routes (GET all, GET one, POST, PUT, DELETE)
- Input validation and error handling

---

## 📋 Prerequisites

```bash
cd labs/lab1-express-api
npm install
```

Create a `.env` file:
```
MONGO_URI=mongodb+srv://YOUR_URI_HERE
PORT=3000
```

---

## 📝 Instructions

### Step 1: Open `starter.js`

You will see comment placeholders. **Do not write code** — just improve/complete the comments and let Copilot suggest.

### Step 2: Let Copilot complete each section

For each `// TODO` comment:
1. Read what needs to be done
2. Write a more specific comment if needed
3. Press Enter and wait for Copilot's suggestion
4. Press `Tab` to accept (or `Alt+]` to see alternatives)
5. Review before moving on

### Step 3: Test your API

```bash
node starter.js
```

Use the provided `test-requests.http` file (works with the REST Client VS Code extension) or use curl:

```bash
# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com"}'

# Get all users
curl http://localhost:3000/api/users

# Get one user (replace ID)
curl http://localhost:3000/api/users/PASTE_ID_HERE

# Update a user
curl -X PUT http://localhost:3000/api/users/PASTE_ID_HERE \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice Updated"}'

# Delete a user
curl -X DELETE http://localhost:3000/api/users/PASTE_ID_HERE
```

### Step 4: Compare with solution

Open `solution.js` and compare approaches. Notice:
- Are the patterns similar?
- Did Copilot miss anything?
- What would you change?

---

## ✅ Success Criteria

- [ ] Server starts without errors
- [ ] POST creates a user and returns 201
- [ ] GET returns all users as an array
- [ ] GET /:id returns 404 for missing IDs
- [ ] PUT updates fields correctly
- [ ] DELETE removes the user

---

## 💡 Tips

- The more specific your comment, the better the suggestion
- If Copilot's suggestion doesn't match, press `Escape` and rewrite your comment
- Try adding `// Returns: { id, name, email }` to see how it affects output
- For validation: `// Validate: name and email required, email must be valid format`
