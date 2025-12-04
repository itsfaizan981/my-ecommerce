import connectDB from "./mongoose";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/**
 * Hash a plain text password
 */
export async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
}

/**
 * Compare plain password with hashed password
 */
export async function comparePassword(password, hashed) {
  return await bcrypt.compare(password, hashed);
}

/**
 * Generate a JWT token
 */
export function generateToken(user) {
  return jwt.sign(
    { id: user._id, email: user.email, name: user.name },
    process.env.NEXTAUTH_SECRET,
    { expiresIn: "7d" }
  );
}

/**
 * Verify a JWT token
 */
export function verifyToken(token) {
  try {
    return jwt.verify(token, process.env.NEXTAUTH_SECRET);
  } catch (err) {
    return null;
  }
}

/**
 * Create a new user with hashed password
 */
export async function createUser({ name, email, password }) {
  await connectDB();

  const existing = await User.findOne({ email });
  if (existing) throw new Error("User already exists");

  const hashed = await hashPassword(password);
  const user = await User.create({ name, email, password: hashed });
  const token = generateToken(user);

  return { user, token };
}

/**
 * Authenticate a user
 */
export async function authenticateUser({ email, password }) {
  await connectDB();

  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new Error("Invalid password");

  const token = generateToken(user);
  return { user, token };
}
