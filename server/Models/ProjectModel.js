const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  abstract: {
    type: String,
    required: true
  },
  authors: [{
    type: String,
    required: true
  }],
  date: [{
    type: String,
    required: true
  }],
  keywords: [{
    type: String
  }],
  publisher: {
    type: String
  }
});

module.exports = (connection, collectionName) => connection.model("Project", projectSchema, collectionName);
