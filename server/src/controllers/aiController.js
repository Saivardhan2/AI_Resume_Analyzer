const { generateResumeSection, improveResumeText } = require("../services/aiService")

const improveContent = async (req, res, next) => {
  try {
    const { text, mode, section, details } = req.body
    const improvedText =
      mode === "generate"
        ? await generateResumeSection({ section, details })
        : await improveResumeText(text)
    return res.json({ improvedText })
  } catch (error) {
    return next(error)
  }
}

module.exports = { improveContent }
