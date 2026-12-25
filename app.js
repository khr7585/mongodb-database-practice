const express = require("express");
const mongoose = require("mongoose");
const Student = require("./models/student");
const app = express();
app.use(express.json());
mongoose
  .connect("mongodb://localhost:27017/practicedb")
  .then(() => console.log("database connected"))
  .catch((err) => console.log(err));

app.post("/students", async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

app.get("/students/:id", async (req, res) => {
  const student = await Student.findById(req.params.id);
  res.json(student);
});

app.put("/students/:id", async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(student);
});

app.delete("/stduents/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "student deleted" });
});

app.listen(3000, () => {
  console.log("server running");
});
