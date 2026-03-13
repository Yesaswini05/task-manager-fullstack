const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/taskmanager")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// USER SCHEMA
const UserSchema = new mongoose.Schema({
  username: String,
  password: String
});
const User = mongoose.model("User", UserSchema);

// TASK SCHEMA
const TaskSchema = new mongoose.Schema({
  task: String,
  priority: String
});
const Task = mongoose.model("Task", TaskSchema);

// REGISTER
app.post("/register", async (req, res) => {
  const user = await User.findOne({ username: req.body.username });
  if (user) return res.status(400).json({ message: "User exists" });

  await User.create(req.body);
  res.json({ message: "Registered" });
});

// LOGIN
app.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  res.json({ message: "Login success" });
});

// TASK APIs
app.get("/tasks", async (req, res) => {
  res.json(await Task.find());
});

app.post("/tasks", async (req, res) => {
  await Task.create(req.body);
  res.sendStatus(201);
});

app.delete("/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.sendStatus(200);
});

app.listen(3000, () =>
  console.log("Server running http://localhost:3000")
);