const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
require("dotenv").config();
const cookieParser = require("cookie-parser");

const vtechworksDbUri = "mongodb+srv://Student:CapSt0necsP0rt4l@vtechworks.wwlkm1i.mongodb.net/VTechWorks?retryWrites=true&w=majority";
const usersDbUri = "mongodb+srv://Student:CapSt0necsP0rt4l@vtechworks.wwlkm1i.mongodb.net/Users?retryWrites=true&w=majority";

// Connect to VTechWorks MongoDB using Mongoose
const vtechworksConnection = mongoose.createConnection(vtechworksDbUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Connect to Users MongoDB using Mongoose
const usersConnection = mongoose.createConnection(usersDbUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Error handling and logging for the VTechWorks connection
vtechworksConnection.on('error', console.error.bind(console, 'VTechWorks DB connection error:'));
vtechworksConnection.once('open', () => {
    console.log('Connected to VTechWorks DB successfully');
});

// Error handling and logging for the Users connection
usersConnection.on('error', console.error.bind(console, 'Users DB connection error:'));
usersConnection.once('open', () => {
    console.log('Connected to Users DB successfully');
});

// Route to get all collections
app.get("/collections", async (req, res) => {
    try {
        // Fetch all collection names from MongoDB
        const collections = await vtechworksConnection.db.listCollections().toArray();

        // Extract collection names from fetched collections
        const collectionNames = collections.map(collection => collection.name);

        // Send collection names as JSON response
        res.json(collectionNames);
    } catch (error) {
        // Handle errors
        console.error('Error fetching collections:', error);
        res.status(500).json({ error: 'Error fetching collections' });
    }
});


// Route to get data of a specific collection
app.get("/collectionData/:collectionName", async (req, res) => {
    try {
        const collectionName = req.params.collectionName;

        // Access the specified collection directly from MongoDB
        const collectionData = await vtechworksConnection.db.collection(collectionName).find().toArray();

        // Send collection data as JSON response
        res.json(collectionData);
    } catch (error) {
        // Handle errors
        console.error('Error fetching collection data:', error);
        res.status(500).json({ error: 'Error fetching collection data' });
    }
});

app.listen(3001, () => {
    console.log("SERVER IN OPERATION!!");
});

app.use(
    cors({
      origin: ["http://localhost:3000"],
      methods: ["GET", "POST", "PUT", "DELETE"],
      credentials: true,
    })
  );
  app.use(cookieParser());
  
  app.use(express.json());
  
const authRouteWithUsersDb = require("./Routes/AuthRoute")(usersConnection);
app.use("/", authRouteWithUsersDb);