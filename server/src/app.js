const cors = require("cors")
const dotenv = require("dotenv")
const express = require("express")
const resumeRoutes = require("./routes/resumeRoutes")
const aiRoutes = require("./routes/aiRoutes")
const authRoutes = require("./routes/authRoutes")

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

app.get("/api/health", (_req, res) => res.json({ status: "ok" }))
app.use("/api/resume", resumeRoutes)
app.use("/api/ai", aiRoutes)
app.use("/api/auth", authRoutes)

app.use((err, _req, res, _next) => {
  res.status(err.statusCode || 500).json({
    message: err.message || "Internal server error",
  })
})

module.exports = app
