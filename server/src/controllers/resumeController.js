const Resume = require("../models/Resume")

const createResume = async (req, res, next) => {
  try {
    const resume = await Resume.create({
      ...req.body,
      user: req.user?.id || null,
    })
    return res.status(201).json(resume)
  } catch (error) {
    return next(error)
  }
}

const getResumeById = async (req, res, next) => {
  try {
    const resume = await Resume.findById(req.params.id)
    if (!resume) {
      return res.status(404).json({ message: "Resume not found." })
    }
    return res.json(resume)
  } catch (error) {
    return next(error)
  }
}

const updateResume = async (req, res, next) => {
  try {
    const resume = await Resume.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!resume) {
      return res.status(404).json({ message: "Resume not found." })
    }
    return res.json(resume)
  } catch (error) {
    return next(error)
  }
}

module.exports = { createResume, getResumeById, updateResume }
