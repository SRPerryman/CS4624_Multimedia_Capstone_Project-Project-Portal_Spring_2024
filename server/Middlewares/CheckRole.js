module.exports = (connection) => {
  const checkRole = (roles) => (req, res, next) => {
      if (!req.user) {
        return res.status(403).json({ message: "User data not available" });
      }
      
      const userRole = req.user.role;
      if (roles.includes(userRole)) {
        next();
      } else {
        res.status(403).json({ message: "You do not have the required permissions" });
      }
    };
  
    return { checkRole };
  };