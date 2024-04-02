module.exports = (connection) => {
    const router = require('express').Router();
    
    const { Signup, Login } = require('../Controllers/AuthController')(connection);
    const { userVerification } = require('../Middlewares/AuthMiddleware')(connection);
  
    router.post('/signup', Signup);
    router.post('/login', Login);
    router.post('/', userVerification);
  
    return router;
  };