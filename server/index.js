const express = require("express");
const app = express();
const mongoose = require("mongoose");
const UserModel = require("./models/Users")

const cors = require('cors');
app.use(cors());

// Connect to MongoDB using Mongoose
mongoose.connect("mongodb+srv://Student:CapSt0necsP0rt4l@vtechworks.wwlkm1i.mongodb.net/VTechWorks?retryWrites=true&w=majority&appName=VTechWorks", { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((error) => {
        console.error("Error connecting to MongoDB:", error);
    });

// Access the default connection to MongoDB
const db = mongoose.connection;

// Listen for connection events
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', async () => {
    console.log('Connected to MongoDB');
});

// Route to get all collections
app.get("/collections", async (req, res) => {
    try {
        // Fetch all collection names from MongoDB
        const collections = await db.db.listCollections().toArray();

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

// Route to get all users
app.get("/getUsers", (req, res) => {
    UserModel.find({}).exec()
        .then(result => {
            res.json(result);
        })
        .catch(err => {
            res.status(500).json({ error: err.message });
        });
});

app.listen(3001, () => {
    console.log("SERVER IN OPERATION!!");
});
