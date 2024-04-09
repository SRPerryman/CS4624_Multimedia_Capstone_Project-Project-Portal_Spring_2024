module.exports = (connection) => {
    return {
      createProject: async (req, res) => {
        try {
          const collectionName = req.body.collectionName || req.query.collectionName;
          
          if (!collectionName) {
            return res.status(400).send('No collection name provided.');
          }
          
          const Project = require('../Models/ProjectModel')(connection, collectionName);
          
          let project = new Project(req.body.projectData);
          await project.save();
          res.status(201).send(project);
        } catch (error) {
          res.status(400).send(error);
        }
      }
    };
  };
  