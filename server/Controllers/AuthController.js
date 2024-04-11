module.exports = (connection) => {
  const User = require("../Models/UserModel")(connection);
  const { createSecretToken } = require("../util/SecretToken");
  const bcrypt = require("bcryptjs");

  const Signup = async (req, res, next) => {
    try {
      const { firstName, lastName, password, username, role, createdAt } = req.body;
      const existingUser = await User.findOne({ username });
      if (existingUser) {
        return res.json({ message: "User already exists" });
      }
      const user = await User.create({ firstName, lastName, password, username, role, createdAt });
      const token = createSecretToken(user._id);
      res.cookie("token", token, {
        withCredentials: true,
        httpOnly: false,
      });
      res
        .status(201)
        .json({ message: "User signed in successfully", success: true, user });
      if (next) next();
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "An error occurred", error: error });
    }
  };

  const Login = async (req, res, next) => {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        return res.json({ message: 'All fields are required' });
      }
      const user = await User.findOne({ username });
      if (!user) {
        return res.json({ message: 'Incorrect username or password' });
      }
      const auth = await bcrypt.compare(password, user.password);
      if (!auth) {
        return res.json({ message: 'Incorrect username or password' });
      }
      const token = createSecretToken(user._id);
      res.cookie("token", token, {
        withCredentials: true,
        httpOnly: false,
      });
      res.status(201).json({
        message: "User logged in successfully",
        success: true,
        user: {
          id: user._id,
          username: user.username,
          firstName: user.firstName,
          lastName: user.lastName, 
          role: user.role,
        },
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "An error occurred", error: error });
    }
  }

  const CreateUser = async (req, res) => {
    try {
      const { firstName, lastName, password, username, role } = req.body;
      const existingUser = await User.findOne({ username });
      if (existingUser) {
        return res.status(409).json({ message: "User already exists" });
      }
      const user = await User.create({ firstName, lastName, password, username, role });
      const token = createSecretToken(user._id);
      res.cookie("token", token, {
        withCredentials: true,
        httpOnly: false,
      });

      res
        .status(201)
        .json({ message: "User successfully created", success: true, user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "An error occurred during user creation", error: error });
    }
  };

  return { Signup, Login, CreateUser };
};
