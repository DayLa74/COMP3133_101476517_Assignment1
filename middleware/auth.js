const jwt = require("jsonwebtoken");

module.exports = (req) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new Error("Not authenticated");
  }

  const token = authHeader.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  return decoded;
};