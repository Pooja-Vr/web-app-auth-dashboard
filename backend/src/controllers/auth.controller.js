import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { users } from "../data/users.js";

export function signup(req, res) {
  const { email, password } = req.body;

  const hashedPassword = bcrypt.hashSync(password, 10);
  users.push({ email, password: hashedPassword });

  res.json({ message: "User registered" });
}

export function login(req, res) {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) return res.json({ message: "User not found" });

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) return res.json({ message: "Invalid password" });

  const token = jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
}
