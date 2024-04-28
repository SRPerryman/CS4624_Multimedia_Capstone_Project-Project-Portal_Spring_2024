const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();
const axios = require('axios'); 
const projectModel = require('./Models/ProjectModel');
const userModel = require("./Models/UserModel");
require("dotenv").config();
const path = require('path');
const fs = require('fs'); // Import the fs module
const multer = require('multer');
const PORT = process.env.PORT;

// Set up CORS middleware
app.use(
  cors({
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// Parse cookies
app.use(cookieParser());

// Parse JSON request bodies
app.use(express.json());

// Connect to MongoDB Atlas
//const vtechworksDbUri = process.env.VTECH_URI;
//const usersDbUri = process.env.USER_URI;

// Connect to MongoDB Local
const vtechworksDbUri = process.env.LOCAL_VT;
const usersDbUri = process.env.LOCAL_USER;

const vtechworksConnection = mongoose.createConnection(vtechworksDbUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const usersConnection = mongoose.createConnection(usersDbUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

vtechworksConnection.on('error', console.error.bind(console, 'VTechWorks DB connection error:'));
vtechworksConnection.once('open', () => {
  console.log('Connected to VTechWorks DB successfully');
});

usersConnection.on('error', console.error.bind(console, 'Users DB connection error:'));
usersConnection.once('open', () => {
  console.log('Connected to Users DB successfully');
});

// Routes
const authRouteWithUsersDb = require("./Routes/AuthRoute")(usersConnection);
app.use("/", authRouteWithUsersDb);

const addProjects = require("./Routes/ProjectRoute")(vtechworksConnection);
app.use("/", addProjects);

app.get("/collections", async (req, res) => {
  try {
    const collections = await vtechworksConnection.db.listCollections().toArray();
    const collectionNames = collections.map(collection => collection.name);
    res.json(collectionNames);
  } catch (error) {
    console.error('Error fetching collections:', error);
    res.status(500).json({ error: 'Error fetching collections' });
  }
});

app.get("/collections/:collectionName", async (req, res) => {
  try {
    const collectionName = req.params.collectionName;
    const collectionData = await vtechworksConnection.db.collection(collectionName).find().toArray();
    res.json(collectionData);
  } catch (error) {
    console.error('Error fetching collection data:', error);
    res.status(500).json({ error: 'Error fetching collection data' });
  }
});

async function getCollectionNames() {
  try {
    const response = await axios.get('http://localhost:3001/collections');
    return response.data;
  } catch (error) {
    console.error('Error fetching collection names:', error);
    throw error;
  }
}

app.get('/search', async (req, res) => {
  const { author, year, semester } = req.query;
  let matchingCollectionNames = [];

  try {
    const collectionNames = await getCollectionNames();

    for (let name of collectionNames) {
      const Project = projectModel(vtechworksConnection, name);
      let query = {};

      if (author) {
        query.Authors = { $regex: new RegExp(author, 'i') }; // Case insensitive regex search for author
      }
      if (year) {
        query['Date.0'] = year;
      }
      if (semester) {
        if (semester.toLowerCase() === 'spring') {
          query['Date.1'] = { $in: ['01', '02', '03', '04', '05', '06'] }; // Months January to June
        } else if (semester.toLowerCase() === 'fall') {
          query['Date.1'] = { $in: ['07', '08', '09', '10', '11', '12'] }; // Months July to December
        }
      }

      const document = await Project.findOne(query);

      if (document) {
        matchingCollectionNames.push(name);
      }
    }

    res.json(matchingCollectionNames);
  } catch (error) {
    console.error("Error fetching projects:", error);
    res.status(500).send('Internal Server Error');
  }
});

app.put("/collections/:collectionName/add-author", async (req, res) => {
  const { collectionName } = req.params;
  const { author } = req.body;

  if (!author) {
      return res.status(400).json({ error: 'Author name must be provided' });
  }

  try {
      const Project = projectModel(vtechworksConnection, collectionName);
      const project = await Project.findOne(); // Assuming there is only one document per collection

      if (!project) {
          return res.status(404).json({ error: 'Project not found' });
      }

      // Add the new author
      project.Authors.push(author);

      // Save the updated project
      await project.save();

      res.status(200).json({ message: 'Author added successfully' });
  } catch (error) {
      console.error('Error adding author:', error);
      res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.put("/users/:username/add-project", async (req, res) => {
  const { username } = req.params;
  const { projectTitle } = req.body;
  const User = userModel(usersConnection);
  try {
    const user = await User.findOneAndUpdate(
      { username: username },
      { $push: { project: projectTitle } },
      { new: true, runValidators: true }
    );

    if (user) {
      res.status(200).send('Project added to user successfully');
    } else {
      res.status(404).send('User not found');
    }
  } catch (error) {
    console.error('Error adding project to user:', error);
    res.status(500).send(error.message);
  }
});

app.delete("/collections/:collectionName/remove-author", async (req, res) => {
  const { collectionName } = req.params;
  const { author } = req.body;

  if (!author) {
    return res.status(400).json({ error: 'Author name must be provided' });
  }

  try {
    const Project = projectModel(vtechworksConnection, collectionName);
    const project = await Project.findOne();

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Remove the author
    const authorIndex = project.Authors.indexOf(author);
    if (authorIndex > -1) {
      project.Authors.splice(authorIndex, 1);
      await project.save();
      res.status(200).json({ message: 'Author removed successfully' });
    } else {
      res.status(404).json({ error: 'Author not found in project' });
    }
  } catch (error) {
    console.error('Error removing author:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.delete("/collections/delete/:collectionName", async (req, res) => {
  const { collectionName } = req.params;
  try {
    const collections = await vtechworksConnection.db.listCollections({ name: collectionName }).toArray();
    if (collections.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await vtechworksConnection.db.dropCollection(collectionName);
    
    res.status(200).json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Error deleting project:', error);
    if (error.message.includes('ns not found')) {
      res.status(404).json({ error: 'Project not found' });
    } else {
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
});


// Serve files from the 'Projects' directory
const projectsDirectory = path.join(__dirname, 'Projects');
app.use('/projects', express.static(projectsDirectory));

// Route to get files in the specific project folder
app.get("/projects/:folderName", (req, res) => {
  const folderName = req.params.folderName;
  const folderPath = path.join(projectsDirectory, folderName);
  
  // Read the contents of the directory
  fs.readdir(folderPath, (err, files) => {
    if (err) {
        console.error('Error reading directory:', err);
        res.status(500).json({ error: 'Error reading directory' });
    } else {
        // Map each file name to a URL
        const fileUrls = files.map(file => {
            return `${req.protocol}://${req.get('host')}/projects/${folderName}/${file}`;
        });
        res.json(fileUrls); // Send file URLs as response
    }
  });
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const { folderName } = req.params;
    const dest = path.join(projectsDirectory, folderName);
    // Create directory if it doesn't exist
    fs.mkdirSync(dest, { recursive: true });
    cb(null, dest);
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

app.post('/upload/:folderName', upload.array('files'), (req, res) => {
  if (!req.files) {
    return res.status(400).send('No files were uploaded.');
  }
  const fileUrls = req.files.map(file => `${req.protocol}://${req.get('host')}/projects/${req.params.folderName}/${file.filename}`);
  
  res.status(201).json({ message: 'Files uploaded successfully.', fileUrls });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
