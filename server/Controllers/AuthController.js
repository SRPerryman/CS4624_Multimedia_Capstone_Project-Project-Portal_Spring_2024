module.exports = (connection) => {
  const User = require("../Models/UserModel")(connection);
  const { createSecretToken } = require("../util/SecretToken");
  const bcrypt = require("bcryptjs");

  const Signup = async (req, res, next) => {
    try {
      const { firstName, lastName, password, username, role, project, createdAt } = req.body;
      const existingUser = await User.findOne({ username });
      if (existingUser) {
        return res.json({ message: "User already exists" });
      }
      const user = await User.create({ firstName, lastName, password, username, role, project, createdAt });
      const token = createSecretToken(user._id);
      res.cookie("token", token, {
        withCredentials: true,
        httpOnly: false,
      });
      res.status(201).json({
        message: "User signed up successfully",
        success: true,
        user: {
          id: user._id,
          username: user.username,
          firstName: user.firstName,
          lastName: user.lastName, 
          role: user.role,
          project: user.project
        },
      });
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
          project: user.project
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

  const GetAllUsers = async (req, res) => {
    try {
      const users = await User.find({});
      res.status(200).json({ success: true, users });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "An error occurred while retrieving users", error: error });
    }
  };

  const GetUserByUsername = async (req, res) => {
    try {
      const { username } = req.params; 
      const user = await User.findOne({ username: username }).lean();
  
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.status(200).json({ success: true, user: user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "An error occurred", error: error });
    }
  };
  
  

  const AddProjectToUser = async (req, res) => {
    try {
        const { username, project } = req.body;
        const user = await User.findOneAndUpdate(
            { username: username },
            { $set: { project: project } },
            { new: true }
        );
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ success: true, message: "Project added successfully", user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "An error occurred", error: error });
    }
  };

  const RemoveProjectFromUser = async (req, res) => {
    try {
        const { username, projectName } = req.body; 
        const user = await User.findOneAndUpdate(
            { username: username },
            { $pull: { project: projectName } },
            { new: true }
        );
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ success: true, message: "Project removed successfully", user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "An error occurred", error: error });
    }
};


  return { Signup, Login, CreateUser, GetAllUsers, GetUserByUsername, AddProjectToUser, RemoveProjectFromUser };
};
