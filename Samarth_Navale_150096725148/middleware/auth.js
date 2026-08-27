const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader || !authorizationHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "no token provided, access denied!" });
  }

  const token = authorizationHeader.split(" ")[1];

  try {
    const tokenPayload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = tokenPayload;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res
        .status(401)
        .json({ message: "token expired, please login again!" });
    }
    return res.status(401).json({ message: "invalid token!" });
  }
};

module.exports = verifyToken;
