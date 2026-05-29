import express from "express";
import User from "../models/User.js";

const router = express.Router();

// REGISTER – POST /api/auth/register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // already user irukka check
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // note: real appல password hash பண்ணணும்; இப்போ simple‑ஆ save பண்ணிகறோம்
    const user = new User({ name, email, password });
    const saved = await user.save();

    res.status(201).json({
      message: "User registered",
      user: {
        _id: saved._id,
        name: saved.name,
        email: saved.email,
      },
    });
  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN – POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // validation
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // user find
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // password check (இப்போ plain text compare; later hash)
    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // simple token just for example (real jwt இல்ல)
    const fakeToken = "dummy-token-" + user._id;

    res.json({
      message: "Login success",
      token: fakeToken,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;