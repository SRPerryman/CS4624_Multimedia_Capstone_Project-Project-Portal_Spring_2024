const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();
const axios = require('axios'); 
const projectModel = require('./Models/ProjectModel');
require("dotenv").config();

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

// Connect to MongoDB
const vtechworksDbUri = "mongodb+srv://Student:CapSt0necsP0rt4l@vtechworks.wwlkm1i.mongodb.net/VTechWorks?retryWrites=true&w=majority";
const usersDbUri = "mongodb+srv://Student:CapSt0necsP0rt4l@vtechworks.wwlkm1i.mongodb.net/Users?retryWrites=true&w=majority";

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
  const { author, year } = req.query;
  let matchingCollectionNames = [];

  try {
    const collectionNames = await getCollectionNames();

    for (let name of collectionNames) {
      const Project = projectModel(vtechworksConnection, name);
      let query = {};

      if (author) {
        query.Authors = author;
      }
      if (year) {
        query['Date.0'] = year;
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


app.listen(3001, () => {
  console.log("SERVER IN OPERATION!!");
});
