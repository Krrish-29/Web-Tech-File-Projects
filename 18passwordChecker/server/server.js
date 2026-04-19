const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

function checkStrength(password) {
  let score = 0;
  const suggestions = [];

  if (password.length >= 8) {
    score++;
  } else {
    suggestions.push("Use at least 8 characters");
  }

  if (/[A-Z]/.test(password)) {
    score++;
  } else {
    suggestions.push("Add uppercase letters");
  }

  if (/[a-z]/.test(password)) {
    score++;
  } else {
    suggestions.push("Add lowercase letters");
  }

  if (/[0-9]/.test(password)) {
    score++;
  } else {
    suggestions.push("Include numbers");
  }

  if (/[^A-Za-z0-9]/.test(password)) {
    score++;
  } else {
    suggestions.push("Include special characters (!@#$...)");
  }

  let strength = "Weak";
  if (score >= 4) strength = "Strong";
  else if (score >= 3) strength = "Medium";

  return { score, strength, suggestions };
}

app.post("/check-password", (req, res) => {
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ error: "Password is required" });
  }

  const result = checkStrength(password);
  res.json(result);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});