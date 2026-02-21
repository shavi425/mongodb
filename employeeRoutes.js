const express = require("express");
const router = express.Router();
const Employee = require("../models/employee");

/* CREATE */
router.post("/", async (req, res) => {
  try {
    const employee = new Employee(req.body);
    await employee.save();
    res.json({ message: "Employee Added Successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

/* READ */
router.get("/", async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* UPDATE */
router.put("/:id", async (req, res) => {
  try {
    await Employee.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Employee Updated Successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

/* DELETE */
router.delete("/:id", async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ message: "Employee Deleted Successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;