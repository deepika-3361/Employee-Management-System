const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    return res.status(401).json({
      message: "No token, access denied"
    });
  }

  // Extract token (supports both "Bearer token" and raw token)
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;

  try {
    const verified = jwt.verify(token, "secretkey");

    // Attach full user info to request
    req.user = {
      id: verified.id,
      email: verified.email,
      role: verified.role
    };

    next();
  } catch (err) {
    return res.status(400).json({
      message: "Invalid token"
    });
  }
};

module.exports = authMiddleware;