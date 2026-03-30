# ✅ Copilot Dos & Don'ts

## ✅ DO

| Do | Why |
|----|-----|
| Write **specific, detailed comments** | Copilot uses comments as prompts — detail = quality |
| **Review every suggestion** before Tab | Copilot is fast, not infallible |
| **Run the code** before committing | Never commit unrun AI-generated code |
| Use **descriptive function/variable names** | Names are context — `getUsersByActiveStatus` beats `getUsers` |
| Keep **related files open** in VS Code | Copilot reads open tabs as context |
| Ask **Copilot Chat to explain** suggestions | "Why did you suggest this?" is a valid prompt |
| **Iterate on your comment** if output is wrong | Rewrite the comment, don't just retry |
| Use Copilot for **first drafts** | Speed through boilerplate, then fine-tune |
| Specify **return types and error cases** in comments | `// Returns: { user } or throws UserNotFoundError` |

---

## ❌ DON'T

| Don't | Why |
|-------|-----|
| **Blindly Tab** through suggestions | You are the reviewer — own what you commit |
| Trust Copilot for **auth / security code** without review | It may omit critical checks or use old patterns |
| Use Copilot for **business-critical calculations** without testing | Tax, finance, compliance code needs human verification |
| Keep **secrets or API keys** in files open during coding | Copilot reads open files — don't expose credentials |
| Commit **AI code that hasn't been run** | Test locally first, every time |
| Assume Copilot's **package references exist** | It sometimes invents npm package names (hallucination) |
| Use vague comments like `// get data` or `// handle user` | You'll get generic, often wrong suggestions |
| **Skip code review** because Copilot wrote it | AI code needs MORE careful review, not less |
| Rely on Copilot for **architecture decisions** | Strategy, trade-offs, and design = human domain |
| Use in **regulated contexts** without checking policy | GDPR, HIPAA, finance — check your org's AI policy first |

---

## 🟡 SOMETIMES (Use Judgment)

| Scenario | Guidance |
|----------|----------|
| Accepting Copilot-generated SQL queries | Review for injection risks and N+1 issues |
| Using Copilot suggestions in tests | Check boundary conditions — it often misses them |
| Copilot-generated regex | Verify with test strings — regex is tricky to get right |
| Refactoring suggestions | Logic is usually preserved, but check edge cases |
| Error messages in suggestions | May be generic — customise for your app's needs |
