const express = require("express")
const { createResume, getResumeById, updateResume } = require("../controllers/resumeController")
const { protect } = require("../middleware/authMiddleware")

const router = express.Router()

router.post("/", protect, createResume)
router.get("/:id", protect, getResumeById)
router.put("/:id", protect, updateResume)

module.exports = router
