const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  // get token
  const token = req.header("x-auth-token");

  //check token
  if (!token) {
    res.status(401).json({ msg: "No token, authorization denied" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.user;
    next();
  } catch (error) {
    console.error(error.message);
    res.status(401).json({ msg: "token is not valid" });
  }
};
