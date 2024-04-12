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
  },
  ShortTitle: {
    type: String,
    required: true
  },
  Description: {
    type: String
  },
  Client: {
    type: String
  },
  Deliverables: {
    type: String
  },
  Impact: {
    type: String
  },
  Skills: {
    type: String
  },
  ProjectType: {
    type: String
  },
  Semester: {
    type: String
  },
  Year: {
    type: String
  }
});

module.exports = (connection, collectionName) => connection.model("Project", projectSchema, collectionName);
