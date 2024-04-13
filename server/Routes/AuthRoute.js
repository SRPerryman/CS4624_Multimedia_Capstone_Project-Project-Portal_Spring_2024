module.exports = (connection) => {
    const router = require('express').Router();
    
    const { Signup, Login, CreateUser, GetAllUsers, GetUserByUsername, AddProjectToUser, RemoveProjectFromUser } = require('../Controllers/AuthController')(connection);
    const { userVerification } = require('../Middlewares/AuthMiddleware')(connection);
  
    router.post('/signup', Signup);
    router.post('/login', Login);
    router.post('/create-user', CreateUser);
    router.get('/users', GetAllUsers);
    router.get('/users/:username', GetUserByUsername);
    router.post('/users/add-project', AddProjectToUser);
    router.put('/users/remove-project', RemoveProjectFromUser);
    router.post('/', userVerification);
    
  
    return router;
  };