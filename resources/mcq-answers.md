# MCQ Answer Key

> For trainer reference. Share with participants **after** the quiz section.

---

| Q# | Answer | Key Concept |
|----|--------|-------------|
| 1  | **B**  | LLM + context window |
| 2  | **B**  | Comment quality = suggestion quality |
| 3  | **C**  | Copilot doesn't replace architecture decisions |
| 4  | **B**  | Hallucination = plausible but wrong output |
| 5  | **C**  | Enterprise tier = IP indemnification + no training |
| 6  | **B**  | `/**` + Enter triggers JSDoc |
| 7  | **C**  | Security code always needs manual review |
| 8  | **B**  | Detailed comments = better suggestions |

---

## Detailed Explanations

### Q1 — How Copilot generates suggestions
Copilot uses a large language model (Codex/GPT-4 based) trained on public GitHub repositories.
It combines this with a **context window** — your open files, cursor position, comments, and
variable names — to predict the most likely next code. It is NOT doing a live web search.

### Q2 — What gives Copilot the best context
Specific comments that describe inputs, outputs, and behavior act as a specification.
`// GET /api/products - paginated, params: page and limit, returns { data, total, page }`
will produce dramatically better code than `// get products`.

### Q3 — Where Copilot adds least value
System architecture, technical trade-offs, and team decisions require domain expertise,
business context, and accountability that no AI can provide. Copilot generates code, not strategy.

### Q4 — Hallucination definition
When an AI generates content that is plausible-looking but factually incorrect.
In code: suggesting a method like `mongoose.findByEmailFuzzy()` that simply doesn't exist.
The code looks right, compiles, but throws at runtime. Always verify generated API calls.

### Q5 — Enterprise tier benefits
Copilot Business and Enterprise explicitly state:
- Your code is **not** used to train future models
- GitHub provides **IP indemnification** for suggestions
- Admins get org-level controls, audit logs, and policy enforcement

### Q6 — Triggering JSDoc
Type `/**` on the line above any function and press Enter.
Copilot reads the function signature and body and generates `@param`, `@returns`, `@throws`.
Works in VS Code with Copilot extension enabled.

### Q7 — Auth code and code review
Security-critical code (authentication, tokens, encryption) requires careful manual review.
Copilot may use outdated patterns, omit critical checks, or miss domain-specific requirements.
Accept → review → test → only then commit. Never skip review on security code.

### Q8 — Correct prompting pattern
Structured comments that describe endpoint behavior, parameters, and return shape work like a
specification. The more precise the comment-as-prompt, the more accurate the generated code.
`// GET /api/products - paginated, params: page (number), limit (default 10)` → high quality.
`// get data` → low quality.
