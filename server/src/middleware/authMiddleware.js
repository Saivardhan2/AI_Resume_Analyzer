const jwt = require("jsonwebtoken")

const protect = (req, _res, next) => {
  const authHeader = req.headers.authorization || ""
  const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null

  if (!token) {
    return next()
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    return next()
  } catch (_error) {
    return next()
  }
}

module.exports = { protect }
