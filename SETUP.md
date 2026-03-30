# 🛠️ Environment Setup Guide

Follow these steps **before the session starts**. If you hit any issues, flag the trainer.

---

## Step 1: Install Node.js

Download from https://nodejs.org — choose **LTS version (v18 or later)**

Verify:
```bash
node --version   # Should show v18.x.x or higher
npm --version    # Should show 9.x.x or higher
```

---

## Step 2: Install VS Code

Download from https://code.visualstudio.com

---

## Step 3: Install GitHub Copilot Extension

1. Open VS Code
2. Press `Ctrl+Shift+X` (Windows/Linux) or `Cmd+Shift+X` (Mac) to open Extensions
3. Search for **"GitHub Copilot"**
4. Install **GitHub Copilot** (by GitHub) — the main extension
5. Also install **GitHub Copilot Chat** — for the chat sidebar

---

## Step 4: Sign In to GitHub

1. After installing, you'll see a Copilot icon in the VS Code status bar (bottom)
2. Click it → **Sign in to GitHub**
3. A browser window opens → authorize VS Code
4. Return to VS Code — you should see a ✅ Copilot is active

> **Don't have a Copilot subscription?**
> - Start a free trial at https://github.com/features/copilot
> - Or use the trainer's shared demo environment

---

## Step 5: Set Up MongoDB Atlas (for Labs 1 & Demo)

1. Go to https://mongodb.com/atlas → create a free account
2. Create a **Free Tier Cluster** (M0 Sandbox)
3. Create a database user (username + password — save these!)
4. Whitelist IP: click **Network Access** → **Add IP Address** → **Allow Access from Anywhere** (for training only)
5. Get connection string: **Connect** → **Drivers** → copy the URI

Save your connection string — it will look like:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/
```

---

## Step 6: Clone the Lab Repository

```bash
git clone https://github.com/YOUR_ORG/copilot-js-lab.git
cd copilot-js-lab
```

---

## Step 7: Test Your Setup

```bash
# In the repo root
node -e "console.log('Node.js OK ✅')"
npm install
echo "Setup complete ✅"
```

---

## ✅ Pre-Session Checklist

| Check | Command / Action | Expected |
|-------|-----------------|---------|
| Node.js version | `node --version` | v18+ |
| npm version | `npm --version` | v9+ |
| Git installed | `git --version` | any version |
| VS Code open | Open VS Code | Running |
| Copilot extension | Check status bar | ✅ Copilot icon |
| Copilot signed in | Click Copilot icon | Signed in |
| Repo cloned | `ls` in folder | Files visible |
| MongoDB URI ready | Saved in notepad | URI string |

---

## 🆘 Common Issues

### Copilot not showing suggestions?
- Check you're signed in (status bar → Copilot icon)
- Check internet connection
- Try: `Ctrl+Shift+P` → "GitHub Copilot: Enable"

### Suggestions are slow?
- This is normal on first use — the model needs a warm-up
- Make sure you have a stable internet connection

### Can't connect to MongoDB?
- Double-check username/password in the URI
- Check Network Access allows your IP (or 0.0.0.0/0 for training)

### Node.js not found?
- Restart VS Code after installing Node.js
- On Windows: restart terminal as Administrator
