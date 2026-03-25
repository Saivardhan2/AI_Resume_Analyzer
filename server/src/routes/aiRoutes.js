const express = require("express")
const { improveContent } = require("../controllers/aiController")

const router = express.Router()

router.post("/improve", improveContent)

module.exports = router
