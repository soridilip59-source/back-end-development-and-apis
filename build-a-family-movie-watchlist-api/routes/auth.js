
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { findByUsername } from "../utils/db.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { username, password } = req.body || {};

  // 1. Validate input
  if (!username || !password) {
    return res.status(400).json({
      error: "Username and password are required."
    });
  }

  // 2. Find user
  const user = findByUsername(username);

  if (!user) {
    return res.status(401).json({
      error: "Invalid username or password."
    });
  }

  // 3. Compare password with hashed password
  const isPasswordValid = await bcrypt.compare(
    password,
    user.passwordHash
  );

  if (!isPasswordValid) {
    return res.status(401).json({
      error: "Invalid username or password."
    });
  }

  // 4. Generate JWT token
  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  // 5. Send token
  return res.status(200).json({ token });
});

export default router;
