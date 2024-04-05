module.exports = (connection) => {
    const router = require('express').Router();
    
    const { Signup, Login, CreateUser } = require('../Controllers/AuthController')(connection);
    const { userVerification } = require('../Middlewares/AuthMiddleware')(connection);
  
    router.post('/signup', Signup);
    router.post('/login', Login);
    router.post('/create-user', CreateUser);
    router.post('/', userVerification);
  
    return router;
  };