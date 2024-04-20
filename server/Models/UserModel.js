const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Your username is required"],
    unique: true,
  },
  firstName: {
    type: String,
    required: [true, "Your first name is required"],
  },
  lastName: {
    type: String,
    required: [true, "Your last name is required"],
  },
  password: {
    type: String,
    required: [true, "Your password is required"],
  },
  role: {
    type: String,
    enum: ['admin', 'client', 'student'],
    default: 'student'
  },
  createdAt: {
    type: Date,
    default: new Date(),
  },
  project: [{
    type: String,
    default: ''
  }],
});

userSchema.pre("save", async function (next) {
  if (!this.isModified('password')) return next();

  this.password = await bcrypt.hash(this.password, 12);
  next();
});

module.exports = (connection) => connection.model("User", userSchema, "Admins");
