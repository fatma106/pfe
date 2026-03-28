const jwt = require('jsonwebtoken');
require('dotenv').config();

const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(403).send({
      success: false,
      message: "No token provided"
    });
  }

  const token = header.split(" ")[1];

  jwt.verify(token, process.env.SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).send({
        success: false,
        message: "Invalid token"
      });
    }

    req.user = {
      id: decoded.iduser,
      role: decoded.role
    };

    next();
  });
};

module.exports = verifyToken;