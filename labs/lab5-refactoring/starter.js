/**
 * Lab 5 — Refactoring Legacy Code with Copilot
 * ==============================================
 * This file contains old-style JavaScript patterns.
 * Your task: use Copilot Chat to modernise each one.
 *
 * HOW TO REFACTOR WITH COPILOT:
 *   Option A — Inline: select code, right-click → Copilot → Fix / Explain
 *   Option B — Chat: paste code into Copilot Chat and type:
 *     "Refactor this to use async/await"
 *     "Convert to ES6 arrow functions and destructuring"
 *     "Make this more readable and maintainable"
 *   Option C — Comment-driven: Add comment above and let Copilot rewrite
 *
 * For each section: understand the original, then generate the refactored version.
 */

// ════════════════════════════════════════════════════════════════════════════
// REFACTOR 1: Callback Hell → async/await
// ════════════════════════════════════════════════════════════════════════════

// ORIGINAL (do not modify):
function getUserOrdersLegacy(userId, callback) {
  getUser(userId, function(err, user) {
    if (err) return callback(err);
    getOrdersByUser(user.id, function(err, orders) {
      if (err) return callback(err);
      getProductDetails(orders, function(err, products) {
        if (err) return callback(err);
        calculateTotal(products, function(err, total) {
          if (err) return callback(err);
          callback(null, { user, orders, products, total });
        });
      });
    });
  });
}

// YOUR REFACTORED VERSION HERE:
// Hint: Use Copilot Chat → "Refactor getUserOrdersLegacy to use async/await"


// ════════════════════════════════════════════════════════════════════════════
// REFACTOR 2: var + old patterns → ES6+
// ════════════════════════════════════════════════════════════════════════════

// ORIGINAL (do not modify):
function processOrdersLegacy(orders) {
  var result = [];
  for (var i = 0; i < orders.length; i++) {
    var order = orders[i];
    if (order.status === 'completed') {
      var item = {
        id: order.id,
        total: order.items.reduce(function(sum, item) {
          return sum + (item.price * item.quantity);
        }, 0),
        customerName: order.customer.firstName + ' ' + order.customer.lastName,
        date: new Date(order.createdAt).toLocaleDateString()
      };
      result.push(item);
    }
  }
  return result;
}

// YOUR REFACTORED VERSION HERE:
// Use: const/let, arrow functions, destructuring, template literals, filter+map


// ════════════════════════════════════════════════════════════════════════════
// REFACTOR 3: Giant Function → Single-Responsibility Functions
// ════════════════════════════════════════════════════════════════════════════

// ORIGINAL (do not modify) — This function does too many things:
function handleUserRegistrationLegacy(req, res) {
  // 1. Validate
  if (!req.body.email || !req.body.password || !req.body.name) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  if (req.body.password.length < 8) {
    return res.status(400).json({ error: 'Password too short' });
  }
  if (!req.body.email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email' });
  }
  // 2. Hash password
  const bcrypt = require('bcrypt');
  bcrypt.hash(req.body.password, 10, function(err, hash) {
    if (err) return res.status(500).json({ error: 'Server error' });
    // 3. Save to DB
    const User = require('./models/User');
    User.create({ name: req.body.name, email: req.body.email, password: hash },
      function(err, user) {
        if (err) {
          if (err.code === 11000) return res.status(409).json({ error: 'Email exists' });
          return res.status(500).json({ error: 'Server error' });
        }
        // 4. Send welcome email (inline!)
        const nodemailer = require('nodemailer');
        // ... 20 more lines of email setup inline ...
        res.status(201).json({ id: user._id, email: user.email });
      }
    );
  });
}

// YOUR REFACTORED VERSION HERE:
// Split into: validateRegistration(), hashPassword(), createUser(), sendWelcomeEmail()
// Then compose them in handleUserRegistration()


// ════════════════════════════════════════════════════════════════════════════
// REFACTOR 4: Error-Prone String Building → Template Literals + Object
// ════════════════════════════════════════════════════════════════════════════

// ORIGINAL (do not modify):
function buildWelcomeEmailLegacy(user, planName, trialDays) {
  var subject = 'Welcome to our platform, ' + user.firstName + '!';
  var body = 'Hi ' + user.firstName + ' ' + user.lastName + ',\n\n' +
    'Thank you for signing up for the ' + planName + ' plan.\n' +
    'Your ' + trialDays + '-day free trial starts today.\n\n' +
    'Your account details:\n' +
    '  Email: ' + user.email + '\n' +
    '  Plan: ' + planName + '\n' +
    '  Trial ends: ' + new Date(Date.now() + trialDays * 86400000).toDateString() + '\n\n' +
    'Get started at https://app.example.com\n\n' +
    'Best,\nThe Team';
  return { subject: subject, body: body };
}

// YOUR REFACTORED VERSION HERE:
// Use template literals, destructuring, and cleaner date handling


// ════════════════════════════════════════════════════════════════════════════
// 🏆 BONUS: Add JSDoc to your refactored functions
// ════════════════════════════════════════════════════════════════════════════
// After refactoring, place cursor above each function, type /** and press Enter.
// Copilot will generate JSDoc automatically!
