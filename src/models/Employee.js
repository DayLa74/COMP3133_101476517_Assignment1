const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    email: { type: String, unique: true },
    gender: String,
    designation: { type: String, required: true },
    salary: { type: Number, min: 1000, required: true },
    date_of_joining: { type: Date, required: true },
    department: { type: String, required: true },
    employee_photo: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Employee", employeeSchema);
