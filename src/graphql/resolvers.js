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

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) throw new Error("Invalid credentials");

      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);

      return { token, user };
    },

    getAllEmployees: () => Employee.find(),

    getEmployeeById: (_, { id }) => Employee.findById(id),

    searchEmployee: (_, args) =>
      Employee.find({ ...args })
  },

  Mutation: {
    signup: async (_, { username, email, password }) => {
      const hashed = await bcrypt.hash(password, 10);
      return User.create({ username, email, password: hashed });
    },

    addEmployee: (_, args) => Employee.create(args),

    updateEmployee: (_, { id, ...updates }) =>
      Employee.findByIdAndUpdate(id, updates, { new: true }),

    deleteEmployee: async (_, { id }) => {
      await Employee.findByIdAndDelete(id);
      return "Employee deleted successfully";
    }
  }
};
