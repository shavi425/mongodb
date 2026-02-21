const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: String,
  department: String,
  salary: Number
}, { timestamps: true });

module.exports = mongoose.model("Employee", employeeSchema);