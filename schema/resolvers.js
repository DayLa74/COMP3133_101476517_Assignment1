const User = require("../models/User");
const Employee = require("../models/Employee");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

module.exports = {

  Query: {

    login: async (_, { username, email, password }) => {
      const user = await User.findOne({
        $or: [{ username }, { email }]
      });

      if (!user) throw new Error("User not found");

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) throw new Error("Invalid password");

      const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      return { token, user };
    },

    getAllEmployees: async () => {
      return await Employee.find();
    },

    getEmployeeById: async (_, { id }) => {
      const emp = await Employee.findById(id);
      if (!emp) throw new Error("Employee not found");
      return emp;
    },

    searchEmployee: async (_, { keyword }) => {
      return await Employee.find({
        $or: [
          { designation: keyword },
          { department: keyword }
        ]
      });
    }
  },

  Mutation: {

    signup: async (_, { username, email, password }) => {

      const existing = await User.findOne({
        $or: [{ username }, { email }]
      });

      if (existing) throw new Error("User already exists");

      const hashed = await bcrypt.hash(password, 10);

      const user = new User({
        username,
        email,
        password: hashed
      });

      return await user.save();
    },

    addEmployee: async (_, args) => {
      if (args.salary < 1000)
        throw new Error("Salary must be >= 1000");

      const employee = new Employee(args);
      return await employee.save();
    },

    updateEmployee: async (_, { id, ...updates }) => {
      const updated = await Employee.findByIdAndUpdate(
        id,
        updates,
        { new: true }
      );
      if (!updated) throw new Error("Employee not found");
      return updated;
    },

    deleteEmployee: async (_, { id }) => {
      const deleted = await Employee.findByIdAndDelete(id);
      if (!deleted) throw new Error("Employee not found");
      return "Employee deleted successfully";
    }
  }
};