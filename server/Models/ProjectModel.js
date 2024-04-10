const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  Abstract: {
    type: String,
    required: true
  },
  Authors: [{
    type: String,
    required: true
  }],
  Date: [{
    type: String,
    required: true
  }],
  Keywords: [{
    type: String
  }],
  Publisher: {
    type: String
  }
});

module.exports = (connection, collectionName) => connection.model("Project", projectSchema, collectionName);
