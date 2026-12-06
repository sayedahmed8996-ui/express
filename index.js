const express = require("express");
const fs = require("node:fs");
const path = require("node:path");

const app = express();
const port = 3000;

app.use(express.json());

const usersPath = path.resolve("./users.json");

function readUsers() {
  if (!fs.existsSync(usersPath)) {
    fs.writeFileSync(usersPath, "[]", "utf-8");
  }
  const data = fs.readFileSync(usersPath, "utf-8");
  return JSON.parse(data || "[]");
}

function writeUsers(users) {
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2), "utf-8");
}

// 1. POST /user - Add new user
app.post("/user", (req, res) => {
  const { name, age, email } = req.body;
  const users = readUsers();

  const emailExists = users.some((u) => u.email === email);
  if (emailExists) {
    return res.status(409).json({ message: "Email already exists." });
  }

  const id = users.length > 0 ? users[users.length - 1].id + 1 : 1;
  users.push({ id, name, age, email });
  writeUsers(users);

  return res.status(201).json({ message: "User added successfully." });
});

// 2. PATCH /user/:id - Update user by ID
app.patch("/user/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, age, email } = req.body;
  const users = readUsers();

  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ message: "User ID not found." });
  }

  if (name !== undefined) user.name = name;
  if (age !== undefined) user.age = age;
  if (email !== undefined) user.email = email;

  writeUsers(users);
  return res.status(200).json({ message: "User age updated successfully." });
});

// 3. DELETE /user/:id or DELETE /user (body or optional params)
app.delete(["/user", "/user/:id"], (req, res) => {
  const id = Number(req.params.id || req.body?.id);
  const users = readUsers();

  const index = users.findIndex((u) => u.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "User ID not found." });
  }

  users.splice(index, 1);
  writeUsers(users);

  return res.status(200).json({ message: "User deleted successfully." });
});

// 4. GET /user/getByName?name=...
app.get("/user/getByName", (req, res) => {
  const { name } = req.query;
  const users = readUsers();

  const user = users.find((u) => u.name === name);
  if (!user) {
    return res.status(404).json({ message: "User name not found." });
  }

  return res.status(200).json(user);
});

// 6. GET /user/filter?minAge=...
app.get("/user/filter", (req, res) => {
  const minAge = Number(req.query.minAge);
  const users = readUsers();

  const filtered = users.filter((u) => u.age >= minAge);
  if (filtered.length === 0) {
    return res.status(404).json({ message: "no user found" });
  }

  return res.status(200).json(filtered);
});

// 5. GET /user - Get all users
app.get("/user", (req, res) => {
  const users = readUsers();
  return res.status(200).json(users);
});

// 7. GET /user/:id - Get user by ID
app.get("/user/:id", (req, res) => {
  const id = Number(req.params.id);
  const users = readUsers();

  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  return res.status(200).json(user);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});