const express = require("express");
const db = require("./db");

const router = express.Router();

// Helper to extract sanitized user object without password hash
function sanitizeUser(user) {
  if (!user) return null;
  const { passwordHash, ...safe } = user;
  return safe;
}

// Middleware to extract user from Authorization header
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ status: "error", message: "Authorization token required" });
  }
  const token = authHeader.split(" ")[1];
  const payload = db.verifyToken(token);
  if (!payload || !payload.userId) {
    return res.status(401).json({ status: "error", message: "Invalid or expired token" });
  }
  const user = db.findUserById(payload.userId);
  if (!user) {
    return res.status(401).json({ status: "error", message: "User account not found" });
  }
  req.user = user;
  next();
}

// 1. REGISTER
router.post("/register", (req, res) => {
  try {
    const { fullName, name, email, phone, password, role, profile } = req.body;
    const finalFullName = (fullName || name || "").trim();
    const cleanEmail = (email || "").toLowerCase().trim();

    if (!finalFullName || !cleanEmail || !password) {
      return res.status(400).json({
        status: "error",
        message: "Full Name, Email Address, and Password are required.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        status: "error",
        message: "Password must be at least 6 characters long.",
      });
    }

    const newUser = db.createUser({
      fullName: finalFullName,
      email: cleanEmail,
      phone: (phone || "").trim(),
      password,
      role: role || "patient",
      profile: profile || {},
    });

    const token = db.generateToken(newUser);

    res.status(201).json({
      status: "success",
      message: `Welcome to QuantumDx, ${newUser.fullName}! Account created successfully.`,
      token,
      user: sanitizeUser(newUser),
    });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(400).json({ status: "error", message: err.message });
  }
});

// 2. LOGIN
router.post("/login", (req, res) => {
  try {
    const identifier = (req.body.email || req.body.username || req.body.identifier || "").trim();
    const { password } = req.body;
    if (!identifier || !password) {
      return res.status(400).json({
        status: "error",
        message: "Please enter your email address and password.",
      });
    }

    const user = db.verifyCredentials(identifier, password);
    if (!user) {
      return res.status(401).json({
        status: "error",
        message: "Invalid email or password. Please check your credentials.",
      });
    }

    const token = db.generateToken(user);
    res.json({
      status: "success",
      message: `Welcome back, ${user.fullName}!`,
      token,
      user: sanitizeUser(user),
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ status: "error", message: "Login processing failed" });
  }
});

// 3. GET CURRENT USER PROFILE
router.get("/me", requireAuth, (req, res) => {
  res.json({
    status: "success",
    user: sanitizeUser(req.user),
  });
});

const DEMO_ROLE_EMAILS = {
  doctor: "dr.sarah@quantumdx.ai",
  researcher: "prof.alan@quantumdx.ai",
  patient: "alex@quantumdx.ai",
};

// Parse optional Bearer token: allow anonymous access when header is omitted,
// but reject malformed, unsigned, forged, or expired Bearer tokens with 401.
function resolveOptionalUserId(req, res) {
  const authHeader = req.headers.authorization;
  if (authHeader === undefined) return { ok: true, userId: null };
  if (!authHeader.startsWith("Bearer ")) {
    res.status(401).json({ status: "error", message: "Invalid authorization header format" });
    return { ok: false, userId: null };
  }
  const token = authHeader.slice(7).trim();
  const payload = db.verifyToken(token);
  if (!payload || !payload.userId) {
    res.status(401).json({ status: "error", message: "Invalid or expired token" });
    return { ok: false, userId: null };
  }
  return { ok: true, userId: payload.userId };
}

// 4. DEMO QUICK LOGIN (1-Click for Viva Evaluation)
router.get("/demo/:role", (req, res) => {
  const role = req.params.role.toLowerCase();
  if (!Object.hasOwn(DEMO_ROLE_EMAILS, role)) {
    return res.status(400).json({
      status: "error",
      message: `Invalid demo role '${role}'. Allowed roles: ${Object.keys(DEMO_ROLE_EMAILS).join(", ")}.`,
    });
  }
  const email = DEMO_ROLE_EMAILS[role];

  const user = db.findUserByEmail(email);
  if (!user) {
    return res.status(404).json({ status: "error", message: `Demo account for ${role} not found.` });
  }

  const token = db.generateToken(user);
  res.json({
    status: "success",
    message: `Logged in as demo ${user.role}: ${user.fullName}`,
    token,
    user: sanitizeUser(user),
  });
});

// 5. SAVE SCREENING RECORD
router.post("/screenings", (req, res) => {
  try {
    const auth = resolveOptionalUserId(req, res);
    if (!auth.ok) return;

    const record = db.saveScreeningRecord({
      ...req.body,
      userId: auth.userId,
    });

    res.status(201).json({
      status: "success",
      message: "Patient screening record saved to QuantumDx database.",
      record,
    });
  } catch (err) {
    console.error("Save screening error:", err);
    res.status(500).json({ status: "error", message: "Failed to save screening record" });
  }
});

// 6. GET SCREENING HISTORY
router.get("/screenings", (req, res) => {
  try {
    const auth = resolveOptionalUserId(req, res);
    if (!auth.ok) return;

    const history = db.getScreeningHistory(auth.userId);
    res.json({
      status: "success",
      count: history.length,
      screenings: history,
    });
  } catch (err) {
    console.error("Get screenings error:", err);
    res.status(500).json({ status: "error", message: "Failed to retrieve screening history" });
  }
});

// 7. CLEAR ALL SCREENING HISTORY
router.delete("/screenings", (req, res) => {
  try {
    const auth = resolveOptionalUserId(req, res);
    if (!auth.ok) return;

    db.clearScreeningHistory(auth.userId);
    res.json({
      status: "success",
      message: "Screening history cleared successfully",
    });
  } catch (err) {
    console.error("Clear screenings error:", err);
    res.status(500).json({ status: "error", message: "Failed to clear screening history" });
  }
});

// 8. DELETE INDIVIDUAL SCREENING RECORD BY ID
router.delete("/screenings/:id", (req, res) => {
  try {
    const auth = resolveOptionalUserId(req, res);
    if (!auth.ok) return;

    const { id } = req.params;
    const deleted = db.deleteScreeningRecord(id, auth.userId);
    if (!deleted) {
      return res.status(404).json({
        status: "error",
        message: "Screening record not found or unauthorized to delete",
      });
    }

    res.json({
      status: "success",
      message: `Screening record ${id} deleted successfully`,
    });
  } catch (err) {
    console.error("Delete single screening error:", err);
    res.status(500).json({ status: "error", message: "Failed to delete screening record" });
  }
});

module.exports = router;
