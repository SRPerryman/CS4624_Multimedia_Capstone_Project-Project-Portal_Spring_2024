module.exports = (connection) => {
    const router = require('express').Router();
    const { createProject } = require('../Controllers/ProjectController')(connection);
    
    router.post('/project', createProject);
    
    return router;
};
