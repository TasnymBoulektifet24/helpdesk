const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization; // ✅ هذا كان ناقص

  if (!authHeader) {
    return res.status(401).json({ message: "token manquante" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "SECRET");
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "token invalide" });
  }
};
