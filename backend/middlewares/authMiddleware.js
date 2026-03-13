const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  // 1) Token depuis le cookie httpOnly (via cookie-parser)
  let token = req.cookies?.token || null;

  // 2) Fallback : header Authorization Bearer
  if (!token) {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: "Token manquant ou invalide" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      issuer: "react-app-backend",
    });
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Token invalide ou expiré" });
  }
};